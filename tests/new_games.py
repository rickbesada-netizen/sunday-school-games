import subprocess,time,random,sys
from playwright.sync_api import sync_playwright
games=sys.argv[1].split(',');N=int(sys.argv[2]);b=subprocess.Popen(['node','broker.js']);time.sleep(2);random.seed(int(sys.argv[3]))
try:
 with sync_playwright() as p:
  br=p.chromium.launch()
  for G in games:
   errs=[];ctx=[];c=br.new_context(viewport={'width':1280,'height':720});ctx.append(c);h=c.new_page();h.set_default_timeout(9000);h.on('pageerror',lambda e:errs.append(str(e)));h.goto('http://localhost:8080/');h.screenshot(path='g_hub.png',full_page=True)
   h.click(f'[data-g={G}]');h.wait_for_timeout(200);h.screenshot(path='g_setup.png');print(h.evaluate('[...document.querySelectorAll(".main")].map(e=>e.scrollHeight-e.clientHeight)'));h.click(f'[data-h=set][data-k=n][data-n="{N}"]');h.click('[data-h=create]');h.wait_for_timeout(600);room=h.inner_text('.code');ph=[]
   for i in range(4):
    c=br.new_context(viewport={'width':390,'height':780});ctx.append(c);g=c.new_page();g.set_default_timeout(9000);g.on('pageerror',lambda e:errs.append('P'+str(e)));g.goto('http://localhost:8080/#'+room);g.wait_for_selector('.pick');g.click(f'[data-p=team][data-n="{i}"]');g.wait_for_selector('text=leading the');ph.append(g)
   st=lambda e:h.evaluate(e);nxt=lambda:h.click('#ft .go');nxt();h.wait_for_timeout(200);h.screenshot(path=f'g_{G}_how.png');n=0;lead=[];over=set()
   def ov(k):
    for x in st('[...document.querySelectorAll(".main .t,.main .cs,.main .duel,.main .rl,.ban,.main,.how div")].filter(e=>e.scrollHeight>e.clientHeight+3||e.scrollWidth>e.clientWidth+3).map(e=>e.className.split(" ")[0]+":"+(e.scrollHeight-e.clientHeight)+","+(e.scrollWidth-e.clientWidth))'):over.add(k+' '+x)
   while st('S.phase')!='table':
    n+=1;assert n<200;s=st('S.phase');q=st('S.qi')
    if s=='count':
     for g in ph:g.wait_for_selector('.nums');g.click(f'[data-p=ct][data-n="{random.choice([0,3,6,8,10])}"]')
     for i in range(4,N):h.evaluate(f'setCount({i},{random.choice([0,4,6,8,10])})')
     h.wait_for_function(f'Object.keys(S.counts).length=={N}');nxt();h.wait_for_timeout(100);ov('chest')
     if st('S.phase')!='chest':continue
     if q==4:h.screenshot(path=f'g_{G}_choose.png')
     for i,g in enumerate(ph):
      k=0
      while st(f'S.ch[{i}].st')=='pick':
       k+=1;assert k<5;L=st(f'S.ch[{i}].path.length');g.wait_for_selector('[data-p=xc]')
       if i==0 and q==4:g.screenshot(path=f'g_{G}_p{L}.png')
       m=g.locator('[data-p=xc]').count();g.locator('[data-p=xc]').nth(random.randrange(m)).click();g.wait_for_timeout(120);
       if g.locator('.mt').count():g.screenshot(path='g_meter.png');g.wait_for_timeout(random.randrange(500));g.click('[data-p=stop]')
       h.wait_for_function(f"S.ch[{i}].st!='pick'||S.ch[{i}].path.length>{L}");g.wait_for_timeout(60)
     h.evaluate("""()=>{S.teams.forEach((t,i)=>{let k=0;while(S.ch[i].st==='pick'&&k++<4){const o=xOpts(i);xChoose(i,o[Math.floor(Math.random()*o.length)].v)}})}""")
     nxt();E=st('S.ev.length')
     for e in range(E):
      h.evaluate(f'clearTimeout(evT);evn={e};draw()');ov('rev')
      if q==6 and e==min(2,E-1):h.wait_for_timeout(450);h.screenshot(path=f'g_{G}_rev.png')
     assert st('S.teams.every(t=>Number.isInteger(t.g)&&t.g>=0&&(t.s===undefined||t.s>=0)&&(t.u===undefined||t.u>=0))'),st('S.teams')
     lead.append(st('rank()[0]'));assert E>0;nxt();ph[0].wait_for_timeout(120)
     if q==6:ph[0].screenshot(path=f'g_{G}_ps.png')
     continue
    if s=='ask' and q in(0,9):h.screenshot(path=f'g_{G}_q{q}.png')
    if s in('ask','show'):h.evaluate("clearInterval(tm);S.phase='count';push()");continue
    nxt()
   h.wait_for_timeout(200);h.screenshot(path='g_table.png');print([q['lv'] for q in st('Q')],st('S.teams.map((t,i)=>placeOf(S.teams,i)).sort().join()'));v=st('S.teams.map(val)');print(G,N,'leaders',lead,'changes',sum(a!=b for a,b in zip(lead,lead[1:])),'final',sorted(v)[::-1],'overflow',sorted(over)[:8],'errs',errs[:3],flush=True)
   for c in ctx:c.close()
finally:b.kill()
