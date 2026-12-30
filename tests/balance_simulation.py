import subprocess,time
from playwright.sync_api import sync_playwright
b=subprocess.Popen(['node','broker.js']);time.sleep(2)
JS='''(game)=>{cur=game;S=null;startHost();push=()=>{};draw=()=>{};Object.keys(sfx).forEach(k=>sfx[k]=()=>{});save=()=>{};
const g=XG[game],n=8,K=700;let chg=0,late=0,lastHalf=0,best=0,ld1=0,gap=0;const strat={},sw={};
const S0=S;for(let k=0;k<K;k++){S={...S0,xi:1,qi:0,phase:'chest',r:{},teams:S0.teams.slice(0,8).map(t=>({...t,g:0,s:undefined,u:undefined,w:undefined,an:false,down:false,dark:false,boost:false}))};S.teams.forEach(g.init);g.start?.();
 const sk=S.teams.map(()=>.35+Math.random()*.5);const pref=S.teams.map((_,i)=>i<4?null:i);let L=[],r8,fixed={};
 for(let q=0;q<Q.length;q++){S.qi=q;S.counts={};S.teams.forEach((t,i)=>{let c=0;for(let z=0;z<10;z++)c+=Math.random()<sk[i]+(Math.random()-.5)*.5?1:0;S.counts[i]=Math.min(10,c)});S.phase='chest';makeX();
  S.teams.forEach((t,i)=>{let z=0;while(S.ch[i].st==='pick'&&z++<4){const o=xOpts(i);let v;if(S.ch[i].path.length===0){const f=i>=4&&i<7?g.S?.[i-4]:null;v=f&&o.find(x=>x.v===f)?f:o[rnd(0,o.length-1)].v}else v=game==='clash'?o[rnd(0,2)].v:(Math.random()<.5?o.slice().sort((a,b)=>val(S.teams[b.v])-val(S.teams[a.v]))[0].v:o[rnd(0,o.length-1)].v);xChoose(i,v)}});
  S.ev=[];g.resolve();if(g.worth)S.teams.forEach(t=>t.w=g.worth(t));L.push(rank()[0]);if(q===7)r8=rank()}
 const w=rank()[0];for(let i=1;i<L.length;i++)chg+=L[i]!==L[i-1];if(r8.indexOf(w)>=4)lastHalf++;if(r8[0]!==w)late++;if(L[10]!==w)ld1++;const so=sk.map((x,i)=>i).sort((a,b)=>sk[b]-sk[a]);if(so.slice(0,4).includes(w))best++;sw[w]=(sw[w]||0)+1}
return {game,leadChanges:(chg/K).toFixed(1),leaderAfterQ8Loses:Math.round(late/K*100)+'%',winnerFromBottomHalfAtQ8:Math.round(lastHalf/K*100)+'%',lastQuestionFlip:Math.round(ld1/K*100)+'%',winnerInTopHalfKnowledge:Math.round(best/K*100)+'%',winsByStrategy:(g.S||[]).map((s,i)=>s+':'+Math.round((sw[4+i]||0)/K*100)+'%').join(' ')+' random avg:'+Math.round(((sw[0]||0)+(sw[1]||0)+(sw[2]||0)+(sw[3]||0)+(sw[7]||0))/5/K*100)+'%'}}'''
ST={'walls':"['b','h','g']",'rush':"['car','loc','man']",'storm':"['s','j','t']",'den':"['r','a','p']",'years':"['k','s','p']",'clash':"['f','j','h']"}
try:
 with sync_playwright() as p:
  br=p.chromium.launch()
  for G,s in ST.items():
   h=br.new_page();h.goto('http://localhost:8080/');h.evaluate(f'XG.{G}.S={s}');print(h.evaluate(JS,G));h.close()
finally:b.kill()
