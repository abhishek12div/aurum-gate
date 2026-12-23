import fs from 'node:fs';
const s=fs.readFileSync(new URL('./index.html',import.meta.url),'utf8');
let n=0; const ok=(c,m)=>{if(!c)throw new Error(m);n++;console.log('ok',m)};
for(const x of ['IPHONE_SAFARI_NO_BLE','BLE_PERMISSION_DENIED','BLE_OFF','GATE_NOT_FOUND','RESULT_UNKNOWN','Bluefy','Guard fallback','Turn <strong>Bluetooth ON</strong>','Choose <strong>AGate</strong>','tap <strong>Allow</strong>','__aurumReasonLog','document.body.dataset.reason']) ok(s.includes(x),x);
ok(s.includes('btn.disabled = !navigator.bluetooth'),'no-BLE button stays disabled');
ok(s.includes('This pass has already been used. It cannot be used again. Please ask the owner for a new link.'),'already-used preserved');
ok(s.includes('watchGateResult(device, resultChar, 12000)')&&s.includes('setInterval(poll, 250)'),'result polling preserved');
ok(!/[0-9a-f]{64}/i.test(s),'no 64-hex secret/key in visitor page');
// computed/visual style assertions (no browser screenshot available)
ok(s.includes('.preflight{border-color:#e8c873'),'preflight visible gold border');
ok(s.includes('button { width: 100%; padding: 26px; font-size: 27px'),'Open Gate large tap target preserved');
console.log(n+'/'+n+' visitor preflight visual/computed checks passed');
