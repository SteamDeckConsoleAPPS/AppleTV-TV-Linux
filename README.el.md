# Apple TV για Linux — έρευνα διαλειτουργικότητας

Μελέτη του ακριβούς LG/webOS πακέτου Apple TV για μελλοντική υλοποίηση σε Linux και Steam Deck. Το checkpoint περιέχει εργαλεία και ευρήματα· δεν είναι έτοιμος Linux player.

[English](README.md) · [Ευρήματα και επόμενο βήμα](docs/FINDINGS.md) · [Manifest](research/manifest.json)

## Επιβεβαιωμένα στοιχεία

- Έκδοση μέσα στο διατηρημένο πακέτο **17.0.4**, native ARM, με εσωτερικό SquashFS payload.
- Το πραγματικό `AppleTV` executable είναι **ELF32 ARM EABI5 soft-float**, 27.859.380 bytes, με εξαρτήσεις SDL2, GLES και υπηρεσιών πλατφόρμας LG.
- Το τοπικό `res/main.js` χρησιμοποιεί native module `luna` για γραφικά και Application APIs. Φορτώνει OTA Jetpack update και μετά το τοπικό bootstrap.
- Έγινε στατική ανάλυση του συγκεκριμένου bootstrap με REA. Η πρώτη στοχευμένη κλήση Ghidra 12.1.4 έφτασε το όριο330 δευτερολέπτων στο αρχικό import/autoanalysis, χωρίς function dossier. Δεν παρουσιάζεται ως ολοκληρωμένη απομεταγλώττιση.

Πρόκειται για συνδυασμό native και JavaScript. Η εντοπισμένη διεύθυνση OTA οδηγεί σε Jetpack resource, όχι σε επιβεβαιωμένη HTML σελίδα σύνδεσης. Χρειάζεται χαρτογράφηση της πραγματικής γέφυρας γραφικών/χειρισμού πριν επιλεγεί Linux runtime.

## Offline εργαλεία

Απαιτείται Python 3 και, για ELF metadata, `readelf`. Χρησιμοποίησε δικά σου αρχικά αρχεία.

```sh
python3 -m unittest discover -s tools -p 'test_*.py'
python3 tools/inspect_ipk.py /path/to/your-original.ipk --output build/research
python3 tools/inspect_native.py /path/to/your-extracted-AppleTV
python3 tools/inspect_bootstrap.py /path/to/your-extracted-main.js
```

Δεν εκτελείται η εφαρμογή και δεν αποκρυπτογραφούνται προστατευμένα αρχεία. Η προαιρετική επιλογή συγκεκριμένου unprotected IPK member προορίζεται μόνο για ιδιωτική στατική έρευνα.

Δεν έχουν ακόμη επιβεβαιωθεί welcome/login UI σε Linux, βίντεο, DRM ή πραγματικό Steam Deck. Επόμενο βήμα είναι περιορισμένο native analysis και χαρτογράφηση των Luna APIs, πριν από ξεχωριστή ελεγχόμενη δοκιμή runtime.

Δικά μας εργαλεία και τεκμηρίωση: [MIT](LICENSE). Apple TV και υπηρεσία ανήκουν στην Apple. Ανεξάρτητο project, χωρίς επίσημη σχέση με την Apple. Δεν περιλαμβάνονται αρχικά πακέτα, ιδιόκτητος κώδικας, στοιχεία λογαριασμού ή DRM υλικό.
