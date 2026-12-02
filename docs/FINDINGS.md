# Findings, limits and next action

The exact retained IPK and nested executable hashes are recorded in the machine-readable research manifest. No application was run, no TV contacted and no account or media license request was made in this checkpoint.

The outer IPK contains metadata, icons and a 24,944,640-byte `data.img`. Its SquashFS filesystem contains the native `AppleTV` executable and local JavaScript resources. Only the executable, `res/main.js` and `res/bootstrap.js` were extracted for this static investigation. DRM provisioning files and platform DRM libraries were not extracted.

## Frontend load chain

The local bootstrap uses CommonJS-style `require('luna')`, native `Application` methods and `Gfx` drawing primitives. It mounts an OTA Jetpack diff from an embedded `atve.tv.apple.com` resource, then imports `./bootstrap`. The embedded address has no authorization query or fragment, but its availability and independent usability were not tested. No browser-login URL has been established from this chain.

REA JavaScript parent evidence: `ev_426afb7bc05ad2b82664f1b384904d110529797e0700eb279d44cc22dd520850`. Coverage is one bootstrap source with 681 reported semantic unknowns, not the complete app.

## Native analysis

ELF metadata confirms ARM EABI5 soft-float and the platform dependencies listed in the manifest. Ghidra 12.1.4 successfully began importing the exact executable through REA, but its configured330,000ms startup deadline elapsed during automatic analysis. No function pseudocode result was returned. Repeating the same cold import is not the next step.

Use a documented reduced-analysis profile and focus on entry/startup, JavaScript runtime setup, Luna graphics/input bindings and platform service calls. Preserve those limits and bind every future result to the executable hash. Native architecture alone does not establish portability or impossibility.

## Runtime milestone

A real welcome/login screen requires a suitable Linux implementation of the actual frontend runtime or a separately established original web entry. No substitute login mockup or playback claim is included. Protected playback will require independent account, CDM, codec and service-policy validation after the UI milestone.
