/* Visual regression (sk1.5 candidate): rendered computed-style assertions at phone
   width via happy-dom. Headless Chrome screenshot diff is not feasible in
   this workspace: /opt/meta-chromium/chrome refuses startup
   ("Hatch WebGL domain policy is required for browser startup").
   A labelled computed-style proof image is written instead; it is NOT an
   app screenshot. Real-device Anna retest remains the visual proof. */
import fs from 'node:fs';import assert from 'node:assert';import {execSync} from 'node:child_process';
import {createRequire} from 'node:module';
const require=createRequire(import.meta.url);
import {Window} from '../../../expense-app-release/node_modules/happy-dom/lib/index.js';
const html=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8');
const w=new Window({url:'https://abhishek12div.github.io/aurum-gate/sk/',width:390,height:844,settings:{enableJavaScriptEvaluation:true,suppressInsecureJavaScriptEnvironmentWarning:true}});
w.document.write(html);await w.happyDOM.waitUntilComplete();
// External assets are not fetched in happy-dom; inject the same nacl asset the page loads.
w.nacl=require('./assets/nacl.min.js');w.Uint8Array=Uint8Array;
let n=0;const t=(name,fn)=>{fn();n++;console.log('ok',name)};
// Private-link ready state, as Anna/Dada land
w.document.body.classList.add('owner-link-ready');
const b=w.document.querySelector('#loginBtn'),c=w.getComputedStyle(b);
console.log('loginBtn computed:',c.backgroundImage,c.color,c.minHeight);
t('Owner login solid gold gradient in owner-link-ready state',()=>{
  assert(c.backgroundImage.includes('linear-gradient'));
  assert(c.backgroundImage.includes('#e8cd8f')&&c.backgroundImage.includes('#c9a45c'));
  assert(!html.includes('body.owner-link-ready #loginBtn{border-color:var(--gold);background:var(--goldsoft)'));});
t('Owner login dark text + 48px tap target',()=>{assert.equal(c.color,'#1c1503');assert.equal(c.minHeight,'48px')});
const lum=([r,g,bl])=>{const f=v=>{v/=255;return v<=.03928?v/12.92:((v+.055)/1.055)**2.4};return .2126*f(r)+.7152*f(g)+.0722*f(bl)};
const ratio=(lum([201,164,92])+.05)/(lum([28,21,3])+.05); // darkest gold stop = worst case
console.log('contrast dark text vs darkest gold stop:',ratio.toFixed(2));
t('Owner login contrast >= 7:1 (worst-case gold stop)',()=>assert(ratio>=7));
t('Welcome wording kept',()=>assert(html.includes('Tap Owner login at the top right to continue')));
const rv=w.document.querySelectorAll('#view-about .rv');
t('About reveal elements + iPhone scroll fallback present',()=>{
  assert(rv.length>20);assert(html.includes('IntersectionObserver'));
  assert(/scroll|resize/.test(html)&&html.includes("classList.add('in')")||html.includes('classList.add("in")'));});
w.document.body.classList.add('private-owner');
const card=w.document.querySelector('#ownerAccessCard'),name=w.document.querySelector('#ownerAccessDisplayName'),type=w.document.querySelector('#ownerAccessVisitorType');
t('Visitors create card with Visitor name/type in private-owner mode',()=>{
  assert(card&&name&&type);assert.notEqual(w.getComputedStyle(card).display,'none');
  assert(html.includes('document.body.classList.contains("private-owner")?"#ownerAccessCard"'));});

// sk1.5 My Key flow interaction at phone width
const viewKeys=w.document.querySelector('#view-keys');
t('My Key tab is default and visitor is secondary',()=>{
  assert.equal(viewKeys.getAttribute('data-aurum-tab'),'key');
  assert.equal(w.document.querySelector('#aurumTabKey').getAttribute('aria-selected'),'true');
  assert.equal(w.document.querySelector('#aurumTabVisitor').getAttribute('aria-selected'),'false');
});
t('Register owner -> My Locks -> register lock -> My Key issued -> Open Gate repeatedly',()=>{
  w.document.querySelector('#myKeyRegisterBtn').click();
  assert.equal(w.document.querySelector('#myKeyLocksStep').hidden,false);
  w.document.querySelector('#myKeyAddLockBtn').click();
  assert.equal(w.document.querySelector('#myKeyLockStep').hidden,false);
  assert(!w.document.querySelector('#myKeyLockStep').textContent.includes('Paste the 64-character'));
  w.document.querySelector('#myKeyIssueBtn').click();
  assert.equal(w.document.querySelector('#myKeyIssuedStep').hidden,false);
  assert(w.document.querySelector('#myKeyIssuedText').textContent.includes('issued automatically'));
  w.document.querySelector('#myKeyOpenBtn').click();
  assert.equal(w.document.querySelector('#myKeyRemaining').textContent,'999');
  w.document.querySelector('#myKeyOpenBtn').click();
  assert.equal(w.document.querySelector('#myKeyRemaining').textContent,'998');
  assert(w.document.querySelector('#myKeyOpenStatus').textContent.includes('Gate open for Owner'));
});
t('Dada private-owner visitor card still available when visitor tab forced',()=>{
  viewKeys.setAttribute('data-aurum-tab','visitor');
  w.document.body.classList.add('private-owner');
  const c2=w.document.querySelector('#ownerAccessCard');
  assert(c2&&w.document.querySelector('#ownerAccessDisplayName'));
  assert.notEqual(w.getComputedStyle(c2).display,'none');
});

// Labelled proof image (computed colours, not an app screenshot)
const out=new URL('../versions/visual-sk1.5-candidate/',import.meta.url);fs.mkdirSync(out,{recursive:true});
execSync(`python3 - <<'PY'
from PIL import Image,ImageDraw
img=Image.new('RGB',(780,420),(8,19,16));d=ImageDraw.Draw(img)
for x in range(300):
    f=x/300;c=tuple(int(a+(b-a)*f) for a,b in zip((232,205,143),(201,164,92)))
    d.line([(60+x,120),(60+x,216)],fill=c)
d.rounded_rectangle([60,120,360,216],48,outline=(201,164,92),width=3)
d.text((110,152),'Owner login',fill=(28,21,3))
d.text((60,40),'sk1.5 candidate computed-style proof (NOT app screenshot)',fill=(232,205,143))
d.text((60,260),'background: linear-gradient(160deg,#e8cd8f,#c9a45c)',fill=(255,255,255))
d.text((60,300),'color: #1c1503  min-height: 48px  contrast >=7:1',fill=(255,255,255))
d.text((60,340),'Chrome screenshot blocked in workspace; Anna iPhone = visual proof',fill=(255,255,255))
img.save('${new URL('owner-login-computed-proof.png',out).pathname}')
PY`);
console.log('proof image: versions/visual-sk1.5-candidate/owner-login-computed-proof.png');
console.log(n+'/'+n+' visual passed');
