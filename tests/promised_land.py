import subprocess,time,random
from playwright.sync_api import sync_playwright
b=subprocess.Popen(['node','broker.js']);time.sleep(2);random.seed(3)
try:
 with sync_playwright() as p:
  br=p.chromium.launch();errs=[]
  hc=br.new_context(viewport={'width':1280,'height':720});h=hc.new_page();h.on('pageerror',lambda e:errs.append('H '+str(e)));h.on('dialog',lambda d:d.accept())
  h.goto('http://localhost:8080/');h.screenshot(path='o_home.png');h.click("[data-g=promised]");h.screenshot(path='o_setup.png');h.click('[data-h=create]');h.wait_for_timeout(1000)
  room=h.inner_text('.code');ph=[]
  for i in range(7):
   c=br.new_context(viewport={'width':390,'height':780});g=c.new_page();g.on('pageerror',lambda e:errs.append('P '+str(e)));g.on('dialog',lambda d:d.accept())
   g.goto('http://localhost:8080/#'+room);g.wait_for_selector('.pick');
   if i==0:g.screenshot(path='p_join.png')
   g.click(f'[data-p=team][data-n="{i}"]');g.wait_for_selector('text=leading the');ph.append(g)
  h.wait_for_timeout(500);h.screenshot(path='o_lobby.png');assert h.locator('text=Phone in').count()==7
  nxt=lambda:h.click('#ft .go');phase=lambda:h.evaluate('S.phase')
  nxt();shots=set();n=0;types={}
  def shot(k,pg=None,pre='o_'):
   if k not in shots:shots.add(k);(pg or h).screenshot(path=pre+k+'.png')
  while phase()!='final':
   n+=1;assert n<200;s=phase();q=h.evaluate('S.qi')
   if s=='ask':
    shot('ask');nxt();h.wait_for_timeout(200);shot('timer')
    if q==1:h.reload();h.click('[data-h=resume]');h.wait_for_timeout(1200);assert phase()=='ask';nxt();h.wait_for_timeout(200)
    nxt();h.wait_for_timeout(2300);shot('show');nxt();continue
   if s=='count':
    for i,g in enumerate(ph):
     g.wait_for_selector('.nums');
     if i==0:shot('count',g,'p_')
     g.click(f'[data-p=ct][data-n="{random.choice([0,4,7,9,10])}"]')
    h.click('#t7 [data-h=ct][data-n="-1"]');h.click('#t7 [data-h=ct][data-n="1"]')
    h.wait_for_function('Object.keys(S.counts).length==8');h.wait_for_timeout(500);shot('count');nxt();continue
   if s=='chest':
    shot('chest1')
    for i,g in enumerate(ph):
     if h.evaluate(f'S.ch[{i}].st')=='pick':
      g.wait_for_selector('.chests');shot('chest',g,'p_');g.click('[data-p=pick] >> nth=1');h.wait_for_function(f"S.ch[{i}].st!='pick'")
      if h.evaluate(f'S.ch[{i}].st')=='target':
       g.wait_for_selector('.pick');shot('target',g,'p_');shot('target');before=h.evaluate('S.teams.reduce((a,t)=>a+t.g,0)');g.click('.pick [data-p=tg] >> nth=0');h.wait_for_function(f"S.ch[{i}].st=='done'");assert before==h.evaluate('S.teams.reduce((a,t)=>a+t.g,0)')
      k=h.evaluate(f'S.ch[{i}].type');types[k]=types.get(k,0)+1
    h.wait_for_timeout(500)
    if q==9:h.screenshot(path='o_chest2.png')
    nxt();continue
   h.wait_for_timeout(2600 if s in('hit','score') and s+'x' not in shots else 100);shots.add(s+'x');
   if s=='score' and q==5:h.click('[data-h=bo] >> nth=3')
   if s=='score' and q==5:h.screenshot(path='o_score5.png')
   shot(s);nxt();h.wait_for_timeout(100)
  h.wait_for_timeout(4000);h.screenshot(path='o_final.png');ph[0].wait_for_timeout(500);ph[0].screenshot(path='p_final.png')
  print(types,h.evaluate('S.teams.map(t=>t.n+t.g)'),'hp',h.evaluate('S.hp'),'overflow',h.evaluate('document.querySelector(".main").scrollHeight-document.querySelector(".main").clientHeight'),'errs',errs)
finally:b.kill()
