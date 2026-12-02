# Original frontend porting plan

The original television frontend is preserved as the rendering authority. A Linux host must implement the platform services that frontend actually calls; drawing a replacement login screen does not validate interoperability.

| Layer | Confirmed contract | Current result / next action |
| --- | --- | --- |
| Module loader | Local CommonJS/webpack chunk factories and native `luna` import | Actual Welcome export loads in an offline probe; preserve chunk identities and isolate untrusted native modules. |
| Display and timing | Display dimensions, uptime and application callbacks | Small truthful Linux subset exists; resize/input lifecycle is not yet a complete host implementation. |
| Splash graphics | Drawing contexts, images, style opacity, SVG paths and animated images | Original source rendered on Canvas2D; actual screenshot retained. |
| Full page graphics | Nested composition, clipping, gradients, transforms, materials, text layout and SVG assets | Only partial command/primitive adapters exist. Implement the exact operations requested by the original page; fail clearly for unsupported operations. |
| Typography | Font lists, shaping, line metrics, wrapping, alignment and accessibility scaling | Needs a real Linux renderer/shaper and an explicit font policy. No synthetic text-size estimates were used as proof. |
| Images and assets | Local assets plus provider-selected imagery and asynchronous readiness | Selected splash image works. Full asset acquisition and image lifecycle remain incomplete. |
| Welcome data | UTS configuration → discovered welcome route → real typed response | Public bag/profile metadata reached; anonymous configuration returns400. Serialization/platform-family contract remains unresolved; no fabricated welcome data. |
| Page and input lifecycle | Focus, selection, layout invalidation, frame callbacks, appearance and navigation | Original classes exist; integrated Linux lifecycle and controller verification remain ahead. |
| Sign-in and playback | Account/storage services and separate native media interfaces | Not exercised. Do not copy LG device provisioning or assert certification, DRM, quality or playback readiness. |

A useful next test is the actual Welcome constructor with a real provider response, followed by its layout/render/appearance lifecycle and screenshot. Until that occurs, the visible result is the original splash only. The original ARM executable is not a directly runnable Linux x86_64 application.
