# Silver Kites sk1.5 candidate — local only, not deployed

Do not upload over live sk1.4 without Abhishek Go, live md5 verification plan, and Anna/Dada exact retest.

## What changed from sk1.4

- Original Silver Kites GUI, photos, typography, public page, Owner login and bottom bars preserved.
- Visitors view now leads with **Your key. Your people. Your permissions.**
- Aurum tabs reordered: **My Key** primary, **Visitor pass** secondary for guests.
- New Owner flow inside My Key:
  1. Register owner
  2. My Locks
  3. Add / Register Main Gate lock (`AGATE-MAIN-247`)
  4. My Key issued automatically
  5. Open Gate repeatedly, entries count down from 1,000
- No secret field in My Key flow. Owner does not upload a secret and does not make a visitor pass for himself.
- Dada private-link flow preserved: private link opens public Silver Kites first, Owner login tap enters owner area, `enterOwnerAccess()` forces Visitor pass tab, Welcome/Create visitor pass/Send on WhatsApp remains. Private-owner CSS override keeps the visitor create card visible even though My Key is now the default tab.
- Gate key `aa0a352a` and visitor pass signing/link format unchanged.

## Honest automatic-issuance limit

Automatic real issuance is impossible in a static page without backend/secret. This candidate therefore implements a clearly labelled **demo provisioning simulation**:

- Fresh signing seed generated in-tab, 50 signed Owner credentials of 20 entries each created, seed wiped.
- Open Gate verifies the credential against the registered public key in-tab and counts entries.
- Existing ESP32 gate `aa0a352a` will not trust this newly issued public key until one-time provisioning or a gate-registry update.
- Pilot backend issuance: owner account + lock claim QR/serial + admin approval -> backend signing vault/KMS generates credential -> gate registry trusts public key -> owner phone stores credential securely -> rotation/revocation/audit in backend.

## Tests

```sh
node test-original.mjs
node test-visual.mjs
```

Candidate results at packaging: original/regression 9/9, visual/interaction 9/9 at 390px happy-dom, including Register owner -> My Locks -> Register lock -> My Key issued -> Open Gate twice (999, then 998 entries), Dada private-owner visitor card visible, Owner login solid-gold contrast preserved.

Live sk1.4 source regression also rerun unchanged: platform 36/36, original 8/8.
