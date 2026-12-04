# Authentication research checkpoint

Updated December 4, 2026. **Official-web sign-in is user-confirmed. Protected playback is untested because the test account has no active subscription. The original TV frontend remains separate research.**

## Observed results

| Experiment | Observation | What remains unproved |
| --- | --- | --- |
| Original anonymous configuration and Welcome metadata | Both returned HTTP200. The real Welcome response selected `QRWithRemote`. | Account authentication, catalogue navigation and playback. |
| Original anonymous Home catalogue | A source-derived configuration refresh POST and one GET to its discovered Home route both returned HTTP 200. The real response contains 7 shelves and 74 items. | Rendering and navigating that catalogue in the original TV host; personalized content and playback. |
| Original native QR creation | Two retained attempts returned HTTP403. Neither returned the required code, validator, polling information or QR session. | The cause of rejection and an accepted native session. No QR was fabricated. |
| Official public website | The official `https://tv.apple.com/` loaded in a separate app-owned Linux profile. The user completed normal Apple Account sign-in after a delay. Safe diagnostics observed federation/SRP initialization and device-verification stages; no form values, cookies or authentication bodies were inspected. | Protected playback is untested: the service requested subscription renewal and the test account has no active subscription. Native TV-store integration is not demonstrated. |

The native QR requests used truthful Linux platform information and an owned software installation identifier. LG device identities, certificates, provisioning and account data were not supplied. The403 result does not establish one particular missing component as its cause.

## Public web authentication

Static inspection of the current website source identifies CommerceKit's hosted authentication iframe at `/includes/commerce/navigator`. The source describes initialization by the original parent using its real configuration and an origin-checked message exchange. Normal public-web sign-in was subsequently confirmed by the user; the internal completion message contents were not inspected.

The source distinguishes initialization, UI readiness and authentication completion. In that source, the `signedin` completion message has no account or token payload: the official parent then refreshes MediaKit user state from its own genuine storage and cookies. This is a source-observed contract, not evidence that the running experiment has authenticated. Treating the event alone as a signed-in account would skip required work.

The hosted flow checks real Apple HTTPS origins. The current experiment therefore loads the official website unchanged. It does not imitate an Apple origin, remove provider checks or place a local parent in control of the hosted authentication frame.

This experiment is separate from the LG TV interface. Successful website login is a useful milestone, but does not prove that the original TV account services can consume that session.

The tested host now has a truthful Linux Chrome compatibility user agent and narrowly scoped Apple cross-origin storage permissions, with sandbox and web security enabled. The successful attempt completed after a delay; no controlled comparison established either change as the sole cause. Storage-access permission calls were not observed in the retained trial. The actual host and privacy tests are now under `src/official-web` and `test`, alongside the original resource-based research mode.

## Account adapter boundary

Static review found a platform-account path in the original SDK, which does not require inventing a native QR result. Genuine web account fields could populate part of that model. However, the selected LG client expects legacy DSID/cookie data for its shared-user interface and configures a native signed JWT provider. The current public website uses developer/user-token credentials with different routing. Setting an `activeAccount` or receiving `signedin` alone would not satisfy those contracts. A compatible, explicit web-backed account/request adapter is still needed.

## Anonymous catalogue

The original tab/router/store path resolves Home from the server-discovered `getCanvasBinding` configuration. The route declares `needsMescal=false`. Because the retained configuration had expired, the bounded test first refreshed anonymous configuration once, then made one catalogue GET, without retries.

The response contains a genuine `data.canvas`: 7 shelves with 74 items across the `epicStage`, `upNextLockup`, `chart`, `lockup` and `epicShowcase` display types. Its size is 404,448 bytes and SHA256 is `c81a08c8a6e6db6980f7326ca2ba7bf8d999a8bc1b4710c92ff49f8d2e550af9`. No account headers, cookies, browser profile, TV device identity, location or native code execution were used. This confirms anonymous catalogue data access; it does not demonstrate a rendered catalogue, signed-in service access or playback.

## Original TV interface

The retained Welcome page omits its QR platter when genuine `qrCodeData` is absent. Its original JavaScript already includes the QR-to-SVG renderer. The missing result is an accepted authentication session, rather than a replacement QR graphic.

The existing Welcome proof invokes original layout and drawing code, then records a partial scene. A complete host still needs persistent frame/layout/input dispatch, real stores and navigation callbacks. The original ARM executable and its native account/media providers are not directly runnable as an x86_64 Linux application.

Static inspection also found a native `getProvBlob` callback reaching `LgCdm::getInstance(...)`. That is a platform boundary, not evidence that copying a library would produce a working Linux account or media service. No provisioning or protected-device material is included in the repository.

## Next confirmation

1. Retain the user-confirmed normal official-web sign-in checkpoint without claiming video playback.
2. Compare the genuine web-account contract with the original TV stores through explicit adapters, without copying session data or provisioning.
3. Implement and exercise the compatible account adapter, if the contracts permit it, alongside live original UI navigation.
4. Test playback separately and record the actual outcome. Login or catalogue success must not be reported as playback success.

Private browser profiles, authentication messages, account identifiers, cookies, tokens, original frontend files and raw diagnostics remain outside Git. Only owned code, sanitized findings and permitted evidence belong in the public project.

## Artifact identity

- Original package version: `17.0.4`.
- Original frontend: `17.0.0.J35L248`.
- Package SHA256: `cdb0ba732429d5cdf1e694dab151640046142870b336e96276c91e2609ec4c5d`.
- ARM executable SHA256: `e3faf61cccfa9ef07d80bef1333f187b4726d817f3fae1d3f8ec30368ca316dc`.

See [findings](FINDINGS.md), [Welcome proof](WELCOME.md) and the [porting plan](PORTING.md) for the existing evidence and its limits.
