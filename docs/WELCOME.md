# Original Welcome milestone

![Partial original Welcome rendered on Linux](screenshots/apple-tv-original-welcome-partial.png)

This is an actual partial rendering of the original `WelcomeScreenPage`, not a replacement page drawn from guessed coordinates. The original constructor created its widgets; its layout and appearance animation generated the drawing commands. Our independently written Linux text/graphics bridge rendered those commands.

The provider supplied the real title, background and `QRWithRemote` variant. The original SVG generated the Apple TV logo. Actual supplied SFHello fonts were shaped through FreeType. The frame contains no account, pairing code, QR, device identifier or credential.

| Step | Observed result |
| --- | --- |
| Original module load | 1,058 registered factories; 1,011 evaluated dependencies |
| Anonymous UTS configuration | HTTP200; 211,839 bytes; SHA256 `beec2934ee6cabacd4aa040104f63dc75c921be30472d9abdc4a83334d2d1a84` |
| Returned Welcome route | `/uts/v3/welcome-screen`; `needsMescal=false`; Default parameter schema |
| Anonymous Welcome GET | HTTP200; 12,455 bytes; SHA256 `ffe703addf7a182a3ca98af63fbd94a119f1700b917415e01e640f5c26d07e34` |
| Constructor/layout | Original `QRWithRemote` page, 1280×720; original appearance opacity reached1 |
| Recorded drawing | 11 contexts;14 drawing operations; actual image, SVG, title and gradient |
| Linux capture | Electron44.10.1/Chromium152; normal exit0; owned process cleanup verified |
| Screenshot | 1,267,718 bytes; SHA256 `f022273880b7e5c46ac819cfb88c988522d1e737de78a8aeea99e8df25fcf9f2` |

REA runtime evidence: `ev_116923b94c01ad99cd883c69473b9d1eb09dea5fb3779bc6ddc17ec92855c816`. Process capture does not independently observe network syscalls. The screenshot host received only local scene/font/image inputs and blocked page network requests; the separate, bounded metadata acquisitions have their own private status/body/hash records.

## Platform and data contract

The original compiled configuration factory always selects its LG frontend class. Its `mfr` query field is therefore the client-schema family. This field was retained while actual OS, model, firmware and User-Agent remained Linux. No LG device certificate or unique identity was supplied, and this result does not establish LG certification or playback eligibility.

Returned anonymous metadata parameters were used only for the declared Welcome route; their values and raw responses remain private. No account headers, cookies, precise location, QR authorization or media request was sent. The one declared background **still** was acquired from the provider CDN; background video was disabled through the actual preview preference.

## What this does not prove

The QR and sign-in controls need the separate original sign-in flow's `qrCodeData`. Those values were not requested or fabricated, so this is deliberately a partial Welcome frame. General native UI bindings, mixed-script text, focus/navigation, account storage, sign-in, catalog interaction and video remain unfinished or unverified. It is not a working player release or a physical Steam Deck test.

The public `src/welcome-canvas.cjs` helper is the owned recorded-scene renderer. The original module/layout harness and proprietary fonts, scripts, metadata bodies and imagery stay private. The current `src/main.cjs` command still runs the earlier bounded splash milestone; it does not automatically launch this Welcome trial.

Next: inspect the original sign-in/native contract, integrate the remaining real UI bindings and obtain the provider's actual QR data only within an explicitly reviewed account-authentication test.
