/* Industrial Frontier — local-first account synchronization. */
(() => {
  'use strict';
  const B=window.SaveBridge, $=id=>document.getElementById(id);
  const cfg={apiKey:"AIzaSyDGJhcPvU1nBux-J-jO3ZuCvLEvlqeZfTE",authDomain:"industrial-frontier.firebaseapp.com",projectId:"industrial-frontier",storageBucket:"industrial-frontier.firebasestorage.app",messagingSenderId:"176149031844",appId:"1:176149031844:web:e86679119a761d2e682f31"};
  const base="https://www.gstatic.com/firebasejs/13.5.1/";
  let api, auth, db, user=null, ready=false, busy=false, revision=null, synced=null, session=0, lastCommit=0, loaded=false, lastOK=null, scheduled=null, authInit=false;
  const accountKey=uid=>B.guestKey+':account:'+uid;
  const ref=uid=>api.doc(db,'users',uid,'saves','v13');
  const getLocal=k=>{try{return B.read(k)}catch{return null}};
  const setStatus=(msg,state='')=>{ $('cloudStatus').textContent=msg;$('cloudStatus').dataset.state=state;};
  const errText=e=>({'auth/unauthorized-domain':'Domaine GitHub non autorisé dans Firebase.','auth/popup-blocked':'Fenêtre Google bloquée : autorisez les pop-ups.','auth/popup-closed-by-user':'Connexion annulée.','permission-denied':'Accès Firestore refusé : vérifiez les règles publiées.','unavailable':'Connexion réseau indisponible.'}[e?.code]||e?.message||'Erreur de synchronisation');
  const draw=()=>{ $('cloudLogin').hidden=!!user;$('cloudLogout').hidden=!user;$('cloudSync').hidden=!user;$('cloudLogin').disabled=!authInit||busy;$('cloudLogout').disabled=busy;$('cloudSync').disabled=busy;$('cloudIdentity').textContent=user?(user.displayName||user.email||'Compte Google'):'Partie locale'; };
  function localError(){setStatus('Stockage local saturé ou inaccessible : exportez une sauvegarde.','error')}
  function describe(raw){try{let x=JSON.parse(raw);return 'An '+(Math.floor(x.t/3600)+1)+' · mois '+(Math.floor(x.t/300)%12+1)+' · '+Math.round(x.cash).toLocaleString('fr-FR')+' Cr · '+Object.keys(x.ships||{}).length+' vaisseau(x)'}catch{return 'Sauvegarde illisible'}}
  function meaningful(raw){try{let x=JSON.parse(raw);return x.id>1||x.spent>0||x.revenue>0||x.cash!==1000000||Object.keys(x.ships||{}).length>0}catch{return false}}
  function valid(raw){let x=JSON.parse(raw);if(!x||!Number.isInteger(x.version)||![13,14,15,16,17,18,19,20].includes(x.version)||!Number.isFinite(x.t)||!Number.isFinite(x.cash)||!x.stocks||!x.sites||!Array.isArray(x.history))throw Error('Sauvegarde incompatible ou corrompue. Aucun remplacement effectué.');return raw}
  function choose(title,desc,options){return new Promise(resolve=>{const d=$('cloudDialog');$('cloudDialogTitle').textContent=title;$('cloudDialogText').textContent=desc;let target=$('cloudChoices');target.replaceChildren();let done=false;const finish=v=>{if(done)return;done=true;d.close();resolve(v)};for(let [label,value,detail] of options){let wrap=document.createElement('div'),b=document.createElement('button');b.textContent=label;b.className=value==='remote'?'primary':'';b.onclick=()=>finish(value);wrap.append(b);if(detail){let text=document.createElement('small');text.textContent=detail;wrap.append(text)}target.append(wrap)}d.oncancel=e=>{e.preventDefault();finish('cancel')};d.showModal()})}
  async function pack(raw){if(typeof CompressionStream==='undefined'){if(new TextEncoder().encode(raw).length>850000)throw Error('Sauvegarde trop volumineuse pour ce navigateur. Exportez-la en fichier.');return {encoding:'json',payload:raw}}const stream=new Blob([raw]).stream().pipeThrough(new CompressionStream('gzip'));let bytes=new Uint8Array(await new Response(stream).arrayBuffer()),bin='';for(let i=0;i<bytes.length;i+=32768)bin+=String.fromCharCode(...bytes.subarray(i,i+32768));let encoded=btoa(bin);if(encoded.length>850000)throw Error('Sauvegarde en ligne trop volumineuse. La copie locale est conservée ; exportez-la.');return {encoding:'gzip-base64',payload:encoded}}
  async function unpack(data){if(data.encoding==='json')return valid(data.payload);if(data.encoding!=='gzip-base64')throw Error('Format de sauvegarde inconnu.');let raw=Uint8Array.from(atob(data.payload),c=>c.charCodeAt(0));return valid(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('gzip'))).text())}
  const backupKey=k=>k+':backup';
  function preserve(k,raw){if(!raw)return;try{B.write(backupKey(k),raw)}catch(e){throw Error('Impossible de conserver une copie locale : exportez votre partie avant de continuer.')}}
  async function resolveAccount(token=session){
    if(!user)return;let uid=user.uid,k=accountKey(uid),previous=B.getKey(),local=previous===k?B.get():getLocal(k),guest=previous===B.guestKey?B.get():getLocal(B.guestKey);
    busy=true;ready=false;B.hold(true);draw();setStatus('Lecture de la sauvegarde en ligne…');
    try{
      let snap=await api.getDocFromServer(ref(uid));if(token!==session)return;
      let data=snap.exists()?snap.data():null,remote=data?await unpack(data):null;if(token!==session)return;
      revision=data?.revision??null;
      let selected=local||remote,decision='remote';
      let candidate=local||(meaningful(guest)?guest:null);
      if(remote&&candidate&&candidate!==remote){decision=await choose('Choisir la partie à conserver','Les deux sauvegardes sont différentes. Aucune ne sera écrasée sans votre choix.',[['Reprendre la sauvegarde en ligne','remote',describe(remote)],['Conserver la partie locale','local',describe(candidate)],['Annuler la synchronisation','cancel','La partie actuelle reste intacte.']]);selected=decision==='local'?candidate:remote}
      else if(remote){selected=remote;decision='remote'}
      else if(candidate){decision=await choose('Première sauvegarde Google','Ce compte ne possède pas encore de sauvegarde en ligne.',[['Importer la partie locale','local',describe(candidate)],['Annuler','cancel','']]);selected=candidate}
      else if(!remote){selected=guest||B.get();decision='local'}
      if(token!==session)return;
      if(decision==='cancel'){setStatus('Synchronisation suspendue. La partie locale est conservée.','warn');loaded=false;return}
      // Keep any account-local snapshot before replacing it. Guest data remains separate.
      if(local&&local!==selected)preserve(k,local);
      if(remote&&decision==='local'&&remote!==selected)preserve(k,remote);
      B.snapshot();B.load(valid(selected),k);loaded=true;ready=true;synced=remote;lastOK=data?.updatedAt?.toDate?.()||null;
      setStatus(decision==='remote'?'Sauvegarde en ligne chargée':'Partie locale prête à synchroniser','ok');
    }catch(e){if(token!==session)return;console.warn('Cloud load',e);if(local&&previous!==k){try{B.snapshot();B.load(valid(local),k)}catch{}}loaded=B.getKey()===k;setStatus(errText(e)+' · mode local, réessayez.','error')}
    finally{if(token===session){busy=false;B.hold(false);draw();if(ready&&synced!==B.get())void push(true)}}
  }
  async function push(force=false){
    if(!user||busy||!ready||!loaded)return false;let uid=user.uid,k=accountKey(uid);if(B.getKey()!==k)return false;
    let raw=B.get();if(raw===synced){if(lastOK)setStatus('Synchronisé · '+lastOK.toLocaleTimeString('fr-FR'),'ok');return true}
    if(!force&&Date.now()-lastCommit<15000)return false;
    let token=session,expected=revision,newRev=crypto.randomUUID?.()||Date.now()+'-'+Math.random();busy=true;draw();B.snapshot();setStatus('Sauvegarde en ligne…');
    try{
      let payload=await pack(raw);
      if(token!==session)return false;
      await api.runTransaction(db,async tx=>{let current=await tx.get(ref(uid));if((current.exists()?current.data().revision??null:null)!==expected){let e=new Error('Une autre session a modifié la sauvegarde.');e.code='save-conflict';throw e}tx.set(ref(uid),{...payload,revision:newRev,version:20,gameTime:JSON.parse(raw).t,updatedAt:api.serverTimestamp()})});
      if(token!==session)return false;revision=newRev;synced=raw;lastCommit=Date.now();lastOK=new Date();setStatus('Synchronisé · '+lastOK.toLocaleTimeString('fr-FR'),'ok');return true;
    }catch(e){if(token===session){console.warn('Cloud write',e);if(e.code==='save-conflict'){ready=false;setStatus('Conflit de sauvegardes · cliquez sur Synchroniser pour choisir.','warn')}else setStatus(errText(e)+' · copie locale conservée.','error')}return false}
    finally{if(token===session){busy=false;draw()}}
  }
  async function login(){if(!auth||busy)return;try{busy=true;draw();let p=new api.GoogleAuthProvider();p.setCustomParameters({prompt:'select_account'});await api.signInWithPopup(auth,p)}catch(e){setStatus(errText(e),'error')}finally{if(!user){busy=false;draw()}}}
  async function logout(){if(!user||busy)return;B.snapshot();if(ready&&loaded&&!(await push(true))){if(!await gameConfirm('La dernière sauvegarde en ligne a échoué. Se déconnecter en conservant la copie locale de secours ?'))return}try{await api.signOut(auth)}catch(e){setStatus(errText(e),'error')}}
  function important(){if(!ready||!user)return;clearTimeout(scheduled);scheduled=setTimeout(()=>void push(false),15000)}
  async function sync(){if(busy||!user)return;if(ready)await push(true);else await resolveAccount()}
  window.CloudSave={important,localError};
  $('cloudLogin').onclick=login;$('cloudSync').onclick=sync;$('cloudLogout').onclick=logout;$('cloudExport').onclick=B.backup;
  $('cloudImport').onclick=()=>$('cloudFile').click();
  $('cloudRecover').onclick=async()=>{if(busy)return;let k=B.getKey(),raw=getLocal(backupKey(k));if(!raw){setStatus('Aucune copie de secours pour cette partie.','warn');return}try{if(!await gameConfirm('Reprendre la copie de secours ? Exportez la partie actuelle avant ce remplacement.'))return;B.backup();let current=B.get();B.load(valid(raw),k);preserve(k,current);important();setStatus('Copie de secours restaurée.','ok')}catch(e){setStatus(errText(e),'error')}};
  $('cloudFile').onchange=async e=>{let file=e.target.files[0];e.target.value='';if(!file||busy)return;try{let raw=valid(await file.text());if(!await gameConfirm('Remplacer la partie actuellement ouverte par cette sauvegarde ?'))return;preserve(B.getKey(),B.get());B.load(raw,B.getKey());important();setStatus('Fichier importé · copie locale conservée.','ok')}catch(e){setStatus(errText(e),'error')}};
  document.addEventListener('visibilitychange',()=>{if(document.hidden){B.snapshot();void push(true)}});
  setInterval(()=>{if(!document.hidden)void push(true)},60000);
  window.addEventListener('online',()=>{if(user&&!busy){if(ready)void push(true);else void resolveAccount()}});
  (async()=>{try{setStatus('Connexion Google en cours d’initialisation…');let [app,a,f]=await Promise.all([import(base+'firebase-app.js'),import(base+'firebase-auth.js'),import(base+'firebase-firestore.js')]);api={...app,...a,...f};let instance=app.initializeApp(cfg);auth=a.getAuth(instance);db=f.getFirestore(instance);authInit=true;draw();a.onAuthStateChanged(auth,async next=>{let token=++session;clearTimeout(scheduled);user=next;ready=false;loaded=false;synced=null;revision=null;busy=false;draw();if(next){await resolveAccount(token)}else{if(B.getKey()!==B.guestKey){B.snapshot();let guest=getLocal(B.guestKey);if(guest)B.load(guest,B.guestKey)}B.hold(false);setStatus('Sauvegarde locale · connexion facultative','ok');draw()}})}catch(e){console.warn('Firebase unavailable',e);setStatus('Connexion Google indisponible · jeu local utilisable.','warn');draw()}})();
})();
