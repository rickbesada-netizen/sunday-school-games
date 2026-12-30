'use strict';
/* Six games on one engine. After each question every team secretly locks in a choice, then the big screen reveals what happened.
   Shared design rules: right answers give power, luck decides how it lands, attacks can be blocked,
   nobody is ever knocked out, and teams at the back get stronger choices. */
const T=()=>S.teams,R=()=>S.r,others=i=>T().map((_,j)=>j).filter(j=>j!==i);
const lateX=()=>S.qi>=Math.ceil(Q.length*2/3),lastQ=()=>S.qi>=Q.length-1;
const place=i=>rank().indexOf(i),back=i=>S.qi>0&&place(i)>=Math.ceil(T().length*2/3);
const pc=p=>Math.random()*100<p,pickN=(a,n)=>{a=a.slice();const o=[];while(a.length&&o.length<n)o.push(a.splice(rnd(0,a.length-1),1)[0]);return o};
const nm=i=>T()[i].e+' '+T()[i].n;
const ev=(e,txt,c='',ids=[],x)=>S.ev.push({e,txt,c,ids,v:T().map(t=>({...t})),r:JSON.parse(JSON.stringify(R()||{})),x});
const res=(i,txt)=>{S.ch[i].res=(S.ch[i].res?S.ch[i].res+' ':'')+txt};
const xt=(t,i,h,E,foot)=>`<div class="t xt ${E&&E.ids.includes(i)?'hot '+(E.c||''):''}" style="--c:${t.c}"><div class="n">${t.e} ${t.n}</div>${h}${foot(i)}</div>`;
const xgrid=h=>`<div class="teams xg" style="--cols:${cols()}">${h}</div>`;
const O=(v,e,l,s,x={})=>({v,e,l,s,...x});

const XG={
/* 1. Simultaneous attack, build or guard. */
walls:{title:'Nehemiah’s Walls',unit:'bricks',tag:'Battle',topic:'Nehemiah',qs:WALLS_QUESTIONS,blurb:'Build your wall, smash theirs or set a trap. Everyone chooses in secret.',
  art:()=>`<svg viewBox="0 0 200 150">${[0,1,2,3,4].map(y=>[0,1,2,3,4].map(x=>y===0&&(x===1||x===3)?'':`<rect x="${14+x*34+(y%2)*8}" y="${22+y*22}" width="31" height="19" rx="3" fill="${(x+y)%2?'#E08A4F':'#C96F3B'}"/>`).join('')).join('')}<circle cx="164" cy="28" r="15" fill="#C9D3E8"/><path d="M150 14l-16-8M148 28h-18" stroke="#FFC83D" stroke-width="5" stroke-linecap="round"/></svg>`,
  how:[['🔨','Build adds bricks to your wall. Safe and steady.'],['🪨','Catapult smashes a rival’s wall and you keep half the bricks.'],['🛡️','Guard blocks every hit and bounces it back. But you can’t guard twice in a row!']],
  init:t=>{t.g=60},
  deal(t,i,sh){let p=sh?Math.round((6+sh*14)*pw()):0;if(back(i))p=Math.round(p*1.5);if(t.down){p=Math.max(10,p)*2;t.down=false}
    const d=Math.round(p*1.6)*(lateX()?2:1),rest=t.gd&&p;t.gd=false;
    return{p,d,q:p?'Choose your move in secret':'Nobody got it right, so you can only guard',sub:(back(i)&&p?'You’re behind, so your power is boosted! ':'')+(rest?'Your guards need a rest this turn. ':'')+(lateX()?'Catapults do double damage now!':''),
    opts:[...(p?[O('b','🔨','Build',`+${p} bricks for sure`),O('h','🪨','Catapult',`Smash ${d} off a rival, keep half`,{next:'T',nq:'Smash whose wall?'})]:[]),...(rest?[]:[O('g','🛡️','Guard','Block every hit and take 8 bricks from each attacker')])]}},
  resolve(){const H=[];T().forEach((t,i)=>{const c=S.ch[i];if(c.path[0]==='b'){t.g+=c.p;H.push(i);res(i,`Built ${c.p} bricks.`)}if(c.path[0]==='g'){t.gd=true;res(i,'You stood guard.')}});
    ev('🔨',H.length?`${H.length===1?nm(H[0])+' builds':H.length+' teams build'} up their walls`:'Nobody built this time','good',H);
    pickN(others(-1),99).forEach(i=>{const c=S.ch[i],t=T()[i];if(c.path[0]!=='h')return;const j=Number(c.path[1]),o=T()[j];
      if(S.ch[j].path[0]==='g'){const x=Math.min(t.g,8);t.g-=x;o.g+=x;res(i,`The ${o.n} were guarding! You lost ${x}.`);res(j,`Blocked the ${t.n} and took ${x} bricks!`);ev('🛡️',`${nm(j)} blocked ${nm(i)}! ${x} bricks bounce back`,'blue',[j,i])}
      else{const x=Math.min(o.g,c.d),k=Math.round(x/2);o.g-=x;t.g+=k;res(i,`Smashed ${x} off the ${o.n}, kept ${k}.`);res(j,`The ${t.n} smashed ${x} bricks!`);ev('💥',`${nm(i)} smash ${x} bricks off ${nm(j)}`,'bad',[j]);
        if(o.g<=0&&!o.down){o.down=true;res(j,'Your wall fell! Next turn you get DOUBLE power.');ev('🔥',`${nm(j)}’s wall has fallen! Double power next turn`,'gold',[j])}}})},
  arena:(v,E,f)=>xgrid(v.map((t,i)=>xt(t,i,`<div class="wall"><i style="height:${Math.min(100,t.g/1.6)}%"></i><b>${t.g}</b></div>`,E,f)).join('')),
  won:['The walls stand!','Every team kept building, even after the hits. Whose wall is the biggest?']},

/* 2. Item race. Better items the further back you are. */
rush:{title:'Exodus Rush',unit:'steps',tag:'Race',topic:'Moses and the ten plagues',qs:RUSH_QUESTIONS,blurb:'Race out of Egypt, throwing plagues at each other. The further behind you are, the wilder your cards.',
  art:()=>`<svg viewBox="0 0 200 150"><path d="M0 150V60q30-26 62 0v90zM200 150V60q-30-26-62 0v90z" fill="#5BB8FF"/><path d="M62 150V74q-14 6-22 0v76zM138 150V74q14 6 22 0v76z" fill="#8FD0FF"/><path d="M62 150l24-70h28l24 70z" fill="#E8C98A"/><path d="M100 14q22 26 8 48-2-12-8-16-6 6-8 16-16-22 8-48z" fill="#FFC83D"/><path d="M100 36q9 12 3 24h-7q-5-12 4-24z" fill="#FF6B5E"/></svg>`,
  how:[['✅','More right answers means more steps and more cards to choose from.'],['🐸','Play one card: speed up, slow a rival, or hide behind a shield.'],['🌊','At the back? You get the Red Sea, hail and the pillar of fire. Nobody’s lead is safe!']],
  init:t=>{t.g=0},
  cards:{car:['🐎','Chariot','Move 8 more steps'],man:['🎲','Manna Gamble','Move 0 to 16 more steps'],pas:['🛡️','Passover Shield','Safe from every plague, plus 4 steps'],fro:['🐸','Frogs','Push a rival back 8',1],loc:['🦗','Locusts','Steal 6 steps from a rival',1],dar:['🌑','Darkness','A rival moves half as far next turn',1],hai:['🌨️','Hail','Every team ahead of you goes back 5'],fir:['🔥','Pillar of Fire','Move 15 more steps'],sea:['🌊','Red Sea','Swap places with the team just ahead of you']},
  deal(t,i,sh){let m=Math.round(sh*10*pw());if(t.dark){m=Math.round(m/2);t.dark=false}if(!m)return{m,k0:'Stuck in the mud this turn!'};
    const p=place(i),n=T().length,first=S.qi>0&&p===0;const deck=S.qi===0?['car','man','fro','pas','loc']:first?['car','man','pas','dar']:back(i)?['fir','sea','hai','loc','fir']:['car','man','fro','loc','dar','pas','hai'];
    return{m,q:'Pick one card to play',sub:`You move ${m} steps.`+(back(i)?' You’re behind, so you get the strongest cards!':''),opts:[...new Set(pickN(deck,sh>=.5?3:2))].map(k=>{const c=XG.rush.cards[k];return O(k,c[0],c[1],c[2],c[3]?{next:'T',nq:`${c[1]}: who gets it?`}:{})})}},
  resolve(){const C=S.ch,P=i=>C[i].path?.[0],safe=j=>P(j)==='pas';T().forEach((t,i)=>{t.g+=C[i].m||0;if(C[i].m)res(i,`Moved ${C[i].m}.`)});ev('👣','Everyone marches forward!','good',others(-1).filter(i=>C[i].m));
    T().forEach((t,i)=>{const k=P(i);let x=0,e='';if(k==='car'){x=8;e='🐎'}if(k==='fir'){x=15;e='🔥'}if(k==='man'){x=rnd(0,16);e='🎲'}if(k==='pas'){x=4;e='🛡️'}if(e){t.g+=x;res(i,`${XG.rush.cards[k][1]}: +${x}.`);ev(e,`${nm(i)} ${k==='pas'?'raise the Passover shield':'play '+XG.rush.cards[k][1]}: +${x} steps`,'good',[i])}});
    pickN(others(-1),99).forEach(i=>{const k=P(i),t=T()[i],j=Number(C[i].path?.[1]),o=T()[j];
      if(k==='hai'){const a=others(i).filter(q=>T()[q].g>t.g&&!safe(q));a.forEach(q=>{T()[q].g=Math.max(0,T()[q].g-5);res(q,`Hail from the ${t.n}: −5.`)});res(i,`Your hail hit ${a.length} teams.`);return ev('🌨️',`${nm(i)} call down hail on ${a.length} ${a.length===1?'team':'teams'} ahead!`,'bad',a)}
      if(!['fro','loc','dar'].includes(k))return;const N=XG.rush.cards[k];
      if(safe(j)){res(i,`The ${o.n} were shielded!`);res(j,`Your shield stopped the ${t.n}.`);return ev('🛡️',`${nm(j)} are shielded from ${nm(i)}’s ${N[1]}!`,'blue',[j])}
      if(k==='dar'){o.dark=true;res(j,`Darkness from the ${t.n}! Half speed next turn.`);res(i,`Darkness falls on the ${o.n}.`);return ev('🌑',`${nm(i)} send darkness on ${nm(j)}`,'bad',[j])}
      const x=Math.min(o.g,k==='fro'?8:6);o.g-=x;if(k==='loc')t.g+=x;res(j,`${N[1]} from the ${t.n}: −${x}.`);res(i,`${N[1]} hit the ${o.n}: ${k==='loc'?'stole':'pushed back'} ${x}.`);ev(N[0],`${nm(i)} send ${N[1].toLowerCase()} to ${nm(j)}: −${x}`,'bad',[j])});
    T().forEach((t,i)=>{if(P(i)!=='sea')return;const a=others(i).filter(q=>T()[q].g>t.g).sort((x,y)=>T()[x].g-T()[y].g)[0];if(a===undefined){t.g+=6;res(i,'Nobody ahead, so +6.');return ev('🌊',`${nm(i)} cross the sea: +6`,'good',[i])}
      if(safe(a)){res(i,`The ${T()[a].n} were shielded!`);return ev('🛡️',`${nm(a)} are shielded from the Red Sea!`,'blue',[a])}[t.g,T()[a].g]=[T()[a].g,t.g];res(i,`Swapped places with the ${T()[a].n}!`);res(a,`The ${t.n} swapped places with you!`);ev('🌊',`${nm(i)} part the sea and swap with ${nm(a)}!`,'gold',[i,a])})},
  arena(v,E,f){const mx=Math.max(40,...v.map(t=>t.g))*1.04;return `<div class="lanes">${v.map((t,i)=>`<div class="rl ${E&&E.ids.includes(i)?'hot '+E.c:''}" style="--c:${t.c}"><b>${t.n}</b><div class="rt"><i style="left:${t.g/mx*94}%">${t.e}${t.dark?'<small>🌑</small>':''}</i><s>🏕️</s></div><b class="gold">${t.g}</b><span class="rf">${f(i)}</span></div>`).join('')}</div>`},
  won:['Out of Egypt!','What a race. Who made it the furthest?']},

/* 3. Shared push-your-luck: bank it or lose it. */
storm:{title:'Jonah’s Storm',unit:'fish',tag:'Push your luck',topic:'Jonah',qs:STORM_QUESTIONS,blurb:'Your catch grows the longer you stay aboard, but if the ship sinks you lose everything you haven’t banked.',
  art:()=>`<svg viewBox="0 0 200 150"><path d="M118 4l-22 34h16l-12 30 34-42h-18l14-22z" fill="#FFC83D"/><path d="M48 92h104l-16 32H66z" fill="#B0713F"/><path d="M92 40v52H58z" fill="#fff"/><path d="M98 48v44h34z" fill="#D9D0F5"/><path d="M0 122q17-16 34 0t34 0 34 0 34 0 34 0 34 0v30H0z" fill="#5BB8FF"/></svg>`,
  how:[['🐟','Right answers catch fish, but they’re only safe once you jump ashore.'],['⚡','Every turn a sea card flips. Two of the same danger and the ship SINKS!'],['🪝','Feeling sneaky? Grab part of a rival’s catch, but you have to stay aboard.']],
  init:t=>{t.g=0;t.u=0;t.on=true},
  start(){S.r={n:1,cards:[],deck:XG.storm.deck(),leg:1}},
  deck:()=>pickN(['w','w','w','w','l','l','l','l','k','k','k','k','c','c','c','c','c'],99),
  C:{w:['🌊','Giant wave'],l:['⚡','Lightning'],k:['🌪️','Whirlwind'],c:['☀️','Calm sea']},
  before(){if(!R()||!R().deck)XG.storm.start();const r=R();if(r.over){S.r={n:r.n+1,cards:[],deck:XG.storm.deck(),leg:1};T().forEach(t=>{t.on=true;t.u=0})}},
  deal(t,i,sh){const r=R();if(!t.on){const x=Math.round(sh*10*pw());t.g+=x;return{k0:`Safe ashore. Fished ${x} from the beach.`}}
    const x=Math.round(sh*20*pw()*(1+.5*(r.leg-1))*(back(i)?1.4:1));t.u+=x;const rv=others(i).filter(j=>T()[j].on);
    const dang=new Set(r.cards.filter(c=>c!=='c')).size;
    return{x,q:lastQ()?'Last trip! Stay or jump?':'Stay or jump?',sub:`You caught ${x}. You have ${t.u} fish on board, not safe yet. ${dang?`${dang} ${dang===1?'danger is':'dangers are'} out there.`:'No dangers yet, so this turn is safe.'}`,
    opts:[O('s','⛵','Stay aboard','Keep fishing for more'),O('j','🏝️','Jump ashore',`Bank ${t.u} fish now`),...(rv.length?[O('t','🪝','Grab and stay','Take 30% of a rival’s catch',{next:'A',nq:'Grab from who?'})]:[])]}},
  targets:i=>others(i).filter(j=>T()[j].on),
  resolve(){const r=R(),C=S.ch,P=i=>C[i].path?.[0];const jm=[];T().forEach((t,i)=>{if(P(i)==='j'){jm.push(i);t.g+=t.u;res(i,`Banked ${t.u} fish!`);t.u=0;t.on=false}});
    if(jm.length)ev('🏝️',`${jm.map(nm).join(', ')} ${jm.length===1?'jumps':'jump'} ashore and ${jm.length===1?'banks':'bank'} the catch`,'good',jm);
    T().forEach((t,i)=>{if(P(i)!=='t')return;const j=Number(C[i].path[1]),o=T()[j];if(!o.on){res(i,`The ${o.n} already jumped!`);return ev('💨',`${nm(i)} grab at ${nm(j)}, but they already jumped!`,'blue',[i])}const x=Math.round(o.u*.3);o.u-=x;t.u+=x;res(i,`Grabbed ${x} fish from the ${o.n}.`);res(j,`The ${t.n} grabbed ${x} of your fish!`);ev('🪝',`${nm(i)} grab ${x} fish from ${nm(j)}`,'bad',[j])});
    const ab=others(-1).filter(i=>T()[i].on);
    if(!ab.length){r.over=true;return ev('⚓','Everyone is ashore. A new ship sets sail next turn!','blue',[])}
    if(!r.deck.length)r.deck=XG.storm.deck();const c=r.deck.pop(),bad=c!=='c'&&r.cards.includes(c);r.cards.push(c);r.leg++;const K=XG.storm.C[c];
    if(bad){r.over=true;ab.forEach(i=>{const t=T()[i];res(i,t.u?`The ship sank! Lost ${t.u} fish.`:'The ship sank!');t.u=0;t.on=false});return ev('🚢💥',`A second ${K[1].toLowerCase()}! THE SHIP SINKS! ${ab.length} ${ab.length===1?'team loses its':'teams lose their'} catch`,'bad',ab)}
    if(c==='c'){const x=12+4*r.leg;ab.forEach(i=>{T()[i].u+=x;res(i,`Calm sea: +${x} fish.`)});ev('☀️',`Calm sea! Everyone aboard hauls in ${x} more`,'good',ab)}else{ab.forEach(i=>res(i,`${K[1]}! The ship is still afloat.`));ev(K[0],`${K[1]}! One more of these and the ship sinks`,'gold',ab)}
    if(lastQ()){ab.forEach(i=>{const t=T()[i];t.g+=t.u;res(i,`Reached port with ${t.u} fish!`);t.u=0});ev('⚓','The ship makes it to port! Everyone aboard banks their catch','good',ab)}},
  arena(v,E,f,r){return `<div class="sea"><b>Voyage ${r.n||1}</b>${(r.cards||[]).map(c=>`<span class="sc ${c==='c'?'ok':''}">${XG.storm.C[c][0]}</span>`).join('')||'<span class="soft">No sea cards yet</span>'}</div>`+xgrid(v.map((t,i)=>xt(t,i,`<div class="v">${t.g}<small> banked</small></div><div class="r ${t.on?'gold':'soft'}">${t.on?`⛵ ${t.u} at risk`:'🏝️ Ashore'}</div>`,E,f)).join(''))},
  won:['Safe on dry land!','God’s mercy reached everyone. Which crew brought home the most fish?']},

/* 4. Rising danger. Everyone draws, protection is limited, and you can send your lion to someone else. */
den:{title:'The Lions’ Den',unit:'gold',tag:'Survival',topic:'Daniel',qs:DEN_QUESTIONS,blurb:'The danger grows every round. Take an angel, triple your gold, or send your lion to someone else.',
  art:()=>`<svg viewBox="0 0 200 150"><g fill="#C97A2B"><circle cx="100" cy="76" r="60"/></g><circle cx="58" cy="34" r="14" fill="#E9A64B"/><circle cx="142" cy="34" r="14" fill="#E9A64B"/><circle cx="100" cy="78" r="42" fill="#FFC86B"/><circle cx="84" cy="70" r="6" fill="#1D1440"/><circle cx="116" cy="70" r="6" fill="#1D1440"/><path d="M90 86h20l-10 11z" fill="#8a4b22"/><path d="M80 100q20 18 40 0" stroke="#8a4b22" stroke-width="5" fill="none"/><path d="M86 104l4 9 4-7zM106 106l4 7 4-9z" fill="#fff"/></svg>`,
  how:[['🦁','Every round, each team might meet a lion. A lion takes HALF your gold!'],['😇','Choose an angel to protect you, or risk it to earn triple.'],['👉','Or point your lion at a rival. The gold you lose is shared by the teams that survive.']],
  init:t=>{t.g=60},
  start(){S.r={d:15}},before(){S.r={d:Math.min(60,15+Math.round(45*S.qi/Math.max(1,Q.length-1)))}},
  deal(t,i,sh){const b=Math.round(pw()*(sh*50+(back(i)&&sh?20:0))*(lateX()?1.5:1));
    return{b,q:'Get ready to enter the den',sub:`Lion danger: ${R().d}%. You earned ${b} gold if you survive.`+(t.an?' You already have an angel.':''),
    opts:[O('r','👑','Risk it',`Earn TRIPLE: ${b*3}, if no lion comes`),...(t.an?[]:[O('a','😇','Call an angel',`Earn half: ${Math.round(b/2)}. The angel stays until a lion comes`)]),O('p','👉','Point the lion',`Earn ${b}. If a lion comes, it goes to a rival`,{next:'T',nq:'Point your lion at who?'})]}},
  resolve(){const C=S.ch,P=i=>C[i].path[0],hit=[];T().forEach((t,i)=>{if(P(i)==='a'){t.an=true;res(i,'An angel is with you.')}});
    const an=others(-1).filter(i=>P(i)==='a');if(an.length)ev('😇',`${an.map(nm).join(', ')} ${an.length===1?'calls':'call'} an angel`,'blue',an);
    const L=others(-1).filter(()=>pc(R().d)),strike=[];L.forEach(i=>{if(P(i)==='p'){const j=Number(C[i].path[1]);res(i,`A lion came, and you sent it to the ${T()[j].n}!`);res(j,`The ${T()[i].n} sent you a lion.`);strike.push([j,i])}else strike.push([i,-1])});
    let pot=0;strike.forEach(([j,by])=>{const t=T()[j],w=by>=0?`${nm(by)} send a lion to ${nm(j)}`:`A lion finds ${nm(j)}`;if(t.an){t.an=false;res(j,'Your angel shut the lion’s mouth!');return ev('😇',`${w}, but an angel shuts its mouth!`,'blue',[j])}
      if(hit.includes(j))return;hit.push(j);const x=Math.floor(t.g/2);t.g-=x;pot+=x;res(j,`The lion took ${x} gold!`);ev('🦁',`${w}! They lose ${x} gold`,'bad',[j])});
    const ok=others(-1).filter(i=>!hit.includes(i));ok.forEach(i=>{const x=Math.round(C[i].b*(P(i)==='r'?3:P(i)==='a'?.5:1));T()[i].g+=x;res(i,`Survived! +${x}.`)});if(ok.length)ev('🎉',`${ok.length===T().length?'Everyone survives':ok.length+' teams survive'} and collect${ok.length===1?'s':''} their gold`,'good',ok);
    if(pot&&ok.length){const s=Math.floor(pot/ok.length);ok.forEach(i=>{T()[i].g+=s;res(i,`Shared the lost gold: +${s}.`)});ev('💰',`The lost gold is shared: +${s} each for the survivors`,'gold',ok)}},
  arena:(v,E,f,r)=>`<div class="sea"><b>Lion danger</b><div class="dm"><i style="width:${r.d||15}%"></i></div><b class="big" style="color:var(--red)">${r.d||15}%</b></div>`+xgrid(v.map((t,i)=>xt(t,i,`<div class="v gold">${t.g}</div><div class="r">${t.an?'😇 Protected':'&nbsp;'}</div>`,E,f)).join('')),
  won:['Safe until morning!','God’s angel shut the lions’ mouths. Which team came out with the most?']},

/* 5. Boom and bust. Famine forces debts, and debts can bankrupt you. */
years:{title:'Seven Years',unit:'coins',tag:'Boom or bust',topic:'Joseph in Egypt',qs:YEARS_QUESTIONS,blurb:'Sell, store or plant your grain. When famine hits, hungry teams pay the ones who saved, or go broke.',
  art:()=>`<svg viewBox="0 0 200 150"><g stroke="#FFC83D" stroke-width="5" stroke-linecap="round" fill="#FFC83D">${[60,100,140].map((x,k)=>`<path d="M${x} 142V46"/>${[0,1,2,3].map(y=>`<ellipse cx="${x-11}" cy="${46+y*17}" rx="6" ry="11" transform="rotate(-35 ${x-11} ${46+y*17})" stroke="none"/><ellipse cx="${x+11}" cy="${46+y*17}" rx="6" ry="11" transform="rotate(35 ${x+11} ${46+y*17})" stroke="none"/>`).join('')}<ellipse cx="${x}" cy="30" rx="6" ry="12" stroke="none"/>`).join('')}</g><path d="M42 98h116l-10 48H52z" fill="#B0713F"/><path d="M42 98h116l-3 14H45z" fill="#8a5a33"/></svg>`,
  how:[['🌾','Right answers grow grain. Sell it for coins, store it, or plant it to triple it.'],['🐄','Count the cows! More thin cows means famine is more likely.'],['💸','In a famine every team needs 8 grain. Run short and you pay your rivals. Can’t pay? You’re broke!']],
  init:t=>{t.g=60;t.s=8},
  start(){XG.years.before()},before(){S.r={f:lastQ()?3:rnd(2,5),p:rnd(5,11)}},
  worth:t=>t.g+t.s*5,
  deal(t,i,sh){const h=Math.round(sh*12*pw())+(back(i)&&sh?4:0);t.s+=h;const r=R();
    return{h,q:'What will you do with your grain?',sub:`You harvested ${h}. You have ${t.s} grain and ${t.g} coins. Chance of famine: ${7-r.f} in 7.`,
    opts:[O('k','🏚️','Store it',`Safe from famine, but mice eat a fifth. Keep ${Math.ceil(t.s*.8)}`),...(t.s>8?[O('s','💰','Sell most',`Get ${(t.s-8)*r.p} coins at ${r.p} each. Keep 8 to eat`)]:[]),O('p','🌱','Plant it all',`Good year: ${t.s*3} grain. Famine: it all dies`)]}},
  resolve(){const C=S.ch,P=i=>C[i].path[0],r=R();const sl=[],pl=[];T().forEach((t,i)=>{if(P(i)==='s'){const x=(t.s-8)*r.p;t.g+=x;res(i,`Sold ${t.s-8} grain for ${x}.`);t.s=8;sl.push(i)}if(P(i)==='p')pl.push(i);if(P(i)==='k'){t.s=Math.ceil(t.s*.8);res(i,`Stored ${t.s} grain.`)}});
    if(sl.length)ev('💰',`${sl.map(nm).join(', ')} sold their spare grain at ${r.p} coins each`,'gold',sl);if(pl.length)ev('🌱',`${pl.map(nm).join(', ')} planted everything and ${pl.length===1?'hopes':'hope'} for rain…`,'blue',pl);
    const good=rnd(1,7)<=r.f;r.y=good?'g':'b';
    if(good){ev('🐄',`A YEAR OF PLENTY!`,'good',others(-1));pl.forEach(i=>{const t=T()[i];t.s*=3;res(i,`Your crop tripled to ${t.s} grain!`)});if(pl.length)ev('🌾',`${pl.map(nm).join(', ')}: crops tripled!`,'good',pl);return}
    ev('💀🐄','FAMINE! Every team needs 8 grain','bad',others(-1));if(pl.length){pl.forEach(i=>{T()[i].s=0;res(i,'Your crop died.')});ev('🥀',`${pl.map(nm).join(', ')}: the crop died!`,'bad',pl)}
    const need={};T().forEach((t,i)=>{const e=Math.min(8,t.s);t.s-=e;need[i]=8-e;if(!need[i])res(i,'You had enough to eat.')});
    others(-1).filter(i=>need[i]).sort((a,b)=>T()[b].g-T()[a].g).forEach(i=>{const t=T()[i],sell=others(i).filter(j=>!need[j]).sort((a,b)=>T()[b].s-T()[a].s)[0],cost=need[i]*8;const w=sell===undefined?'Pharaoh':nm(sell);
      if(t.g>=cost){t.g-=cost;if(sell!==undefined){T()[sell].g+=cost;T()[sell].s=Math.max(0,T()[sell].s-Math.ceil(need[i]/2));res(sell,`The ${t.n} paid you ${cost}!`)}res(i,`Short of grain! Paid ${cost} to ${sell===undefined?'Pharaoh':'the '+T()[sell].n}.`);ev('💸',`${nm(i)} are hungry and pay ${cost} to ${w}`,'bad',[i])}
      else{const x=t.g;if(sell!==undefined){T()[sell].g+=x;res(sell,`The ${t.n} paid you ${x}.`)}t.g=50;t.s=12;res(i,`You went broke! Lost ${x} coins, but Joseph gives you a fresh start.`);ev('📉',`${nm(i)} go BROKE and pay ${w} all ${x}. Joseph gives them a fresh start`,'bad',[i])}})},
  arena:(v,E,f,r)=>`<div class="sea"><b>Pharaoh’s dream</b><span class="cows">${Array.from({length:7},(_,k)=>`<i class="${k<(r.f||3)?'':'thin'}">🐄</i>`).join('')}</span><span class="soft">${r.y?(r.y==='g'?'Year of plenty':'Famine'):`Famine chance ${7-(r.f||3)} in 7 · Grain sells for ${r.p||5}`}</span></div>`+xgrid(v.map((t,i)=>xt(t,i,`<div class="v gold">${t.g}<small> coins</small></div><div class="r">🌾 ${t.s} grain</div>`,E,f)).join('')),
  won:['The famine is over!','Coins plus stored grain, added up. Who planned the wisest?']},

/* 6. Head-to-head duels. The stake is a share of the loser's gold, so small teams can topple big ones. */
clash:{title:'Gideon’s Clash',unit:'gold',tag:'Duels',topic:'Gideon and the Judges',qs:CLASH_QUESTIONS,blurb:'One against one. Pick torch, jar or trumpet, then decide how much to risk. A tiny team can topple a giant.',
  art:()=>`<svg viewBox="0 0 200 150"><path d="M42 142l14-76h12l-12 76z" fill="#8a5a33"/><path d="M62 10q24 30 8 56H52Q38 40 62 10z" fill="#FF6B5E"/><path d="M62 34q11 16 4 32h-9q-6-16 5-32z" fill="#FFC83D"/><path d="M90 78h34q14 26 0 62H90q-14-36 0-62z" fill="#C96F3B"/><rect x="92" y="66" width="30" height="14" rx="4" fill="#E08A4F"/><path d="M140 118l34-60 22 12-46 54z" fill="#FFC83D"/><circle cx="184" cy="62" r="15" fill="#F2A93B"/></svg>`,
  W:{f:['🔥','Torch','j'],j:['🏺','Jar','h'],h:['🎺','Trumpet','f']},
  how:[['🔥','Torch cracks Jar. Jar muffles Trumpet. Trumpet blows out Torch.'],['⚔️','Each round you face one rival. Choose your item, then how much to risk.'],['💥','The winner takes a share of the LOSER’S gold. Go all out against a giant and you could take half!']],
  init:t=>{t.g=100},
  start(){XG.clash.before()},before(){const n=T().length,r=rank();let p=[];if(S.qi%2){const h=Math.floor(n/2);const lo=pickN(r.slice(-h),99);r.slice(0,h).forEach((a,k)=>p.push([a,lo[k]]));if(n%2)p.push([r[h],-1])}else{const s=pickN(r,99);for(let k=0;k<n;k+=2)p.push([s[k],s[k+1]??-1])}S.r={p}},
  foe:i=>{const p=R().p.find(p=>p.includes(i));return p[0]===i?p[1]:p[0]},
  deal(t,i,sh){const b=Math.round(sh*40*pw());t.g+=b;const j=XG.clash.foe(i),o=T()[j],W=XG.clash.W;const st=[O(15,'🙂','Careful','15% of the loser’s gold'),O(30,'😤','Bold','30% of the loser’s gold'),O(50,'🤯','All out','HALF of the loser’s gold')];
    return{b,sh,q:j<0?'You face the Midianites!':`You face the ${o.n}!`,sub:`You earned ${b}. You have ${t.g} gold`+(j<0?'.':`, they have ${o.g}.`)+' A tie goes to the team with more right answers.',nq:'How much will you risk?',opts:['f','j','h'].map(k=>O(k,W[k][0],W[k][1],`Beats ${W[W[k][2]][1]}`,{next:'S'}))}},
  stakes:[O(15,'🙂','Careful','15% of the loser’s gold'),O(30,'😤','Bold','30% of the loser’s gold'),O(50,'🤯','All out','HALF of the loser’s gold')],
  resolve(){const C=S.ch,W=XG.clash.W;pickN(R().p,99).forEach(p=>{const[a,b]=p,x=C[a].path[0];if(b<0){const y=pickN(['f','j','h'],1)[0],w=W[x][2]===y,l=W[y][2]===x,t=T()[a],s=Number(C[a].path[1]);p.push(x,y,w?a:-1);const z=Math.round(t.g*s/100);if(w){t.g+=z;res(a,`${W[x][1]} beats ${W[y][1]}! Won ${z}.`)}else if(l){t.g-=z;res(a,`${W[y][1]} beats your ${W[x][1]}. Lost ${z}.`)}else res(a,'A draw!');return ev(W[x][0]+W[y][0],`${nm(a)} vs the Midianites: ${w?`win ${z}!`:l?`lose ${z}`:'a draw'}`,w?'good':l?'bad':'blue',[a])}
      const y=C[b].path[0],s=Math.max(Number(C[a].path[1]),Number(C[b].path[1]));let w;if(W[x][2]===y)w=a;else if(W[y][2]===x)w=b;else if(C[a].sh!==C[b].sh)w=C[a].sh>C[b].sh?a:b;else{p.push(x,y,-2);res(a,'A perfect draw!');res(b,'A perfect draw!');return ev('🤝',`${nm(a)} and ${nm(b)}: a perfect draw!`,'blue',[a,b])}
      const l=w===a?b:a,z=Math.round(T()[l].g*s/100),tie=x===y;T()[l].g-=z;T()[w].g+=z;p.push(x,y,w);const wi=W[w===a?x:y],li=W[w===a?y:x];res(w,tie?`Same item, but you had more right answers! Won ${z}.`:`${wi[1]} beats ${li[1]}! Took ${z} from the ${T()[l].n}.`);res(l,tie?`Same item, but the ${T()[w].n} had more right answers. Lost ${z}.`:`${wi[1]} beats your ${li[1]}. Lost ${z} to the ${T()[w].n}.`);
      ev(wi[0]+'⚔️'+li[0],`${nm(w)} ${tie?'win the tie against':'defeat'} ${nm(l)} and take ${z}${s===50?' — HALF their gold!':''}`,s===50?'gold':'good',[w])})},
  arena(v,E,f,r){const W=XG.clash.W;const side=(i,k,w)=>i<0?`<div class="cs"><b>⛺ Midianites</b><span class="it">${k?W[k][0]:'❔'}</span></div>`:`<div class="cs ${w===i?'win':''} ${E&&E.ids.includes(i)?'hot '+E.c:''}" style="--c:${v[i].c}"><b>${v[i].e} ${v[i].n}</b><span class="gold big">${v[i].g}</span><span class="it">${k?W[k][0]:'❔'}</span>${f(i)}</div>`;return `<div class="duels">${(r.p||[]).map(p=>`<div class="duel">${side(p[0],p[2],p[4])}<b class="vs">VS</b>${side(p[1],p[3],p[4])}</div>`).join('')}</div>`},
  won:['Victory at midnight!','Three hundred people, and God gave the victory. Which team shines brightest?']}
};
/* ---- engine ---- */
const XX=()=>XG[S.game];
const xNext=(i,o)=>!o?null:o.next==='T'?others(i).map(j=>O(j,T()[j].e,T()[j].n,`${val(T()[j])} ${XX().unit}`)):o.next==='A'?XG.storm.targets(i).map(j=>O(j,T()[j].e,T()[j].n,`${T()[j].u} at risk`)):o.next==='S'?XG.clash.stakes:null;
const xOpts=i=>{const c=S.ch[i];return c.path.length?xNext(i,c.opts.find(o=>String(o.v)===String(c.path[0]))):c.opts};
function makeX(){const g=XX();g.before?.();S.ch={};const sh=T().map((t,i)=>{const s=(S.counts[i]||0)/t.size,b=t.boost&&s?.25:0;t.boost=false;return Math.min(1,s+b)});
  // Work out every team's hand before anything changes, so order never matters.
  T().forEach((t,i)=>{const c=g.deal(t,i,sh[i]);S.ch[i]={k:1,path:[],st:c.opts?'pick':'done',res:'',...c}});S.ev=[]}
function xChoose(i,v,n){const c=S.ch[i];if(S.phase!=='chest'||!c||c.st!=='pick'||(n!==undefined&&Number(n)!==c.path.length))return;const o=xOpts(i).find(o=>String(o.v)===String(v));if(!o)return;const more=c.path.length===0&&o.next;c.path.push(o.v);if(!more)c.st='done';else c.nx=xOpts(i);sfx.tick();push()}
function xFill(){T().forEach((t,i)=>{let k=0;while(S.ch[i].st==='pick'&&k++<4){const o=xOpts(i);xChoose(i,o[S.ch[i].path.length&&S.game!=='clash'?rnd(0,o.length-1):0].v)}})}
let evn=0,evT;
function xReveal(){S.ev=[];XX().resolve();if(XX().worth)T().forEach(t=>{t.w=XX().worth(t)});S.phase='reveal';evn=-1;push();const f=()=>{if(S.phase!=='reveal')return;if(evn<S.ev.length-1){evn++;const e=S.ev[evn];({bad:sfx.hit1,good:sfx.coin,gold:sfx.right,blue:sfx.steal}[e.c]||sfx.tick)();draw();if(evn<S.ev.length-1)evT=setTimeout(f,1500)}};clearTimeout(evT);evT=setTimeout(f,350)}
function xDraw(p,fresh,M){const g=XX();if(p!=='chest'&&p!=='reveal')return;
  if(p==='reveal'&&evn>=S.ev.length)evn=S.ev.length-1;const E=p==='reveal'?S.ev[Math.max(0,evn)]:null;
  M(`<div class="ban" id="bn"></div><div class="arena" id="ar"></div>`);
  const foot=i=>{if(p==='reveal')return'';const c=S.ch[i];return c.st==='pick'?`<div class="row">${c.path.length?'':'<span class="soft wt">Choosing…</span>'}${xOpts(i).map(o=>`<button data-h="xc" data-i="${i}" data-v="${o.v}" title="${o.l}" aria-label="${T()[i].n}: ${o.l}">${o.e}</button>`).join('')}</div>`:`<div class="r lk">${c.opts?'🔒 Locked in':c.k0||''}</div>`};
  put('#bn',E?`<span class="be">${E.e}</span><span>${esc(E.txt)}</span>`:`<span>Choose in secret…</span>`);$('#bn').className='ban '+(E?E.c:'');
  // Before the first event shows, keep the scores from before the reveal hidden behind the suspense.
  put('#ar',g.arena(E?E.v:T(),E,foot,E?E.r:R()||{}))}
function xPhone(t,c,p,W){const g=XG[P.game];
  if(p==='chest'){if(!c.opts)return W('🏝️',esc(c.k0),'Watch the big screen!');
    if(c.st==='done')return W('🔒','Locked in!','Keep it secret! Watch the big screen. Take the phone back, teacher.');
    const two=c.path.length>0,first=two&&c.opts.find(o=>String(o.v)===String(c.path[0])),op=two?c.nx:c.opts;
    return put('#pm',pend?`<h2>Locking in…</h2>`:`${two?'':`<div class="soft">Pass the phone to a kid!</div>`}<h2>${esc(two?(first.nq||c.nq):c.q)}</h2>${!two&&c.sub?`<div class="soft">${esc(c.sub)}</div>`:''}${op.length>5?`<div class="pick">${op.map(o=>`<button data-p="xc" data-v="${esc(o.v)}" style="--c:${esc(P.teams[o.v]?.c||'#46338C')}">${esc(o.e)} ${esc(o.l)}<br><small class="gold">${esc(o.s)}</small></button>`).join('')}</div>`:op.map(o=>`<button data-p="xc" data-v="${esc(o.v)}" class="mvb"><span class="die">${esc(o.e)}</span><span><b>${esc(o.l)}</b><br><small>${esc(o.s)}</small></span></button>`).join('')}`)}
  if(p==='reveal')return W('👀','Watch the big screen!','Here it comes…');
  if(p==='score')return W('📣',esc(c.res||c.k0||'Get ready!'),`You’re number ${placeOf(P.teams,me.team)+1} of ${P.teams.length}.`);
  if(p==='won')return W('🏆',esc(g.won[0]),'Look at the big screen.')}
