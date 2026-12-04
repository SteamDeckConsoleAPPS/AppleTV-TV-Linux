# Findings and evidence boundaries

The machine-readable [manifest](../research/manifest.json) binds these observations to exact package, executable, source and screenshot hashes. Original artifacts and full pseudocode remain private.

The later [authentication checkpoint](AUTHENTICATION.md) records the native QR rejection and separate official web sign-in experiment. Successful TV account authentication and playback remain unconfirmed.

## Package and frontend

The retained application reports17.0.4. Its SquashFS payload contains a27,859,380-byte ARM EABI5 executable and local CommonJS/webpack JavaScript. The frontend manifest reports17.0.0.J35L248, built2026-09-21. The selected bootstrap loads vendor/app chunks and named Welcome, QR, settings and player modules.

The `luna` dependency exposes native graphics, application/display/input, HTTP, storage and media namespaces. Setting `global.window` to `global` does not make this a browser application: actual page rendering uses native drawing contexts, text layout, SVG and widget composition.

## Native analysis completed

An initial REA/Ghidra cold import timed out at330seconds. Its temporary database had been removed. Recovery imported the same hash-matched executable once with whole-program automatic analysis disabled, retained the project and reused it for exact symbol-seeded queries.

Ghidra12.1.4 returned pseudocode for six startup/bridge functions and11 archive framing functions. The startup set includes `main`, Luna instance creation, AppEngine execution/mounting, `Application.mount` and native module registration. Addresses, ELF symbol body sizes and pseudocode hashes are in the manifest. Ghidra used image base0x10000; original ELF addresses must be adjusted accordingly, including ARM Thumb state.

This is selected function coverage. Types, indirect calls, unsupported TLS relocations and other functions remain partial or unexamined. Native ARM code was not executed. No provisioning, device identity or protected media implementation was copied into the Linux adapter.

## OTA acquisition and format

The exact nonsensitive embedded `atve.tv.apple.com` URL returned HTTP200 without cookies, account headers, query credentials or fragments. The response is4,317,467bytes, SHA256`a697f209ebef50bbc2f153806701fe591527f19be47521f8be873f7aa782fffe`.

Its magic is JetPack, root version2, with a signed-root flag. Native reader routing distinguishes ordinary data/serialization, Brotli compression and encrypted segments. This does not establish which segment kinds occur inside this response. Its signature was not verified, it was not mounted/executed, and no content keys were sought. It is not an HTML login URL.

## Actual Linux result

The original, unmodified `main.js` executed in a separate x86_64 Electron44.10.1 process. An owned Canvas2D adapter implemented its small Luna splash/animation contract using the original selected image and SVG instructions. It set the original drawing root and constructed24 spinner frames. The screenshot is a real capture of that output.

REA process evidence: initial prototype `ev_76fbc63d9d3e7f3ef7b4ff3adfd118aa0c0683116994ad004f1e5a3fffb74cf4`; clean owned source host `ev_b62b119b262bf72d9f6416ba09b02a53bb469a7804fa44defa72fba9b916f92d`. The clean host reproduced the exact same screenshot hash. The process exited0 and owned-process cleanup was verified. Application network operations were blocked, no account/profile/media data was used, and the probe stopped at the explicitly unsupported complete-bootstrap boundary. This proves the splash path only.

An additional offline probe registered1,058 original modules and evaluated1,011 to obtain the actual Welcome page export. It used strict local metadata/primitive adapters and denied filesystem, network, child-process and native calls outside that subset. Opaque adapter enum tokens were used for named UI enum comparisons; they are not recovered native ABI values. The initial probe only loaded the export. A later source-exact metadata/layout trial instantiated and drew the original page with a real provider response, as recorded below. Its Node VM/API facades are research instrumentation, not a security sandbox for arbitrary hostile modules.

## Welcome and login boundary

The original Welcome flow updates the UTS service configuration, discovers the `getWelcomeScreen` route, constructs the route's required parameters, and requests actual server data. That response drives variant selection, imagery, text, offers and QR presentation. The page also needs its real store state, typography, asset loading, layout and lifecycle.

Normal anonymous metadata requests reached the public Apple bag endpoint. The original ATVE17.0.0 application/profile fields with truthful Linux OS/model metadata returned an actual `uvSearch` route. Initial configuration attempts returned400. Reading and executing the exact original serializer/configuration functions resolved this: one source-exact configuration POST returned200, followed by one anonymous GET to the returned `getWelcomeScreen` route, also200. This does not isolate a single changed field as the former400 cause.

The `mfr=LG` field selects the static frontend family: the shipped configuration factory unconditionally constructs that frontend class. Actual OS, hardware model, firmware and User-Agent remained Linux. No TV device identity, certificate, account headers, cookies, location or DRM capability was supplied. The returned Welcome route explicitly sets `needsMescal=false`.

The real response selected `QRWithRemote`. Its original page constructor, widget layout, appearance fade and drawing instructions ran with owned Luna primitive/text adapters. Actual supplied SFHello fonts were shaped through FreeType for this English test; one provider-selected still was fetched. An offline Canvas host rendered14 original drawing operations across11 contexts and captured the [partial Welcome](WELCOME.md). It did not request or invent the separate QR/sign-in data, start background video, contact the TV or run ARM code. No interactive sign-in, catalog or protected playback is proved. See the [porting plan](PORTING.md).

REA inert-source evidence: initial main bootstrap `ev_426afb7bc05ad2b82664f1b384904d110529797e0700eb279d44cc22dd520850`; selected Welcome/Flow/QR sources `ev_064a2c0cf7d1aaaa3be7a9a51b75d5fcd1d1c4c8a1de362fb484d6a0ae35f893`. The latter semantic graph reached its configured retention ceilings and remains partial.
