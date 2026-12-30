import subprocess,time,random
from playwright.sync_api import sync_playwright
b=subprocess.Popen(['node','broker.js']);time.sleep(2);random.seed(5)
try:
 with sync_playwright() as p:
  br=p.chromium.launch();errs=[];h=br.new_context(viewport={'width':1280,'height':720}).new_page();h.on('pageerror',lambda e:errs.append(str(e)))
  h.goto('http://localhost:8080/');h.screenshot(path='j_hub.png');m=br.new_context(viewport={'width':390,'height':780}).new_page();m.goto('http://localhost:8080/');m.screenshot(path='j_hubm.png')
  h.click('[data-g=jericho]');h.click('[data-h=edit]');h.click('[data-h=saveq]');h.click('[data-h=set][data-k=n][data-n="10"]');h.click('[data-h=create]');h.wait_for_timeout(800);room=h.inner_text('.code');ph=[]
  for i in range(6):
   g=br.new_context(viewport={'width':390,'height':780}).new_page();g.on('pageerror',lambda e:errs.append('P'+str(e)));g.goto('http://localhost:8080/')
   g.fill('#cd',room);g.click('[data-h=join]');g.wait_for_selector('.pick');g.click(f'[data-p=team][data-n="{i}"]');g.wait_for_selector('text=leading the');ph.append(g)
  nxt=lambda:h.click('#ft .go');ph_=lambda:h.evaluate('S.phase');nxt();sh=set();n=0
  while ph_()!='final':
   n+=1;assert n<150;s=ph_();q=h.evaluate('S.qi')
   if s=='ask':nxt();h.wait_for_timeout(150);nxt();h.wait_for_timeout(2300);nxt();continue
   if s=='count':
    for g in ph:g.wait_for_selector('.nums');g.click(f'[data-p=ct][data-n="{random.choice([0,5,8,10])}"]')
    for i in range(6,10):h.click(f'#t{i} [data-h=ct][data-n="1"]')
    h.wait_for_function('Object.keys(S.counts).length==10');nxt();continue
   if s=='chest':
    if q==1:h.wait_for_timeout(400);h.screenshot(path='j_pick.png')
    for i,g in enumerate(ph):
     if h.evaluate(f'S.ch[{i}].st')=='pick':
      g.wait_for_selector('[data-c=charge]')
      if 'pp' not in sh:sh.add('pp');g.screenshot(path='j_phone.png')
      ch=random.choice(['march','charge']);g.click('[data-p=mv][data-c=%s]'%ch)
      if ch=='charge':g.wait_for_selector('.mt');g.wait_for_timeout(300);g.click('[data-p=stop]')
      h.wait_for_function(f"S.ch[{i}].st=='done'")
    h.click('#t7 [data-c=charge]')
    if q==3:h.wait_for_timeout(400);h.screenshot(path='j_moved.png')
    nxt();h.wait_for_timeout(300)
    if ph_()=='chest':nxt()
    continue
   h.wait_for_timeout(2100)
   if s=='score' and q>3:h.screenshot(path='j_score.png');h.click('[data-h=bo] >> nth=4')
   if s!='score':h.screenshot(path=f'j_{s}.png')
   nxt();h.wait_for_timeout(100)
  h.wait_for_timeout(3500);h.screenshot(path='j_final.png');print('Q',h.evaluate('S.qi+1'),h.evaluate('S.teams.map(t=>t.n+t.g)'),errs)
finally:b.kill()
