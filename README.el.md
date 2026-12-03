# Apple TV για Linux

Έρευνα για την εκτέλεση της πραγματικής τηλεοπτικής διεπαφής Apple TV σε Linux και Steam Deck.

**Πραγματικό αποτέλεσμα:** εμφανίζονται σε Linux το αρχικό splash και **μέρος της πραγματικής οθόνης Welcome**. Η νέα καταγραφή χρησιμοποιεί τον αρχικό constructor, το layout και τις εντολές σχεδίασης, με πραγματικά ανώνυμα δεδομένα της υπηρεσίας. QR/σύνδεση, πλοήγηση καταλόγου και αναπαραγωγή παραμένουν ανεπιβεβαίωτα.

[English](README.md) · [Τεχνικά ευρήματα](docs/FINDINGS.md) · [Σχέδιο υλοποίησης](docs/PORTING.md) · [Manifest τεκμηρίωσης](research/manifest.json)

![Μερική αρχική οθόνη Welcome του Apple TV σε Linux](docs/screenshots/apple-tv-original-welcome-partial.png)

*Πραγματικό φόντο, SVG λογότυπο, τίτλος και gradient του αρχικού Welcome. Δεν δημιουργήθηκε ούτε κατασκευάστηκε ψεύτικο QR/δεδομένο σύνδεσης. [Τεκμηρίωση και όρια](docs/WELCOME.md).*

## Επιβεβαιωμένη πρόοδος

- Διατηρημένο πακέτο LG/webOS: εφαρμογή **17.0.4**, frontend build **17.0.0.J35L248**.
- Native ELF32 ARM με ενσωματωμένο Node/V8, module `luna`, SDL2/GLES και υπηρεσίες πλατφόρμας LG.
- **17 επιλεγμένες native συναρτήσεις απομεταγλωττίστηκαν με Ghidra12.1.4**: startup, registration του bridge και δομή archive. Το νέο project διατηρείται και χρησιμοποιείται ξανά, με στοχευμένη ανάλυση.
- **1.011 αρχικά modules εξαρτήσεων** φορτώθηκαν. Ο πραγματικός constructor του Welcome ολοκλήρωσε το δικό του layout, animation εμφάνισης και εντολές σχεδίασης στα 1280×720.
- Το αρχικό ανώνυμο πρωτόκολλο UTS επέστρεψε **HTTP200** για configuration και Welcome. OS, μοντέλο και User-Agent παρέμειναν Linux· δεν χρησιμοποιήθηκαν λογαριασμός, πιστοποιητικό συσκευής ή αίτημα βίντεο.
- Η μερική καταγραφή χρησιμοποιεί πραγματική διαμόρφωση SFHello κειμένου, SVG και εικόνα που επέλεξε η υπηρεσία. Τα αρχικά αρχεία διατηρούνται ιδιωτικά και δεν συνοδεύουν το repository.
- Η ακριβής δημόσια OTA διεύθυνση επέστρεψε HTTP200 και **JetPack archive4.317.467 bytes**. Δεν είναι HTML σελίδα και δεν χρησιμοποιήθηκε ως έμπιστο update.
- Το αρχικό splash και οι εντολές animation εκτελέστηκαν σε ξεχωριστή Linux x86_64 διεργασία, με αποκλεισμένο δίκτυο. Το REA κατέγραψε κανονική έξοδο και επιβεβαίωσε τον καθαρισμό της δικής μας ομάδας διεργασιών.

## Τι απομένει

Η τηλεοπτική εφαρμογή χρησιμοποιεί native scene graph. Επόμενο ορόσημο είναι το αρχικό πρωτόκολλο σύνδεσης/QR και τα υπόλοιπα native UI/store bindings, έπειτα ο ενσωματωμένος χειρισμός και η πλοήγηση. Η καταγραφή Welcome είναι ελεγχόμενη μερική απόδοση, όχι λειτουργικός διαδραστικός client.

Σύνδεση, πλοήγηση καταλόγου, βίντεο, DRM, ανάλυση εικόνας, χειριστήριο και δοκιμή σε πραγματικό Steam Deck παραμένουν ανεπιβεβαίωτα. Αυτό το checkpoint δεν περιλαμβάνει έκδοση AppImage/player.

## Offline έλεγχοι

Απαιτούνται Python3 και `readelf` για τα ELF metadata. Χρησιμοποίησε δικά σου αρχικά αρχεία.

```sh
python3 -m unittest discover -s tools -p 'test_*.py'
python3 tools/inspect_ipk.py /path/to/your-original.ipk --output build/research
python3 tools/inspect_native.py /path/to/your-extracted-AppleTV
python3 tools/inspect_bootstrap.py /path/to/your-extracted-main.js
```

Τα εργαλεία δεν εκτελούν το ARM πρόγραμμα και δεν αποκρυπτογραφούν προστατευμένα αρχεία. Η επιλογή συγκεκριμένου unprotected IPK member προορίζεται για ιδιωτική έρευνα. Οι δικοί μας Canvas προσαρμογείς splash και καταγεγραμμένων εντολών σχεδίασης περιλαμβάνονται στον κώδικα. Τα αρχικά JavaScript και εικόνες παρέχονται τοπικά από τον χρήστη και ελέγχονται με τα καταγεγραμμένα hashes· δεν συνοδεύουν το repository.

## Εκτέλεση του ερευνητικού splash host

Χρειάζεται εξωτερικό Linux runtime συμβατό με Electron44· η πραγματική δοκιμή έγινε με44.10.1. Δεν απαιτείται media/DRM component για το splash. Δώσε τον φάκελο `res` του δικού σου αντίστοιχου πακέτου, με το καταγεγραμμένο `main.js` και τις δύο εικόνες `Assets/Splash/3PTV_TV_Outro*.png`.

```sh
npm run check
npm test
/path/to/electron src/main.cjs --resources=/absolute/path/to/your/res
```

Η προαιρετική παράμετρος `--capture=/absolute/path/to/new-image.png` κάνει σύντομη κρυφή καταγραφή και γράφει ιδιωτικό proof JSON δίπλα της. Το αρχείο πρέπει να είναι νέο. Δίκτυο εφαρμογής, εξωτερική πλοήγηση, popups και permissions είναι αποκλεισμένα. Αυτή η εντολή παραμένει σκόπιμα στο splash. Η νεότερη μερική καταγραφή Welcome χρησιμοποιεί ξεχωριστό ιδιωτικό ερευνητικό harness· ο επαναχρησιμοποιήσιμος Canvas helper είναι το `src/welcome-canvas.cjs`. Ο πλήρης loader και ο διαδραστικός native client δεν έχουν ενσωματωθεί ακόμη σε αυτό το entry point.

## Υλικό και προέλευση

Δικά μας εργαλεία και τεκμηρίωση: [MIT](LICENSE). Apple TV, διεπαφή και υπηρεσία ανήκουν στην Apple. Το project είναι ανεξάρτητο. Το screenshot τεκμηριώνει τη δοκιμή· αρχικά πακέτα, ιδιόκτητος κώδικας, στοιχεία λογαριασμού/συσκευής, DRM υλικό και raw analysis δεν περιλαμβάνονται στο Git.

<!-- screenshots:start -->

## Εικόνες εφαρμογής

<table>
<tr><td width="50%"><img src="docs/screenshots/apple-tv-original-splash.png" alt="Η αυθεντική splash οθόνη του Apple TV." width="480" /><br />Η αυθεντική splash οθόνη του Apple TV.</td><td width="50%"><img src="docs/screenshots/apple-tv-original-welcome-partial.png" alt="Μερικώς αποδοσμένη αυθεντική οθόνη υποδοχής Apple TV· δεν τεκμηριώνει σύνδεση ή αναπαραγωγή." width="480" /><br />Μερικώς αποδοσμένη αυθεντική οθόνη υποδοχής Apple TV· δεν τεκμηριώνει σύνδεση ή αναπαραγωγή.</td></tr>
</table>

<!-- screenshots:end -->

