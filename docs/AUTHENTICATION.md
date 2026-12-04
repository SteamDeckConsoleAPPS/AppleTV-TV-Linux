# Authentication research checkpoint

Updated December 4, 2026. **Apple TV playback is not working in this project.**

## Observed results

| Experiment | Observation | What remains unproved |
| --- | --- | --- |
| Original anonymous configuration and Welcome metadata | Both returned HTTP200. The real Welcome response selected `QRWithRemote`. | Account authentication, catalogue navigation and playback. |
| Original native QR creation | Two retained attempts returned HTTP403. Neither returned the required code, validator, polling information or QR session. | The cause of rejection and an accepted native session. No QR was fabricated. |
| Official public website | The unchanged `https://tv.apple.com/` loaded in a separate private-profile Linux window. Sign In was visible; no unsupported-browser message or renderer crash was observed at initial load. | Completed login, signed-in account refresh, TV-store integration and playback. |

The native QR requests used truthful Linux platform information and an owned software installation identifier. LG device identities, certificates, provisioning and account data were not supplied. The403 result does not establish one particular missing component as its cause.

## Public web authentication

Static inspection of the current website source identifies CommerceKit's hosted authentication iframe at `/includes/commerce/navigator`. The source describes initialization by the original parent using its real configuration and an origin-checked message exchange. A completed runtime handshake has not been observed in this experiment.

The source distinguishes initialization, UI readiness and authentication completion. In that source, the `signedin` completion message has no account or token payload: the official parent then refreshes MediaKit user state from its own genuine storage and cookies. This is a source-observed contract, not evidence that the running experiment has authenticated. Treating the event alone as a signed-in account would skip required work.

The hosted flow checks real Apple HTTPS origins. The current experiment therefore loads the official website unchanged. It does not imitate an Apple origin, remove provider checks or place a local parent in control of the hosted authentication frame.

This experiment is separate from the LG TV interface. A successful website login would be a useful milestone; it would not, by itself, prove that the original TV account services can consume that session.

## Original TV interface

The retained Welcome page omits its QR platter when genuine `qrCodeData` is absent. Its original JavaScript already includes the QR-to-SVG renderer. The missing result is an accepted authentication session, rather than a replacement QR graphic.

The existing Welcome proof invokes original layout and drawing code, then records a partial scene. A complete host still needs persistent frame/layout/input dispatch, real stores and navigation callbacks. The original ARM executable and its native account/media providers are not directly runnable as an x86_64 Linux application.

Static inspection also found a native `getProvBlob` callback reaching `LgCdm::getInstance(...)`. That is a platform boundary, not evidence that copying a library would produce a working Linux account or media service. No provisioning or protected-device material is included in the repository.

## Next confirmation

1. Complete normal Apple Account sign-in in the official web test window.
2. Verify genuine account refresh, then compare the real web-account contract with the original TV stores.
3. Implement and exercise the compatible account adapter, if the contracts permit it, alongside live original UI navigation.
4. Test playback separately and record the actual outcome. Login or catalogue success must not be reported as playback success.

Private browser profiles, authentication messages, account identifiers, cookies, tokens, original frontend files and raw diagnostics remain outside Git. Only owned code, sanitized findings and permitted evidence belong in the public project.

## Artifact identity

- Original package version: `17.0.4`.
- Original frontend: `17.0.0.J35L248`.
- Package SHA256: `cdb0ba732429d5cdf1e694dab151640046142870b336e96276c91e2609ec4c5d`.
- ARM executable SHA256: `e3faf61cccfa9ef07d80bef1333f187b4726d817f3fae1d3f8ec30368ca316dc`.

See [findings](FINDINGS.md), [Welcome proof](WELCOME.md) and the [porting plan](PORTING.md) for the existing evidence and its limits.
