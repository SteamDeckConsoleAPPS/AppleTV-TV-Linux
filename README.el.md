# Apple TV για Linux

Έρευνα για την εκτέλεση της πραγματικής τηλεοπτικής διεπαφής Apple TV σε Linux και Steam Deck.

**Πραγματικό αποτέλεσμα:** το αρχικό, αμετάβλητο JavaScript της εφαρμογής σχεδιάζει πλέον το splash σε Linux, μέσω δικού μας μικρού προσαρμογέα γραφικών. Πρόκειται για πρώιμο πρωτότυπο διαλειτουργικότητας· δεν έχει ακόμη επιβεβαιωθεί welcome/login ή αναπαραγωγή βίντεο.

[English](README.md) · [Τεχνικά ευρήματα](docs/FINDINGS.md) · [Σχέδιο υλοποίησης](docs/PORTING.md) · [Manifest τεκμηρίωσης](research/manifest.json)

![Πραγματικό splash Apple TV στο Linux πρωτότυπο](docs/screenshots/apple-tv-original-splash.png)

*Καταγραφή των αρχικών εντολών σχεδίασης του `main.js`, με την πραγματική εικόνα splash του πακέτου. Αποδεικνύει μόνο την αρχική οθόνη φόρτωσης, όχι κατάλογο ή σύνδεση λογαριασμού.*

## Επιβεβαιωμένη πρόοδος

- Διατηρημένο πακέτο LG/webOS: εφαρμογή **17.0.4**, frontend build **17.0.0.J35L248**.
- Native ELF32 ARM με ενσωματωμένο Node/V8, module `luna`, SDL2/GLES και υπηρεσίες πλατφόρμας LG.
- **17 επιλεγμένες native συναρτήσεις απομεταγλωττίστηκαν με Ghidra12.1.4**: startup, registration του bridge και δομή archive. Το νέο project διατηρείται και χρησιμοποιείται ξανά, με στοχευμένη ανάλυση.
- Το πραγματικό module του Welcome και **1.011 αρχικά modules εξαρτήσεων** φορτώθηκαν σε περιορισμένη offline δοκιμή. Δεν κατασκευάστηκαν ψεύτικα δεδομένα welcome ή λογαριασμού.
- Η ακριβής δημόσια OTA διεύθυνση επέστρεψε HTTP200 και **JetPack archive4.317.467 bytes**. Δεν είναι HTML σελίδα και δεν χρησιμοποιήθηκε ως έμπιστο update.
- Το αρχικό splash και οι εντολές animation εκτελέστηκαν σε ξεχωριστή Linux x86_64 διεργασία, με αποκλεισμένο δίκτυο. Το REA κατέγραψε κανονική έξοδο και επιβεβαίωσε τον καθαρισμό της δικής μας ομάδας διεργασιών.

## Τι απομένει

Η τηλεοπτική εφαρμογή χρησιμοποιεί native scene graph. Επόμενο ορόσημο είναι το πραγματικό Welcome: διαμόρφωση κειμένου και γραμματοσειρών, φόρτωση εικόνων, σύνθεση widgets, χειρισμός και lifecycle, μαζί με το αρχικό UTS startup και τα πραγματικά δεδομένα welcome.

Σύνδεση, πλοήγηση καταλόγου, βίντεο, DRM, ανάλυση εικόνας, χειριστήριο και δοκιμή σε πραγματικό Steam Deck παραμένουν ανεπιβεβαίωτα. Αυτό το checkpoint δεν περιλαμβάνει έκδοση AppImage/player.

## Offline έλεγχοι

Απαιτούνται Python3 και `readelf` για τα ELF metadata. Χρησιμοποίησε δικά σου αρχικά αρχεία.

```sh
python3 -m unittest discover -s tools -p 'test_*.py'
python3 tools/inspect_ipk.py /path/to/your-original.ipk --output build/research
python3 tools/inspect_native.py /path/to/your-extracted-AppleTV
python3 tools/inspect_bootstrap.py /path/to/your-extracted-main.js
```

Τα εργαλεία δεν εκτελούν το ARM πρόγραμμα και δεν αποκρυπτογραφούν προστατευμένα αρχεία. Η επιλογή συγκεκριμένου unprotected IPK member προορίζεται για ιδιωτική έρευνα. Ο δικός μας προσαρμογέας splash περιλαμβάνεται στον κώδικα. Τα αρχικά JavaScript και εικόνες παρέχονται τοπικά από τον χρήστη και ελέγχονται με τα καταγεγραμμένα hashes· δεν συνοδεύουν το repository.

## Εκτέλεση του ερευνητικού splash host

Χρειάζεται εξωτερικό Linux runtime συμβατό με Electron44· η πραγματική δοκιμή έγινε με44.10.1. Δεν απαιτείται media/DRM component για το splash. Δώσε τον φάκελο `res` του δικού σου αντίστοιχου πακέτου, με το καταγεγραμμένο `main.js` και τις δύο εικόνες `Assets/Splash/3PTV_TV_Outro*.png`.

```sh
npm run check
npm test
/path/to/electron src/main.cjs --resources=/absolute/path/to/your/res
```

Η προαιρετική παράμετρος `--capture=/absolute/path/to/new-image.png` κάνει σύντομη κρυφή καταγραφή και γράφει ιδιωτικό proof JSON δίπλα της. Το αρχείο πρέπει να είναι νέο. Δίκτυο εφαρμογής, εξωτερική πλοήγηση, popups και permissions είναι αποκλεισμένα. Το παράθυρο παραμένει στο αρχικό splash επειδή το πλήρες native bootstrap δεν έχει υλοποιηθεί.

## Υλικό και προέλευση

Δικά μας εργαλεία και τεκμηρίωση: [MIT](LICENSE). Apple TV, διεπαφή και υπηρεσία ανήκουν στην Apple. Το project είναι ανεξάρτητο. Το screenshot τεκμηριώνει τη δοκιμή· αρχικά πακέτα, ιδιόκτητος κώδικας, στοιχεία λογαριασμού/συσκευής, DRM υλικό και raw analysis δεν περιλαμβάνονται στο Git.
