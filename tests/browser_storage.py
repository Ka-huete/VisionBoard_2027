import subprocess,time
from playwright.sync_api import sync_playwright
srv=subprocess.Popen(['python','-m','http.server','8771','--bind','127.0.0.1'],cwd='/mnt/data/visionboard_develop',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
try:
 time.sleep(.7)
 with sync_playwright() as p:
  browser=p.chromium.launch(executable_path='/opt/pw-browsers/chromium-1228/chrome-linux64/chrome',headless=True,args=['--no-sandbox'])
  page=browser.new_page();errors=[];page.on('pageerror',lambda e:errors.append(str(e)))
  page.goto('http://127.0.0.1:8771/')
  page.wait_for_function("document.documentElement.dataset.storage==='ready'")
  page.get_by_role('button',name='Objectifs').click()
  page.locator('#add').click()
  page.locator('input[name=title]').fill('Test IndexedDB')
  page.locator('#form button.primary').click()
  page.wait_for_function("async()=>{const r=indexedDB.open('vision-board-2027');return await new Promise(resolve=>{r.onsuccess=()=>{const t=r.result.transaction('snapshots');const q=t.objectStore('snapshots').get('active');q.onsuccess=()=>resolve(q.result?.goals?.some(x=>x.title==='Test IndexedDB'))}})}")
  page.reload();page.wait_for_function("document.documentElement.dataset.storage==='ready'")
  assert 'Test IndexedDB' in page.locator('#list').inner_text()
  # Recover after losing the localStorage copy: IndexedDB remains available.
  page.evaluate("localStorage.removeItem('vision-board-2027-v1')")
  page.reload();page.wait_for_function("document.documentElement.dataset.storage==='ready'")
  assert 'Test IndexedDB' in page.locator('#list').inner_text()
  # Simulate a pending journal newer than the committed IndexedDB snapshot.
  page.evaluate('''()=>{const x=JSON.parse(localStorage.getItem('vision-board-2027-v1')||'null');const data=x||{version:1,goals:[],tasks:[],metrics:[],finance:[],reviews:[],settings:{subgoals:[],rewards:[],recurrences:[],occurrences:{}}};data.goals.push({id:crypto.randomUUID(),title:'Journal Recovery',status:'todo'});localStorage.setItem('vb2027-idb-pending',JSON.stringify({token:'recovery-test',data}));}''')
  page.reload();page.wait_for_function("document.documentElement.dataset.storage==='ready'")
  page.get_by_role('button',name='Vision Board').click()
  assert 'Journal Recovery' in page.locator('#cards').inner_text()
  assert page.evaluate("localStorage.getItem('vb2027-idb-pending')") is None
  assert not errors,errors
  print('PASS Chromium: UI persistence, reload, IndexedDB recovery, pending journal replay')
  browser.close()
finally:srv.terminate();srv.wait()
