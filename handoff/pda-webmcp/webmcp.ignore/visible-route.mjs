// 手动测试的本地替身：只有工具公开的邻格可用于挑选步骤。绝不查询游戏内部地图、位置或种子。
import assert from 'node:assert/strict';
export async function reachStairs({page,execute,waitTools,shot}) {
 const old=await page.evaluateHandle(async()=> (await document.modelContext.getTools()).find(t=>t.name==='wait_once'));
 const vector=(x,y)=>`${x},${y}`;
 const open=new Set(['floor','water','grass','open_door','open door','door','plant','item','pedestal']);
 const map=new Map(),seen=new Set();let x=0,y=0,last=0;
 const pause=async()=>{await page.evaluate(async()=>{const end=performance.now()+320;while(performance.now()<end)await new Promise(requestAnimationFrame)});};
 const revisionSet=new Set();
 function next(cells){
   const adjacent=cells.map(t=>({...t,x:x+t.dx,y:y+t.dy,key:vector(x+t.dx,y+t.dy)}));
   for(const n of adjacent)map.set(n.key,n);
   const target=adjacent.find(n=>n.shown==='stairs'&&n.key!=='0,0');
   if(target)return target;
   const figure=adjacent.find(n=>n.shown==='figure');
   if(figure)return figure;
   const preferred=adjacent.filter(n=>open.has(n.shown));
   const frontier=preferred.filter(n=>!seen.has(n.key));
   const rank=t=>{let score=t.shown==='door'?50:0;for(let r=t.y-1;r<=t.y+1;r++)for(let c=t.x-1;c<=t.x+1;c++){const key=vector(c,r);if(!map.has(key))score+=2;if(seen.has(key))score--;}return score;};
   if(frontier.length)return frontier.sort((a,b)=>rank(b)-rank(a))[0];
   const todos=preferred.map(n=>({...n,first:n}));const visited=new Set([vector(x,y)]);
   for(const n of todos){if(visited.has(n.key))continue;visited.add(n.key);if(!seen.has(n.key))return n.first;for(let r=n.y-1;r<=n.y+1;r++)for(let c=n.x-1;c<=n.x+1;c++){const key=vector(c,r),m=map.get(key);if(!visited.has(key)&&m&&(open.has(m.shown)||m.shown==='stairs'))todos.push({...m,first:n.first});}}
 }
 for(let steps=0;steps<160;steps++){
   await pause();let r=await execute('observe');
   for(let pass=0;pass<20 && r?.state==='ready'&&!r.screen&&!r.nearby?.length;pass++){
     // 仅等遮挡动画消失；此期间不写。上一步已经核对过回执，不复用任何未下达的计划。
     await pause();r=await execute('observe');
   }
   if(r.state!=='ready'||r.screen||!r.nearby?.length) {console.log('no stable field',r.state,r.screen,steps);break;}
   if(last!==r.revision) {console.log('take new observation; no pending plan',steps);last=r.revision;}
   seen.add(vector(x,y));if(steps===0)map.set('0,0',{x:0,y:0,key:'0,0',shown:'stairs'});
   const n=next(r.nearby);if(!n){console.log('no visible route',steps);break;}
   const prev=r.revision,input={requestId:crypto.randomUUID(),revision:prev,dx:n.dx,dy:n.dy};
   const result=await execute('tap_neighbor',input).catch(e=>({status:'unknown'}));
   if(n.shown==='stairs'&&result?.status!=='settled'){
     console.log('reached visible stairs after steps',steps+1,result?.status);
     await page.locator('.pd-depth').filter({hasText:'2'}).first().waitFor({timeout:12000});
     await waitTools(9); const fresh=await execute('observe');assert.equal(fresh.state,'ready');assert.notEqual(fresh.revision,prev);
     const expired=await page.evaluate(async old=>{try{return await document.modelContext.executeTool(old,{revision:'old',requestId:'old'})===null?'null':'unexpected'}catch(e){return e.name}},old);console.log('previous-floor reference',expired);assert.notEqual(expired,'unexpected');
     const stale=await execute('wait_once',{revision:prev,requestId:crypto.randomUUID()});assert.equal(stale.status,'stale');await shot('floor2');console.log('actual second floor + permission retained + previous revision refused');return;
   }
   if(!result||result.status!=='settled'){console.log('uncertain action; stop',n.shown,result?.status,steps);break;}
   assert.equal(result.requestId,input.requestId);assert.notEqual(result.revision,prev);assert.ok(!revisionSet.has(result.revision));revisionSet.add(prev);
   const after=await execute('observe');
   if(after.state!=='ready'||after.screen||after.revision!==result.revision){console.log('receipt mismatch; stop',steps);break;}
   if(n.shown!=='figure'){x+=n.dx;y+=n.dy;}
   last=after.revision;if(steps%20===0)console.log('fresh verified decisions',steps+1);
 }
 throw new Error('did not find next floor within the safe budget');
}
