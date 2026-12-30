import subprocess,time,random,sys
from playwright.sync_api import sync_playwright
b=subprocess.Popen(['node','broker.js']);time.sleep(2);random.seed(29)
try:
 with sync_playwright() as p:
  br=p.chromium.launch();errs=[];h=br.new_context(viewport={'width':1280,'height':720}).new_page();h.on('pageerror',lambda e:errs.append(str(e)));h.goto('http://localhost:8080/');h.screenshot(path='b_hub.png');h.click('[data-g=pilgrim]');h.click('[data-h=set][data-k=n][data-n="10"]');h.click('[data-h=create]');h.wait_for_timeout(700);room=h.inner_text('.code');ph=[]
  for i in range(7):
   g=br.new_context(viewport={'width':390,'height':780}).new_page();g.on('pageerror',lambda e:errs.append('P'+str(e)));g.goto('http://localhost:8080/#'+room);g.wait_for_selector('.pick');g.click(f'[data-p=team][data-n="{i}"]');g.wait_for_selector('text=leading the');ph.append(g)
  st=lambda e:h.evaluate(e);nxt=lambda:h.click('#ft .go');nxt();n=0;ev={};sh=set()
  while st('S.phase')!='final':
   n+=1;assert n<200;s=st('S.phase');q=st('S.qi')
   if s=='ask':nxt();h.wait_for_timeout(120);nxt();h.wait_for_timeout(2300);nxt();continue
   if s=='count':
    for g in ph:g.wait_for_selector('.nums');g.click(f'[data-p=ct][data-n="{random.choice([0,4,7,9,10])}"]')
    for i in range(7,10):h.click(f'#t{i} [data-h=ct][data-n="1"]')
    h.wait_for_function('Object.keys(S.counts).length==10');nxt();continue
   if s=='chest':
    if q==5:h.wait_for_timeout(300);h.screenshot(path='b_pick.png')
    for i,g in enumerate(ph):
     if st(f'S.ch[{i}].st')=='pick':
      g.wait_for_selector('.mvb')
      if q==5 and 'a' not in sh:sh.add('a');g.screenshot(path='b_p1.png')
      g.locator('.mvb').nth(random.randrange(g.locator('.mvb').count())).click();h.wait_for_function(f"S.ch[{i}].st!='pick'")
      while st(f'S.ch[{i}].st')=='target':
       g.wait_for_selector('[data-p=tg]');a=st(f'S.ch[{i}].act')
       if a not in sh:sh.add(a);g.screenshot(path=f'b_p_{a}.png')
       m=g.locator('[data-p=tg]').count();g.click('[data-p=tg] >> nth=%d'%(0 if random.random()<.85 else m-1));h.wait_for_function(f"S.ch[{i}].st=='done'||S.ch[{i}].act!='{a}'");g.wait_for_timeout(150)
      t=st(f'S.ch[{i}].type');ev[t]=ev.get(t,0)+1
    for i in (7,8):
     if h.locator(f'#t{i} [data-h=rl]').count():h.click(f'#t{i} [data-h=rl] >> nth=0')
     while h.locator(f'#t{i} [data-h=dc]').count():h.click(f'#t{i} [data-h=dc] >> nth=0')
    h.wait_for_timeout(1900 if q in(5,12) else 100)
    if q in(5,12):h.screenshot(path=f'b_board{q}.png');print(q,h.evaluate('[...document.querySelectorAll(".mid2 .t,.sp")].filter(e=>e.scrollHeight>e.clientHeight+2||e.scrollWidth>e.clientWidth+2).map(e=>e.innerText.replace(/\\n/g,"|"))'))
    assert st('S.teams.every(t=>t.g>=0&&Number.isInteger(t.g)&&t.pos>=0&&t.pos<24)');nxt()
    if st('S.phase')=='chest':nxt()
    continue
   if q==5:h.wait_for_timeout(1500);h.screenshot(path='b_score.png')
   if s=='won':h.screenshot(path='b_won.png')
   nxt();h.wait_for_timeout(60)
  h.wait_for_timeout(3500);h.screenshot(path='b_final.png');print(st('Object.values(S.bd).map(b=>b.l).join()'),st('S.pot'),ev,st('S.teams.map(t=>t.n+" "+t.g+"/"+t.w)'),st('Object.keys(S.bd).length'),errs)
finally:b.kill()
