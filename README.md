# Apple TV for Linux

**In development — playback not working.**

The original splash and a partial Welcome page render. Complete sign-in, catalogue navigation and video playback remain unfinished.

[Ελληνικά](README.el.md) · [SteamDeckConsoleAPPS](https://github.com/SteamDeckConsoleAPPS) · [Findings](docs/FINDINGS.md) · [Welcome proof](docs/WELCOME.md) · [Porting plan](docs/PORTING.md)

## Current progress

- Original LG/webOS package and native ARM module boundaries identified.
- Selected native startup/archive functions examined with Ghidra.
- Original drawing/layout instructions rendered through owned Linux graphics adapters.
- Anonymous configuration and Welcome metadata examined; no account or QR result fabricated.
- Original anonymous Home catalogue returned HTTP 200 with 7 shelves and 74 items. Rendering that catalogue and navigating it remain ahead; see the [authentication checkpoint](docs/AUTHENTICATION.md).

## Research screenshots

<table>
<tr><td width="50%"><img src="docs/screenshots/apple-tv-original-splash.png" alt="Original Apple TV splash." width="480" /><br />Original Apple TV splash.</td><td width="50%"><img src="docs/screenshots/apple-tv-original-welcome-partial.png" alt="Partial original Welcome — sign-in and playback not demonstrated." width="480" /><br />Partial original Welcome — sign-in and playback not demonstrated.</td></tr>
</table>

## Availability

No AppImage is offered as a working player. Code, observations and captured screens remain research checkpoints. Account completion, protected playback, quality and physical Steam Deck operation require separate confirmation.

## Contributing

Start with the linked findings and distinguish static analysis, rendered UI and actual playback. Keep accounts, tokens, pairing codes, licenses, original packages and raw private diagnostics out of Git and issues.

## License and credits

Owned host, tools and documentation: [MIT](LICENSE), SteamDeckConsoleAPPS contributors. Apple TV for Linux, its interface, service and content belong to their respective owners. This independent project is unaffiliated with the provider. Original packages, proprietary frontend resources, account data and DRM material are not distributed.
