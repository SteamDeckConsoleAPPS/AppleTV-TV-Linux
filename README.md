# Apple TV for Linux — interoperability research

A source-bound investigation of the LG/webOS Apple TV application for a future Linux / Steam Deck implementation. This checkpoint contains analysis tools and findings; it is not a working Linux player.

[Ελληνικά](README.el.md) · [Findings and next step](docs/FINDINGS.md) · [Research manifest](research/manifest.json)

## What was established

- Retained application version **17.0.4**, declared native ARM, with a nested SquashFS payload.
- The nested `AppleTV` executable is **ELF32 ARM EABI5 soft-float**, 27,859,380 bytes. Its dependencies include SDL2, GLES and LG platform services.
- Bundled `res/main.js` uses a native `luna` graphics/application module. It obtains an OTA Jetpack update and then loads a local bootstrap.
- REA statically analyzed that bootstrap source. A first Ghidra 12.1.4 entry-function request reached its 330-second cold-import deadline before returning a function dossier. Complete native decompilation is not claimed.

The observed TV client is a native-plus-JavaScript architecture. The embedded OTA URL is a Jetpack resource, not a confirmed browser-loadable login page. This establishes concrete porting work to investigate; it does not establish that the TV interface cannot be ported.

## Reproduce bounded offline checks

Requires Python 3; native metadata inspection also uses `readelf`. Supply your own original artifacts.

```sh
python3 -m unittest discover -s tools -p 'test_*.py'
python3 tools/inspect_ipk.py /path/to/your-original.ipk --output build/research
python3 tools/inspect_native.py /path/to/your-extracted-AppleTV
python3 tools/inspect_bootstrap.py /path/to/your-extracted-main.js
```

The tools do not execute the application or decrypt protected members. An explicit `--select-member` can extract a selected unprotected regular IPK member privately for static analysis. No package or original application source is included here.

## Current boundary

Original welcome/login UI, playback, DRM compatibility and physical Steam Deck operation remain untested. The next step is focused mapping of the Luna graphics/input/native bridge and a smaller native-analysis profile, followed by a separately coordinated runtime test.

Our scripts and documentation use the [MIT license](LICENSE). Apple TV and the service belong to Apple. This independent project is unaffiliated with Apple. Original packages, proprietary JavaScript/binaries, credentials, DRM material and raw analysis stay outside Git under ignored private research paths.
