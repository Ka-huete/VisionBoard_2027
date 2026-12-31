'use strict';
/* V2 development bridge. Existing V1-shaped UI, IndexedDB persistence and localStorage recovery journal.
   No network calls. Does not delete the legacy key or rewrite business data. */
(()=>{
 const KEY='vision-board-2027-v1',JOURNAL='vb2027-idb-pending',DB='vision-board-2027',STORE='snapshots';
 const valid=x=>x&&x.version===1&&['goals','tasks','metrics','finance','reviews'].every(k=>Array.isArray(x[k]))&&x.settings&&typeof x.settings==='object';
 const clone=x=>structuredClone(x);
 function open(){return new Promise((resolve,reject)=>{const r=indexedDB.open(DB,1);r.onupgradeneeded=()=>{if(!r.result.objectStoreNames.contains(STORE))r.result.createObjectStore(STORE)};r.onsuccess=()=>resolve(r.result);r.onerror=()=>reject(r.error);r.onblocked=()=>reject(Error('IndexedDB bloquée'))})}
 function txn(db,mode,operation){return new Promise((resolve,reject)=>{const t=db.transaction(STORE,mode);let value;const req=operation(t.objectStore(STORE));if(req){req.onsuccess=()=>value=req.result;req.onerror=()=>reject(req.error)}t.oncomplete=()=>resolve(value);t.onerror=()=>reject(t.error);t.onabort=()=>reject(t.error||Error('Transaction annulée'))})}
 async function read(){const db=await open();try{return await txn(db,'readonly',s=>s.get('active'))}finally{db.close()}}
 async function write(snapshot){const db=await open();try{await txn(db,'readwrite',s=>s.put(snapshot,'active'));const actual=await txn(db,'readonly',s=>s.get('active'));if(JSON.stringify(actual)!==JSON.stringify(snapshot))throw Error('Relecture IndexedDB incohérente')}finally{db.close()}}
 let queue=Promise.resolve();
 function persist(snapshot){
  const data=clone(snapshot);if(!valid(data))throw Error('Données invalides');
  const token=crypto.randomUUID();
  try{localStorage.setItem(JOURNAL,JSON.stringify({token,data}))}catch(e){console.warn('Journal indisponible; sauvegarde locale conservée',e)}
  queue=queue.catch(()=>{}).then(async()=>{await write(data);const raw=localStorage.getItem(JOURNAL);if(raw&&JSON.parse(raw).token===token)localStorage.removeItem(JOURNAL)});
  queue.catch(e=>{document.documentElement.dataset.storage='pending';console.error('Écriture IndexedDB en attente de reprise',e)});
 }
 async function boot(){
  try{
   const pendingRaw=localStorage.getItem(JOURNAL),pending=pendingRaw?JSON.parse(pendingRaw):null;
   const localRaw=localStorage.getItem(KEY),local=localRaw?JSON.parse(localRaw):null;
   const active=await read();
   // A journal from a failed write is newer than IndexedDB. Otherwise, the V1 local
   // value can be newer (e.g. changes made by a prior version of the app).
   const chosen=pending&&valid(pending.data)?pending.data:valid(local)?local:valid(active)?active:null;
   if(chosen){if(!valid(chosen))throw Error('Sauvegarde invalide');globalThis.vbApplyState(clone(chosen));if(!active||JSON.stringify(active)!==JSON.stringify(chosen))await write(chosen);
    if(pendingRaw&&localStorage.getItem(JOURNAL)===pendingRaw)localStorage.removeItem(JOURNAL);
   }
   document.documentElement.dataset.storage='ready';
  }catch(e){document.documentElement.dataset.storage='fallback';console.error('IndexedDB indisponible, données locales préservées',e)}
  finally{globalThis.vbPersist=persist;document.body.classList.remove('vb-loading')}
 }
 boot();
})();
