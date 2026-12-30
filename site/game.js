'use strict';
const $=s=>document.querySelector(s),app=$('#app');
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const TEAMS=[['🦁','Lions','#FFC83D'],['🦅','Eagles','#5BB8FF'],['🐻','Bears','#F59E3D'],['🐺','Wolves','#B18CFF'],['🦈','Sharks','#3ED6A8'],['🐯','Tigers','#FF6B5E'],['🦉','Owls','#E8A0FF'],['🐍','Cobras','#A5E34B'],['🐏','Rams','#C9D3E8'],['🦊','Foxes','#FF8FB1']];
const HC=['#FF6B5E','#3ED6A8','#5BB8FF','#B18CFF'];
// Answers 1 to 4 are shown with one arm. Left answers sit on the left of the screen, right on the right.
const SIGNS=['Left hand','Right hand','Left fist','Right fist'];
const hand=n=>{const fist=n>2,left=n%2===1,c=HC[n-1];
  const open=[[34,44],[51,56],[68,50],[85,36]].map(([x,h])=>`<rect x="${x}" y="${66-h}" width="14" height="${h+24}" rx="7"/>`).join('')+'<rect x="34" y="60" width="65" height="44" rx="16"/><rect x="8" y="66" width="44" height="16" rx="8" transform="rotate(38 30 74)"/>';
  const shut=[34,51,68,85].map(x=>`<rect x="${x-1}" y="34" width="16" height="36" rx="8"/>`).join('')+'<rect x="33" y="46" width="67" height="58" rx="18"/><rect x="22" y="56" width="20" height="34" rx="10"/><path d="M50 44v20M67 44v20M84 44v20" stroke="#1D1440" stroke-width="3" stroke-linecap="round"/>';
  return `<svg viewBox="0 0 120 124" role="img" aria-label="${SIGNS[n-1]}"><g fill="${c}"${left?' transform="matrix(-1 0 0 1 120 0)"':''}>${fist?shut:open}<rect x="46" y="94" width="40" height="30" rx="4"/></g></svg>`};
const TIER=[null,['Wooden','#A9713F','#7d5230'],['Silver','#C9D3E8','#8f9bb8'],['Golden','#FFC83D','#d99a12']];
const chest=(t,open,cls='')=>{const[,a,b]=TIER[t]||TIER[1];return `<svg class="ch ${cls}" viewBox="0 0 120 100" aria-hidden="true">${open?`<path d="M14 40 L22 8 Q60 -4 98 8 L106 40Z" fill="${b}"/><ellipse cx="60" cy="44" rx="44" ry="13" fill="#FFE48A"/>`:`<path d="M10 48 Q10 14 40 14 H80 Q110 14 110 48Z" fill="${a}"/><path d="M10 40h100v8H10z" fill="${b}"/>`}<rect x="10" y="46" width="100" height="48" rx="8" fill="${a}"/><path d="M24 46h10v48H24zM86 46h10v48H86z" fill="${b}"/><rect x="50" y="42" width="20" height="24" rx="5" fill="#1D1440"/><circle cx="60" cy="52" r="4" fill="#FFC83D"/></svg>`};
const goliath=cls=>`<svg class="gol ${cls}" viewBox="0 0 240 300" role="img" aria-label="Goliath"><rect x="204" y="20" width="9" height="270" rx="4" fill="#8a5a33"/><path d="M208 0l15 34h-30z" fill="#C9D3E8"/><rect x="78" y="226" width="32" height="66" rx="10" fill="#c98a5e"/><rect x="130" y="226" width="32" height="66" rx="10" fill="#c98a5e"/><path d="M54 134q66-30 132 0l-12 112H66z" fill="#d18a2c"/><path d="M66 206h108l-3 40H69z" fill="#8c2f39"/><path d="M80 158h80M78 180h84" stroke="#a5661a" stroke-width="6"/><rect x="170" y="134" width="50" height="28" rx="14" transform="rotate(24 170 134)" fill="#c98a5e"/><circle cx="52" cy="186" r="42" fill="#8c2f39"/><circle cx="52" cy="186" r="31" fill="#d18a2c"/><circle cx="52" cy="186" r="10" fill="#8c2f39"/><rect x="80" y="54" width="80" height="80" rx="30" fill="#c98a5e"/><path d="M80 98q40 22 80 0v22q-14 34-40 34t-40-34z" fill="#3a2418"/><path d="M104 116q16-10 32 0" stroke="#fff" stroke-width="6" fill="none"/><path d="M72 78q0-54 48-54t48 54h-20l-12-10h-32l-12 10z" fill="#d18a2c"/><path d="M112 26q-4-24 8-26 12 2 8 26z" fill="#8c2f39"/><circle cx="104" cy="86" r="7" fill="#fff"/><circle cx="136" cy="86" r="7" fill="#fff"/><circle cx="106" cy="87" r="3.5"/><circle cx="134" cy="87" r="3.5"/><path d="M93 74l19 7M147 74l-19 7" stroke="#3a2418" stroke-width="6"/></svg>`;
const store={get(k){try{return JSON.parse(localStorage.getItem('pl_'+k))}catch{return null}},set(k,v){try{localStorage.setItem('pl_'+k,JSON.stringify(v))}catch{}}};
const last={};function put(sel,html){const e=$(sel);if(e&&e._h!==html){e._h=html;e.innerHTML=html;return e}}

const jericho=(down,cls='')=>`<svg class="city ${cls}" viewBox="0 0 200 160" role="img" aria-label="${down?'Jericho, walls fallen':'The city of Jericho'}">${down?`<g fill="#d9a066"><rect x="62" y="70" width="30" height="62"/><rect x="104" y="60" width="36" height="72"/></g><g fill="#b98a55"><rect x="8" y="120" width="34" height="20" transform="rotate(-14 25 130)"/><rect x="38" y="126" width="30" height="18" transform="rotate(9 50 134)"/><rect x="74" y="122" width="34" height="20" transform="rotate(-7 90 132)"/><rect x="112" y="126" width="30" height="18" transform="rotate(13 126 134)"/><rect x="148" y="120" width="36" height="20" transform="rotate(-10 166 130)"/></g><g fill="#8f6538"><rect x="22" y="136" width="30" height="16"/><rect x="60" y="140" width="34" height="14"/><rect x="104" y="140" width="30" height="14"/><rect x="142" y="136" width="30" height="16"/></g>`:`<g fill="#d9a066"><rect x="66" y="30" width="30" height="60"/><rect x="104" y="18" width="36" height="70"/></g><g fill="#5c3d1e"><rect x="76" y="40" width="9" height="13"/><rect x="117" y="30" width="10" height="15"/></g><path d="M10 152V58h14v10h12V58h14v24h12V72h12v10h14V72h12v10h14V72h12v10h14V72h12v10h8V58h14v10h12V58h14v94z" fill="#b98a55"/><path d="M50 104h100M50 126h34M116 126h34M10 104h34M156 104h34" stroke="#8f6538" stroke-width="4"/><path d="M84 152v-26q16-18 32 0v26z" fill="#5c3d1e"/><path d="M160 84v24" stroke="#FF6B5E" stroke-width="5"/>`}</svg>`;
const boardArt=()=>{const col=['#FFC83D','#5BB8FF','#3ED6A8','#B18CFF','#FF6B5E'];let c='';for(let x=0;x<6;x++)for(let y=0;y<4;y++)if(!x||x===5||!y||y===3)c+=`<rect x="${x*32+5}" y="${y*32+12}" width="28" height="28" rx="6" fill="${(x+y)%3?'#6a57b8':col[(x*2+y)%5]}"/>`;return `<svg viewBox="0 0 200 150" aria-hidden="true">${c}<path d="M76 104V72l24-18 24 18v32z" fill="#FFC83D"/><path d="M98 34h5v8h7v5h-7v12h-5V47h-7v-5h7z" fill="#fff"/><path d="M92 104V88q8-10 16 0v16z" fill="#5c3d1e"/></svg>`};
/* ---- the games on this site. Each one shares the questions, teams and phones. ---- */
const LAPS=7,LAP=10;
const GAMES={
  promised:{title:'Promised Land',unit:'gold',blurb:'Open chests, steal gold and team up to beat Goliath.',tag:'Treasure',how:[['✅','The more of your team that gets it right, the better your treasure chest.'],['🎁','Chests hold gold, steals, swaps or nothing at all.'],['⚔️','At the end everyone fights Goliath together for huge bonus gold.']],topic:'David and Goliath',qs:DEFAULT_QUESTIONS,art:()=>chest(3,true)},
  jericho:{title:'Race to Jericho',unit:'steps',blurb:'March safely or charge for double. First team to 7 laps brings the walls down.',tag:'Race',how:[['✅','Right answers earn steps around the city.'],['🏃','March for safe steps, or Charge for double or nothing.'],['📯','First team to 7 laps brings the walls down.']],topic:'Joshua and Jericho',qs:JERICHO_QUESTIONS,art:()=>jericho(false)},
  pilgrim:{title:'The Pilgrim’s Board',unit:'talents',blurb:'Claim holy places, build churches and dioceses, and draw Providence and Trial cards.',topic:'From Bethel to the monasteries of Egypt',tag:'Strategy',how:[['🎲','Get half your team right and you choose between two moves.'],['⛪','Claim holy places and build churches. Every team that lands there gives you a gift.'],['🃏','Providence cards help you and Trial cards hurt. Share at Almsgiving to be blessed.']],qs:PILGRIM_QUESTIONS,art:()=>boardArt()},
  ...XG
};
const B=()=>S.game==='pilgrim';
/* The Pilgrim's Board, from Patrick's own game: 24 spaces around a 9 by 5 grid. c is the price, g the colour group. */
const N=24,HADES=8;
const GR={1:['The Patriarchs','#D9BE6B'],2:['The Exodus','#E08A4F'],3:['Galilee','#4FB3D9'],4:['The Jordan','#4FCB9B'],5:['Jerusalem','#E0679A'],6:['Coptic Cairo','#F2645A'],7:['Desert Monasteries','#A78BFA']};
const X=(n,k,e)=>({n,k,e}),L=(n,c,g)=>({n,c,g});
const SP=[X('Nativity','start','⭐'),L('Bethel',40,1),L('Beersheba',40,1),X('Providence','prov','🕊️'),L('Goshen',60,2),L('Mount Sinai',60,2),X('Almsgiving','share','🍞'),X('Trial','trial','⚖️'),X('Hades','hades','⛓️'),L('Nazareth',80,3),L('Cana',80,3),X('Providence','prov','🕊️'),X('Feast Day','feast','🎉'),L('Jordan River',100,4),L('Bethany',100,4),X('Trial','trial','⚖️'),L('Upper Room',120,5),L('Golgotha',120,5),L('Abu Serga',140,6),L('Hanging Church',140,6),X('Go to Hades','gohades','⬇️'),L('St. Bishoy',160,7),X('Almsgiving','share','🍞'),L('St. Anthony',180,7)];
const LV=['','🚩','⛪','⛪⛪'],PASS=60,DICE=['','⚀','⚁','⚂','⚃','⚄','⚅'];
const cell=i=>i<9?[i,0]:i<12?[8,i-8]:i<21?[20-i,4]:[0,24-i];
const r5=n=>Math.round(n/5)*5,upCost=(i,l)=>r5(SP[i].c*(l===1?.5:.75));
const paired=(bd,i)=>{const j=SP.findIndex((x,k)=>k!==i&&x.g&&x.g===SP[i].g);return !!(bd[i]&&bd[j]&&bd[i].o===bd[j].o)};
// The gift from a visitor doubles with a church, doubles again with a diocese, and doubles for a full colour pair.
const gift=(bd,i)=>{const b=bd[i];return b?r5(SP[i].c*.4*[0,1,2,4][b.l]*(paired(bd,i)?2:1)):0};
const worth=(bd,i)=>SP[i].c+(bd[i].l>1?upCost(i,1):0)+(bd[i].l>2?upCost(i,2):0);
const canUp=(bd,o,g)=>Object.keys(bd).map(Number).filter(i=>bd[i].o===o&&(bd[i].l===1||bd[i].l===2&&paired(bd,i))&&g>=upCost(i,bd[i].l)).sort((a,b)=>SP[b].c-SP[a].c).slice(0,3);
// Cards adapted from the Providence and Trial decks. n: talents, e: from or to every other team, m: move, b: blessing, h: Hades, p: per place owned.
const PROV=[['An icon of the Theotokos is venerated in your name',{n:60}],['You feed the hungry',{e:5}],['A monastery blesses your journey. Move forward 3',{m:3}],['You are given a blessing to keep',{b:1}],['Your name day is celebrated',{e:10}],['You copy Scripture for the poor',{n:40}],['Chrism is blessed at your parish',{n:30}],['Manna falls in the wilderness',{n:50}],['The Nile floods generously',{p:20}],['A good harvest comes from Goshen',{n:50}],['Loaves and fishes are multiplied',{n:55}],['You witness the Transfiguration. Move forward 5',{m:5}],['Your choir wins the competition',{e:10}],['You keep the fast faithfully',{n:40}],['A storm is calmed on your journey. Keep a blessing',{b:1}],['The Palm Sunday procession passes through your town',{n:35}]];
const TRIAL=[['Persecution scatters the faithful. Go back 3',{m:-3}],['Famine strikes the region',{n:-50}],['Bandits raid your caravan',{n:-40}],['Your well runs dry in the wilderness',{n:-30}],['The Nile fails to flood',{p:-15}],['A plague of locusts strikes your fields',{n:-40}],['Your donkey goes lame. Go back 2',{m:-2}],['A sandstorm delays your caravan. Go back 3',{m:-3}],['You give a generous tithe, and receive a blessing',{n:-30,b:1}],['You are called to serve as a deacon. Keep a blessing',{b:1}],['You are exiled. Go to Hades',{h:1}],['A fire damages your church',{n:-35}],['A storm sinks your supplies on the Nile',{n:-45}],['Your flock is scattered by wolves',{n:-30}]];
const val=t=>t.w??t.g;
const G=()=>GAMES[S.game],J=()=>S.game==='jericho';
const qsOf=g=>store.get('qs_'+g)||(g==='promised'&&store.get('qs'))||GAMES[g].qs;

/* ---- live link: the same messages go through several relays, so one being down doesn't matter ---- */
const local=['localhost','127.0.0.1'].includes(location.hostname);
const RELAYS=local?['ws://127.0.0.1:9001']:['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt'];
function link(room,role,onMsg,onStatus){
  const base='promised-land-game-v1/'+room+'/',sub=base+(role==='host'?'c':'s'),pub=base+(role==='host'?'s':'c');
  const cs=RELAYS.map(u=>{try{const c=mqtt.connect(u,{reconnectPeriod:3000,connectTimeout:8000,keepalive:20,clean:true});
    c.on('connect',()=>{c.subscribe(sub);st();onStatus('up')});c.on('close',st);c.on('error',()=>{});
    c.on('message',(t,m)=>{let d;try{d=JSON.parse(m.toString())}catch{return}if(d&&typeof d==='object')onMsg(d)});return c}catch{return null}}).filter(Boolean);
  function st(){onStatus(cs.some(c=>c.connected))}
  return {send(o){const m=JSON.stringify(o);cs.forEach(c=>c.connected&&c.publish(pub,m,{retain:role==='host'}))},close(){cs.forEach(c=>c.end(true))}};
}

/* ---- sound ---- */
let ac,mute=false;
function tone(f,t=0,d=.15,type='triangle',v=.16){if(mute)return;try{ac=ac||new AudioContext();const o=ac.createOscillator(),g=ac.createGain(),n=ac.currentTime+t;o.type=type;o.frequency.setValueAtTime(f,n);g.gain.setValueAtTime(v,n);g.gain.exponentialRampToValueAtTime(.001,n+d);o.connect(g).connect(ac.destination);o.start(n);o.stop(n+d)}catch{}}
const sfx={tick:()=>tone(900,0,.05,'square',.05),beat(i){tone([196,0,262,0,220,0,294,247][i%8]||98,0,.18,'triangle',.09)},go(){[523,659,784].forEach((f,i)=>tone(f,i*.08,.3))},right(){[523,659,784,1047].forEach((f,i)=>tone(f,i*.1,.35))},coin(){tone(988,0,.1,'square',.07);tone(1319,.09,.3,'square',.07)},steal(){tone(400,0,.3,'sawtooth',.08);tone(250,.15,.35,'sawtooth',.08)},empty(){tone(300,0,.25);tone(200,.22,.4)},hit1(){tone(110,0,.3,'sawtooth',.2);tone(60,.05,.4,'square',.14)},hit(){[0,.5,1].forEach(t=>{tone(90,t,.3,'sawtooth',.22);tone(60,t,.35,'square',.15)})},win(){[523,523,523,698,880,784,698,880,1047].forEach((f,i)=>tone(f,i*.16,.4))}};

/* ---- questions ---- */
function parse(txt){const out=[],errs=[];txt.replace(/\r/g,'').split(/\n\s*\n/).filter(b=>b.trim()).forEach((b,i)=>{const L=b.split('\n').map(s=>s.trim()).filter(Boolean),a=L.slice(1);const r=a.findIndex(x=>x[0]==='*');
  if(a.length!==4)errs.push(`Question ${i+1} needs exactly 4 answers.`);else if(a.filter(x=>x[0]==='*').length!==1)errs.push(`Question ${i+1} needs one * on the right answer.`);else out.push({lv:Number((L[0].match(/^\[([1-6])\]/)||[])[1])||0,q:L[0].replace(/^\[[1-6]\]\s*/,''),a:a.map(x=>x.replace(/^\*\s*/,'')),r})});
  if(!errs.length&&out.length<3)errs.push('Add at least 3 questions.');const n=out.length;out.forEach((q,i)=>{q.lv=q.lv||1+Math.floor(i*6/n)});return{out,errs}}

/* ---- difficulty: which level each round aims for (x runs from 0 at the first round to 1 at the last) ---- */
const LVN=['','Kids','Teen','Adult','Bachelor’s','Master’s','PhD'],LVC=['','#3ED6A8','#5BB8FF','#B18CFF','#FFC83D','#F59E3D','#FF6B5E'],LVX=[1,1,1.15,1.3,1.5,1.75,2],TOP=6;
// Climbs one level at a time from the start level to the top level, spread evenly over the game.
const climb=(from,to,x)=>Math.min(to,from+Math.floor(x*(to-from+.999)));
function buildQs(all,from,to,n){n=Math.min(n,all.length);const pool=all.slice(),out=[];for(let i=0;i<n;i++){const want=climb(from,to,n>1?i/(n-1):0);let d=Math.min(...pool.map(q=>Math.abs(q.lv-want))),c=pool.filter(q=>Math.abs(q.lv-want)===d);if(d)c=c.filter(q=>q.lv===Math.max(...c.map(q=>q.lv)));const q=c[rnd(0,c.length-1)];pool.splice(pool.indexOf(q),1);const o=[0,1,2,3];for(let k=3;k>0;k--){const j=rnd(0,k);[o[k],o[j]]=[o[j],o[k]]}out.push({lv:q.lv,q:q.q,a:o.map(x=>q.a[x]),r:o.indexOf(q.r)})}
  return out.sort((a,b)=>a.lv-b.lv)}
const lvl=()=>Q[S.qi]?.lv||1,pw=()=>LVX[lvl()];
/* ---- season ranking, kept on this laptop ---- */
const PTS=[10,8,6,5,4,3,2,1,1,1];
const season=()=>store.get('season')||{games:0,t:{}};
function award(){if(S.aw)return;S.aw=true;const pt=S.teams.map((t,i)=>PTS[placeOf(S.teams,i)]||1);S.pts=pt;if(!S.season)return;const z=season();z.games++;S.teams.forEach((t,i)=>{const e=z.t[t.n]=z.t[t.n]||{e:t.e,p:0,w:0,g:0,ok:0};e.p+=pt[i];e.g++;e.ok+=t.ok/Math.max(1,t.rn);if(placeOf(S.teams,i)===0)e.w++});store.set('season',z)}

/* ================= HOST ================= */
let S,net,Q=[],tm=null,online=false;
const nBoss=()=>S.game!=='promised'?0:Math.min(6,Math.floor(Q.length/3)),nMain=()=>Q.length-nBoss();
const isBoss=()=>S.qi>=nMain(),dbl=()=>S.game==='promised'&&!isBoss()&&S.qi>=Math.ceil(nMain()*2/3),tricky=()=>S.qi>=Math.ceil(nMain()/3);
const setup=Object.assign({n:8,secs:15,from:1,to:6,rounds:12,season:1},store.get('setup'));
const code=()=>Array.from({length:6},()=>'ABCDEFGHJKMNPQRSTUVWXYZ'[rnd(0,22)]).join('');
function save(){store.set('host',S)}
function pubState(){const q=Q[S.qi],showA=['count','chest','hit'].includes(S.phase);
  return{v:1,game:S.game,phase:S.phase,qi:S.qi,no:isBoss()?S.qi-nMain()+1:S.qi+1,boss:isBoss(),q:q&&['ask','show','count'].includes(S.phase)?q.q:'',a:q&&['ask','show','count'].includes(S.phase)?q.a:[],r:showA&&q?q.r:-1,teams:S.teams,counts:S.counts,ch:S.ch,lv:lvl(),bd:S.bd||{},pot:S.pot||0,rank:rank()}}
let lastSend=0;function push(){if(B())S.teams.forEach((t,i)=>{t.w=t.g+Object.entries(S.bd).reduce((a,[k,b])=>a+(b.o===i?worth(S.bd,k):0),0)});save();lastSend=Date.now();net&&net.send(pubState());draw()}
// Equal scores are split by who got more answers right over the whole game.
const beats=(a,b)=>val(a)-val(b)||Math.round(((a.ok||0)-(b.ok||0))*1000);
const placeOf=(T,i)=>T.filter(t=>beats(t,T[i])>0).length,ord=k=>k+1+(['st','nd','rd'][k]||'th');
const rank=()=>S.teams.map((t,i)=>i).sort((a,b)=>beats(S.teams[b],S.teams[a])||a-b);

function startHost(resume){if(resume&&!GAMES[resume.game||'promised'])resume=null;
  const g=resume?(resume.game||'promised'):cur;Q=resume?(resume.Q||parse(qsOf(g)).out):buildQs(parse(qsOf(g)).out,setup.from,Math.max(setup.from,setup.to),setup.rounds);
  if(resume)S=resume;else S={room:code(),phase:'lobby',qi:0,secs:setup.secs,season:setup.season,Q,teams:TEAMS.slice(0,setup.n).map(([e,n,c])=>({e,n,c,g:0,size:10,by:'',boost:false,ok:0,rn:0})),counts:{},ch:{},hp:100,log:{}};
  S.game=g;if(g==='pilgrim'&&!S.bd){S.bd={};S.pot=50;S.dk={};S.teams.forEach(t=>{t.g=100;t.pos=0})}
  if(XX()&&!S.xi){S.xi=1;S.teams.forEach(XX().init);S.r={};XX().start?.();if(XX().worth)S.teams.forEach(t=>{t.w=XX().worth(t)})}
  if(resume&&S.phase==='reveal')evn=(S.ev||[]).length-1;
  if(resume&&S.phase==='ask')S.ends=0;
  app.innerHTML=`<div class="host"><div class="top"><h1 id="ti"></h1><div class="tools"><span id="on"></span><button data-h="mute" id="mu">Sound on</button><button data-h="full">Full screen</button><button data-h="quit">End game</button></div></div><div class="main" id="mn"></div><div class="foot" id="ft"></div></div>`;
  net=link(S.room,'host',hostMsg,o=>{if(o==='up'){net&&net.send(pubState());return}online=o;draw()});
  setInterval(()=>{if(Date.now()-lastSend>2500){lastSend=Date.now();net.send(pubState())}},1000);
  push();
}
function hostMsg(m){
  const id=String(m.id||'').slice(0,20),i=Number(m.team);const t=S.teams[i];if(!t||!id||!Number.isInteger(i))return;
  if(m.t==='join'){if(t.by===id&&t.size===m.size)return;if(t.by&&t.by!==id&&!m.force)return;S.teams.forEach(x=>{if(x.by===id)x.by=''});t.by=id;if(m.size)t.size=Math.max(1,Math.min(40,Number(m.size)|0));sfx.go();return push()}
  if(t.by!==id||m.qi!==S.qi)return;
  if(m.t==='count')setCount(i,m.n);if(m.t==='x')return XX()&&xChoose(i,m.v,m.n);if(m.t==='pick')J()?move(i,m.c):B()?roll(i,m.c):openChest(i);if(m.t==='target')B()?(m.act===S.ch[i]?.act&&decide(i,m.to)):target(i,m.to);
}
function setCount(i,n){n=Number(n);if(S.phase!=='count'||!Number.isInteger(n))return;n=Math.max(0,Math.min(S.teams[i].size,n));if(S.counts[i]===n)return;S.counts[i]=n;sfx.tick();push()}
function makeChests(){S.ch={};const lastT=rank().at(-1);S.teams.forEach((t,i)=>{const n=S.counts[i]||0,r=n/t.size;let k=r>=.8?3:r>=.4?2:r>0?1:0;if(k&&t.boost)k=Math.min(3,k+1);if(k&&i===lastT&&S.qi>1)k=Math.min(3,k+1);t.boost=false;S.ch[i]={k,st:k?'pick':'done',type:k?'':'none',txt:k?'':'No chest this time'}})}
function makeMoves(){S.ch={};const lastT=rank().at(-1);S.teams.forEach((t,i)=>{const n=S.counts[i]||0;let k=Math.round(8*pw()*n/t.size);if(n&&!k)k=1;if(k&&t.boost)k+=2;if(k&&i===lastT&&S.qi>1)k+=2;t.boost=false;t.p=t.g;S.ch[i]={k,st:k?'pick':'done',type:k?'':'none',txt:k?'':'No steps this time'}})}
function move(i,c){const h=S.ch[i],t=S.teams[i];if(S.phase!=='chest'||!h||h.st!=='pick')return;h.st='done';
  if(c==='charge'){if(Math.random()<.5){t.g+=h.k*2;h.type='gold';h.txt=`Charged ${h.k*2} steps!`;sfx.right()}else{h.type='empty';h.txt='Tripped! 0 steps';sfx.empty()}}
  else{t.g+=h.k;h.type='swap';h.txt=`Marched ${h.k} steps`;sfx.coin()}
  push()}
/* The Pilgrim's Board: right answers earn talents, then the team chooses a move and what to build. */
function makeTurns(){S.ch={};const lastT=rank().at(-1);S.teams.forEach((t,i)=>{const n=S.counts[i]||0,sh=n/t.size,earn=r5(sh*100*pw())+(n&&t.boost?30:0);t.boost=false;t.g+=earn;
  let freed='';if(t.had){if(sh>=.5){t.had=false;freed='Freed from Hades! '}else return S.ch[i]={k:0,st:'done',type:'none',txt:'Still in Hades. Half the team right sets you free'}}
  if(!n)return S.ch[i]={k:0,st:'done',type:'none',txt:'No move this time'};
  const a=rnd(1,6);let b=rnd(1,5);if(b>=a)b++;S.ch[i]={k:1,st:'pick',earn,freed,opts:sh>=.5||i===lastT?[a,b].sort():[a],txt:''}})}
function drawCard(kind){const D=kind==='prov'?PROV:TRIAL;let d=S.dk[kind];if(!d||!d.length){d=D.map((_,i)=>i);for(let i=d.length-1;i>0;i--){const j=rnd(0,i);[d[i],d[j]]=[d[j],d[i]]}}const x=d.pop();S.dk[kind]=d;return D[x]}
function step(i,d){const t=S.teams[i];let p=t.pos+d,msg='';if(p>=N){p-=N;t.g+=PASS;msg=`Passed the Nativity +${PASS}. `}if(p<0)p+=N;t.pos=p;return msg}
const lose=(t,n)=>{const x=Math.min(t.g,n);t.g-=x;return x};
function toHades(t){if(t.free){t.free=false;return'Your blessing keeps you out of Hades!'}t.pos=HADES;t.had=true;return'Sent to Hades!'}
function roll(i,d){const c=S.ch[i],t=S.teams[i];d=Number(d);if(S.phase!=='chest'||!c||c.st!=='pick'||!c.opts.includes(d))return;
  c.d=d;c.st='done';c.type='swap';sfx.tick();land(i,(c.freed||'')+step(i,d),0);push()}
function land(i,pre,depth){const c=S.ch[i],t=S.teams[i],to=t.pos,sp=SP[to],b=S.bd[to];c.at=to;const say=(type,x)=>{c.type=type;c.txt=pre+x};
  if(sp.k==='start')say('gold','Resting at the Nativity');
  else if(sp.k==='hades')say('swap','Just visiting Hades');
  else if(sp.k==='gohades'){say(t.free?'swap':'empty',toHades(t));sfx.empty()}
  else if(sp.k==='feast'){t.g+=S.pot;say('gold',`Feast Day! Won the pot: +${S.pot}`);S.pot=50;sfx.right()}
  else if(sp.k==='share'){if(t.g>=30){c.st='target';c.act='share';c.low=rank().filter(j=>j!==i).at(-1);say('gold','Almsgiving: share 30?');return}say('swap','Nothing to share yet')}
  else if(sp.k){const[tx,f]=drawCard(sp.k),good=sp.k==='prov';c.card=[sp.k,tx];let end='';
    if(f.n>0){t.g+=f.n;end=` +${f.n}`}
    if(f.n<0||f.p<0){const own=Object.values(S.bd).filter(x=>x.o===i).length,amt=f.n?-f.n:-f.p*own;if(!f.b&&t.free&&amt){t.free=false;end='. Your blessing kept you safe'}else{const x=lose(t,amt);S.pot+=x;end=` −${x}`}}
    if(f.p>0){const x=f.p*Object.values(S.bd).filter(x=>x.o===i).length;t.g+=x;end=` +${x}`}
    if(f.e){let x=0;S.teams.forEach((o,j)=>{if(j!==i)x+=lose(o,f.e)});t.g+=x;end=` +${x} from the other teams`}
    if(f.b)t.free=true;if(f.h)end='. '+toHades(t);
    say(good?'gold':'empty',tx+end);good?sfx.coin():sfx.empty();
    if(f.m&&depth<2){const msg=step(i,f.m);return land(i,pre+tx+'. '+msg,depth+1)}}
  else if(!b){if(t.g>=sp.c){c.st='target';c.act='build';c.cost=sp.c;say('gold',`${sp.n}: claim it?`);return}say('empty',`${sp.n} costs ${sp.c}. Not enough yet`)}
  else if(b.o===i)say('swap',`Home at ${sp.n}`);
  else{const o=S.teams[b.o];if(t.free){t.free=false;say('swap',`Blessed! Free visit to the ${o.n}`)}else{const x=lose(t,gift(S.bd,to));o.g+=x;say('steal',`Gave ${x} to the ${o.n}`);sfx.steal()}}
  offer(i)}
// A team that isn't claiming a place this turn may build on one it already owns.
function offer(i){const c=S.ch[i],t=S.teams[i];if(t.had)return;const l=canUp(S.bd,i,t.g);if(l.length){c.st='target';c.act='any';c.list=l}}
function decide(i,y){const c=S.ch[i],t=S.teams[i];y=Number(y);if(S.phase!=='chest'||!c||c.st!=='target')return;const sp=SP[c.at];
  if(c.act==='any'){c.st='done';if(c.list.includes(y)&&S.bd[y]&&S.bd[y].l<3&&t.g>=upCost(y,S.bd[y].l)){const b=S.bd[y];t.g-=upCost(y,b.l);b.l++;c.type='gold';c.txt=b.l===2?`Built a church at ${SP[y].n}`:`${SP[y].n} is now a diocese!`;sfx.right()}return push()}
  c.st='done';
  if(y!==1){c.type='swap';c.txt=c.act==='share'?'Kept their talents':'Saved their talents';offer(i);return push()}
  if(c.act==='share'){t.g-=30;S.teams[c.low].g+=30;t.free=true;c.type='gold';c.txt=`Shared 30 with the ${S.teams[c.low].n}. Blessed!`;offer(i)}
  else if(S.bd[c.at]){c.type='empty';c.txt=`Too late! The ${S.teams[S.bd[c.at].o].n} claimed it first`;sfx.empty();return push()}
  else{t.g-=c.cost;S.bd[c.at]={o:i,l:1};c.type='gold';c.txt=`Claimed ${sp.n}`+(paired(S.bd,c.at)?'. Colour pair complete!':'')}
  sfx.coin();push()}
const reached=()=>S.teams.some(t=>t.g>=LAPS*LAP);
function openChest(i){const c=S.ch[i],t=S.teams[i];if(S.phase!=='chest'||!c||c.st!=='pick')return;
  const w=!tricky()?[92,0,0,8]:[[],[52,12,8,28],[52,23,11,14],[56,26,12,6]][c.k];let x=Math.random()*100,k=0;while(k<3&&x>=w[k]){x-=w[k];k++}
  if(k===1&&!S.teams.some((o,j)=>j!==i&&o.g>0))k=0;
  c.type=['gold','steal','swap','empty'][k];
  if(k===0){const[a,b]=[[],[10,30],[30,70],[60,120]][c.k],g=Math.round(rnd(a,b)*pw()/5)*5*(dbl()?2:1);t.g+=g;c.st='done';c.txt=`+${g} gold`;sfx.coin()}
  else if(k===3){c.st='done';c.txt='Empty!';sfx.empty()}
  else{c.st='target';c.txt=k===1?'Steal! From who?':'Swap! With who?';sfx.steal()}
  push()}
function target(i,to){const c=S.ch[i],t=S.teams[i];to=Number(to);if(S.phase!=='chest'||!c||c.st!=='target')return;
  if(to===-1&&c.type==='swap'){c.st='done';c.txt='Kept their own gold';return push()}
  const o=S.teams[to];if(!o||to===i)return;
  if(c.type==='steal'){const g=Math.min(o.g,Math.max(10,Math.round(o.g*[0,.1,.15,.25][c.k]/5)*5));o.g-=g;t.g+=g;c.txt=`Stole ${g} from ${o.n}!`}else{[t.g,o.g]=[o.g,t.g];c.txt=`Swapped gold with ${o.n}!`}
  c.st='done';sfx.steal();push()}
function finishChests(){if(B())return S.teams.forEach((t,i)=>{if(S.ch[i].st==='pick')roll(i,S.ch[i].opts[0]);while(S.ch[i].st==='target')decide(i,0)});if(J())return S.teams.forEach((t,i)=>move(i,'march'));S.teams.forEach((t,i)=>{if(S.ch[i]?.st==='pick')openChest(i);const c=S.ch[i];if(c?.st==='target'){if(c.type==='steal')target(i,rank().find(j=>j!==i));else target(i,-1)}})}
function doHit(){let sum=0,tot=0;S.log={};S.teams.forEach((t,i)=>{const n=S.counts[i]||0;sum+=n;tot+=t.size;const all=n===t.size,g=Math.round(200*n/t.size/5)*5+(all?50:0);t.g+=g;S.log[i]=[g,all]});S.dmg=Math.round(32*6/Math.max(1,nBoss())*sum/tot);S.hp=Math.max(0,S.hp-S.dmg);sfx.hit()}
function ask(){S.phase='ask';S.counts={};S.ch={};S.ends=0;push()}
function next(){
  clearTimeout(next.t);const p=S.phase;
  if(p==='lobby'){sfx.go();S.phase='how';return push()}
  if(p==='how')return ask();
  if(p==='ask'){if(!S.ends){S.ends=Date.now()+(S.secs+(lvl()>=4?10:0))*1000;sfx.go();save();draw();run()}else toShow();return}
  if(p==='show'){if(S.cd>0)return;S.phase='count';sfx.right();return push()}
  if(p==='count'){S.teams.forEach((t,i)=>{t.ok=(t.ok||0)+(S.counts[i]||0)/t.size;t.rn=(t.rn||0)+1});if(isBoss()){doHit();S.phase='hit'}else{XX()?makeX():J()?makeMoves():B()?makeTurns():makeChests();S.phase='chest'}return push()}
  if(p==='chest'&&XX()){if(S.teams.some((_,i)=>S.ch[i].st==='pick'))xFill();return xReveal()}
  if(p==='reveal'){if(evn<S.ev.length-1){clearTimeout(evT);evn=S.ev.length-1;return draw()}S.phase='score';return push()}
  if(p==='chest'){if(Object.values(S.ch).some(c=>c.st!=='done'))return finishChests();S.phase='score';return push()}
  if(p==='score'){if((B()||XX())&&S.qi+1>=Q.length){S.phase='won';sfx.win();return push()}if(J()&&(reached()||S.qi+1>=Q.length)){S.phase='shout';return push()}S.qi++;if(isBoss()){S.phase='intro';S.hp=100;return push()}return ask()}
  if(p==='intro')return ask();
  if(p==='hit'){if(S.hp<=0){S.phase='won';sfx.win()}else if(S.qi+1>=Q.length)S.phase='shout';else{S.qi++;return ask()}return push()}
  if(p==='shout'){S.hp=0;S.phase='won';sfx.hit();setTimeout(sfx.win,1500);return push()}
  if(p==='won'){award();S.phase='final';sfx.win();return push()}
  if(p==='final'){S.phase='table';return push()}
}
function run(){clearInterval(tm);let last=-1,b=0,lb=0;tm=setInterval(()=>{if(S.phase!=='ask'||!S.ends)return clearInterval(tm);const l=Math.ceil((S.ends-Date.now())/1000);if(Date.now()-lb>240){lb=Date.now();sfx.beat(b++)}if(l!==last){last=l;if(l<=5)sfx.tick();drawTimer(l)}if(l<=0)toShow()},100)}
function toShow(){clearInterval(tm);S.phase='show';S.cd=3;push();const f=()=>{if(S.phase!=='show')return;S.cd--;S.cd?sfx.tick():sfx.right();drawTimer();foot();if(S.cd>0)setTimeout(f,900)};sfx.tick();setTimeout(f,900)}
function drawTimer(l){const e=$('#tm');if(!e)return;if(S.phase==='show'){e.textContent=S.cd>0?S.cd:'SHOW!';e.className='timer hot'}else{e.textContent=l??(S.ends?Math.max(0,Math.ceil((S.ends-Date.now())/1000)):'');e.className='timer'+(l<=5?' hot':'')}}
const cols=()=>S.teams.length<=4?S.teams.length:Math.ceil(S.teams.length/2);
const tile=(t,i,h,cls='')=>`<div class="t ${cls}" style="--c:${esc(t.c)}"><div class="n">${t.e} ${esc(t.n)}</div>${h}</div>`;
const qHtml=(small,r=-1)=>{const q=Q[S.qi];return `<div class="${small?'small':''}" style="display:grid;gap:2vh"><div class="q big">${esc(q.q)}</div><div class="ans">${q.a.map((a,i)=>`<div class="a ${r<0?'':i===r?'yes':'no'}"><i>${hand(i+1)}<small>${SIGNS[i]}</small></i><span>${esc(a)}</span></div>`).join('')}</div></div>`};
let key='',disp=[],tokT;
function tokens(){const nu=key!==tokens.k;tokens.k=key;S.teams.forEach((t,i)=>{if(nu||disp[i]===undefined)disp[i]=S.ch[i].d?(t.pos-S.ch[i].d+N)%N:t.pos;else if((t.pos-disp[i]+N)%N>9)disp[i]=t.pos});
  const place=()=>{const at={};S.teams.forEach((t,i)=>{const p=disp[i],[x,y]=cell(p),n=at[p]=(at[p]||0)+1,e=$('#k'+i);if(!e)return;e.style.left=(x+.16+((n-1)%5)*.17)/9*100+'%';e.style.top=(y+.83-Math.floor((n-1)/5)*.26)*20+'%'})};place();clearInterval(tokT);
  tokT=setInterval(()=>{if(!$('#bd'))return clearInterval(tokT);let go=false;S.teams.forEach((t,i)=>{if(disp[i]!==t.pos){disp[i]=(disp[i]+1)%N;go=true}});place();if(!go)clearInterval(tokT)},260)}
function draw(){if(!S||!$('#mn'))return;const p=S.phase,k=p+S.qi,fresh=k!==key;key=k;
  $('#on').innerHTML=`<i class="dot ${online?'on':''}"></i>${online?'Phones can connect':'No phone link: use this screen'}`;
  $('#ti').textContent=['lobby','how','won','final','table'].includes(p)?G().title:J()&&p==='shout'?'The seventh day':p==='intro'||isBoss()?'Goliath battle'+(p==='intro'||p==='shout'?'':`: question ${S.qi-nMain()+1}`):`Question ${S.qi+1}${J()?`  ·  first to ${LAPS} laps`:` of ${nMain()}`}`+(dbl()?'  ·  DOUBLE GOLD':'');
  const M=h=>fresh&&($('#mn').innerHTML=h,$('#mn')._h=null),grid=`<div class="teams" id="tg" style="--cols:${cols()}">${S.teams.map((_,i)=>`<div id="t${i}" style="display:grid;min-width:0"></div>`).join('')}</div>`;
  if(p==='lobby'){const url=location.origin+location.pathname.replace(/index\.html$/,'')+'#'+S.room;
    if(fresh){const q=qrcode(0,'M');q.addData(url);q.make();M(`<div class="lobby"><div style="text-align:center"><div class="qr">${q.createSvgTag({scalable:true,margin:0})}</div><p class="soft" style="margin:.6em 0 .2em">Game code</p><div class="code">${S.room}</div></div><div><h1 style="font-size:2em">Teachers, scan to join</h1><p class="soft">Or open <b>${esc(location.host+location.pathname.replace(/index\.html$/,'').replace(/\/$/,''))}</b> and type the code. Without a phone, set the number of kids here.</p>${grid}</div></div>`)}
    S.teams.forEach((t,i)=>put('#t'+i,tile(t,i,t.by?`<div class="r" style="color:var(--green)">✓ Phone in</div><div class="r">${t.size} kids</div>`:`<div class="step"><button data-h="sz" data-i="${i}" data-n="-1" aria-label="Fewer kids">−</button><span>${t.size}</span><button data-h="sz" data-i="${i}" data-n="1" aria-label="More kids">+</button></div>`)))}
  if(p==='how')M(`<h1 style="font-size:2.6em;text-align:center">How to play</h1><div class="how">${G().how.map(([e,x],i)=>`<div><span>${e}</span><b>${i+1}</b><p>${x}</p></div>`).join('')}</div>`);
  if(XX())xDraw(p,fresh,M);
  if(p==='ask'||p==='show'){const up=S.qi>0&&Q[S.qi].lv>Q[S.qi-1].lv;M(`<div class="qtop"><div class="lvb" style="--l:${LVC[lvl()]}">${up?'<b>LEVEL UP!</b> ':''}${'★'.repeat(lvl())}${'☆'.repeat(TOP-lvl())} ${LVN[lvl()]}${pw()>1?` <small>Worth ×${pw()}</small>`:''}</div><div class="timer" id="tm"></div></div>${qHtml()}`);drawTimer()}
  if(p==='count'){M(qHtml(true,Q[S.qi].r)+`<div class="big" style="font-size:1.4em;text-align:center">Teachers: how many of your kids got it right?</div>`+grid);
    S.teams.forEach((t,i)=>{const n=S.counts[i];put('#t'+i,tile(t,i,`<div class="step"><button data-h="ct" data-i="${i}" data-n="-1" aria-label="Fewer">−</button><span class="v">${n===undefined?'…':n}<small style="font-size:.5em"> / ${t.size}</small></span><button data-h="ct" data-i="${i}" data-n="1" aria-label="More">+</button></div>`,n===undefined?'':'done'))})}
  if(p==='chest'&&J()){M(`<div class="big" style="font-size:2em;text-align:center">March or charge?</div>`+grid);
    S.teams.forEach((t,i)=>{const c=S.ch[i];put('#t'+i,tile(t,i,c.st==='pick'?`<div class="v">${c.k} steps</div><div class="row"><button data-h="mv" data-i="${i}" data-c="march">March</button><button data-h="mv" data-i="${i}" data-c="charge">Charge</button></div>`:`<div style="font-size:2.4em;line-height:1.1">${{gold:'🏃',swap:'🚶',empty:'💥'}[c.type]||'😴'}</div><div class="r big" style="color:${{gold:'var(--gold)',swap:'var(--blue)',empty:'var(--red)'}[c.type]||'var(--soft)'}">${esc(c.txt)}</div>`,c.st==='done'?'done':''))})}
  if(p==='chest'&&B()){
    M(`<div class="board" id="bd">${SP.map((_,i)=>{const[x,y]=cell(i);return `<div class="sp" id="s${i}" style="grid-column:${x+1};grid-row:${y+1}"></div>`}).join('')}<div class="mid2" style="--cols:${cols()}">${S.teams.map((_,i)=>`<div id="t${i}" style="display:grid;min-width:0;min-height:0"></div>`).join('')}</div>${S.teams.map((t,i)=>`<i class="tok" id="k${i}" style="border-color:${t.c}">${t.e}</i>`).join('')}</div>`);
    SP.forEach((sp,i)=>{const b=S.bd[i],o=b&&S.teams[b.o];const e=$('#s'+i);e.style.setProperty('--c',o?o.c:sp.k?'#6a57b8':'transparent');e.style.setProperty('--g',sp.g?GR[sp.g][1]:'transparent');e.className='sp'+(sp.k?' spc':'');put('#s'+i,`<b>${sp.n}</b>`+(sp.k?`<span class="bi">${sp.e}</span>${sp.k==='feast'?`<small>Pot ${S.pot}</small>`:''}`:o?`<span class="bi">${LV[b.l]}<small>${o.e}</small></span><small>Gift ${gift(S.bd,i)}${paired(S.bd,i)?' ★':''}</small>`:`<small>Claim ${sp.c}</small>`))});
    S.teams.forEach((t,i)=>{const c=S.ch[i];put('#t'+i,tile(t,i,`<div class="gold big">${t.g}${t.free?' 🕊️':''}${t.had?' ⛓️':''}</div>`+(c.st==='pick'?`<div class="row">${c.opts.map(d=>`<button data-h="rl" data-i="${i}" data-n="${d}">Move ${d}</button>`).join('')}</div>`:`<div class="r" style="color:${{gold:'var(--gold)',steal:'var(--red)',empty:'var(--red)',swap:'var(--blue)'}[c.type]||'var(--soft)'}">${esc(c.txt)}</div>`+(c.st!=='target'?'':c.act==='any'?`<div class="row">${c.list.slice(0,2).map(p=>`<button data-h="dc" data-i="${i}" data-n="${p}">⛪ ${SP[p].n}</button>`).join('')}<button data-h="dc" data-i="${i}" data-n="0">Save</button></div>`:`<div class="row"><button data-h="dc" data-i="${i}" data-n="1">${c.act==='share'?'Share':'Claim'}</button><button data-h="dc" data-i="${i}" data-n="0">Save</button></div>`)),c.st==='done'?'done':''))});
    tokens()}
  if(p==='chest'&&!J()&&!B()&&!XX()){M(`<div class="big" style="font-size:2em;text-align:center">Open your chests!</div>`+grid);
    S.teams.forEach((t,i)=>{const c=S.ch[i];put('#t'+i,tile(t,i,(c.k&&c.st!=='target'?chest(c.k,c.st!=='pick'&&c.type!=='empty',c.st==='pick'?'shake':''):'')+`<div class="r big" style="color:${{gold:'var(--gold)',steal:'var(--red)',swap:'var(--blue)'}[c.type]||'var(--soft)'}">${c.st==='pick'?TIER[c.k][0]+' chest':esc(c.txt)}</div>`+(c.st==='pick'?`<button data-h="op" data-i="${i}" style="font-size:.7em;padding:.2em .8em">Open here</button>`:c.st==='target'?`<div class="row">${S.teams.map((o,j)=>j===i?'':`<button data-h="tg" data-i="${i}" data-n="${j}" aria-label="${esc(o.n)}">${o.e}</button>`).join('')}${c.type==='swap'?`<button data-h="tg" data-i="${i}" data-n="-1">Keep</button>`:''}</div>`:''),c.st==='done'?'done':''))})}
  if(p==='score'&&J()){M(`<div class="jer"><div class="ring" id="rg">${jericho(false)}${S.teams.map((t,i)=>`<i id="r${i}" style="border-color:${t.c}">${t.e}</i>`).join('')}</div><div id="ln" style="display:grid;gap:1vh"></div></div>`);
    put('#ln',rank().map((i,k)=>{const t=S.teams[i];return `<div class="lane j" style="--c:${t.c}"><div class="n">${k+1}. ${t.e} ${esc(t.n)}</div><div class="track"><div class="bar" style="width:${Math.min(100,Math.round(t.g/(LAPS*LAP)*100))}%"></div></div><div class="g">${t.g>=LAPS*LAP?'Done!':'Lap '+(Math.floor(t.g/LAP)+1)}</div><button data-h="bo" data-i="${i}" class="${t.boost?'on':''}">${t.boost?'✓ +2 steps':'Quiet bonus'}</button></div>`}).join(''));
    if(fresh){const t0=performance.now(),k0=key;const f=n=>{if(key!==k0||!$('#rg'))return;const u=Math.min(1,(n-t0)/1800),z=1-(1-u)**3;S.teams.forEach((t,i)=>{const a=((t.p??t.g)+(t.g-(t.p??t.g))*z)/LAP*2*Math.PI-Math.PI/2,R=34+i%3*6,e=$('#r'+i);e.style.left=50+R*Math.cos(a)+'%';e.style.top=50+R*Math.sin(a)+'%'});if(u<1)requestAnimationFrame(f)};requestAnimationFrame(f)}}
  if(p==='score'&&!J()){const mx=Math.max(1,...S.teams.map(val));M(`<div id="ln" style="display:grid;gap:1.3vh"></div>`);
    put('#ln',rank().map((i,k)=>{const t=S.teams[i];return `<div class="lane" style="--c:${t.c}"><div class="n">${k+1}. ${t.e} ${esc(t.n)}</div><div class="track"><div class="bar" style="width:${Math.round(val(t)/mx*100)}%"></div></div><div class="g">${val(t)}</div><button data-h="bo" data-i="${i}" class="${t.boost?'on':''}">${t.boost?(B()?'✓ +30 next':XX()?'✓ Power up':'✓ Better chest'):'Quiet bonus'}</button></div>`}).join(''))}
  if(p==='intro')M(`<div class="bossrow">${goliath('')}<div><h1 style="font-size:3.4em;color:var(--red)">Goliath is here!</h1><p style="font-size:1.6em">All teams fight together. Every right answer hits him.</p><p class="gold" style="font-size:1.6em"><b>Up to 250 gold per question. Anyone can still win!</b></p></div></div>`);
  if(p==='hit'){M(`<div class="bossrow">${goliath(S.hp<=0?'hit dead':'hit')}<div style="display:grid;gap:2vh"><h1 style="font-size:2.6em">${S.hp<=0?'He’s down!':`Hit for ${S.dmg}!`}</h1><div class="hp"><i style="width:${Math.min(100,S.hp+S.dmg)}%"></i></div><div>Goliath: ${S.hp} health left</div>${grid}</div></div>`);
    if(fresh)setTimeout(()=>{const b=$('.hp i');if(b)b.style.width=S.hp+'%'},300);S.teams.forEach((t,i)=>put('#t'+i,tile(t,i,`<div class="v gold">+${S.log[i][0]}</div><div class="r">${S.log[i][1]?'Perfect hit!':''}</div>`)))}
  if(p==='shout'&&J())M(`<div class="bossrow">${jericho(false,'shake2')}<div><h1 style="font-size:3em">${reached()?'Seven laps done!':'It’s the last lap!'}</h1><p style="font-size:1.8em">Blow your trumpets, then everyone together:<br><b class="gold" style="font-size:1.7em">SHOUT!</b></p></div></div>`);
  if(p==='won'&&J())M(`<div class="bossrow">${jericho(true)}<div><h1 style="font-size:3.4em;color:var(--gold)">The walls came down!</h1><p style="font-size:1.7em">God did what he promised. Now, which team marched the furthest?</p></div></div>`);
  if(p==='shout'&&!J())M(`<div class="bossrow">${goliath('')}<div><h1 style="font-size:3em">He’s wobbling!</h1><p style="font-size:1.8em">Everyone shout together to knock him down:<br><b class="gold" style="font-size:1.4em">“In the name of the Lord!”</b></p></div></div>`);
  if(p==='won'&&B())M(`<div class="bossrow">${boardArt()}<div><h1 style="font-size:3.4em;color:var(--gold)">The pilgrimage is complete!</h1><p style="font-size:1.7em">We’ve added up every team’s talents, places and churches. Who used their talents best?</p></div></div>`);
  if(p==='won'&&XX())M(`<div class="bossrow">${XX().art()}<div><h1 style="font-size:3.4em;color:var(--gold)">${XX().won[0]}</h1><p style="font-size:1.7em">${XX().won[1]}</p></div></div>`);
  if(p==='won'&&!J()&&!B()&&!XX())M(`<div class="bossrow">${goliath('dead')}<div><h1 style="font-size:3.6em;color:var(--gold)">Goliath is defeated!</h1><p style="font-size:1.7em">You did it together. Now, which team has the most gold?</p></div></div>`);
  if(p==='final'&&fresh){const r=rank(),o=[r[1],r[0],r[2]].filter(i=>i!==undefined),pos=i=>r.indexOf(i);
    M(`<div class="pod">${o.map(i=>{const t=S.teams[i],k=pos(i);return `<div style="height:${[56,44,36][k]}vh;animation-delay:${[2.4,1.2,.2][k]}s"><span class="e">${t.e}</span><b style="font-size:1.7em;color:${t.c}">${esc(t.n)}</b><b class="gold" style="font-size:1.5em">${val(t)} ${G().unit}</b><span style="font-size:1.3em">${ord(placeOf(S.teams,i))} place</span></div>`}).join('')}</div><p style="text-align:center;margin:0" class="soft">${r.slice(3).map((i,k)=>`${placeOf(S.teams,i)+1}. ${esc(S.teams[i].n)} ${val(S.teams[i])}`).join(' &nbsp; ')}</p>${Array.from({length:40},()=>`<i class="conf" style="left:${rnd(0,99)}vw;background:${TEAMS[rnd(0,9)][2]};animation-duration:${rnd(3,7)}s;animation-delay:${rnd(2,6)}s"></i>`).join('')}`)}
  if(p==='table'){const z=season(),sr=Object.entries(z.t).sort((a,b)=>b[1].p-a[1].p||b[1].w-a[1].w||b[1].ok-a[1].ok);
    M(`<div class="tabs ${S.season?'':'one'}"><div><h1>Final ranking</h1><table class="rk"><tr><th></th><th>Team</th><th>${G().unit}</th><th>Right</th><th>Points</th></tr>${rank().map(i=>{const t=S.teams[i];return `<tr style="--c:${t.c}"><td>${ord(placeOf(S.teams,i))}</td><td>${t.e} ${esc(t.n)}</td><td>${val(t)}</td><td>${Math.round((t.ok||0)/Math.max(1,t.rn)*100)}%</td><td class="gold">+${(S.pts||[])[i]??''}</td></tr>`}).join('')}</table><p class="soft">Equal scores are split by who got more questions right.</p></div>${S.season?`<div><h1>Season ranking</h1>${seasonTable(sr)}</div>`:''}</div>`)}
  foot()}
const seasonTable=sr=>`<table class="rk"><tr><th></th><th>Team</th><th>Points</th><th>Wins</th><th>Games</th></tr>${sr.map(([n,e],k)=>`<tr style="--c:${(TEAMS.find(t=>t[1]===n)||[])[2]||'#6a57b8'}"><td>${k+1}</td><td>${esc(e.e)} ${esc(n)}</td><td class="gold">${e.p}</td><td>${e.w}</td><td>${e.g}</td></tr>`).join('')}</table>`;
function seasonView(){const z=season(),sr=Object.entries(z.t).sort((a,b)=>b[1].p-a[1].p||b[1].w-a[1].w||b[1].ok-a[1].ok);app.innerHTML=`<div class="hub"><h1 class="gold">Season ranking</h1>${sr.length?`<p class="soft" style="text-align:center;margin:0">${z.games} ${z.games===1?'game':'games'} played. 10 points for 1st, then 8, 6, 5, 4, 3, 2 and 1.</p>${seasonTable(sr)}`:'<p style="text-align:center">No games finished yet. Play one and the ranking starts here.</p>'}<div style="display:flex;gap:12px;justify-content:center"><button class="go" data-h="home">Back to the games</button>${sr.length?'<button data-h="wipe">Start a new season</button>':''}</div></div>`}
function foot(){const p=S.phase,miss=S.teams.filter((_,i)=>S.counts[i]===undefined).length,open=Object.values(S.ch).filter(c=>c.st!=='done').length,on=S.teams.filter(t=>t.by).length;
  const JL=J()&&{count:['Get moving',miss?`Waiting for ${miss} ${miss===1?'team':'teams'}. A team left blank counts as 0.`:'All teams are in!'],chest:[open?'March the rest':'See the race',open?`${open} still choosing. March is safe. Charge is double or nothing.`:''],score:[reached()||S.qi+1>=Q.length?'The final shout':'Next question','Tap Quiet bonus to give the quietest team 2 extra steps next time.'],shout:['Bring the walls down!',''],won:['Show the winners','']}[p];
  const BL=B()&&{count:['Move the teams',miss?`Waiting for ${miss} ${miss===1?'team':'teams'}. A team left blank counts as 0.`:'All teams are in!'],chest:[open?'Finish the round':'See the scores',open?`${open} still choosing. Own both places of one colour and visitors give double.`:'Scores count talents plus every place and church.'],score:[S.qi+1>=Q.length?'Finish the game':'Next question','Tap Quiet bonus to give the quietest team 30 extra talents next time.']}[p];
  const XL=XX()&&{count:['Choose your moves',miss?`Waiting for ${miss} ${miss===1?'team':'teams'}. A team left blank counts as 0.`:'All teams are in!'],chest:[open?'Reveal anyway':'REVEAL!',open?`${open} still choosing. Tap an icon to choose for a team without a phone.`:'Everyone is locked in…'],reveal:[evn<(S.ev||[]).length-1?'Skip ahead':'See the scores',''],score:[S.qi+1>=Q.length?'Finish the game':'Next question','Tap Quiet bonus to give the quietest team extra power next time.'],won:['Show the winners','']}[p];
  const L=JL||BL||XL||{how:['Let’s go!','Read these out loud.'],lobby:['Start the game',`${on} of ${S.teams.length} phones in. Teams without a phone can be scored on this screen.`],ask:S.ends?['Skip the timer','Whisper with your team. Don’t show yet!']:['Start whisper time','Read the question out loud first.'],show:[S.cd>0?'Get ready…':'Reveal the answer','One arm up high, and keep it there.'],count:[isBoss()?'Attack!':'Get the chests',miss?`Waiting for ${miss} ${miss===1?'team':'teams'}. A team left blank counts as 0.`:'All teams are in!'],chest:[open?'Open the rest':'See the scores',open?`${open} still opening.`:tricky()?'':'Steals and swaps are coming soon…'],score:[S.qi+1>=nMain()?'Meet the boss':'Next question','Tap Quiet bonus for the quietest team to upgrade their next chest.'],intro:['Fight!',''],hit:[S.hp<=0?'Celebrate!':S.qi+1>=Q.length?'One last throw':'Next question',''],shout:['Knock him down!',''],won:['Show the winners',''],final:['Full ranking',''],table:null}[p];
  put('#ft',L?`<span class="soft">${L[1]}</span><button class="go" data-h="next">${L[0]}</button>`:`<span></span><button class="go" data-h="again">Back to all games</button>`)}

/* ================= SETUP ================= */
let cur='promised';
function home(){const old=store.get('host'),can=old&&old.phase&&old.phase!=='final';
  app.innerHTML=`<div class="hub"><h1 class="gold">${esc(SITE_NAME)}</h1><div class="joinbar"><label for="cd">Teachers, join with the code on the big screen</label><div><input id="cd" maxlength="6" autocomplete="off" autocapitalize="characters" placeholder="CODE"><button class="go" data-h="join">Join</button></div></div>${can?`<button data-h="resume">Carry on the last game of ${GAMES[old.game||'promised'].title}</button>`:''}<div class="hrow"><h2>Pick a game to run on the laptop</h2><button data-h="season">🏆 Season ranking</button></div><div class="cards">${Object.entries(GAMES).map(([k,g])=>`<button class="gc" data-h="setup" data-g="${k}"><span class="art">${g.art()}</span><em>${g.tag}</em><b>${g.title}</b><span class="soft">${g.blurb}</span><small>${g.topic}</small></button>`).join('')}</div></div>`;
  $('#cd').onkeydown=e=>{if(e.key==='Enter')joinCode()}}
function joinCode(){const v=$('#cd').value.trim().toUpperCase();if(/^[A-Z]{6}$/.test(v)){location.hash=v}else $('#cd').focus()}
function setupView(){const all=parse(qsOf(cur)).out,n=Math.min(setup.rounds,all.length),b=(k,v,l)=>`<button data-h="set" data-k="${k}" data-n="${v}" class="${setup[k]===v?'on':''}">${l??v}</button>`;
  const to=Math.max(setup.from,setup.to),lv=Array.from({length:n},(_,i)=>climb(setup.from,to,n>1?i/(n-1):0));
  app.innerHTML=`<div class="host"><div class="top"><h1>${GAMES[cur].title}: settings</h1></div><div class="main"><div class="setup"><div class="r"><b>Start at</b>${[1,2,3].map(l=>b('from',l,LVN[l])).join('')}</div><div class="r"><b>Climb up to</b>${[1,2,3,4,5,6].filter(l=>l>=setup.from).map(l=>`<button data-h="set" data-k="to" data-n="${l}" class="${to===l?'on':''}">${LVN[l]}</button>`).join('')}<div class="lvs"><span>${lv.map(l=>`<i style="height:${l*16.6}%;background:${LVC[l]}"></i>`).join('')}</span><p class="soft">${[...new Set(lv)].map(l=>`${lv.filter(x=>x===l).length} ${LVN[l]}`).join(' → ')}. Harder questions are worth more.</p></div></div><div class="r"><b>Rounds</b>${b('rounds',8,'8 quick')}${b('rounds',12,'12 normal')}${b('rounds',18,'18 long')}</div><div class="r"><b>Teams (one teacher each)</b>${[3,4,5,6,7,8,9,10].map(v=>b('n',v)).join('')}</div><div class="r"><b>Whisper time</b>${[10,15,20,30].map(v=>b('secs',v,v+' sec')).join('')}<span class="soft">+10 from Bachelor’s up</span></div><div class="r"><b>Season ranking</b>${b('season',1,'Count this game')}${b('season',0,'Just for fun')}</div><div class="r"><b>Questions</b>${all.length} to draw from, mixed up every game<button data-h="edit">Change the questions</button></div></div></div><div class="foot"><button data-h="home">Back</button><button class="go" data-h="create">Open the game</button></div></div>`}
function editView(){app.innerHTML=`<div class="host"><div class="top"><h1>Questions</h1></div><div class="main"><div class="soft">Write the question, then 4 answers under it. Put a * in front of the right one. Leave a blank line between questions. Start a question with [1] for kids, up to [6] for PhD.${cur==='promised'?' The last third of each game becomes the boss battle.':''}</div><textarea id="tx" spellcheck="true" aria-label="Questions"></textarea><div class="err" id="er"></div></div><div class="foot"><button data-h="reset">Put back ${GAMES[cur].topic}</button><button class="go" data-h="saveq">Save</button></div></div>`;$('#tx').value=qsOf(cur)}

/* ================= TEACHER PHONE ================= */
let P=null,me=null,size=10,pend=null,force=false,pNet,pOn=false,seen=0;
function startPhone(room){me=store.get('me')||{id:Math.random().toString(36).slice(2,12)};if(me.room!==room)me={id:me.id,room,team:-1};store.set('me',me);size=me.size||10;
  app.innerHTML=`<div class="ph"><div class="bar1" id="pb"></div><div class="mid" id="pm"></div></div>`;
  pNet=link(room,'phone',m=>{if(m.v!==1||!Array.isArray(m.teams))return;seen=Date.now();P=m;check();phone()},o=>{if(o!=='up'){pOn=o;phone()}});
  setInterval(()=>{if(pend){pNet.send(pend)}phone()},1500);
  try{navigator.wakeLock?.request('screen').catch(()=>{});document.addEventListener('visibilitychange',()=>{if(!document.hidden)navigator.wakeLock?.request('screen').catch(()=>{})})}catch{}
  phone()}
function tell(o){pend={id:me.id,team:me.team,qi:P.qi,...o};pNet.send(pend);phone()}
function check(){if(!pend)return;const t=P.teams[pend.team],c=P.ch[pend.team];
  if(pend.t==='join'?t?.by===me.id&&t.size===pend.size:pend.qi!==P.qi||(pend.t==='count'?P.phase!=='count'||P.counts[pend.team]===pend.n:pend.t==='x'?c?.st!=='pick'||c.path.length>pend.n:pend.t==='pick'?c?.st!=='pick':c?.st!=='target'||c.act!==pend.act))pend=null}
function phone(){if(!$('#pm'))return;const pg=GAMES[P?.game]||GAMES.promised,pj=pg===GAMES.jericho,live=pOn&&Date.now()-seen<9000;const t=P&&P.teams[me.team],mine=t&&t.by===me.id;
  put('#pb',`<span>${t&&(mine||pend)?`${esc(t.e)} ${esc(t.n)}`:esc(SITE_NAME)}</span><span>${mine?`<span class="gold">${Number(t.g)} ${pg.unit}</span> `:''}<i class="dot ${live?'on':''}" style="margin:0 0 0 8px"></i></span>`);
  const W=(big,h,s='')=>put('#pm',`<div class="hug">${big}</div><h2>${h}</h2><div class="soft">${s}</div>`);
  if(!P)return W('📡','Connecting…','Keep this page open. If it takes more than 20 seconds, check the code and turn Wi-Fi off to use mobile data.');
  if(!mine){if(pend?.t==='join')return W('⏳','Joining…');
    return put('#pm',`<h2>How many kids are in your team?</h2><div class="step" style="justify-content:center;font-size:1.6em"><button data-p="sz" data-n="-1" aria-label="Fewer">−</button><b style="min-width:2em">${size}</b><button data-p="sz" data-n="1" aria-label="More">+</button></div><h2>Tap your team</h2><div class="pick">${P.teams.map((o,i)=>`<button data-p="team" data-n="${i}" class="${o.by?'tk':''}" style="--c:${esc(o.c)}">${esc(o.e)} ${esc(o.n)}${o.by?'<br><small>Taken</small>':''}</button>`).join('')}</div>`)}
  const c=P.ch[me.team],p=P.phase;
  if(p==='lobby')return put('#pm',`<div class="hug">${esc(t.e)}</div><h2>You’re leading the ${esc(t.n)}!</h2><div class="soft">${t.size} kids. Look at the big screen, we start soon.</div><button data-p="leave">Change team or number</button>`);
  if(p==='ask'||p==='show')return put('#pm',`<div style="color:${LVC[P.lv]||''};font-weight:800">${'★'.repeat(P.lv||1)} ${LVN[P.lv]||''}</div><h2>${esc(P.q)}</h2><div style="text-align:left;display:grid;gap:8px">${P.a.map((a,i)=>`<div><b style="color:${HC[i]}">${SIGNS[i]}:</b> ${esc(a)}</div>`).join('')}</div><div class="soft">${p==='ask'?'Help your team whisper and agree.':'Arms up! Get ready to count.'}</div>`);
  if(p==='count'){const n=pend?.t==='count'?pend.n:P.counts[me.team];return put('#pm',`<div class="sign">${hand(P.r+1)}</div><h2>Count the <span style="color:${HC[P.r]}">${SIGNS[P.r].toLowerCase()}s</span></h2><div class="soft">If they’re facing you, that’s the arm on your ${P.r%2?'left':'right'}.</div><div class="soft">The answer was ${esc(P.a[P.r])}. How many of your kids got it right?</div><div class="nums">${Array.from({length:t.size+1},(_,i)=>`<button data-p="ct" data-n="${i}" class="${n===i?'on':''}">${i}</button>`).join('')}</div><div class="soft">${n===undefined?'':pend?'Sending…':'Sent! Tap another number to fix it.'}</div>`)}
  if(p==='how')return W('📖','How to play','Read the big screen with your team.');
  if(XG[P.game]&&['chest','reveal','score','won'].includes(p))return xPhone(t,c||{},p,W);
  if(p==='chest'&&c&&P.game==='pilgrim'){if(!c.k)return W(t.had?'⛓️':'😴',esc(c.txt),'Get ready for the next one!');
    if(c.st==='pick'){const see=d=>{const q=(t.pos+d)%N,sp=SP[q],b=P.bd[q],o=b&&P.teams[b.o],ps=t.pos+d>=N,mate=sp.g&&SP.findIndex((x,k)=>k!==q&&x.g===sp.g),pr=sp.g&&!b&&P.bd[mate]?.o===me.team;
        return `<b>${sp.n}</b><br><small>${sp.k?{start:'Rest and collect',prov:'Draw a Providence card',trial:t.free?'Draw a Trial card (you’re blessed)':'Draw a Trial card',share:'Share and be blessed',feast:`Win the pot: ${Number(P.pot)}`,hades:'Just visiting',gohades:t.free?'You’re blessed: safe':'Sent to Hades!'}[sp.k]:!b?(t.g+(ps?PASS:0)>=sp.c?`Free to claim for ${sp.c}`:`Costs ${sp.c}, too much for now`):b.o===me.team?'Your own place':t.free?'You’re blessed: free visit':`Give ${gift(P.bd,q)} to the ${esc(o.n)}`}${pr?'<br><span class="gold">★ Completes your colour pair!</span>':''}${ps?`<br>Pass the Nativity: +${PASS}`:''}</small>`};
      return put('#pm',pend?`<h2>Moving…</h2>`:`<div class="soft">${esc(c.freed)}Your team earned ${Number(c.earn)} talents.</div><h2>${c.opts.length>1?'Pass the phone to a kid! Choose your move':'Pass the phone to a kid! Tap to move'}</h2>${c.opts.map(d=>`<button data-p="mv" data-c="${Number(d)}" class="mvb"><span class="die">${DICE[d]}</span><span>${see(Number(d))}</span></button>`).join('')}${c.opts.length<2?'<div class="soft">Get half your team right to choose between two moves.</div>':''}`)}
    if(c.st==='target'){const sp=SP[c.at],low=P.teams[c.low],T=Number(t.g);
      if(pend)return put('#pm',`<h2>One moment…</h2>`);
      if(c.act==='share')return put('#pm',`<div class="hug">🍞</div><h2>Share 30 with the ${esc(low?.n)}?</h2><div class="soft">You’ll be blessed: the next gift, Trial or trip to Hades won’t cost you.</div><button class="go" data-p="tg" data-n="1">Share 30</button><button data-p="tg" data-n="0">Not now</button>`);
      if(c.act==='build')return put('#pm',`<div class="hug">🚩</div><h2>Claim ${sp.n}?</h2><div class="soft"><b style="color:${GR[sp.g][1]}">${GR[sp.g][0]}</b><br>It costs ${Number(c.cost)}. You have ${T}. Teams that land here give you a gift.</div><button class="go" data-p="tg" data-n="1">Claim for ${Number(c.cost)}</button><button data-p="tg" data-n="0">Save our talents</button>`);
      return put('#pm',`<div class="soft">${esc(c.txt)}</div><h2>Build on one of your places?</h2><div class="soft">You have ${T} talents.</div>${c.list.map(q=>{const b=P.bd[q];return b?`<button data-p="tg" data-n="${Number(q)}" class="mvb"><span class="die">⛪</span><span><b>${b.l===1?'Church':'Diocese'} at ${SP[q].n}</b><br><small>Costs ${upCost(q,b.l)}. Gift goes from ${gift(P.bd,q)} to ${gift({...P.bd,[q]:{o:b.o,l:b.l+1}},q)}</small></span></button>`:''}).join('')}<button data-p="tg" data-n="0">Save our talents</button>`)}
    return W({gold:'🎉',steal:'🎁',swap:'🙂',empty:'😬'}[c.type]||'',esc(c.txt),`You have ${Number(t.g)} talents. Take the phone back, teacher!`)}
  if(p==='chest'&&c&&pj){if(!c.k)return W('😴','No steps this time','Get the next one!');
    if(c.st==='pick')return put('#pm',pend?`<h2>Off you go…</h2>`:`<h2>Pass the phone to a kid!</h2><button data-p="mv" data-c="march" style="background:#23618c;padding:18px"><span class="hug">🚶</span><br><b style="font-size:1.4em">March</b><br>Safe: ${Number(c.k)} steps</button><button data-p="mv" data-c="charge" style="background:#8c2f39;padding:18px"><span class="hug">🏃</span><br><b style="font-size:1.4em">Charge</b><br>Double or nothing: ${Number(c.k)*2} or 0</button>`);
    return W({gold:'🏃',swap:'🚶',empty:'💥'}[c.type]||'',esc(c.txt),'Take the phone back, teacher!')}
  if(p==='chest'&&c){if(!c.k)return W('😅','No chest this time','Get the next one!');
    if(c.st==='pick')return put('#pm',pend?`<h2>Opening…</h2>`:`<h2>Pass the phone to a kid!</h2><div class="soft">Pick one ${TIER[c.k]?.[0].toLowerCase()} chest</div><div class="chests">${[0,1,2].map(i=>`<button data-p="pick" aria-label="Chest ${i+1}">${chest(c.k,false)}</button>`).join('')}</div>`);
    if(c.st==='target')return put('#pm',pend?`<h2>Going…</h2>`:`<h2>${c.type==='steal'?'🖐️ Steal from who?':'🔄 Swap all your gold with who?'}</h2><div class="pick">${P.teams.map((o,i)=>i===me.team?'':`<button data-p="tg" data-n="${i}" style="--c:${esc(o.c)}">${esc(o.e)} ${esc(o.n)}<br><span class="gold">${Number(o.g)}</span></button>`).join('')}</div>${c.type==='swap'?`<button data-p="tg" data-n="-1">Keep our own gold</button>`:''}`);
    return W({gold:'💰',steal:'🖐️',swap:'🔄',empty:'🕸️'}[c.type]||'',esc(c.txt),'Take the phone back, teacher!')}
  if(p==='final'||p==='table'){const k=placeOf(P.teams,me.team);return W(['🥇','🥈','🥉'][k]||'🎉',`You came ${ord(k)}!`,`${Number(val(t))} ${pg.unit}. Well played, ${esc(t.n)}!`)}
  if(pj&&(p==='shout'||p==='won'))return W('🎺',p==='won'?'The walls came down!':'Get ready to shout!','Look at the big screen.');
  if(P.game==='pilgrim'&&p==='won')return W('⛪','The pilgrimage is complete!','Look at the big screen.');
  if(p==='intro'||p==='hit'||p==='shout'||p==='won')return W('⚔️',p==='won'?'Goliath is defeated!':'Goliath battle!','Look at the big screen.');
  W('👀','Look at the big screen',`You’re number ${placeOf(P.teams,me.team)+1} of ${P.teams.length}.`)}

/* ================= CLICKS ================= */
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset,n=Number(d.n),i=Number(d.i);
  if(d.h){b.blur();const h={season:seasonView,wipe(){if(confirm('Clear the season ranking and start again?')){store.set('season',null);seasonView()}},setup(){if(d.g)cur=d.g;setupView()},home,edit:editView,join:joinCode,create(){startHost()},resume(){startHost(store.get('host'))},set(){setup[d.k]=n;store.set('setup',setup);setupView()},reset(){$('#tx').value=GAMES[cur].qs},saveq(){const v=$('#tx').value,r=parse(v);if(r.errs.length)return $('#er').textContent=r.errs[0];store.set('qs_'+cur,v);setupView()},
    next,mute(){mute=!mute;b.textContent=mute?'Sound off':'Sound on'},full(){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()},quit(){if(confirm('End this game and go back to the start?')){store.set('host',null);location.reload()}},again(){store.set('host',null);location.reload()},
    sz(){const t=S.teams[i];t.size=Math.max(1,Math.min(40,t.size+n));push()},ct(){const c=S.counts[i];setCount(i,c===undefined?(n>0?S.teams[i].size:0):c+n)},op(){openChest(i)},mv(){move(i,d.c)},rl(){roll(i,n)},xc(){xChoose(i,d.v)},dc(){decide(i,n)},tg(){target(i,n)},bo(){const v=!S.teams[i].boost;S.teams.forEach(t=>t.boost=false);S.teams[i].boost=v;if(v)sfx.coin();push()}}[d.h];h&&h()}
  if(d.p){const h={sz(){size=Math.max(1,Math.min(40,size+n));phone()},team(){const o=P.teams[n],f=!!o.by&&o.by!==me.id;if(f&&!confirm(`Another phone has the ${o.n}. Take over?`))return;me.team=n;me.size=size;store.set('me',me);tell({t:'join',size,force:f})},leave(){me.team=-1;phone()},ct(){tell({t:'count',n})},pick(){tell({t:'pick'})},mv(){tell({t:'pick',c:d.c})},xc(){tell({t:'x',v:d.v,n:P.ch[me.team].path.length})},tg(){tell({t:'target',to:n,act:P.ch[me.team]?.act})}}[d.p];h&&h()}});
document.addEventListener('keydown',e=>{if(S&&(e.key===' '||e.key==='ArrowRight'||e.key==='PageDown')&&!e.repeat){e.preventDefault();$('#ft .go')?.click()}});
addEventListener('hashchange',()=>location.reload());
const hc=location.hash.slice(1).toUpperCase();/^[A-Z]{6}$/.test(hc)?startPhone(hc):home();
