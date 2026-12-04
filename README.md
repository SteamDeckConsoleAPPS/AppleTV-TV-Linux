# Apple TV for Linux

**Official-web sign-in confirmed; original TV frontend port remains research.**

The original television frontend renders its splash and a partial Welcome page. A separate official-web mode now has user-confirmed normal Apple Account sign-in. These are different interfaces: the working sign-in window loads `tv.apple.com`, not the original LG/IPK TV UI. Protected video playback remains **untested**, because the test account has no active subscription; this is not a recorded playback failure.

[Ελληνικά](README.el.md) · [SteamDeckConsoleAPPS](https://github.com/SteamDeckConsoleAPPS) · [Findings](docs/FINDINGS.md) · [Welcome proof](docs/WELCOME.md) · [Porting plan](docs/PORTING.md)

## Current progress

- Original LG/webOS package and native ARM module boundaries identified.
- Selected native startup/archive functions examined with Ghidra.
- Original drawing/layout instructions rendered through owned Linux graphics adapters.
- Anonymous configuration and Welcome metadata examined; no account or QR result fabricated.
- Original anonymous Home catalogue returned HTTP 200 with 7 shelves and 74 items. Rendering that catalogue and navigating it remain ahead; see the [authentication checkpoint](docs/AUTHENTICATION.md).
- Normal Apple Account sign-in in the separate official-web host was confirmed by the user after a delayed completion. The test did not require a fabricated TV identity, imported browser session or copied credentials.
- The web host uses a truthful Linux/Chrome compatibility profile, scoped Apple authentication storage permissions, a sandboxed renderer and enum-only diagnostics. The trial does not prove which compatibility change caused the eventual completion.

## Run the official-web sign-in host

Supply a compatible local CastLabs Electron for Content Security runtime. The tested executable/version/FFmpeg identities are recorded in `tools/official-web-runtime.json`; the launcher rejects a different runtime.

```sh
APPLE_TV_ELECTRON_PATH=/absolute/path/to/castlabs-electron/electron python3 tools/run_official_web.py --check
APPLE_TV_ELECTRON_PATH=/absolute/path/to/castlabs-electron/electron python3 tools/run_official_web.py
```

The launcher creates its own app profile under the user's configuration directory, normally `~/.config/apple-tv-linux-research/official-web`. It does not import an existing browser profile or reset another application's data. A newly installed Linux CDM may need one owned-process restart; the launcher handles that bounded restart. It keeps the sandbox enabled.

The original frontend research mode remains available separately:

```sh
/path/to/electron src/main.cjs --resources=/absolute/path/to/extracted/res
npm run check
npm test
```

## Research screenshots

<table>
<tr><td width="50%"><img src="docs/screenshots/apple-tv-original-splash.png" alt="Original Apple TV splash." width="480" /><br />Original Apple TV splash.</td><td width="50%"><img src="docs/screenshots/apple-tv-original-welcome-partial.png" alt="Partial original Welcome — sign-in and playback not demonstrated." width="480" /><br />Partial original Welcome — sign-in and playback not demonstrated.</td></tr>
</table>

## Availability

No AppImage is offered as a verified video player. Official-web account sign-in is user-confirmed; protected playback, quality, entitlement handling and physical Steam Deck operation require separate confirmation. The original TV account/player adapters and full TV navigation remain unfinished.

## Contributing

Start with the linked findings and distinguish static analysis, rendered UI and actual playback. Keep accounts, tokens, pairing codes, licenses, original packages and raw private diagnostics out of Git and issues.

## License and credits

Owned host, tools and documentation: [MIT](LICENSE), SteamDeckConsoleAPPS contributors. Apple TV for Linux, its interface, service and content belong to their respective owners. This independent project is unaffiliated with the provider. Original packages, proprietary frontend resources, account data and DRM material are not distributed.
