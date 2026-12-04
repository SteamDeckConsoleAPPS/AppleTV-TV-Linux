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
| Catalogue data | Original tab/router/store → discovered canvas binding → real anonymous Home response | A fresh anonymous configuration POST and one Home GET returned HTTP 200, providing 7 shelves and 74 items. Rendering, input and navigation of that canvas remain ahead. |
| Page and input lifecycle | Focus, selection, layout invalidation, frame callbacks, appearance and navigation | Original Welcome constructor, layout and appearance fade generated a partial scene successfully. Integrated navigation and controller verification remain ahead. |
| Sign-in | Native QR session creation or the original web-account contract, followed by genuine account state | Two native QR creation attempts returned403 without a usable session. An isolated official web sign-in experiment is open; successful account authentication and integration with the original TV stores remain unconfirmed. See [authentication findings](AUTHENTICATION.md). |
| Playback | Separate native media interfaces, a valid account and provider-issued playback authorization | Not demonstrated. Do not copy LG device provisioning or assert certification, DRM, quality or playback readiness. |

The current sign-in experiment loads the unchanged official Apple TV website in a separate private-profile window. It tests Apple's normal web authentication before attempting an adapter to the original TV account services. It is not the native television interface, and a web login alone will not demonstrate TV login or playback. No QR or code is fabricated. A separate controlled harness already produced the [partial original Welcome](WELCOME.md); the current clean main entry point remains the bounded splash host. The original ARM executable is not a directly runnable Linux x86_64 application.
