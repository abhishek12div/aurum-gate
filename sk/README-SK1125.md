# sk1.125 candidate (local only, not deployed)
Fix: CSS text leak at top of page in sk1.124. A premature </style> closed the
second style block early, leaving :focus-visible / prefers-reduced-motion
rules as visible text. Removed the stray </style>; diff vs sk1.124 is 1 line.
Regression: test-css-leak.mjs (13/13) parses DOM phone+desktop, asserts no
CSS in visible text; it fails on sk1.124 (style open 3 vs close 4).
