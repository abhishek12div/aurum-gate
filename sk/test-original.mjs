import fs from 'node:fs';import assert from 'node:assert';
const s=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8');
let n=0;const t=(name,fn)=>{fn();n++;console.log('ok',name)};
t('original GUI markers',()=>{for(const x of ['Marcellus','Manrope','--gold:#c9a45c','class="bottomnav public-only"','class="bottomnav owner-only"','Land, composed','site-lake-plots.jpg'])assert(s.includes(x),x)});
t('public first owner login and Dada flow preserved',()=>{assert(s.includes('owner-link-ready'));assert(s.includes('Tap Owner login at the top right to continue'));assert(s.includes('enterOwnerAccess()'));assert(s.includes('setAurumTab("visitor")'));assert(s.includes('Create visitor pass'));assert(s.includes('Send to Visitor on WhatsApp'))});
t('My Key primary, visitor secondary',()=>{
  assert(s.includes('data-aurum-tab="key"'));
  assert(s.indexOf('id="aurumTabKey"')<s.indexOf('id="aurumTabVisitor"'));
  for(const x of ['Your key. Your people. Your permissions.','Register owner','My Locks','Register Main Gate lock','My Key issued','Open Gate','No secret to upload'])assert(s.includes(x),x);
});
t('automatic issuance simulation honest',()=>{
  for(const x of ['Demo provisioning simulation','backend signing vault/KMS','gate registry trusts','Existing ESP32 gate aa0a352a','one-time provisioning'])assert(s.includes(x),x);
  assert(!s.includes('id="myKeySecret"'));
});
t('aurum platform modules',()=>{for(const x of ['Aurum Gate Platform','Visitor pass','Family / Friends','Guard','Estate Admin'])assert(s.includes(x),x)});
t('gate aa0a352a preserved',()=>{assert(s.includes('GATE_KEY_FINGERPRINT="aa0a352a"'));assert(s.includes('aa0a352ae184e36bef9c9d63670c1bade41fedda7a4ae9853378cb63ada07a15'));assert(s.includes('fingerprint===GATE_KEY_FINGERPRINT'))});
t('visitor gate preserved',()=>{assert(s.includes('https://abhishek12div.github.io/aurum-gate/#pass='));assert(s.includes('Send to Visitor on WhatsApp'))});
t('setup sk link',()=>assert(s.includes('https://abhishek12div.github.io/aurum-gate/sk/')));
t('assets exist',()=>{for(const f of ['site-lake-plots.jpg','site-avenue.jpg','site-lake-tower.jpg','nearby-map.png','nacl.min.js','qrcode.min.js','hatch-maps.css','hatch-maps.js','map_helpers.js'])assert(fs.existsSync(new URL('./assets/'+f,import.meta.url)),f)});
console.log(n+'/'+n+' passed');
