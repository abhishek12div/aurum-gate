# Silver Kites original app — GitHub `sk/` export

This is the original Silver Kites app source from
`~/workspace/ts-spaces/silver-kites-app-prototype/index.html` plus its
original `assets/`, exported as-is. No redesign, no approximated GUI:
same Marcellus/Manrope typography, dark/gold colours, cards, header
wordmark, public/owner bottom bars, photos and owner screens.

Only minimal integration patches were made:
- Private owner link opens public Silver Kites first; tapping
  **Owner login** enters the normal owner area (My Plot + Visitors,
  Aurum Gate Platform Visitor pass/Key tabs). No form, no secret for Dada.
- Aurum Gate Platform status is explicit: Visitor pass real today;
  Keys/Family-Friends/Guard/Estate Admin preview; pilot needs server
  sign-in/roles, server signing, audit return, revocation/recovery.
- Private-link setup defaults to `https://abhishek12div.github.io/aurum-gate/sk/`.

## Upload (replace `sk/` only)
Upload the contents of `silver-kites-original-sk.zip` into the GitHub
`aurum-gate` repository folder `sk/`, so paths are:
`sk/index.html` and `sk/assets/...` (all 9 asset files).
Do not touch root `index.html` (visitor gate page; restore it from
`~/workspace/projects/aurum-gate-visitor/index.html` if overwritten).

## Secret safety
Abhishek only: in Visitors → Owner key setup, paste the 64-character
secret once, tap **Use this key for passes**. Wrong secret is rejected
(fingerprint must match `aa0a352a`) and creates/changes nothing. Secret
field is cleared, secret stays only in that tab's memory, never stored,
never in any link. Then Private pass link setup → Create private pass
link → Check this link opens → send Anna first. Dada never sees secret.

## Anna retest before Dada
1. Anna taps private link: original public Silver Kites loads, Welcome
   Owner note visible.
2. About/Plots/Nearby/Visit work; bottom bar stays.
3. Tap Owner login: owner area, My Plot + Visitors, no form/secret.
4. Visitors: Aurum Gate Platform, Visitor pass Works today, Key Preview.
5. Create visitor pass → Send to Visitor on WhatsApp → send Abhishek.
6. Abhishek opens pass near ESP32, Open Gate, AGate, LED 10 seconds.
7. Same pass again: already used, LED does not hold.
Only then create Dada's fresh link the same way.

Honest limits: not published yet; Anna iPhone not proven for this exact
export. Bearer private link until expiry/use. No backend yet.
