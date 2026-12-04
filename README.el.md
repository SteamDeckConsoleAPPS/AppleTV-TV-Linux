# Apple TV για Linux

**Επιβεβαιωμένη σύνδεση στο ξεχωριστό web mode· το αυθεντικό TV frontend παραμένει υπό ανάπτυξη.**

Το αυθεντικό τηλεοπτικό frontend εμφανίζει το splash και μέρος της Welcome οθόνης. Σε ξεχωριστό official-web mode, ο χρήστης επιβεβαίωσε κανονική σύνδεση στον Apple Account. Πρόκειται για διαφορετικές διεπαφές: το παράθυρο σύνδεσης φορτώνει το `tv.apple.com`, όχι το TV UI του αρχικού LG/IPK. Η προστατευμένη αναπαραγωγή παραμένει **αδοκίμαστη**, επειδή ο δοκιμαστικός λογαριασμός δεν έχει ενεργή συνδρομή· δεν καταγράφεται ως αποτυχία player.

[English](README.md) · [SteamDeckConsoleAPPS](https://github.com/SteamDeckConsoleAPPS) · [Findings](docs/FINDINGS.md) · [Welcome proof](docs/WELCOME.md) · [Porting plan](docs/PORTING.md)

## Τρέχουσα πρόοδος

- Εντοπίστηκαν το αρχικό LG/webOS πακέτο και τα όρια native ARM modules.
- Επιλεγμένες native συναρτήσεις startup/archive εξετάστηκαν με Ghidra.
- Αρχικές οδηγίες drawing/layout αποδόθηκαν μέσω δικών μας Linux graphics adapters.
- Εξετάστηκαν ανώνυμο config και Welcome metadata, χωρίς κατασκευή αποτελέσματος λογαριασμού ή QR.
- Ο αυθεντικός ανώνυμος κατάλογος Home επέστρεψε HTTP 200 με 7 ενότητες και 74 στοιχεία. Η εμφάνιση και η πλοήγησή του παραμένουν επόμενο βήμα· δες το [checkpoint σύνδεσης](docs/AUTHENTICATION.md).
- Επιβεβαιώθηκε από τον χρήστη κανονική σύνδεση στο ξεχωριστό official-web παράθυρο, μετά από καθυστέρηση. Δεν αντιγράφηκαν browser sessions ή στοιχεία συσκευής TV και δεν κατασκευάστηκε αποτέλεσμα σύνδεσης.
- Ο web host χρησιμοποιεί αληθινό Linux/Chrome compatibility profile, περιορισμένα δικαιώματα storage για Apple authentication και sandbox. Δεν έχει αποδειχθεί ποια μεμονωμένη αλλαγή οδήγησε στην τελική επιτυχία.

## Εκτέλεση του official-web host

Δώσε τοπικό CastLabs Electron for Content Security runtime. Οι ελεγμένες ταυτότητες executable/version/FFmpeg βρίσκονται στο `tools/official-web-runtime.json`.

```sh
APPLE_TV_ELECTRON_PATH=/absolute/path/to/castlabs-electron/electron python3 tools/run_official_web.py --check
APPLE_TV_ELECTRON_PATH=/absolute/path/to/castlabs-electron/electron python3 tools/run_official_web.py
```

Δημιουργείται δικό του profile, συνήθως στο `~/.config/apple-tv-linux-research/official-web`, χωρίς εισαγωγή ή καθαρισμό δεδομένων άλλων εφαρμογών. Ο launcher χειρίζεται μία ενδεχόμενη επανεκκίνηση της δικής του διεργασίας μετά την πρώτη εγκατάσταση του CDM, με ενεργό sandbox.

Το αρχικό TV research mode παραμένει ξεχωριστό. Έλεγχοι πηγαίου κώδικα: `npm run check` και `npm test`.

## Ερευνητικές εικόνες

<table>
<tr><td width="50%"><img src="docs/screenshots/apple-tv-original-splash.png" alt="Αυθεντικό Apple TV splash." width="480" /><br />Αυθεντικό Apple TV splash.</td><td width="50%"><img src="docs/screenshots/apple-tv-original-welcome-partial.png" alt="Μερικό αυθεντικό Welcome — χωρίς επιβεβαίωση σύνδεσης/βίντεο." width="480" /><br />Μερικό αυθεντικό Welcome — χωρίς επιβεβαίωση σύνδεσης/βίντεο.</td></tr>
</table>

## Διαθεσιμότητα

Δεν προσφέρεται AppImage ως επιβεβαιωμένος video player. Η σύνδεση στο official-web mode έχει επιβεβαιωθεί, αλλά προστατευμένη αναπαραγωγή, ποιότητα, δικαιώματα συνδρομής και λειτουργία σε φυσικό Steam Deck χρειάζονται χωριστή δοκιμή. Οι native TV account/player adapters και η ολοκληρωμένη TV πλοήγηση παραμένουν υπό ανάπτυξη.

## Συνεισφορά

Ξεκίνα από τα συνδεδεμένα ευρήματα και κράτησε σαφή τη διάκριση ανάμεσα σε στατική ανάλυση, UI rendering και πραγματική αναπαραγωγή. Μην ανεβάζεις λογαριασμούς, tokens, QR/κωδικούς, άδειες, αρχικά πακέτα ή raw ιδιωτικά diagnostics.

## Άδεια και credits

Δικός μας host, εργαλεία και τεκμηρίωση: [MIT](LICENSE), συντελεστές SteamDeckConsoleAPPS. Το Apple TV for Linux, η διεπαφή, η υπηρεσία και το περιεχόμενο ανήκουν στους κατόχους τους. Ανεξάρτητο project, χωρίς επίσημη σχέση με τον πάροχο. Δεν διανέμονται αρχικά πακέτα, ιδιόκτητοι πόροι του frontend, στοιχεία λογαριασμού ή DRM υλικό.
