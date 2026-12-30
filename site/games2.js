'use strict';
/* Seven games on one engine. After each question every team secretly locks in a choice, then the big screen reveals what happened.
   Rule for every game here: no dice and no random numbers. What happens comes only from right answers,
   the skill bar, and what the other teams chose. Nobody is ever knocked out. */
const T=()=>S.teams,R=()=>S.r,others=i=>T().map((_,j)=>j).filter(j=>j!==i),all=()=>others(-1);
const lateX=()=>S.qi>=Math.ceil(nMain()*2/3),lastQ=()=>S.qi>=Q.length-1;
const place=i=>rank().indexOf(i),back=i=>S.qi>0&&place(i)>=Math.ceil(T().length*2/3);
const nm=i=>T()[i].e+' '+T()[i].n,names=a=>a.map(nm).join(', ');
const ev=(e,txt,c='',ids=[])=>S.ev.push({e,txt,c,ids,v:T().map(t=>({...t})),r:JSON.parse(JSON.stringify(R()||{}))});
const res=(i,txt)=>{S.ch[i].res=(S.ch[i].res?S.ch[i].res+' ':'')+txt};
const P0=i=>S.ch[i].path?.[0],P1=i=>Number(S.ch[i].path?.[1]);
const who=v=>all().filter(i=>P0(i)===v);
// Teams that got more right act first.
const order=()=>all().sort((a,b)=>(S.ch[b].sh||0)-(S.ch[a].sh||0)||(T()[b].ok||0)-(T()[a].ok||0)||a-b);
const aimWord=m=>m>=90?'PERFECT aim! ':m>=70?'Great aim! ':m<30?'Way off! ':'';
const xt=(t,i,h,E,foot)=>`<div class="t xt ${E&&E.ids.includes(i)?'hot '+(E.c||''):''}" style="--c:${t.c}"><div class="n">${t.e} ${t.n}</div>${h}${foot(i)}</div>`;
const xgrid=h=>`<div class="teams xg" style="--cols:${cols()}">${h}</div>`;
const O=(v,e,l,s,x={})=>({v,e,l,s,...x});
const shown=(E,i)=>E&&P0(i)!==undefined;

const XG={
/* Treasure: big chests are shared, raids fail if two teams pick the same target. */
promised:{title:'Promised Land',unit:'gold',tag:'Treasure',topic:'David and Goliath',qs:DEFAULT_QUESTIONS,blurb:'Go for the big chest, but only if nobody else does. Then team up to beat Goliath.',
  art:()=>chest(3,true),
  how:[['👑','The King’s chest is worth the most. Two teams have to split it, and if three or more pick it, it jams and nobody gets anything!'],['🖐️','Raid a rival’s gold. If two teams raid the same rival, both get caught!'],['⚔️','At the end everyone fights Goliath together. Right answers win bonus gold.']],
  init:t=>{t.g=0},
  deal(t,i,sh){const b=Math.round(sh*60*pw()/5)*5*(dbl()?2:1);if(!b)return{sh,k0:'No chest this time'};const rich=T().some((o,j)=>j!==i&&o.g>0);
    return{sh,b,q:'Which chest will you open?',sub:`Your right answers are worth ${b}. Think about what the other teams will pick!`,opts:[O('k','👑','King’s chest',`${Math.round(b*2.5)} alone. Two teams split it. Three or more get nothing`),O('m','💰','Merchant’s chest',`${Math.round(b*1.6)} alone or for two. Three or more get nothing`),O('o','🪙','Your own chest',`${b} for sure`),...(rich?[O('r','🖐️','Raid a rival',`Take up to ${b}. Fails if another team raids them too`,{next:'T',nq:'Raid who?'})]:[])]}},
  resolve(){const own=who('o');own.forEach(i=>{T()[i].g+=S.ch[i].b;res(i,`Your own chest: +${S.ch[i].b}.`)});if(own.length)ev('🪙',`${names(own)}: safe with their own chest`,'good',own);
    [['m','💰','Merchant’s chest',1.6,1],['k','👑','King’s chest',2.5,2]].forEach(([v,e,l,x,sp])=>{const a=who(v);if(!a.length)return;if(a.length>2){a.forEach(i=>res(i,`${a.length} teams picked the ${l}, so it jammed! Nothing this time.`));return ev('🔒',`${a.length} teams on the ${l}! It JAMS: nothing for ${names(a)}`,'bad',a)}
      a.forEach(i=>{const z=Math.round(S.ch[i].b*x/(a.length===2?sp:1));T()[i].g+=z;res(i,a.length>1?`Two teams picked the ${l}. You got ${z}.`:`You had the ${l} all to yourself! +${z}.`)});ev(e,a.length>1?`${names(a)} both open the ${l}${sp>1?' and split it':''}`:`${nm(a[0])} had the ${l} all to themselves!`,a.length>1?'good':'gold',a)});
    const by={};who('r').forEach(i=>(by[P1(i)]=by[P1(i)]||[]).push(i));Object.entries(by).forEach(([j,a])=>{j=Number(j);const o=T()[j];if(a.length>1){a.forEach(i=>res(i,`${a.length} teams raided the ${o.n}, so you all got caught!`));res(j,'Your guards caught the raiders!');return ev('🚨',`${names(a)} all raided ${nm(j)} and got CAUGHT!`,'blue',a)}
      const i=a[0],x=Math.min(o.g,S.ch[i].b);o.g-=x;T()[i].g+=x;res(i,`Raided ${x} from the ${o.n}!`);res(j,`The ${T()[i].n} raided ${x}!`);ev('🖐️',`${nm(i)} raid ${x} gold from ${nm(j)}`,'bad',[j])})},
  arena:(v,E,f)=>xgrid(v.map((t,i)=>xt(t,i,`<div class="v gold">${t.g}</div>${shown(E,i)?`<div class="pk">${{k:'👑',m:'💰',o:'🪙',r:'🖐️'}[P0(i)]}</div>`:''}`,E,f)).join('')),
  won:['Goliath is defeated!','']},

/* Battle: secret choices plus the aiming bar. */
walls:{title:'Nehemiah’s Walls',unit:'bricks',tag:'Battle',topic:'Nehemiah',qs:WALLS_QUESTIONS,blurb:'Build your wall, aim your catapult or set a trap. Everyone chooses in secret.',
  art:()=>`<svg viewBox="0 0 200 150">${[0,1,2,3,4].map(y=>[0,1,2,3,4].map(x=>y===0&&(x===1||x===3)?'':`<rect x="${14+x*34+(y%2)*8}" y="${22+y*22}" width="31" height="19" rx="3" fill="${(x+y)%2?'#E08A4F':'#C96F3B'}"/>`).join('')).join('')}<circle cx="164" cy="28" r="15" fill="#C9D3E8"/><path d="M150 14l-16-8M148 28h-18" stroke="#FFC83D" stroke-width="5" stroke-linecap="round"/></svg>`,
  how:[['🔨','Build adds bricks for sure. More right answers means more power.'],['🪨','Catapult: pick a rival, then stop the bar in the middle. If two teams aim at the same wall, only the best aim hits!'],['🛡️','Guard blocks every hit and takes bricks from attackers. But you can’t guard twice in a row!']],
  init:t=>{t.g=60},
  deal(t,i,sh){let p=sh?Math.round((2+sh*22)*pw()):0;if(t.down){p=Math.max(8,Math.round(p*1.5));t.down=false}const d=Math.round(p*(lateX()?2:1.4)),rest=t.gd&&p;t.gd=false;const a=Math.round(sh*10*pw());t.g+=a;
    return{sh,p,d,q:p?'Choose your move in secret':'Nobody got it right, so you can only guard',sub:(a?`Your right answers added ${a} bricks. `:'')+(rest?'Your guards need a rest this turn. ':'')+(lateX()?'Catapults do extra damage now!':''),
    opts:[...(p?[O('b','🔨','Build',`+${p} bricks for sure`),O('h','🪨','Catapult',`Up to ${Math.round(d*1.3)} damage with perfect aim`,{next:'T',nq:'Aim at whose wall?',meter:'Stop the bar in the middle!'})]:[]),...(rest?[]:[O('g','🛡️','Guard','Block every hit and take 8 bricks from each attacker')])]}},
  resolve(){const b=who('b'),g=who('g');b.forEach(i=>{T()[i].g+=S.ch[i].p;res(i,`Built ${S.ch[i].p} bricks.`)});g.forEach(i=>{T()[i].gd=true;res(i,'You stood guard.')});if(b.length)ev('🔨',`${names(b)} build${b.length===1?'s':''} up`,'good',b);
    const best={};order().forEach(i=>{if(P0(i)==='h'&&P0(P1(i))!=='g'&&(best[P1(i)]===undefined||S.ch[i].aim>S.ch[best[P1(i)]].aim))best[P1(i)]=i});
    order().forEach(i=>{const c=S.ch[i],t=T()[i];if(P0(i)!=='h')return;const j=P1(i),o=T()[j];
      if(P0(j)==='g'){const x=Math.min(t.g,8);t.g-=x;o.g+=x;res(i,`The ${o.n} were guarding! You lost ${x}.`);res(j,`Blocked the ${t.n} and took ${x} bricks!`);return ev('🛡️',`${nm(j)} blocked ${nm(i)}! ${x} bricks bounce back`,'blue',[j,i])}
      if(best[j]!==i){res(i,`The ${T()[best[j]].n} had better aim at the ${o.n}, so your stone missed.`);return ev('💨',`${nm(i)} also aimed at ${nm(j)}, but ${nm(best[j])} had the better aim`,'blue',[i])}
      const x=Math.min(o.g,Math.round(c.d*(.4+.9*c.aim/100))),k=Math.round(x/2);o.g-=x;t.g+=k;res(i,`${aimWord(c.aim)}Smashed ${x} off the ${o.n}, kept ${k}.`);res(j,`The ${t.n} smashed ${x} bricks!`);ev(c.aim>=90?'🎯':'💥',`${aimWord(c.aim)}${nm(i)} smash ${x} bricks off ${nm(j)}`,'bad',[j]);
      if(o.g<=0&&!o.down){o.down=true;res(j,'Your wall fell! You get extra power next turn.');ev('🔥',`${nm(j)}’s wall has fallen! Extra power next turn`,'gold',[j])}})},
  arena:(v,E,f)=>xgrid(v.map((t,i)=>xt(t,i,`<div class="wall"><i style="height:${t.g/Math.max(160,...v.map(o=>o.g))*100}%"></i><b>${t.g}</b></div>`,E,f)).join('')),
  won:['The walls stand!','Every team kept building, even after the hits. Whose wall is the biggest?']},

/* Race: every card is always on the table, no card twice in a row. */
rush:{title:'Exodus Rush',unit:'steps',tag:'Race',topic:'Moses and the ten plagues',qs:RUSH_QUESTIONS,blurb:'Race out of Egypt, playing plague cards on each other. Right answers unlock the best cards.',
  art:()=>`<svg viewBox="0 0 200 150"><path d="M0 150V60q30-26 62 0v90zM200 150V60q-30-26-62 0v90z" fill="#5BB8FF"/><path d="M62 150V74q-14 6-22 0v76zM138 150V74q14 6 22 0v76z" fill="#8FD0FF"/><path d="M62 150l24-70h28l24 70z" fill="#E8C98A"/><path d="M100 14q22 26 8 48-2-12-8-16-6 6-8 16-16-22 8-48z" fill="#FFC83D"/><path d="M100 36q9 12 3 24h-7q-5-12 4-24z" fill="#FF6B5E"/></svg>`,
  how:[['✅','More right answers means more steps. Get half your team right to unlock the strongest cards.'],['🐸','Play one card: speed up, slow a rival or shield yourself. If two teams hit the same rival, only the team with more right answers gets through.'],['🍞','Manna gives 15 steps, but every team that picks it has to share!']],
  init:t=>{t.g=0},
  cards:{car:['🐎','Chariot','Move 7 more steps'],man:['🍞','Manna','15 more steps, split with everyone who picks it'],pas:['🛡️','Passover Shield','Safe from every plague, plus 3 steps'],fro:['🐸','Frogs','Push a rival back 7',1],loc:['🦗','Locusts','Steal 6 steps from a rival',1],dar:['🌑','Darkness','A rival moves half as far next turn',1],hai:['🌨️','Hail','Every team ahead of you goes back 2'],sea:['🌊','Red Sea','Overtake the team just ahead of you by 5, up to 14 steps']},
  deal(t,i,sh){let m=Math.round(sh*16*pw());if(t.dark){m=Math.round(m/2);t.dark=false}if(!sh)return{sh,m:0,k0:'Stuck in the mud this turn!'};const last=t.lc;
    const ks=['car','man','pas','fro',...(sh>=.5?['loc','dar',...(S.qi&&place(i)>0?['hai']:[]),...(back(i)?['sea']:[])]:[])].filter(k=>k!==last);
    return{sh,m,q:'Pick one card to play',sub:`You move ${m} steps.`+(sh>=.5?' Strong cards unlocked!':' Get half your team right to unlock more cards.'),opts:ks.map(k=>{const c=XG.rush.cards[k];return O(k,c[0],c[1],c[2],c[3]?{next:'T',nq:`${c[1]}: who gets it?`}:{})})}},
  resolve(){const C=S.ch,N=XG.rush.cards,safe=j=>P0(j)==='pas';T().forEach((t,i)=>{t.lc=P0(i);t.g+=C[i].m||0;if(C[i].m)res(i,`Moved ${C[i].m}.`)});ev('👣','Everyone marches forward!','good',all().filter(i=>C[i].m));
    [['pas','🛡️',3,'raise the Passover shield'],['car','🐎',7,'race ahead by chariot']].forEach(([k,e,x,l])=>{const a=who(k);if(!a.length)return;a.forEach(i=>{T()[i].g+=x;res(i,`${N[k][1]}: +${x}.`)});ev(e,`${names(a)} ${l}: +${x}`,'good',a)});
    const mn=who('man');if(mn.length){const x=Math.round(15/mn.length);mn.forEach(i=>{T()[i].g+=x;res(i,mn.length>1?`${mn.length} teams wanted the manna: +${x} each.`:`All the manna was yours: +${x}!`)});ev('🍞',mn.length>1?`${names(mn)} all grab the manna: only +${x} each`:`${nm(mn[0])} get all the manna: +${x}!`,mn.length>1?'bad':'gold',mn)}
    const hit=new Set();order().forEach(i=>{const k=P0(i),t=T()[i],j=P1(i),o=T()[j];
      if(k==='hai'){const a=others(i).filter(q=>T()[q].g>t.g&&!safe(q));a.forEach(q=>{T()[q].g=Math.max(0,T()[q].g-2);res(q,`Hail from the ${t.n}: −2.`)});res(i,`Your hail hit ${a.length} ${a.length===1?'team':'teams'}.`);return ev('🌨️',`${nm(i)} call down hail on ${a.length} ${a.length===1?'team':'teams'} ahead!`,'bad',a)}
      if(!['fro','loc','dar'].includes(k))return;const c=N[k];
      if(safe(j)){res(i,`The ${o.n} were shielded!`);res(j,`Your shield stopped the ${t.n}.`);return ev('🛡️',`${nm(j)} are shielded from ${nm(i)}’s ${c[1]}!`,'blue',[j])}
      if(hit.has(j)){res(i,`Another team got to the ${o.n} first with more right answers.`);return ev('💨',`${nm(i)} aim at ${nm(j)} too, but were beaten to it`,'blue',[i])}hit.add(j);
      if(k==='dar'){o.dark=true;res(j,`Darkness from the ${t.n}! Half speed next turn.`);res(i,`Darkness falls on the ${o.n}.`);return ev('🌑',`${nm(i)} send darkness on ${nm(j)}`,'bad',[j])}
      const x=Math.min(o.g,k==='fro'?7:6);o.g-=x;if(k==='loc')t.g+=x;res(j,`${c[1]} from the ${t.n}: −${x}.`);res(i,`${c[1]} hit the ${o.n}: ${k==='loc'?'stole':'pushed back'} ${x}.`);ev(c[0],`${nm(i)} send ${c[1].toLowerCase()} to ${nm(j)}: −${x}`,'bad',[j])});
    order().forEach(i=>{const t=T()[i];if(P0(i)!=='sea')return;const a=others(i).filter(q=>T()[q].g>t.g).sort((x,y)=>T()[x].g-T()[y].g||x-y)[0];if(a===undefined){t.g+=6;res(i,'Nobody ahead, so +6.');return ev('🌊',`${nm(i)} cross the sea: +6`,'good',[i])}
      const x=Math.min(14,T()[a].g-t.g+5);t.g+=x;res(i,`Through the Red Sea: +${x}!`);ev('🌊',`${nm(i)} part the sea and surge past: +${x}!`,'gold',[i])})},
  arena(v,E,f){const mx=Math.max(40,...v.map(t=>t.g))*1.04;return `<div class="lanes">${v.map((t,i)=>`<div class="rl ${E&&E.ids.includes(i)?'hot '+E.c:''}" style="--c:${t.c}"><b>${t.n}</b><div class="rt"><i style="left:${t.g/mx*94}%">${t.e}${t.dark?'<small>🌑</small>':''}</i><s>🏕️</s></div><b class="gold">${t.g}</b><span class="rf">${shown(E,i)?`<span style="font-size:1.4em">${XG.rush.cards[P0(i)][0]}</span>`:f(i)}</span></div>`).join('')}</div>`},
  won:['Out of Egypt!','What a race. Who made it the furthest?']},

/* A game of nerve: the ship only sinks if too many teams stay aboard. */
storm:{title:'Jonah’s Storm',unit:'fish',tag:'Nerve',topic:'Jonah',qs:STORM_QUESTIONS,blurb:'The ship can’t hold everyone. Stay aboard for a bigger catch, but if too many teams stay, it sinks.',
  art:()=>`<svg viewBox="0 0 200 150"><path d="M118 4l-22 34h16l-12 30 34-42h-18l14-22z" fill="#FFC83D"/><path d="M48 92h104l-16 32H66z" fill="#B0713F"/><path d="M92 40v52H58z" fill="#fff"/><path d="M98 48v44h34z" fill="#D9D0F5"/><path d="M0 122q17-16 34 0t34 0 34 0 34 0 34 0 34 0v30H0z" fill="#5BB8FF"/></svg>`,
  how:[['🐟','Right answers catch fish, but they’re only safe once you jump ashore.'],['⚖️','The ship can only hold so many teams. If too many stay aboard, it SINKS and they lose their catch!'],['🪣','Bail water and you don’t weigh the ship down, but you earn less. Who will be brave, and who will be greedy?']],
  init:t=>{t.g=0;t.u=0;t.on=true},
  start(){S.r={n:1,leg:1}},
  before(){let r=R();if(!r.leg)XG.storm.start();r=R();if(r.over){S.r=r={n:r.n+1,leg:1};T().forEach(t=>{t.on=true;t.u=0})}else if(r.go){r.leg++;r.go=false}
    const a=T().filter(t=>t.on).length;r.cap=a===1?1:Math.min(a-1,Math.max(1,Math.ceil(a*[.6,.5,.4,.34][Math.min(3,r.leg-1)])))},
  deal(t,i,sh){const r=R();if(!t.on){const x=Math.round(sh*12*pw());t.g+=x;return{sh,k0:`Safe ashore. Fished ${x} from the beach.`}}
    const x=Math.round(sh*20*pw()*(1+.25*(r.leg-1)));t.u+=x;const a=T().filter(t=>t.on).length,rv=others(i).filter(j=>T()[j].on);
    return{sh,x,q:`Only ${r.cap} of ${a} can stay!`,sub:`You caught ${x}. You have ${t.u} fish on board, not safe yet.`,
    opts:[O('s','⛵','Stay aboard',`If the ship survives, +${Math.round(x/2)} extra fish`),O('j','🏝️','Jump ashore',`Bank ${t.u} fish now`),O('b','🪣','Bail water','Stay without weighing the ship down. No bonus'),...(rv.length?[O('t','🪝','Grab and stay','Take 25% of a rival’s catch',{next:'A',nq:'Grab from who?'})]:[])]}},
  targets:i=>others(i).filter(j=>T()[j].on),
  resolve(){const r=R(),jm=who('j');jm.forEach(i=>{const t=T()[i];t.g+=t.u;res(i,`Banked ${t.u} fish!`);t.u=0;t.on=false});if(jm.length)ev('🏝️',`${names(jm)} ${jm.length===1?'jumps':'jump'} ashore and ${jm.length===1?'banks':'bank'} the catch`,'good',jm);
    order().forEach(i=>{const t=T()[i];if(P0(i)!=='t')return;const j=P1(i),o=T()[j];if(!o.on){res(i,`The ${o.n} already jumped!`);return ev('💨',`${nm(i)} grab at ${nm(j)}, but they already jumped!`,'blue',[i])}const x=Math.round(o.u*.25);o.u-=x;t.u+=x;res(i,`Grabbed ${x} fish from the ${o.n}.`);res(j,`The ${t.n} grabbed ${x} of your fish!`);ev('🪝',`${nm(i)} grab ${x} fish from ${nm(j)}`,'bad',[j])});
    const bl=who('b'),ab=all().filter(i=>T()[i].on),w=ab.filter(i=>P0(i)!=='b');if(bl.length)ev('🪣',`${names(bl)} ${bl.length===1?'bails':'bail'} water to keep the ship light`,'blue',bl);
    if(!ab.length){r.over=true;return ev('⚓','Everyone is ashore. A new ship sets sail next turn!','blue',[])}
    if(w.length>r.cap){r.over=true;ab.forEach(i=>{const t=T()[i];res(i,`Too many stayed! The ship sank and you lost ${t.u} fish.`);t.u=0;t.on=false});return ev('🚢💥',`${w.length} stayed but it holds ${r.cap}. THE SHIP SINKS!`,'bad',ab)}
    r.go=true;w.forEach(i=>{if(P0(i)==='s'){const x=Math.round(S.ch[i].x/2);T()[i].u+=x;res(i,`The ship held! +${x} extra fish.`)}else res(i,'The ship held!')});bl.forEach(i=>res(i,'You kept the ship afloat!'));ev('⛵',`${w.length} stayed and it holds ${r.cap}. The ship survives!`,'good',ab);
    if(lastQ()||r.leg>=4){r.over=true;ab.forEach(i=>{const t=T()[i];t.g+=t.u;res(i,`Reached port with ${t.u} fish!`);t.u=0;t.on=false});ev('⚓','The ship reaches port! Everyone aboard banks their catch','gold',ab)}},
  arena(v,E,f,r){const a=v.filter(t=>t.on).length;return `<div class="sea"><b>Voyage ${r.n||1}, day ${r.leg||1} of 4</b><span class="cap">⛵ holds <b>${r.cap}</b></span><span class="soft">${a} aboard</span></div>`+xgrid(v.map((t,i)=>xt(t,i,`<div class="v">${t.g}<small> banked</small></div><div class="r ${t.on?'gold':'soft'}">${t.on?`⛵ ${t.u} at risk`:'🏝️ Ashore'}</div>${shown(E,i)?`<div class="pk">${{s:'⛵',j:'🏝️',b:'🪣',t:'🪝'}[P0(i)]}</div>`:''}`,E,f)).join(''))},
  won:['Safe on dry land!','God’s mercy reached everyone. Which crew brought home the most fish?']},

/* Lions go to the most crowded door, so be where the others aren't. */
den:{title:'The Lions’ Den',unit:'gold',tag:'Mind game',topic:'Daniel',qs:DEN_QUESTIONS,blurb:'Pick a door. The lions go wherever the most teams are hiding, so out-think the others.',
  art:()=>`<svg viewBox="0 0 200 150"><g fill="#C97A2B"><circle cx="100" cy="76" r="60"/></g><circle cx="58" cy="34" r="14" fill="#E9A64B"/><circle cx="142" cy="34" r="14" fill="#E9A64B"/><circle cx="100" cy="78" r="42" fill="#FFC86B"/><circle cx="84" cy="70" r="6" fill="#1D1440"/><circle cx="116" cy="70" r="6" fill="#1D1440"/><path d="M90 86h20l-10 11z" fill="#8a4b22"/><path d="M80 100q20 18 40 0" stroke="#8a4b22" stroke-width="5" fill="none"/><path d="M86 104l4 9 4-7zM106 106l4 7 4-9z" fill="#fff"/></svg>`,
  how:[['🚪','Pick a door. Right answers always earn gold. Richer doors add a bigger bonus on top.'],['🦁','Lions always go to the MOST CROWDED door. Teams there get no bonus and lose a tenth of their gold!'],['⭐','The only team behind a door? You get an even bigger bonus, and share the gold the lions took.']],
  init:t=>{t.g=60},
  D:['🟤','⚪','🟡','🔵','🔴','🟣'],DN:['Wooden door','Silver door','Golden door','Sapphire door','Ruby door','Royal door'],DX:[40,60,80,100,120,140],
  before(){const n=T().length,d=Math.max(3,Math.min(6,Math.ceil(n/2)+1)),k=S.qi<Q.length/3?1:S.qi<Q.length*2/3?2:3;S.r={d,l:Math.min(k,d-2)}},
  deal(t,i,sh){const g=XG.den,b=Math.round(sh*60*pw()),r=R(),rest=t.ang;t.ang=false;t.g+=b;
    return{sh,b,q:'Where will you hide?',sub:`${r.l===1?'1 lion':r.l+' lions'} tonight, going to the most crowded ${r.l===1?'door':r.l+' doors'}. You earned ${b}. Now choose your bonus.`,
    opts:[...Array.from({length:r.d},(_,k)=>O('d'+k,g.D[k],g.DN[k],`+${g.DX[k]}% bonus: ${Math.round(b*g.DX[k]/100)} more`)),...(rest?[]:[O('a','😇','Stay with the angel','Always safe, but no bonus. Not twice in a row')])]}},
  resolve(){const g=XG.den,r=R();const an=who('a');an.forEach(i=>{T()[i].ang=true;res(i,`Safe with the angel. You keep your ${S.ch[i].b}.`)});
    const ds=Array.from({length:r.d},(_,k)=>({k,a:who('d'+k)}));r.w=ds.map(d=>d.a.length);if(an.length)ev('😇',`${names(an)} ${an.length===1?'stays':'stay'} with the angel`,'blue',an);
    const cr=ds.filter(d=>d.a.length>=2).sort((x,y)=>y.a.length-x.a.length||y.k-x.k).slice(0,r.l),bad=new Set(cr.map(d=>d.k));r.bad=[];let pot=0;const solo=[];
    ds.filter(d=>d.a.length&&!bad.has(d.k)).forEach(d=>{const one=d.a.length===1;d.a.forEach(i=>{const x=Math.round(S.ch[i].b*g.DX[d.k]/100*(one?1.25:1));T()[i].g+=x;if(one)solo.push(i);res(i,one?`Alone behind the ${g.DN[d.k]}! +${x} bonus.`:`Safe behind the ${g.DN[d.k]}: +${x}.`)});ev(g.D[d.k],`${g.DN[d.k]}: ${names(d.a)} ${one?'all alone, bonus gold!':'are safe'}`,one?'gold':'good',d.a)});
    cr.forEach(d=>{r.bad.push(d.k);d.a.forEach(i=>{const t=T()[i],x=Math.floor(t.g/10);t.g-=x;pot+=x;res(i,`${d.a.length} teams hid behind the ${g.DN[d.k]}, so the lion came! Lost ${x}.`)});ev('🦁',`${d.a.length} teams behind the ${g.DN[d.k]}! The lion gets ${names(d.a)}`,'bad',d.a)});
    if(!cr.length)ev('🦁','No crowds tonight, so the lions go hungry!','blue',[]);
    if(pot&&solo.length){const x=Math.floor(pot/solo.length);solo.forEach(i=>{T()[i].g+=x;res(i,`Plus ${x} of the lost gold.`)});ev('💰',`${names(solo)} ${solo.length===1?'was':'were'} alone and pick${solo.length===1?'s':''} up the lost gold: +${x}`,'gold',solo)}},
  arena:(v,E,f,r)=>`<div class="sea"><b>${'🦁'.repeat(r.l||1)}</b>${Array.from({length:r.d||3},(_,k)=>`<span class="dr ${r.bad&&r.bad.includes(k)?'x':''}">${XG.den.D[k]} +${XG.den.DX[k]}%${r.w?` <b>${r.w[k]}</b>`:''}</span>`).join('')}</div>`+xgrid(v.map((t,i)=>xt(t,i,`<div class="v gold">${t.g}</div>${shown(E,i)?`<div class="pk">${P0(i)==='a'?'😇':XG.den.D[Number(P0(i)[1])]}</div>`:''}`,E,f)).join('')),
  won:['Safe until morning!','God’s angel shut the lions’ mouths. Which team came out with the most?']},

/* Planning: the famine is on a known clock, prices and harvests depend on the other teams. */
years:{title:'Seven Years',unit:'coins',tag:'Planning',topic:'Joseph in Egypt',qs:YEARS_QUESTIONS,blurb:'You know exactly when the famine is coming. Sell, store or plant, and watch what the others do.',
  art:()=>`<svg viewBox="0 0 200 150"><g stroke="#FFC83D" stroke-width="5" stroke-linecap="round" fill="#FFC83D">${[60,100,140].map((x,k)=>`<path d="M${x} 142V46"/>${[0,1,2,3].map(y=>`<ellipse cx="${x-11}" cy="${46+y*17}" rx="6" ry="11" transform="rotate(-35 ${x-11} ${46+y*17})" stroke="none"/><ellipse cx="${x+11}" cy="${46+y*17}" rx="6" ry="11" transform="rotate(35 ${x+11} ${46+y*17})" stroke="none"/>`).join('')}<ellipse cx="${x}" cy="30" rx="6" ry="12" stroke="none"/>`).join('')}</g><path d="M42 98h116l-10 48H52z" fill="#B0713F"/><path d="M42 98h116l-3 14H45z" fill="#8a5a33"/></svg>`,
  how:[['🌾','Right answers grow grain. Store it, sell it or plant it to double it.'],['👀','Too many planting? Every crop fails. Too many selling? The price drops. Do what others don’t!'],['💀','Famine comes every 4th year, and you can see it coming. Save enough grain, or pay your rivals. Can’t pay? You’re broke!']],
  init:t=>{t.g=60;t.s=8},
  start(){XG.years.before()},
  before(){const n=T().length,c=S.qi%4;S.r={left:3-c,fam:c===3,lim:Math.max(1,Math.round(n*[.3,.2,.25][c]||1)),need:[12,16,20,24,28][Math.floor(S.qi/4)]}},
  price:(k,fam)=>Math.max(4,(fam?14:11)-(k-1)),
  worth:t=>t.g+t.s*4,
  deal(t,i,sh){const h=Math.round(sh*14*pw());t.s+=h;const r=R(),keep=r.fam?r.need:0,sp=t.s-keep,g=XG.years;
    return{sh,h,q:r.fam?'FAMINE this year!':`Famine in ${r.left} ${r.left===1?'year':'years'}`,sub:`You harvested ${h}. You have ${t.s} grain and ${t.g} coins. ${r.fam?'Every team needs':'Next famine, every team needs'} ${r.need} grain.`,
    opts:[O('k','🏚️','Store it',`Keep all ${t.s} grain safe`),...(sp>0?[O('s','💰',r.fam?'Sell the spare':'Sell it all',`${sp} grain at ${g.price(1,r.fam)} each if only you sell. Drops 1 for every other seller`)]:[]),...(r.fam||!t.s?[]:[O('p','🌱','Plant it all',`Becomes ${t.s*2} grain if ${r.lim} or fewer teams plant. If more, it all dies`)])]}},
  resolve(){const g=XG.years,r=R(),sl=who('s'),pl=who('p'),st=who('k');if(st.length){st.forEach(i=>res(i,`Stored ${T()[i].s} grain.`));ev('🏚️',`${names(st)} ${st.length===1?'stores':'store'} their grain`,'blue',st)}
    if(sl.length){const p=g.price(sl.length,r.fam);sl.forEach(i=>{const t=T()[i],q=t.s-(r.fam?r.need:0),x=q*p;t.g+=x;t.s-=q;res(i,`${sl.length===1?'The only seller!':sl.length+' teams sold.'} ${q} grain at ${p} each: +${x}.`)});ev('💰',sl.length===1?`${nm(sl[0])} is the only seller and gets ${p} each!`:`${names(sl)} all sell, so the price drops to ${p} each`,sl.length===1?'gold':'good',sl)}
    if(pl.length){const ok=pl.length<=r.lim;pl.forEach(i=>{const t=T()[i];if(ok){t.s*=2;res(i,`Your crop doubled to ${t.s}!`)}else{res(i,`${pl.length} teams planted, too many! You lost ${t.s} grain.`);t.s=0}});ev(ok?'🌾':'🥀',ok?`${pl.length} planted, room for ${r.lim}. ${names(pl)}: crops DOUBLE!`:`${pl.length} planted but only room for ${r.lim}! Every crop DIES: ${names(pl)}`,ok?'gold':'bad',pl)}
    if(!r.fam)return;ev('💀🐄',`FAMINE! Every team needs ${r.need} grain`,'bad',all());const need={};T().forEach((t,i)=>{const e=Math.min(r.need,t.s);t.s-=e;need[i]=r.need-e;if(!need[i])res(i,'You planned ahead and had enough!')});
    const fed=all().filter(i=>!need[i]);if(fed.length)ev('✅',`${names(fed)} planned ahead`,'good',fed);
    all().filter(i=>need[i]).sort((a,b)=>T()[b].g-T()[a].g||a-b).forEach(i=>{const t=T()[i],cost=need[i]*8,x=Math.min(t.g,cost),each=fed.length?Math.floor(x/fed.length):0;fed.forEach(j=>{T()[j].g+=each});t.g-=x;
      if(x===cost){res(i,`Short of grain! Paid ${cost}${fed.length?' to the teams that saved':''}.`);ev('💸',`${nm(i)} run out of grain and pay ${cost}${fed.length?' to the teams that saved':''}`,'bad',[i])}else{t.g=40;t.s=8;res(i,'You went broke! Joseph gives you a fresh start.');ev('📉',`${nm(i)} go BROKE! Joseph gives them a fresh start`,'bad',[i])}})},
  arena:(v,E,f,r)=>`<div class="sea"><b style="color:${r.fam?'var(--red)':'var(--gold)'}">${r.fam?'💀 FAMINE YEAR':`Famine in ${r.left} ${r.left===1?'year':'years'}`}</b><span class="cows">${Array.from({length:4},(_,k)=>`<i class="${k===3?'thin':''}" style="opacity:${k===3-(r.left||0)?1:.3}">🐄</i>`).join('')}</span><span class="soft">Need ${r.need} grain${r.fam?'':` · Room for ${r.lim} to plant`}</span></div>`+xgrid(v.map((t,i)=>xt(t,i,`<div class="v gold">${t.g}<small> coins</small></div><div class="r">🌾 ${t.s} grain</div>${shown(E,i)?`<div class="pk">${{k:'🏚️',s:'💰',p:'🌱'}[P0(i)]}</div>`:''}`,E,f)).join('')),
  won:['The famine is over!','Coins plus stored grain, added up. Who planned the wisest?']},

/* Duels: right answers are your strength, the item is a bonus you can work out from what they played last. */
clash:{title:'Gideon’s Clash',unit:'gold',tag:'Duels',topic:'Gideon and the Judges',qs:CLASH_QUESTIONS,blurb:'One against one. Your right answers are your strength, and the right item tips the fight.',
  art:()=>`<svg viewBox="0 0 200 150"><path d="M42 142l14-76h12l-12 76z" fill="#8a5a33"/><path d="M62 10q24 30 8 56H52Q38 40 62 10z" fill="#FF6B5E"/><path d="M62 34q11 16 4 32h-9q-6-16 5-32z" fill="#FFC83D"/><path d="M90 78h34q14 26 0 62H90q-14-36 0-62z" fill="#C96F3B"/><rect x="92" y="66" width="30" height="14" rx="4" fill="#E08A4F"/><path d="M140 118l34-60 22 12-46 54z" fill="#FFC83D"/><circle cx="184" cy="62" r="15" fill="#F2A93B"/></svg>`,
  W:{f:['🔥','Torch','j'],j:['🏺','Jar','h'],h:['🎺','Trumpet','f']},
  how:[['💪','You face one rival. Every right answer is strength, so the smarter team usually wins.'],['🔥','Pick an item for +3 strength: Torch cracks Jar, Jar muffles Trumpet, Trumpet blows out Torch. Nobody can use the same item twice in a row, so work out what they have left!'],['💰','Choose how much to risk. The winner takes that share of the LOSER’S gold. Too weak? Retreat and lose only a little.']],
  init:t=>{t.g=100},
  start(){XG.clash.before()},
  before(){const n=T().length,r=rank();let p=[];if(S.qi%2){const h=Math.floor(n/2);for(let k=0;k<h;k++)p.push([r[k],r[n-1-k]]);if(n%2)p.push([r[h],-1])}else for(let k=0;k<n;k+=2)p.push([r[k],r[k+1]??-1]);S.r={p,mid:['f','j','h'][S.qi%3]}},
  foe:i=>{const p=R().p.find(p=>p.includes(i));return p[0]===i?p[1]:p[0]},
  stakes:[O(10,'🙂','Careful','10% of the loser’s gold'),O(25,'😤','Bold','25% of the loser’s gold'),O(40,'🤯','All out','40% of the loser’s gold')],
  deal(t,i,sh,shs){const b=Math.round(sh*40*pw());t.g+=b;const j=XG.clash.foe(i),o=T()[j],W=XG.clash.W,mine=Math.round(sh*10),th=j<0?5:Math.round(shs[j]*10);
    return{sh,b,st0:mine,q:j<0?'You face the Midianites!':`You face the ${o.n}!`,sub:`Strength: you ${mine}, them ${th}. `+(j<0?`They’re holding a ${W[R().mid][1]}.`:o.it?`They used ${W[o.it][1]} last time, so they can’t use it now.`:'They could use anything.'),nq:'How much will you risk?',
    opts:[...['f','j','h'].filter(k=>k!==t.it).map(k=>O(k,W[k][0],W[k][1],`Beats ${W[W[k][2]][1]}: +3 strength`,{next:'S'})),O('r','🏳️','Retreat','Give up 5% of your gold and skip the fight')]}},
  resolve(){const C=S.ch,g=XG.clash,W=g.W;R().p.forEach(p=>{const[a,b]=p,x=P0(a),y=b<0?R().mid:P0(b),A=T()[a],B=T()[b]||{n:'Midianites',g:100,ok:0};p.push(x,y);if(x!=='r')A.it=x;else A.it=null;if(b>=0)B.it=y!=='r'?y:null;
      if(x==='r'||y==='r'){[[a,x],[b,y]].forEach(([i,z])=>{if(i>=0&&z==='r'){const q=Math.round(T()[i].g*.05);T()[i].g-=q;res(i,`Retreated and gave up ${q}.`)}else if(i>=0)res(i,'They ran away! Your gold is safe.')});p.push(-2);return ev('🏳️',x==='r'&&y==='r'?`${nm(a)} and ${nm(b)} both retreat!`:`${nm(x==='r'?a:b)} retreat from ${x==='r'?(b<0?'the Midianites':nm(b)):nm(a)}`,'blue',[a,b].filter(i=>i>=0))}
      const sa=C[a].st0+(W[x][2]===y?3:0),sb=(b<0?5:C[b].st0)+(W[y][2]===x?3:0),s=Math.max(P1(a),b<0?0:P1(b));let w=sa>sb?a:sb>sa?b:b<0?a:(A.ok||0)>(B.ok||0)?a:(B.ok||0)>(A.ok||0)?b:-3;
      if(w===-3){p.push(-2);res(a,'A perfect draw!');res(b,'A perfect draw!');return ev('🤝',`${nm(a)} and ${nm(b)}: a perfect draw!`,'blue',[a,b])}p.push(w);
      if(b<0){const z=Math.round(A.g*s/100);if(w===a){A.g+=z;res(a,`Strength ${sa} beats ${sb}! Won ${z}.`)}else{A.g-=z;res(a,`Strength ${sa} against ${sb}. Lost ${z}.`)}return ev('⚔️',`${nm(a)} ${sa} vs Midianites ${sb}: ${w===a?`win ${z}!`:`lose ${z}`}`,w===a?'good':'bad',[a])}
      const l=w===a?b:a,z=Math.round(T()[l].g*s/100),hi=w===a?sa:sb,lo=w===a?sb:sa;T()[l].g-=z;T()[w].g+=z;const how=hi===lo?'more right answers all game':`${hi} to ${lo}`;res(w,`You won ${how}! Took ${z} from the ${T()[l].n}.`);res(l,`The ${T()[w].n} won ${how}. Lost ${z}.`);
      ev(W[w===a?x:y][0]+'⚔️'+W[w===a?y:x][0],`${nm(w)} beat ${nm(l)} ${how} and take ${z}`,s===40?'gold':'good',[w])})},
  arena(v,E,f,r){const W=XG.clash.W,ic=k=>k==='r'?'🏳️':W[k][0];const side=(i,k,w)=>i<0?`<div class="cs"><b>⛺ Midianites</b><span class="soft">Strength 5</span><span class="it">${W[r.mid][0]}</span></div>`:`<div class="cs ${w===i?'win':''} ${E&&E.ids.includes(i)?'hot '+E.c:''}" style="--c:${v[i].c}"><b>${v[i].e} ${v[i].n}</b><span class="gold big">${v[i].g}</span><span class="soft">💪 ${S.ch[i]?.st0??0}</span><span class="it">${k?ic(k):'❔'}</span>${f(i)}</div>`;return `<div class="duels">${(r.p||[]).map(p=>`<div class="duel">${side(p[0],p[2],p[4])}<b class="vs">VS</b>${side(p[1],p[3],p[4])}</div>`).join('')}</div>`},
  won:['Victory at midnight!','Three hundred people, and God gave the victory. Which team shines brightest?']}
};
/* ---- engine ---- */
const XX=()=>XG[S.game];
const xNext=(i,o)=>!o?null:o.next==='T'?others(i).map(j=>O(j,T()[j].e,T()[j].n,`${val(T()[j])} ${XX().unit}`)):o.next==='A'?XG.storm.targets(i).map(j=>O(j,T()[j].e,T()[j].n,`${T()[j].u} at risk`)):o.next==='S'?XG.clash.stakes:null;
const xOpts=i=>{const c=S.ch[i];return c.path.length?xNext(i,c.opts.find(o=>String(o.v)===String(c.path[0]))):c.opts};
function makeX(){const g=XX();g.before?.();S.ch={};const sh=T().map((t,i)=>{const s=(S.counts[i]||0)/t.size,b=t.boost&&s?.25:0;t.boost=false;return Math.min(1,s+b)});
  // Work out every team's hand before anything changes, so order never matters.
  T().forEach((t,i)=>{const c=g.deal(t,i,sh[i],sh);S.ch[i]={k:1,path:[],st:c.opts?'pick':'done',res:'',...c}});S.ev=[]}
function xChoose(i,v,n,m){const c=S.ch[i];if(S.phase!=='chest'||!c||c.st!=='pick'||(n!==undefined&&Number(n)!==c.path.length))return;const o=xOpts(i).find(o=>String(o.v)===String(v));if(!o)return;const more=c.path.length===0&&o.next;if(!c.path.length&&o.meter)c.aim=50;c.path.push(o.v);if(m!==undefined&&c.aim!==undefined)c.aim=Math.max(0,Math.min(100,Math.round(Number(m))||0));if(!more)c.st='done';else c.nx=xOpts(i);sfx.tick();push()}
function xFill(){T().forEach((t,i)=>{let k=0;while(S.ch[i].st==='pick'&&k++<4){const o=xOpts(i);const sure={promised:'o',storm:'j',years:'k'}[S.game];xChoose(i,(!S.ch[i].path.length&&o.find(x=>x.v===sure)||o[0]).v)}})}
let evn=0,evT;
function xReveal(){S.ev=[];XX().resolve();if(XX().worth)T().forEach(t=>{t.w=XX().worth(t)});S.phase='reveal';evn=-1;push();const f=()=>{if(S.phase!=='reveal')return;if(evn<S.ev.length-1){evn++;const e=S.ev[evn];({bad:sfx.hit1,good:sfx.coin,gold:sfx.right,blue:sfx.steal}[e.c]||sfx.tick)();draw();if(evn<S.ev.length-1)evT=setTimeout(f,1500)}};clearTimeout(evT);evT=setTimeout(f,350)}
function xDraw(p,fresh,M){const g=XX();if(p!=='chest'&&p!=='reveal')return;
  if(p==='reveal'&&evn>=S.ev.length)evn=S.ev.length-1;const E=p==='reveal'?S.ev[Math.max(0,evn)]:null;
  M(`<div class="ban" id="bn"></div><div class="arena" id="ar"></div>`);
  const foot=i=>{if(p==='reveal')return'';const c=S.ch[i];return c.st==='pick'?`<div class="row">${c.path.length?'':'<span class="soft wt">Choosing…</span>'}${xOpts(i).map(o=>`<button data-h="xc" data-i="${i}" data-v="${o.v}" title="${o.l}" aria-label="${T()[i].n}: ${o.l}">${o.e}</button>`).join('')}</div>`:`<div class="r lk">${c.opts?'🔒 Locked in':c.k0||''}</div>`};
  put('#bn',E?`<span class="be">${E.e}</span><span>${esc(E.txt)}</span>`:`<span class="keyh">Choose in secret…</span><span class="key">${[...new Map(S.teams.flatMap((_,i)=>S.ch[i].opts||[]).map(o=>[o.v,o])).values()].map(o=>`<span>${o.e} ${o.l}</span>`).join('')}</span>`);$('#bn').className='ban '+(E?E.c:'');
  // Before the first event shows, keep the scores from before the reveal hidden behind the suspense.
  put('#ar',g.arena(E?E.v:T(),E,foot,E?E.r:R()||{}))}
/* The skill bar: a marker sweeps across, and stopping it in the middle scores 100. Timed on the phone, so signal never matters. */
let aim=null,aimT;
function meterUI(label,done){aim=done;put('#pm',`<div class="soft">Pass the phone to a kid!</div><h2>${label}</h2><div class="mt" id="mt"><i></i><b id="mk"></b></div><button class="go big" data-p="stop" style="padding:1em">STOP!</button>`);const t0=performance.now(),speed=1050;aimT=t0;(function f(){const k=$('#mk');if(!k||!aim)return;k.style.left=aimPos(speed)*100+'%';requestAnimationFrame(f)})()}
const aimPos=(speed=1050)=>{const x=((performance.now()-aimT)%(2*speed))/speed;return x<1?x:2-x};
function stopAim(){const a=aim;if(!a)return;const m=Math.round(100*(1-Math.abs(aimPos()-.5)*2));aim=null;const e=$('#pm');if(e)e._h=null;a(m)}
function xPhone(t,c,p,W){const g=XG[P.game];
  if(p==='chest'){if(!c.opts)return W('🏝️',esc(c.k0),'Watch the big screen!');
    if(c.st==='done')return W('🔒','Locked in!','Keep it secret! Watch the big screen. Take the phone back, teacher.');
    const two=c.path.length>0,first=two&&c.opts.find(o=>String(o.v)===String(c.path[0])),op=two?c.nx:c.opts;
    return put('#pm',pend?`<h2>Locking in…</h2>`:`${two?'':`<div class="soft">Pass the phone to a kid!</div>`}<h2>${esc(two?(first.nq||c.nq):c.q)}</h2>${!two&&c.sub?`<div class="soft">${esc(c.sub)}</div>`:''}${op.length>5?`<div class="pick">${op.map(o=>`<button data-p="xc" data-v="${esc(o.v)}" style="--c:${esc(P.teams[o.v]?.c||'#46338C')}">${esc(o.e)} ${esc(o.l)}<br><small class="gold">${esc(o.s)}</small></button>`).join('')}</div>`:op.map(o=>`<button data-p="xc" data-v="${esc(o.v)}" class="mvb"><span class="die">${esc(o.e)}</span><span><b>${esc(o.l)}</b><br><small>${esc(o.s)}</small></span></button>`).join('')}`)}
  if(p==='reveal')return W('👀','Watch the big screen!','Here it comes…');
  if(p==='score')return W('📣',esc(c.res||c.k0||'Get ready!'),`You’re number ${placeOf(P.teams,me.team)+1} of ${P.teams.length}.`);
  if(p==='won')return W('🏆',esc(g.won[0]),'Look at the big screen.')}
