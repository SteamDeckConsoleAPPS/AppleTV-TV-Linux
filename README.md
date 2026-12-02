# Apple TV for Linux

Research toward running the original Apple TV television interface on Linux and Steam Deck.

**Current result:** the original application's unmodified JavaScript splash now renders on Linux through a small, independently written graphics adapter. This is an early interoperability prototype; the welcome/login flow and video playback are not working milestones yet.

[Ελληνικά](README.el.md) · [Technical findings](docs/FINDINGS.md) · [Porting plan](docs/PORTING.md) · [Evidence manifest](research/manifest.json)

![Original Apple TV splash rendered by the Linux prototype](docs/screenshots/apple-tv-original-splash.png)

*Actual capture from the original `main.js` drawing instructions and bundled splash image. It proves the splash path only, not a loaded catalog or successful sign-in.*

## Confirmed progress

- Exact retained LG/webOS package: application **17.0.4**, frontend build **17.0.0.J35L248**.
- Native ELF32 ARM payload with embedded Node/V8, a `luna` application/graphics module, SDL2/GLES and LG platform services.
- **17 selected native functions decompiled with Ghidra 12.1.4**, covering startup, module registration and archive framing. The retained project uses focused analysis rather than another whole-program import.
- The original welcome-page module and **1,011 original dependency modules** evaluated in an offline, restricted load probe. No welcome response or account data was fabricated.
- The exact public OTA resource returned HTTP200 and a **4,317,467-byte JetPack archive**. It is not a browser page, and was not mounted or trusted as an update.
- The original splash and spinner drawing instructions ran in a separate Linux x86_64 process with network access blocked. REA recorded normal exit and verified cleanup of the owned process group.

## What still needs implementation

The television interface uses a native scene graph rather than HTML. The next milestone is the real original Welcome page: text shaping and fonts, image loading, widget composition, input/page lifecycle, and the original UTS startup configuration and welcome-data request.

Sign-in, catalog navigation, video, DRM compatibility, quality levels, controller operation and physical Steam Deck compatibility remain unverified. No AppImage/player release is offered by this research checkpoint.

## Reproduce bounded offline checks

Requires Python3; ELF metadata inspection also uses `readelf`. Supply your own original artifacts.

```sh
python3 -m unittest discover -s tools -p 'test_*.py'
python3 tools/inspect_ipk.py /path/to/your-original.ipk --output build/research
python3 tools/inspect_native.py /path/to/your-extracted-AppleTV
python3 tools/inspect_bootstrap.py /path/to/your-extracted-main.js
```

These tools do not execute the ARM program or decrypt protected members. An explicit `--select-member` can extract a selected unprotected regular IPK member privately. The repository includes the owned splash adapter; original JavaScript and images must be supplied locally and match the recorded hashes. No original resources are bundled.

## Run the research splash host

An external Electron44-compatible Linux runtime is required; the tested runtime was Electron44.10.1. No media component or DRM module is needed for this splash test. Supply the `res` directory from your own matching application, containing the pinned `main.js` and two `Assets/Splash/3PTV_TV_Outro*.png` files.

```sh
npm run check
npm test
/path/to/electron src/main.cjs --resources=/absolute/path/to/your/res
```

Optional `--capture=/absolute/path/to/new-image.png` runs a hidden, bounded capture and writes a private proof JSON beside it. The capture path must be new. Application network access, external navigation, popups and permissions are blocked. The window intentionally remains at the original splash: the full native bootstrap is not implemented.

## Project and material boundaries

Our tools, adapter and documentation use the [MIT license](LICENSE). Apple TV, its interface and service belong to Apple; this independent project is unaffiliated with Apple. The screenshot documents interoperability work. Original packages, proprietary source/binaries, credentials, device identity, DRM material and raw analysis are excluded from Git.
