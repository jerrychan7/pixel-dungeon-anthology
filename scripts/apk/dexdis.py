#!/usr/bin/env python3
"""只把 dex 当字节读的反汇编器。
用法: python3 -I scripts/apk/dexdis.py <classes.dex> <输出目录>
每个顶层类(连同内部类)输出一个 .txt; 另写 _index.json 供 compare.py 使用。"""
import sys, struct, json, os, math
D=open(sys.argv[1],'rb').read(); OUT=sys.argv[2]
PRE='Lcom/watabou/'
def u8(o): return D[o]
def u16(o): return struct.unpack_from('<H',D,o)[0]
def s16(o): return struct.unpack_from('<h',D,o)[0]
def u32(o): return struct.unpack_from('<I',D,o)[0]
def s32(o): return struct.unpack_from('<i',D,o)[0]
def uleb(o):
    r=s=0
    while 1:
        b=D[o]; o+=1; r|=(b&127)<<s; s+=7
        if b<128: return r,o
def sleb(o):
    r=s=0
    while 1:
        b=D[o]; o+=1; r|=(b&127)<<s; s+=7
        if b<128:
            if b&64: r-=1<<s
            return r,o
assert D[:4]==b'dex\n'
h=[u32(56+4*i) for i in range(14)]
nstr,ostr,ntyp,otyp,npro,opro,nfld,ofld,nmth,omth,ncls,ocls=h[:12]
def mutf(o):
    n,o=uleb(o); r=[]
    while D[o]:
        b=D[o]
        if b<128: r.append(b);o+=1
        elif b>>5==6: r.append((b&31)<<6|D[o+1]&63);o+=2
        else: r.append((b&15)<<12|(D[o+1]&63)<<6|D[o+2]&63);o+=3
    return struct.pack('<%dH'%len(r),*r).decode('utf-16le','replace')
S=[mutf(u32(ostr+4*i)) for i in range(nstr)]
T=[S[u32(otyp+4*i)] for i in range(ntyp)]
PR={'V':'void','Z':'boolean','B':'byte','S':'short','C':'char','I':'int','J':'long','F':'float','D':'double'}
def jt(t):
    a=0
    while t[a]=='[': a+=1
    b=t[a:]; b=PR[b] if b in PR else b[1:-1].replace('/','.')
    return b+'[]'*a
def tlist(o): return [T[u16(o+4+2*i)] for i in range(u32(o))] if o else []
P=[]
for i in range(npro):
    o=opro+12*i; P.append((T[u32(o+4)],tlist(u32(o+8))))
F=[]
for i in range(nfld):
    o=ofld+8*i; F.append((T[u16(o)],S[u32(o+4)],T[u16(o+2)]))
M=[]
for i in range(nmth):
    o=omth+8*i; M.append((T[u16(o)],S[u32(o+4)],P[u16(o+2)]))
def fs(i): c,n,t=F[i]; return '%s.%s:%s'%(jt(c),n,jt(t))
def ms(i): c,n,(r,a)=M[i]; return '%s.%s(%s)%s'%(jt(c),n,', '.join(map(jt,a)),jt(r))
def fb(v): return struct.unpack('<f',struct.pack('<I',v&0xffffffff))[0]
def db(v): return struct.unpack('<d',struct.pack('<Q',v&0xffffffffffffffff))[0]
OP={}
def d(st,fmt,names):
    for i,n in enumerate(names.split()): OP[st+i]=(n,fmt)
d(0,'10x','nop');d(1,'12x','move');d(2,'22x','move/from16');d(3,'32x','move/16');d(4,'12x','move-wide');d(5,'22x','move-wide/from16');d(6,'32x','move-wide/16')
d(7,'12x','move-object');d(8,'22x','move-object/from16');d(9,'32x','move-object/16')
d(10,'11x','move-result move-result-wide move-result-object move-exception');d(14,'10x','return-void');d(15,'11x','return return-wide return-object')
d(0x12,'11n','const/4');d(0x13,'21s','const/16');d(0x14,'31i','const');d(0x15,'21h','const/high16');d(0x16,'21s','const-wide/16');d(0x17,'31i','const-wide/32');d(0x18,'51l','const-wide');d(0x19,'21h','const-wide/high16')
d(0x1a,'21c:s','const-string');d(0x1b,'31c','const-string/jumbo');d(0x1c,'21c:t','const-class');d(0x1d,'11x','monitor-enter monitor-exit');d(0x1f,'21c:t','check-cast');d(0x20,'22c:t','instance-of')
d(0x21,'12x','array-length');d(0x22,'21c:t','new-instance');d(0x23,'22c:t','new-array');d(0x24,'35c:t','filled-new-array');d(0x25,'3rc:t','filled-new-array/range');d(0x26,'31t','fill-array-data')
d(0x27,'11x','throw');d(0x28,'10t','goto');d(0x29,'20t','goto/16');d(0x2a,'30t','goto/32');d(0x2b,'31t','packed-switch sparse-switch')
d(0x2d,'23x','cmpl-float cmpg-float cmpl-double cmpg-double cmp-long')
d(0x32,'22t','if-eq if-ne if-lt if-ge if-gt if-le');d(0x38,'21t','if-eqz if-nez if-ltz if-gez if-gtz if-lez')
sfx=['','-wide','-object','-boolean','-byte','-char','-short']
d(0x44,'23x',' '.join('aget'+x for x in sfx));d(0x4b,'23x',' '.join('aput'+x for x in sfx))
d(0x52,'22c:f',' '.join('iget'+x for x in sfx));d(0x59,'22c:f',' '.join('iput'+x for x in sfx))
d(0x60,'21c:f',' '.join('sget'+x for x in sfx));d(0x67,'21c:f',' '.join('sput'+x for x in sfx))
iv='invoke-virtual invoke-super invoke-direct invoke-static invoke-interface'
d(0x6e,'35c:m',iv);d(0x74,'3rc:m',' '.join(x+'/range' for x in iv.split()))
d(0x7b,'12x','neg-int not-int neg-long not-long neg-float neg-double int-to-long int-to-float int-to-double long-to-int long-to-float long-to-double float-to-int float-to-long float-to-double double-to-int double-to-long double-to-float int-to-byte int-to-char int-to-short')
io='add sub mul div rem and or xor shl shr ushr'.split()
bi=' '.join([x+'-int' for x in io]+[x+'-long' for x in io]+[x+'-float' for x in io[:5]]+[x+'-double' for x in io[:5]])
d(0x90,'23x',bi);d(0xb0,'12x',' '.join(x+'/2addr' for x in bi.split()))
d(0xd0,'22s','add-int/lit16 rsub-int mul-int/lit16 div-int/lit16 rem-int/lit16 and-int/lit16 or-int/lit16 xor-int/lit16')
d(0xd8,'22b','add-int/lit8 rsub-int/lit8 mul-int/lit8 div-int/lit8 rem-int/lit8 and-int/lit8 or-int/lit8 xor-int/lit8 shl-int/lit8 shr-int/lit8 ushr-int/lit8')
LEN={'1':1,'2':2,'3':3,'5':5}
def lit(v,wide=False):
    v32=v&0xffffffff; s=str(v)
    if abs(v)>9: s+=' (%s0x%x)'%('', v&(0xffffffffffffffff if wide else 0xffffffff))
    if wide:
        x=db(v)
        if v and math.isfinite(x) and 1e-9<abs(x)<1e12: s+=' {double %r}'%x
    else:
        x=fb(v32)
        if v and math.isfinite(x) and 1e-9<abs(x)<1e12: s+=' {float %.7g}'%x
    return s
def code(o,static,args,cls):
    nreg,nin,nout,ntry,dbg,n=struct.unpack_from('<HHHHII',D,o)
    b=o+16; lines={}; names={}
    if dbg:
        p=dbg; ln,p=uleb(p); k,p=uleb(p); pn=[]
        for _ in range(k): x,p=uleb(p); pn.append(S[x-1] if x else None)
        r=nreg-nin
        if not static: names[r]='this'; r+=1
        for a,x in zip(args,pn):
            names[r]=x; r+=2 if a in'JD' else 1
        ad=0
        while 1:
            op=D[p];p+=1
            if op==0: break
            if op==1: x,p=uleb(p); ad+=x
            elif op==2: x,p=sleb(p); ln+=x
            elif op in(3,4):
                for _ in range(3 if op==3 else 4): x,p=uleb(p)
            elif op in(5,6): x,p=uleb(p)
            elif op in(7,8): pass
            elif op==9: x,p=uleb(p)
            else:
                a=op-10; ln+=-4+a%15; ad+=a//15; lines[ad]=ln
    ins=[];payload=set();pc=0
    f=dict(str=[],num=[],call=[],field=[],type=[],ops=[],arr=[],seq=[],ifs=[])
    while pc<n:
        if pc in payload_skip(b,n,pc,payload): pass
        w=u16(b+2*pc); op=w&255; hi=w>>8
        if op==0 and hi in(1,2,3) :
            c=u16(b+2*pc+2)
            if hi==1:
                L=4+2*c; txt='packed-switch-payload'
            elif hi==2: L=2+4*c; txt='sparse-switch-payload'
            else:
                cnt=u32(b+2*pc+4); L=4+(cnt*c+1)//2; txt='array-payload width=%d count=%d'%(c,cnt)
            ins.append((pc,txt));pc+=L; continue
        nm,fm=OP[op]; L=int(fm[0]); w1=u16(b+2*pc+2) if L>1 else 0
        A=hi&15;B=hi>>4; k=fm[:3]; ref=fm[4:] ; t=''
        R=lambda r:'v%d'%r
        if k=='12x': t=R(A)+', '+R(B)
        elif k=='11x': t=R(hi)
        elif k=='22x': t=R(hi)+', '+R(w1)
        elif k=='32x': t=R(w1)+', '+R(u16(b+2*pc+4))
        elif k=='11n': v=B-16 if B>7 else B; t=R(A)+', '+lit(v); f['num'].append(v)
        elif k=='21s': v=s16(b+2*pc+2); t=R(hi)+', '+lit(v,'wide' in nm); f['num'].append(v)
        elif k=='31i': v=s32(b+2*pc+2); t=R(hi)+', '+lit(v,'wide' in nm); f['num'].append(v)
        elif k=='21h':
            if 'wide' in nm: v=struct.unpack('<q',struct.pack('<Q',w1<<48))[0]; t=R(hi)+', '+lit(v,True); f['num'].append('d%r'%db(v))
            else: v=struct.unpack('<i',struct.pack('<I',w1<<16))[0]; t=R(hi)+', '+lit(v); f['num'].append(v)
        elif k=='51l': v=struct.unpack_from('<q',D,b+2*pc+2)[0]; t=R(hi)+', '+lit(v,True); f['num'].append('d%r'%db(v))
        elif k in('21c','31c','22c'):
            ix=w1
            if k=='31c': ix=u32(b+2*pc+2); ref='s'
            regs=R(hi) if k!='22c' else R(A)+', '+R(B)
            if ref=='s': x=json.dumps(S[ix],ensure_ascii=False); f['str'].append(S[ix])
            elif ref=='t': x=jt(T[ix]); f['type'].append(nm+' '+x)
            else: x=fs(ix); f['field'].append(nm.split('-')[0]+' '+x)
            t=regs+', '+x
        elif k in('35c','3rc'):
            if k=='35c':
                w2=u16(b+2*pc+4); g=[w2&15,w2>>4&15,w2>>8&15,w2>>12,A][:B]; rg=', '.join(map(R,g))
            else: s=u16(b+2*pc+4); rg='v%d..v%d'%(s,s+hi-1)
            if ref=='m': x=ms(w1); f['call'].append(x)
            else: x=jt(T[w1]); f['type'].append(nm+' '+x)
            t='{%s}, %s'%(rg,x)
        elif k=='23x': t='v%d, v%d, v%d'%(hi,w1&255,w1>>8)
        elif k=='22s': v=s16(b+2*pc+2); t='v%d, v%d, %d'%(A,B,v); f['num'].append(v)
        elif k=='22b': v=w1>>8; v=v-256 if v>127 else v; t='v%d, v%d, %d'%(hi,w1&255,v); f['num'].append(v)
        elif k in('10t','20t','30t'):
            v=(hi-256 if hi>127 else hi) if k=='10t' else s16(b+2*pc+2) if k=='20t' else s32(b+2*pc+2); t=':%04x'%(pc+v)
        elif k=='21t': t='v%d, :%04x'%(hi,pc+s16(b+2*pc+2))
        elif k=='22t': t='v%d, v%d, :%04x'%(A,B,pc+s16(b+2*pc+2))
        elif k=='31t':
            q=pc+s32(b+2*pc+2); a=b+2*q; t='v%d, '%hi
            if op==0x26:
                wd=u16(a+2);cn=u32(a+4); fmt={1:'b',2:'h',4:'i',8:'q'}[wd]; vs=list(struct.unpack_from('<%d%s'%(cn,fmt),D,a+8)); f['num']+=vs; f['arr'].append([wd,vs])
                t+='{'+', '.join(map(str,vs))+'}'
                if wd==4: t+=' {floats '+', '.join('%.6g'%fb(z) for z in vs)+'}'
            else:
                c=u16(a+2)
                if op==0x2b: s=s32(a+4); pairs=[(s+i,s32(a+8+4*i)) for i in range(c)]
                else: pairs=[(s32(a+4+4*i),s32(a+4+4*c+4*i)) for i in range(c)]
                t+='{'+', '.join('%d→:%04x'%(x,pc+y) for x,y in pairs)+'} default 下一条'; f['num']+=[x for x,_ in pairs]
        base=nm.replace('/2addr','').replace('/lit8','').replace('/lit16','')
        if any(base.startswith(z) for z in('if-','cmp','add','sub','mul','div','rem','and','or-','xor','shl','shr','ushr','rsub','neg','not','int-to','float-to','double-to','long-to','instance','throw')): f['ops'].append(base)
        cl=max([z for z in lines if z<=pc],default=None); cl=lines[cl] if cl is not None else 0
        if nm.startswith('invoke'): f['seq'].append([cl,pc,'c',ms(w1)])
        elif ref=='f' and k in('21c','22c'): f['seq'].append([cl,pc,'f',nm+' '+fs(w1)])
        elif ref=='t' and nm in('const-class',): f['seq'].append([cl,pc,'t',jt(T[w1])])
        if nm.startswith('if-'): f['ifs'].append([cl,pc,nm,pc+s16(b+2*pc+2)])
        ins.append((pc,(nm+' '+t).rstrip())); pc+=L
    tg=set()
    import re
    for _,t in ins:
        if t.startswith(('if','goto','packed-switch ','sparse-switch ')): tg|={int(x,16) for x in re.findall(r':([0-9a-f]{4,})',t)}
    out=['      regs=%d ins=%d 参数寄存器: %s'%(nreg,nin,', '.join('v%d=%s'%(r,x) for r,x in sorted(names.items())))]
    for p,t in ins:
        out.append('      %s %s %04x: %s'%(('L%d'%lines[p]).ljust(6) if p in lines else ' '*6, '>' if p in tg else ' ',p,t))
    if ntry:
        q=b+2*n+(2 if n&1 else 0); hb=q+8*ntry
        for i in range(ntry):
            st,cn,ho=struct.unpack_from('<IHH',D,q+8*i); z,p=sleb(hb+ho); hs=[]
            for _ in range(abs(z)): x,p=uleb(p); y,p=uleb(p); hs.append('%s→:%04x'%(jt(T[x]),y))
            if z<=0: y,p=uleb(p); hs.append('any→:%04x'%y)
            out.append('      try %04x..%04x %s'%(st,st+cn,', '.join(hs)))
    f['lines']=[min(lines.values()),max(lines.values())] if lines else None
    return out,f
def payload_skip(*a): return ()
def ev(o):
    b=D[o];o+=1;ty=b&31;a=b>>5
    if ty==0x1c:
        n,o=uleb(o);r=[]
        for _ in range(n): v,o=ev(o); r.append(v)
        return r,o
    if ty==0x1d:
        _,o=uleb(o);n,o=uleb(o)
        for _ in range(n): _,o=uleb(o);_,o=ev(o)
        return 'annotation',o
    if ty==0x1e: return None,o
    if ty==0x1f: return bool(a),o
    raw=D[o:o+a+1];o+=a+1
    if ty in(0,2,4,6): v=int.from_bytes(raw,'little',signed=True)
    elif ty==0x10: v={'float':struct.unpack('<f',raw.rjust(4,b'\0'))[0]}
    elif ty==0x11: v={'double':struct.unpack('<d',raw.rjust(8,b'\0'))[0]}
    else:
        v=int.from_bytes(raw,'little')
        if ty==0x17: v=S[v]
        elif ty==0x18: v=jt(T[v])
        elif ty in(0x19,0x1b): v=fs(v)
        elif ty==0x1a: v=ms(v)
    return v,o
AC=[(1,'public'),(2,'private'),(4,'protected'),(8,'static'),(16,'final'),(0x400,'abstract'),(0x1000,'synthetic'),(0x4000,'enum')]
def acc(x,m=False): return ' '.join([n for b,n in AC if x&b]+(['bridge'] if m and x&64 else [])+(['interface'] if not m and x&0x200 else []))
files={};index={}
for i in range(ncls):
    o=ocls+32*i; ci,ax,sup,itf,src,ann,cd,sv=struct.unpack_from('<8I',D,o)
    if not T[ci].startswith(PRE): continue
    cn=jt(T[ci]); c=index[cn]=dict(acc=acc(ax),sup=jt(T[sup]),itf=[jt(x) for x in tlist(itf)],fields={},methods={})
    L=['','='*100,'class %s [%s] extends %s implements %s  源文件 %s'%(cn,acc(ax),c['sup'],','.join(c['itf']),S[src] if src!=0xffffffff else '?')]
    if cd:
        p=cd; q=[]
        for _ in range(4): x,p=uleb(p); q.append(x)
        vals=ev_arr=[]
        if sv:
            n,z=uleb(sv); vals=[]
            for _ in range(n): v,z=ev(z); vals.append(v)
        for w in(0,1):
            ix=0
            for j in range(q[w]):
                x,p=uleb(p); a,p=uleb(p); ix+=x
                v=vals[j] if w==0 and j<len(vals) else None
                L.append('  field %s %s %s%s'%(acc(a),jt(F[ix][2]),F[ix][1],' = '+(json.dumps(v,ensure_ascii=False)) if v is not None else ''))
                c['fields'][F[ix][1]]=[jt(F[ix][2]),acc(a),v]
        for w in(2,3):
            ix=0
            for j in range(q[w]):
                x,p=uleb(p); a,p=uleb(p); co,p=uleb(p); ix+=x
                sig=M[ix][1]+'('+', '.join(map(jt,M[ix][2][1]))+')'+jt(M[ix][2][0])
                L.append('\n  method %s %s'%(acc(a,True),sig)); fe=None
                if co: t,fe=code(co,bool(a&8),M[ix][2][1],cn); L+=t
                c['methods'][sig]=dict(acc=acc(a,True),f=fe)
    files.setdefault(cn.split('$')[0],[]).append((cn,L))
os.makedirs(OUT,exist_ok=True)
for k,v in files.items():
    fn=os.path.join(OUT,k[len('com.watabou.'):]+'.txt')
    open(fn,'w').write('\n'.join('\n'.join(L) for _,L in sorted(v)))
json.dump(index,open(os.path.join(OUT,'_index.json'),'w'),ensure_ascii=False)
print(len(index),'类',len(files),'文件')
