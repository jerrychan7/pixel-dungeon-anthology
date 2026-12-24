#!/usr/bin/env python3
"""把 dexdis.py 产出的 _index.json 与 1.9.1 的 Java 源码做机械比较。
用法: python3 -I scripts/apk/compare.py <_index.json> <源码根1> <源码根2> ... > 报告"""
import sys,re,os,json,collections
C=collections.Counter
IDX=json.load(open(sys.argv[1]))
TOK=re.compile(r'''(?P<ws>\s+|//[^\n]*|/\*.*?\*/)|(?P<str>"(?:\\.|[^"\\])*")|(?P<chr>'(?:\\.|[^'\\])+')|(?P<num>0[xX][0-9a-fA-F]+[lL]?|(?:\d+\.\d*|\.\d+|\d+)(?:[eE][+-]?\d+)?[fFdDlL]?)|(?P<id>[A-Za-z_$][\w$]*)|(?P<op>>>>=|<<=|>>=|\+\+|--|&&|\|\||[-+*/%&|^=!<>]=|<<|\.\.\.|[^\s])''',re.S)
def toks(t):
    r=[];ln=1;p=0
    for m in TOK.finditer(t):
        k=m.lastgroup;v=m.group()
        if k!='ws': r.append((k,v,ln))
        ln+=v.count('\n')
    return r
MOD=set('public private protected static final abstract synchronized native transient volatile strictfp'.split())
classes={}
class Cls: pass
def match(t,i,o,c):
    d=0
    while 1:
        if t[i][1]==o:d+=1
        elif t[i][1]==c:
            d-=1
            if d==0:return i
        i+=1
def skipgen(t,i):
    d=0
    while 1:
        v=t[i][1]
        if v=='<':d+=1
        elif v=='>':d-=1
        elif v=='>>':d-=2
        elif v=='>=' :d-=1
        i+=1
        if d<=0:return i
def newcls(name,sup,enum=False):
    c=Cls();c.name=name;c.sup=sup;c.fields={};c.methods={};c.init=[];c.clinit=[];c.anon=0;c.enum=enum;c.lines=None;classes[name]=c;return c
def strip_anon(c,ts):
    """取出匿名类; 返回不含匿名类体的记号, 并注册匿名类"""
    out=[];i=0
    while i<len(ts):
        if ts[i][1]=='new' and i+1<len(ts):
            j=i+1
            while ts[j][0]=='id' or ts[j][1]=='.':
                j+=1
                if ts[j][1]=='<': j=skipgen(ts,j)
            if ts[j][1]=='(':
                e=match(ts,j,'(',')')
                if e+1<len(ts) and ts[e+1][1]=='{':
                    # 参数里也可能有匿名类
                    out+=ts[i:j+1]; out+=strip_anon(c,ts[j+1:e]); out.append(ts[e])
                    c.anon+=1; f=match(ts,e+1,'{','}')
                    a=newcls('%s$%d'%(c.name,c.anon),ts[j-1][1]);a.isanon=True
                    a.lines=(ts[e+1][2],ts[f][2]); body(a,ts[e+2:f]); i=f+1; continue
        out.append(ts[i]);i+=1
    return out
def ptype(ts):
    ts=[x for x in ts if x[1]!='final']; r=[];i=0;ar=0
    while i<len(ts):
        if ts[i][1]=='<': i=skipgen(ts,i);continue
        if ts[i][1]=='@': i+=2;continue
        r.append(ts[i][1]);i+=1
    s=' '.join(r); ar=s.count('[')+s.count('...')
    s=re.sub(r'[\[\]]|\.\.\.','',s).replace(' . ','.').split()
    return s[0].split('.')[-1]+'[]'*ar
def body(c,ts):
    i=0
    if c.enum:
        while i<len(ts) and ts[i][1] not in(';',):
            if ts[i][0]=='id':
                nm=ts[i][1];c.fields[nm]=(c.name,['static'],None);c.clinit.append(('str','"%s"'%nm,ts[i][2]));i+=1
                if i<len(ts) and ts[i][1]=='(':
                    e=match(ts,i,'(',')');c.clinit+=strip_anon(c,ts[i:e+1]);i=e+1
                if i<len(ts) and ts[i][1]=='{':
                    e=match(ts,i,'{','}');c.anon+=1;a=newcls('%s$%d'%(c.name,c.anon),c.name);a.isanon=True;body(a,ts[i+1:e]);i=e+1
            else:i+=1
        i+=1
    while i<len(ts):
        if ts[i][1]==';':i+=1;continue
        s=i;mods=[]
        while i<len(ts) and (ts[i][1] in MOD or ts[i][1]=='@'):
            if ts[i][1]=='@':
                if ts[i+1][1]=='interface':break
                i+=2
                if ts[i][1]=='(':i=match(ts,i,'(',')')+1
            else:mods.append(ts[i][1]);i+=1
        if ts[i][1]=='{':
            e=match(ts,i,'{','}');(c.clinit if 'static' in mods else c.init).extend(strip_anon(c,ts[i+1:e]));i=e+1;continue
        if ts[i][1] in('class','enum','interface'):
            k=ts[i][1];nm=ts[i+1][1];j=i
            while ts[j][1]!='{':j+=1
            hd=[x[1] for x in ts[i:j]];sup=re.split(r'[<{]| implements ',' '.join(hd[hd.index('extends')+1:]))[0].replace(' ','').split('.')[-1] if 'extends' in hd else 'Object'
            e=match(ts,j,'{','}');n=newcls(c.name+'$'+nm if c.name else nm,sup,k=='enum');n.lines=(ts[i][2],ts[e][2]);n.iface=k=='interface';body(n,ts[j+1:e]);i=e+1;continue
        if ts[i][1]=='<':i=skipgen(ts,i)
        # 成员: 找第一个 ( = ; 
        j=i
        while ts[j][1] not in('(','=',';',','):
            if ts[j][1]=='<':j=skipgen(ts,j)
            else:j+=1
        if ts[j][1]=='(':
            nm=ts[j-1][1];e=match(ts,j,'(',')');ps=[];cur=[];d=0
            for x in ts[j+1:e]:
                if x[1]=='<':d+=1
                if x[1]=='>':d-=1
                if x[1]=='>>':d-=2
                if x[1]==',' and d==0:ps.append(cur);cur=[]
                else:cur.append(x)
            if cur:ps.append(cur)
            ctor=(j-1==i); sig=('<init>' if ctor else nm,tuple(ptype(p) for p in ps))
            ret='void' if ctor else ptype(ts[i:j-1]+[('id','x',0)])
            k=e+1
            while ts[k][1] not in('{',';'):k+=1
            if ts[k][1]=='{':
                f=match(ts,k,'{','}');b=strip_anon(c,ts[k+1:f]);i=f+1;ln=(ts[k][2],ts[f][2])
            else:b=None;i=k+1;ln=None
            c.methods[sig]=dict(ret=ret,mods=mods,body=b,lines=ln)
        else:
            ty=ptype(ts[i:j-1]+[('id','x',0)]);
            # 逐个声明
            st=i;d=0;e=i
            while True:
                v=ts[e][1]
                if v in('(','{','['):d+=1
                elif v in(')','}',']'):d-=1
                elif v==';' and d==0:break
                e+=1
            seg=ts[j-1:e];parts=[];cur=[];d=0
            for xi,x in enumerate(seg):
                if x[1] in '({[':d+=1
                elif x[1] in ')}]':d-=1
                if x[1]==',' and d==0 and seg[xi+1][0]=='id' and (xi+2==len(seg) or seg[xi+2][1] in('=',',','[')):parts.append(cur);cur=[]
                else:cur.append(x)
            parts.append(cur)
            for p in parts:
                if not p or p[0][0]!='id':continue
                q=[x[1] for x in p]; init=p[q.index('=')+1:] if '=' in q else None
                static='static' in mods or getattr(c,'iface',False)
                pre=q[:q.index('=')] if '=' in q else q
                if init:init=strip_anon(c,init)
                c.fields[p[0][1]]=(ty+'[]'*pre.count('['),mods,init)
                if init is not None:(c.clinit if static else c.init).extend(init+[('op',';',0)])
            i=e+1
filecls={}
for root in sys.argv[2:]:
    for dp,_,fs in os.walk(root):
        for f in fs:
            if not f.endswith('.java'):continue
            t=toks(open(os.path.join(dp,f),encoding='utf8').read());i=0;pk=''
            if t[0][1]=='package' or any(x[1]=='package' for x in t[:3]):
                i=0
                while t[i][1]!='package':i+=1
                j=i
                while t[j][1]!=';':j+=1
                pk=''.join(x[1] for x in t[i+1:j]);i=j+1
            while i<len(t) and t[i][1]=='import':
                while t[i][1]!=';':i+=1
                i+=1
            h=Cls();h.name='';h.enum=False;h.fields={};h.methods={};h.init=[];h.clinit=[];h.anon=0
            before=set(classes);body(h,t[i:])
            for n in set(classes)-before:
                c=classes.pop(n);c.name=pk+'.'+n;c.file=f;classes[pk+'.'+n]=c
# 常量表
def unq(s):return json.loads(re.sub(r"\\'","'",s)) if '\\' in s or 1 else s
def num(s):
    s=s.rstrip('lL') if s[:2].lower()=='0x' else s
    if s[:2].lower()=='0x':
        v=int(s,16);return v-(1<<32) if v>=1<<31 and v<1<<32 else v
    if s[-1] in 'fF':return ('f',float(s[:-1]))
    s2=s.rstrip('lLdD')
    if '.' in s2 or 'e' in s2.lower() or s[-1] in'dD':return ('d',float(s2))
    return int(s2)
import struct
def fbits(x):return struct.unpack('<i',struct.pack('<f',x))[0]
const={}  # 简名 -> 值集合
def fold(ts,c=None):
    r=[];i=0
    while i<len(ts):
        if ts[i][0]=='str':
            s=unq(ts[i][1])
            while i+2<len(ts) and ts[i+1][1]=='+' and ts[i+2][0]=='str':
                s+=unq(ts[i+2][1]);i+=2
            r.append(s)
        i+=1
    return r
for c in classes.values():
    for n,(ty,mods,init) in c.fields.items():
        if init:
            ev=[]
            for k,v,_ in init:
                if k=='num':ev.append(num(v))
            const.setdefault(n,[]).extend(ev+fold(init))
srcstr=set()
for c in classes.values():
    for m in c.methods.values():
        if m['body']:srcstr|=set(fold(m['body']))
    srcstr|=set(fold(c.init))|set(fold(c.clinit))
KW=set('if for while switch catch return synchronized super this new throw do else try assert'.split())
def srcfeat(ts):
    calls=[];stack=[];nums=set();ops=C();news=C()
    for i,(k,v,ln) in enumerate(ts):
        if v=='(':
            nm=None
            if i and ts[i-1][0]=='id' and ts[i-1][1] not in KW:
                nm=ts[i-1][1]; j=i-1
                while j>=2 and ts[j-1][1]=='.' and ts[j-2][0]=='id':j-=2
                if j and ts[j-1][1]=='new':nm='<init>'
            elif i and ts[i-1][1] in('super','this'):nm='<init>'
            elif i and ts[i-1][1]=='>':
                j=i-1;d=0
                while j>=0:
                    if ts[j][1]=='>':d+=1
                    elif ts[j][1]=='<':
                        d-=1
                        if d==0:break
                    j-=1
                q=j-1
                while q>=1 and (ts[q][0]=='id' and ts[q][1]!='new' or ts[q][1]=='.'):q-=1
                if ts[q][1]=='new':nm='<init>'
            stack.append(nm)
        elif v==')':
            n=stack.pop() if stack else None
            if n:calls.append(n)
        elif k=='num':
            x=num(v); 
            nums.add(x)
        elif k=='id' and v in const and not (i+1<len(ts) and ts[i+1][1]=='('):
            for x in const[v]:
                if not isinstance(x,str):nums.add(('c',x))
        elif k=='op':ops[v]+=1
    return calls,nums,ops
def canon(x):
    if isinstance(x,tuple) and x[0]=='c':x=x[1]
    r=set()
    if isinstance(x,tuple):
        try:
            for s in(1,-1):r|={fbits(s*x[1]),'d%r'%(s*x[1])}
        except OverflowError:pass
        if x[1]==int(x[1]):r|={int(x[1]),-int(x[1])}
    else:
        r|={x,-x}
        try:r|={fbits(float(x)),fbits(-float(x)),'d%r'%float(x),'d%r'%-float(x)}
        except OverflowError:pass
    return r
simple=lambda t:re.split(r'[.$]',t.replace('[]',''))[-1]+'[]'*t.count('[]')
def ign(call):
    return bool(re.match(r'java\.lang\.(StringBuilder|StringBuffer|Integer\.valueOf|Float\.valueOf|Boolean\.valueOf|Integer\.intValue|Float\.floatValue|Boolean\.booleanValue|String\.valueOf|Long\.valueOf|Character\.valueOf|Object\.<init>|Enum\.<init>|Class\.desiredAssertion|AssertionError)|java\.util\.(Iterator|ArrayList|List|HashSet|Collection|Set|LinkedList)\.iterator|java\.util\.Iterator\.(next|hasNext)',call))or 'access$' in call or '$SWITCH_TABLE$' in call or '.ordinal()' in call
def dkey(n):
    d=IDX[n];return {(x.split('(')[0],x.count(',')) for x,m in d['methods'].items() if 'synthetic' not in m['acc'] and '<init>' not in x}
def skey(c):return {(k[0],max(0,len(k[1])-1)) for k in c.methods}
def dcalls(d):return C(re.match(r'[^(]*\.([^.(]+)\(',x).group(1) for m in d['methods'].values() if m['f'] for x in m['f']['call'])+C(z for m in d['methods'].values() if m['f'] for z in m['f']['str'])
def scalls(c):
    r=C()
    for m in c.methods.values():
        if m['body']:r+=C(t[1] for t in m['body'] if t[0]=='id')+C(fold(m['body']))
    return r
def remap(outer):
    pat=re.compile(re.escape(outer)+r'\$\d+$')
    a=[n for n in IDX if pat.match(n)];b=[n for n in classes if pat.match(n)]
    sc=[]
    for x in a:
        for y in b:
            kx,ky=dkey(x),skey(classes[y]);q=len(kx&ky)*10-len(kx^ky)*10-(simple(IDX[x]['sup'])!=classes[y].sup and simple(IDX[x]['itf'][0] if IDX[x]['itf'] else '')!=classes[y].sup)*30
            q+=sum((dcalls(IDX[x])&scalls(classes[y])).values())-(x!=y)*.5
            sc.append((-q,x,y))
    ux=set();uy=set();mp={}
    for q,x,y in sorted(sc):
        if x in ux or y in uy or q>=0:continue
        ux.add(x);uy.add(y);mp[y]=x
    ren={}
    for y in b:ren[y]=mp.get(y,y if y not in ux else y+'?')
    old={n:classes[n] for n in list(classes) if any(n==y or n.startswith(y+'$') for y in b)}
    for n in old:del classes[n]
    for n,c in old.items():
        for y in b:
            if n==y or n.startswith(y+'$'):classes[ren[y]+n[len(y):]]=c;break
    for y,x in ren.items():
        if y!=x:print('匿名类配对: 源码第%s个 = 官方 %s'%(y,x))
    for y in b:remap(ren[y])
simple=lambda t:re.split(r'[.$]',t.replace('[]',''))[-1]+'[]'*t.count('[]')
for n in [n for n in classes if not re.search(r'\$\d',n)]:remap(n)
print('## 1 类清单');
A=set(IDX);B=set(classes)
print('只在 1.9.2a:',*sorted(A-B),sep='\n  ');print('只在 1.9.1 源码:',*sorted(x for x in B-A),sep='\n  ')
print('\n## 2 成员清单')
def dsig(s):
    n,r=s.split('(',1);p,ret=r.rsplit(')',1);return (n,tuple(simple(x) for x in p.split(', ') if x)),simple(ret)
res=[]
for cn in sorted(A&B):
    c=classes[cn];d=IDX[cn];L=[]
    if simple(d['sup'])!=c.sup.split('.')[-1] and not getattr(c,'isanon',0) and not c.enum and not getattr(c,'iface',0):L.append('父类 %s -> %s'%(c.sup,d['sup']))
    for f,v in d['fields'].items():
        if 'synthetic' in v[1]:continue
        if f not in c.fields:
            if not re.match(r'this\$|val\$|\$|ENUM\$',f):L.append('字段新增 %s %s = %r'%(v[0],f,v[2]))
        else:
            o=c.fields[f]
            if simple(v[0])!=simple(o[0]) and len(o[0])>1 and not c.enum:L.append('字段类型 %s: %s -> %s'%(f,o[0],v[0]))
            m1=set(o[1])&{'public','private','protected','static','final'};m2=set(v[1].split())&{'public','private','protected','static','final'}
            if m1!=m2 and not c.enum and not getattr(c,'iface',0):L.append('字段修饰 %s: %s -> %s'%(f,sorted(m1),v[1]))
            if v[2] is not None and o[2]:
                x=v[2]; ex=set()
                if isinstance(x,dict):
                    y=list(x.values())[0];cand=[z[1] if isinstance(z,tuple) else z for z in [num(q[1]) for q in o[2] if q[0]=='num']]
                    if not any(abs(abs(y)-abs(z))<1e-6*max(1,abs(z)) for z in cand):L.append('字段值待看 %s = %r 源 %s'%(f,x,' '.join(q[1] for q in o[2])))
                elif isinstance(x,str):
                    if x not in fold(o[2]):L.append('字段值待看 %s = %r 源 %s'%(f,x,' '.join(q[1] for q in o[2])))
                elif isinstance(x,int) and not isinstance(x,bool):
                    if not any(abs(x)==abs(num(q[1])) if not isinstance(num(q[1]),tuple) else 0 for q in o[2] if q[0]=='num'):L.append('字段值待看 %s = %r 源 %s'%(f,x,' '.join(q[1] for q in o[2])))
                elif isinstance(x,bool) and str(x).lower()!=o[2][0][1]:L.append('字段值 %s'%f)
    for f in c.fields:
        if f not in d['fields']:L.append('字段删除 '+f)
    outer=cn.rsplit('$',1)[0].split('.')[-1].split('$')[-1]
    dm={}
    for s,m in d['methods'].items():
        if 'synthetic' in m['acc'] or 'access$' in s or '$SWITCH' in s:continue
        k,r=dsig(s)
        if k[0]=='<clinit>':dm[k]=(s,m,r);continue
        if getattr(c,'isanon',0) and k[0]=='<init>':k=('<init>',None)
        dm[k]=(s,m,r)
    sm=dict(c.methods)
    if not any(k[0]=='<init>' for k in sm) and not getattr(c,'iface',0):sm[('<init>',None if getattr(c,'isanon',0) else ())]=dict(ret='void',mods=[],body=[],lines=None)
    if c.clinit:sm[('<clinit>',())]=dict(ret='void',mods=['static'],body=c.clinit,lines=None)
    used=set()
    for k,(s,m,r) in dm.items():
        q=k if k in sm else None
        if q is None and k[0]=='<init>' and k[1] is not None:
            for cut in(1,2):
                kk=('<init>',k[1][cut:])
                if (k[1] and cut==1 or c.enum) and kk in sm:q=kk;break
        if q is None:
            cand=[x for x in sm if x[0]==k[0] and x[1] is not None and k[1] is not None and len(x[1])==len(k[1]) and all(a==b or len(a.replace('[]',''))<=1 or b.startswith('Object') for a,b in zip(x[1],k[1]))]
            if len(cand)==1:q=cand[0]
        if q is None:
            if c.enum and k[0] in('values','valueOf','<init>'):continue
            if k[0]=='<clinit>' :
                if m['f'] and (m['f']['call'] or m['f']['str']):L.append('新增 <clinit>')
                continue
            L.append('方法新增 '+m['acc']+' '+s);continue
        used.add(q);o=sm[q]
        vis={'public','private','protected','static','abstract','final'}
        if k[0] not in('<clinit>','<init>') and set(m['acc'].split())&vis!=set(o['mods'])&vis and not getattr(c,'iface',0):L.append('修饰变化 %s: %s -> %s'%(s,o['mods'],m['acc']))
        if o['ret']!=r and len(o['ret'].replace('[]',''))>1 and not(r=='Object' ):L.append('返回类型 %s: %s'%(s,o['ret']))
        if o['body'] is None or not m['f']:continue
        ts=o['body'];
        if k[0]=='<init>' and not(len(ts)>1 and ts[0][1]=='this' and ts[1][1]=='('):ts=c.init+[('op',';',0)]+ts
        res.append((cn,s,m['f'],ts,o['lines'],c))
    for k in sm:
        if k not in used and not(k[0]=='<clinit>') and not(k[0]=='<init>' and not sm[k]['body']):L.append('方法删除 %s'%(k,))
    if L:print(cn,*L,sep='\n    ')
print('\n## 3 方法特征')
nm=0;okc=0
for cn,s,f,ts,ln,c in res:
    nm+=1;L=[]
    calls,nums,ops=srcfeat(ts)
    dc=[x for x in f['call'] if not ign(x)]
    dn=[re.match(r'[^(]*\.([^.(]+)\(',x).group(1) for x in dc]
    a,b=C(dn),C(x for x in calls)
    if c.enum:a.pop('<init>',0);b.pop('<init>',0)
    ig={'iterator','next','hasNext','valueOf','intValue','floatValue','ordinal','append','toString'}
    if s.startswith('<init>'):
        # 隐式 super()
        if a['<init>']-b['<init>']==1:a['<init>']-=1
        if any('java.lang.Object.<init>' in x for x in f['call']):
            pass
    pl={k:v-b[k] for k,v in a.items() if v-b[k]>0 and k not in ig};mi={k:v-a[k] for k,v in b.items() if v-a[k]>0 and k not in ig}
    if pl or mi:L.append('调用 多出 %s 缺少 %s'%(pl,mi))
    st=[x for x in f['str'] if x not in srcstr]
    if st:L.append('源码中没有的字符串 %r'%st)
    # 源字符串缺失
    ss=C(fold(ts));ds=C(f['str']);x=[k for k in ss if k not in ds and not any(k in z for z in ds)]
    if x:L.append('缺少源字符串 %r'%x)
    x=[k for k in ds if k in srcstr and k not in ss and not any(k in const[t[1]] for t in ts if t[1] in const)]
    if x:L.append('移来的字符串 %r'%x)
    ok={0,1,-1,2}
    ok|={'d0.0','d1.0'}
    allow=set()
    for x in nums:allow|=canon(x)
    bad=[]
    arr=range(0,100)
    for x in f['num']:
        if x in allow or x in ok:continue
        if '[' in [t[1] for t in ts] or '{' in [t[1] for t in ts]:
            pass
        bad.append(x)
    vals=set()
    for z in nums:
        z=z[1] if isinstance(z,tuple) and z[0]=='c' else z
        vals.add(float(z[1] if isinstance(z,tuple) else z))
    vals|={1.,2.,32.,1024.}
    comb=set(vals)
    for p in vals:
        for q in vals:
            comb|={p+q,p-q,p*q}|({p/q,float(int(p/q))} if q else set())
    def okv(x):
        if isinstance(x,str):y=[float(x[1:])]
        else:y=[float(x)]+([struct.unpack('<f',struct.pack('<i',x))[0]] if abs(x)>1<<20 and -(1<<31)<=x<1<<31 else [])
        return any(abs(abs(p)-abs(q))<=1e-6*max(1e-9,abs(q)) for p in y for q in comb)
    tk=[t[1] for t in ts]
    small=('switch' in tk or s.startswith('<clinit>') or '{' in tk and 'new' in tk and '[' in tk)
    bad=[x for x in bad if not okv(x) and not(small and isinstance(x,int) and abs(x)<150) and not('gl' in cn and isinstance(x,int) and x>1000)]
    if bad:
        bb=[('%g f'%struct.unpack('<f',struct.pack('<i',x))[0] if isinstance(x,int) and abs(x)>1<<24 and -(1<<31)<=x<1<<31 else x) for x in bad]
        L.append('源码中没有的数 %s'%bb)
    dset=set(f['num'])
    mis=[x for x in nums if not(isinstance(x,tuple) and x[0]=='c') and not (canon(x)&dset) and not ({'*','/','+','-'}&set(t[1] for t in ts) and len(nums)>1 and False) and x not in(0,1,('f',0.0),('f',1.0),('d',0.0))]
    if mis:L.append('缺少源数字 %s'%mis)
    dop=C(f['ops'])
    def g(*p):return sum(v for k,v in dop.items() if k.startswith(p))
    chk=[('mul',ops['*']+ops['*='],g('mul')),('div',ops['/']+ops['/='],g('div')),('rem',ops['%']+ops['%='],g('rem')),('lt/ge+gt/le',ops['<']+ops['>=']+ops['>']+ops['<='],g('if-lt','if-ge','if-gt','if-le')),('xor',ops['^']+ops['^='],g('xor'))]
    gen=sum(1 for i,t in enumerate(ts) if t[1]=='<' and i and (ts[i-1][1][:1].isupper() or ts[i-1][1]=='.') and not ts[i-1][1].isupper())
    foreach=sum(1 for i,t in enumerate(ts) if t[1]==':' )
    for n,x,y in chk:
        if x!=y:
            if n[0]=='l' and (gen or foreach):
                if y<=x+foreach and y>=x-2*gen-0:continue
            L.append('运算 %s 源%d 官方%d'%(n,x,y))
    ne=sum(1 for t in ts if t[1]=='instanceof')
    if ne!=g('instance'):L.append('instanceof 源%d 官方%d'%(ne,g('instance')))
    if f['lines'] and ln and not s.startswith('<'):
        # 行号位置
        inside=[t[2] for t in ts]
        if inside:
            o1=f['lines'][0]-min(inside)
            if o1 not in(0,) :L.append('行号起点差 %d'%o1)
    if L:print(cn.replace('com.watabou.','')+' . '+s.split(')')[0]+')',*L,sep='\n      ')
    else:okc+=1
print('\n### 行号锚定: 每个文件里, 官方方法与源码的行号差');
fo=collections.defaultdict(list)
for cn,s,f,ts,ln,c in res:
    if s.startswith('<') or not f['lines'] or not ln:continue
    root=cn.split('$')[0]
    fo[root].append((ln[0],f['lines'][0],f['lines'][1],ln[1],s.split('(')[0]))
for r,v in sorted(fo.items()):
    v.sort();bad=[]
    for a,b,c2,d,n in v:
        if not(a<=b and c2<=d):bad.append('%s 源%d-%d 官方%d-%d'%(n,a,d,b,c2))
    if bad:print(r.replace('com.watabou.',''),*bad,sep='\n      ')
print('\n比较方法',nm,'完全无出入',okc)
print('\n## 3b 次序不同 (调用/字段/类引用, 官方按行号排)')
import difflib
def srcseq(ts):
    r=[];st=[]
    for i,(k,v,ln) in enumerate(ts):
        nx=ts[i+1][1] if i+1<len(ts) else '';pv=ts[i-1][1] if i else ''
        if v=='(':st.append(pv if i and ts[i-1][0]=='id' and pv not in KW and not(i>1 and ts[i-2][1]=='new') else None)
        elif v==')':
            n=st.pop() if st else None
            if n and n[:1].islower():r.append(n+'()')
        elif k=='id' and v.isupper() and len(v)>1 and nx!='.' :r.append(v)
        elif k=='id' and nx=='.' and ts[i+2][1]=='class':r.append(v+'.class')
    return r
for cn,s,f,ts,ln,c in res:
    q=[]
    for l,p,k,x in sorted(f['seq'],key=lambda z:(z[0],z[1])):
        if k=='c':
            if ign(x):continue
            n=re.match(r'[^(]*\.([^.(]+)\(',x).group(1)
            if n=='<init>' or n=='<clinit>':continue
            q.append(n+'()')
        elif k=='f':
            n=x.split(':')[0].split('.')[-1]
            if x.startswith('sget') and n.isupper() and len(n)>1:q.append(n)
        else:q.append(re.split(r'[.$]',x)[-1]+'.class')
    a=srcseq(ts);sa=set(q);b=[x for x in a if x in sa];q=[x for x in q if x in set(a)]
    if q!=b:
        sm_=difflib.SequenceMatcher(None,b,q,False);d=[(b[i1:i2],q[j1:j2]) for t,i1,i2,j1,j2 in sm_.get_opcodes() if t!='equal']
        multi=C(b)==C(q)
        print(('同集异序 ' if multi else '数目不同 ')+cn.replace('com.watabou.',''),s.split('(')[0],str(d)[:260])
print('\n## 3c 比较方向')
REL={'<':('ge','lt'),'<=':('gt','le'),'>':('le','gt'),'>=':('lt','ge'),'==':('ne','eq'),'!=':('eq','ne')}
nc=0
for cn,s,f,ts,ln,c in res:
    if s.startswith('<clinit') or not f['lines'] or s.startswith('<init>'):continue
    off=0
    if ts and 1:
        fl=min(t[2] for t in ts)
    bl=collections.defaultdict(list)
    for t in ts:bl[t[2]].append(t)
    di=collections.defaultdict(list)
    for l,p,nm_,tg in f['ifs']:di[l].append((p,nm_,tg))
    # 源码比较序列(按行) 与官方 if 序列(按行) 对齐: 仅当整个方法里数目相同
    S=[(l,x[1]) for l in sorted(bl) for i,x in enumerate(bl[l]) if x[1] in REL and not(x[1] in'<>' and i and i+1<len(bl[l]) and (bl[l][i-1][1][:1].isupper() and not bl[l][i-1][1].isupper() or bl[l][i+1][1] in('(','>','.',')')))]
    Q=[(l,p,n) for l in sorted(di) for p,n,_ in sorted(di[l])]
    # 布尔判断与 instanceof 也产生 if; 只比较有关系运算的次数: 按类别序列
    cat=lambda n:{'lt':'L','ge':'L','gt':'G','le':'G'}.get(n)
    A=[({'<':'L','>=':'L','>':'G','<=':'G'}[v],v,l) for l,v in S if v not in('==','!=')]
    B=[(cat(re.sub('z$','',n[3:])),re.sub('z$','',n[3:]),l) for l,p,n in Q if cat(re.sub('z$','',n[3:]))]
    if [x[0] for x in A]!=[x[0] for x in B]:
        print('类别序列不同',cn.replace('com.watabou.',''),s.split('(')[0],''.join(x[0] for x in A),''.join(x[0] for x in B));continue
    for x,y in zip(A,B):
        nc+=1
        if REL[x[1]][0]!=y[1]:
            print('未取反',cn.replace('com.watabou.',''),s.split('(')[0],'源%d'%x[2],x[1],'官方%d'%y[2],'if-'+y[1],'|',' '.join(t[1] for t in bl[x[2]])[:130])
print('比较了',nc)
print('\n## 3d 数组数据')
def nl(ts):
    r=[]
    st=[]
    for k,v,l in ts:
        if v=='{':st.append([])
        elif v=='}':
            if st:
                z=st.pop()
                if z:r.append(z)
        elif st:
            if k=='num':st[-1].append(num(v))
    return r
for cn,s,f,ts,ln,c in res:
    L=[[float(x[1]) if isinstance(x,tuple) else float(x) for x in z] for z in nl(ts)]
    for wd,vs in f['arr']:
        o=[tuple(abs(float(v)) for v in vs),tuple(abs(struct.unpack('<f',struct.pack('<i',v))[0]) for v in vs) if wd==4 else ()]
        if not any(len(z)==len(vs) and any(p and all(abs(a-abs(b))<1e-5*max(1,abs(b)) for a,b in zip(p,z)) for p in o) for z in L):
            print(cn,s.split('(')[0],vs[:60],'|源',[z for z in L if len(z)==len(vs)][:2])
print('\n## 3e 官方有 2/-1 而源码推不出')
for cn,s,f,ts,ln,c in res:
    _,nums,_=srcfeat(ts)
    v=set();
    for z in nums:
        z=z[1] if isinstance(z,tuple) and z[0]=='c' else z
        v.add(abs(float(z[1] if isinstance(z,tuple) else z)))
    e=[x for x in f['num'] if x in(2,-1,-2)]
    tk=set(t[1] for t in ts)
    if 2 in map(abs,[x for x in e]) and 2. not in v and not({'switch','{'}&tk) and not any(t[1]==',' for t in ts if 0):print(cn.replace('com.watabou.',''),s.split('(')[0],e,sorted(v))
    elif -1 in e and 1. not in v and not({'--','~','-='}&tk):print(cn.replace('com.watabou.',''),s.split('(')[0],e,sorted(v))
allds=set(x for d in IDX.values() for m in d['methods'].values() if m['f'] for x in m['f']['str'])|{v[2] for d in IDX.values() for v in d['fields'].values() if isinstance(v[2],str)}
print('\n## 4 只在 1.9.2a 的字符串');print(*[repr(x) for x in sorted(allds) if x not in srcstr],sep='\n')
print('\n## 5 源码里有而 1.9.2a 没有的字符串');print(*[repr(x) for x in sorted(srcstr) if x not in allds],sep='\n')
