import subprocess,time
from playwright.sync_api import sync_playwright
b=subprocess.Popen(['node','broker.js']);time.sleep(2)
JS='''(game)=>{cur=game;setup.n=8;S=null;startHost();push=()=>{if(XX().worth)S.teams.forEach(t=>t.w=XX().worth(t))};draw=()=>{};Object.keys(sfx).forEach(k=>sfx[k]=()=>{});save=()=>{};
const g=XG[game],K=600,n=8,S0=S,QN=nMain();const ST=g.S||[];let tot=0,top=0,top3=0,chg=0,late=0,low=0,diff=0,sink=0,cor=0;const sw={};
const play=(plan)=>{S={...S0,xi:1,qi:0,phase:'chest',r:{},teams:S0.teams.map(t=>({...t,g:0,s:undefined,u:undefined,w:undefined,it:undefined,lc:undefined,ang:false,gd:false,down:false,dark:false,boost:false,ok:0,rn:0}))};S.teams.forEach(g.init);g.start?.();const L=[];let r8;
 for(let q=0;q<QN;q++){S.qi=q;S.counts={...plan.c[q]};S.teams.forEach((t,i)=>{t.ok+=S.counts[i]/10;t.rn++});S.phase='chest';makeX();S.teams.forEach((t,i)=>{let z=0;while(S.ch[i].st==='pick'&&z<4){const o=xOpts(i),u=plan.u[q][i][z];let v;if(z===0){const f=ST[i-(n-ST.length)];v=f&&o.find(x=>x.v===f)?f:o[Math.floor(u*o.length)].v}else if(o[0].v===10)v=o[Math.floor(u*3)].v;else v=u<.5?o.slice().sort((a,b)=>val(S.teams[b.v])-val(S.teams[a.v]))[0].v:o[Math.floor((u-.5)*2*o.length)].v;xChoose(i,v,undefined,plan.m[q][i]);z++}});S.ev=[];g.resolve();if(g.worth)S.teams.forEach(t=>t.w=g.worth(t));if(S.r.over&&S.ev.some(e=>e.e==='🚢💥'))sink++;L.push(rank()[0]);if(q===Math.floor(QN*.66)-1)r8=rank()}
 return {f:S.teams.map(val).join(),r:rank(),L,r8}};
for(let k=0;k<K;k++){const sk=Array.from({length:n},()=>.3+Math.random()*.55),aimS=sk.map(()=>55+Math.random()*25);const plan={c:[],u:[],m:[]};for(let q=0;q<QN;q++){const hard=1-.35*q/QN;plan.c.push(Object.fromEntries(sk.map((s,i)=>{let c=0;for(let z=0;z<10;z++)c+=Math.random()<Math.min(.97,s*hard+.1+(Math.random()-.5)*.2);return[i,c]})));plan.u.push(sk.map(()=>[Math.random(),Math.random(),Math.random()]));plan.m.push(aimS.map(a=>Math.max(0,Math.min(100,a+(Math.random()-.5)*40))))}
 const a=play(plan),b2=play(plan);if(a.f!==b2.f)diff++;const okk=S.teams.map(t=>t.ok),by=okk.map((_,i)=>i).sort((x,y)=>okk[y]-okk[x]);const w=a.r[0];if(by[0]===w)top++;if(by.slice(0,4).includes(w))top3++;for(let i=1;i<a.L.length;i++)chg+=a.L[i]!==a.L[i-1];if(a.r8[0]!==w)late++;if(a.r8.indexOf(w)>=4)low++;let d2=0;a.r.forEach((i,p)=>{d2+=(p-by.indexOf(i))**2});cor+=1-6*d2/(n*(n*n-1));sw[w]=(sw[w]||0)+1}
const pc=x=>Math.round(x/K*100)+'%';return `${game}: replay differs ${diff}/${K} | winner from top half of knowledge ${pc(top3)} | best team wins ${pc(top)} | rank correlation ${(cor/K).toFixed(2)} | lead changes ${(chg/K).toFixed(1)} | leader at 2/3 loses ${pc(late)}, winner from bottom half ${pc(low)} | always: ${ST.map((s,i)=>s+' '+pc(sw[n-ST.length+i]||0)).join(', ')} others avg ${Math.round([...Array(n-ST.length).keys()].reduce((a,i)=>a+(sw[i]||0),0)/(n-ST.length)/K*100)}%`}'''
ST={'promised':"['k','m','o','r']",'walls':"['b','h','g']",'rush':"['car','man','fro']",'storm':"['s','j','b']",'den':"['d0','d4','a']",'years':"['k','s','p']",'clash':"['r']"}
try:
 with sync_playwright() as p:
  br=p.chromium.launch()
  for G,s in ST.items():
   h=br.new_page();h.goto('http://localhost:8080/');h.evaluate(f'XG.{G}.S={s}');print(h.evaluate(JS,G),flush=True);h.close()
finally:b.kill()
