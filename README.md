# Apple TV for Linux

Research toward running the original Apple TV television interface on Linux and Steam Deck.

**Current result:** the original splash and a **partial original Welcome page** render on Linux through our own graphics adapters. The Welcome capture uses the original page constructor, layout and drawing instructions with real anonymous provider data. QR/sign-in, catalog navigation and playback remain unverified.

[Ελληνικά](README.el.md) · [Technical findings](docs/FINDINGS.md) · [Porting plan](docs/PORTING.md) · [Evidence manifest](research/manifest.json)

![Partial original Apple TV Welcome rendered on Linux](docs/screenshots/apple-tv-original-welcome-partial.png)

*Actual original background, SVG logo, title and gradient. QR/sign-in data has not been requested or fabricated; the missing controls are an explicit implementation boundary. [Welcome proof and limitations](docs/WELCOME.md).*

## Confirmed progress

- Exact retained LG/webOS package: application **17.0.4**, frontend build **17.0.0.J35L248**.
- Native ELF32 ARM payload with embedded Node/V8, a `luna` application/graphics module, SDL2/GLES and LG platform services.
- **17 selected native functions decompiled with Ghidra 12.1.4**, covering startup, module registration and archive framing. The retained project uses focused analysis rather than another whole-program import.
- **1,011 original dependency modules** evaluated; the original Welcome constructor and its own layout, fade animation and drawing operations completed at 1280×720.
- Source-exact anonymous UTS configuration and Welcome metadata both returned **HTTP200**. OS, model and User-Agent remain Linux; no account, device certificate or media request was needed.
- Actual SFHello font shaping, original SVG and provider-selected still imagery were used privately for the partial Welcome proof. Those resources are not bundled.
- The exact public OTA resource returned HTTP200 and a **4,317,467-byte JetPack archive**. It is not a browser page, and was not mounted or trusted as an update.
- The original splash and spinner drawing instructions ran in a separate Linux x86_64 process with network access blocked. REA recorded normal exit and verified cleanup of the owned process group.

## What still needs implementation

The television interface uses a native scene graph rather than HTML. The next milestone is the original sign-in/QR data contract and the remaining native UI/store bindings, followed by integrated input and page navigation. The current Welcome proof is a controlled partial render; it is not a working interactive client.

Sign-in, catalog navigation, video, DRM compatibility, quality levels, controller operation and physical Steam Deck compatibility remain unverified. No AppImage/player release is offered by this research checkpoint.

## Reproduce bounded offline checks

Requires Python3; ELF metadata inspection also uses `readelf`. Supply your own original artifacts.

```sh
python3 -m unittest discover -s tools -p 'test_*.py'
python3 tools/inspect_ipk.py /path/to/your-original.ipk --output build/research
python3 tools/inspect_native.py /path/to/your-extracted-AppleTV
python3 tools/inspect_bootstrap.py /path/to/your-extracted-main.js
```

These tools do not execute the ARM program or decrypt protected members. An explicit `--select-member` can extract a selected unprotected regular IPK member privately. The repository includes the owned splash and recorded-scene Canvas adapters; original JavaScript and images must be supplied locally and match the recorded hashes. No original resources are bundled.

## Run the research splash host

An external Electron44-compatible Linux runtime is required; the tested runtime was Electron44.10.1. No media component or DRM module is needed for this splash test. Supply the `res` directory from your own matching application, containing the pinned `main.js` and two `Assets/Splash/3PTV_TV_Outro*.png` files.

```sh
npm run check
npm test
/path/to/electron src/main.cjs --resources=/absolute/path/to/your/res
```

Optional `--capture=/absolute/path/to/new-image.png` runs a hidden, bounded capture and writes a private proof JSON beside it. The capture path must be new. Application network access, external navigation, popups and permissions are blocked. This command intentionally remains at the original splash. The newer partial Welcome proof currently uses a separate private, instrumented module/layout harness; its reusable Canvas helper is `src/welcome-canvas.cjs`. The complete Welcome loader and interactive native bootstrap are not integrated into this entry point.

## Project and material boundaries

Our tools, adapter and documentation use the [MIT license](LICENSE). Apple TV, its interface and service belong to Apple; this independent project is unaffiliated with Apple. The screenshot documents interoperability work. Original packages, proprietary source/binaries, credentials, device identity, DRM material and raw analysis are excluded from Git.

<!-- screenshots:start -->

## Screenshots

<table>
<tr><td width="50%"><img src="docs/screenshots/apple-tv-original-splash.png" alt="Original Apple TV splash screen." width="480" /><br />Original Apple TV splash screen.</td><td width="50%"><img src="docs/screenshots/apple-tv-original-welcome-partial.png" alt="Partially rendered original Apple TV welcome screen; sign-in and playback are not demonstrated." width="480" /><br />Partially rendered original Apple TV welcome screen; sign-in and playback are not demonstrated.</td></tr>
</table>

<!-- screenshots:end -->

