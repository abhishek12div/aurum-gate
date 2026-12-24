# sk1.127 candidate (local only, not deployed)
Fix: intrusion activity moved out of People Keys / Keys into its own
Alerts section, matching Aurum Gate Platform.
Owner navigation (header, bottom bar, My Plot cards):
My Plot | Alerts | Keys | Visitor.
Alerts page, plain words: "Who tried to get in" — Keys open the gate,
this page only watches. Someone tries -> the gate stays shut -> you are
told. Safety alerts (No silent entry), guard opening by hand recorded
and told to you, radar/camera movement-with-no-key marked coming later,
example alert clearly labelled example/not happening now. Removed
"Intrusion activity check" and "AI watches, owner decides" jargon;
simulated alerts show plain outcomes, no reason codes; technical/info
events no longer render in the owner list.
People Keys now contains only People Keys. Visitor nav opens Visitor
Keys tab; Keys nav opens My Keys (People Keys tab inside).
Regression: test-alerts-section.mjs (14/14, phone 390x844 + desktop
1440x900; fails on sk1.126), test-css-leak.mjs 13/13,
test-map-diagram.mjs 19/19, test-interaction.mjs 11/11,
test-release.mjs 5/5.
Limit: happy-dom DOM/computed-style proof, not a real screenshot or
Anna iPhone proof. Gate key aa0a352a and visitor-pass flow unchanged.
No deploy: live sk/ untouched.
