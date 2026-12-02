# Original frontend porting plan

The original television frontend is preserved as the rendering authority. A Linux host must implement the platform services that frontend actually calls; drawing a replacement login screen does not validate interoperability.

| Layer | Confirmed contract | Current result / next action |
| --- | --- | --- |
| Module loader | Local CommonJS/webpack chunk factories and native `luna` import | Actual Welcome export loads in an offline probe; preserve chunk identities and isolate untrusted native modules. |
| Display and timing | Display dimensions, uptime and application callbacks | Small truthful Linux subset exists; resize/input lifecycle is not yet a complete host implementation. |
| Splash graphics | Drawing contexts, images, style opacity, SVG paths and animated images | Original source rendered on Canvas2D; actual screenshot retained. |
| Full page graphics | Nested composition, clipping, gradients, transforms, materials, text layout and SVG assets | Only partial command/primitive adapters exist. Implement the exact operations requested by the original page; fail clearly for unsupported operations. |
| Typography | Font lists, shaping, line metrics, wrapping, alignment and accessibility scaling | Actual supplied SFHello fonts shape through FreeType in the private English Welcome probe. Mixed-script/range formats and a complete font policy remain ahead. |
| Images and assets | Local assets plus provider-selected imagery and asynchronous readiness | Original splash works; the provider-selected Welcome still was fetched and loaded offline. General asset/image lifecycle remains incomplete. |
| Welcome data | UTS configuration → discovered welcome route → real typed response | Source-exact configuration and Welcome GET both returned200; the real response selected QRWithRemote. Protocol-family field LG is the original compiled client schema; actual platform remains Linux, with no device/account attestation. |
| Page and input lifecycle | Focus, selection, layout invalidation, frame callbacks, appearance and navigation | Original Welcome constructor, layout and appearance fade generated a partial scene successfully. Integrated navigation and controller verification remain ahead. |
| Sign-in and playback | Account/storage services and separate native media interfaces | Not exercised. Do not copy LG device provisioning or assert certification, DRM, quality or playback readiness. |

The next test is the original sign-in/QR flow after reviewing its exact account/native obligations. No QR or code is fabricated. A separate controlled harness already produced the [partial original Welcome](WELCOME.md); the current clean main entry point remains the bounded splash host. The original ARM executable is not a directly runnable Linux x86_64 application.
