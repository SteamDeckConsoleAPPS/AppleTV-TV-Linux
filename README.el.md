# Apple TV για Linux

**Σε ανάπτυξη — η αναπαραγωγή δεν λειτουργεί.**

Εμφανίζονται το αρχικό splash και μέρος της Welcome οθόνης. Η ολοκληρωμένη σύνδεση, η πλοήγηση καταλόγου και η αναπαραγωγή βίντεο παραμένουν υπό ανάπτυξη.

[English](README.md) · [SteamDeckConsoleAPPS](https://github.com/SteamDeckConsoleAPPS) · [Findings](docs/FINDINGS.md) · [Welcome proof](docs/WELCOME.md) · [Porting plan](docs/PORTING.md)

## Τρέχουσα πρόοδος

- Εντοπίστηκαν το αρχικό LG/webOS πακέτο και τα όρια native ARM modules.
- Επιλεγμένες native συναρτήσεις startup/archive εξετάστηκαν με Ghidra.
- Αρχικές οδηγίες drawing/layout αποδόθηκαν μέσω δικών μας Linux graphics adapters.
- Εξετάστηκαν ανώνυμο config και Welcome metadata, χωρίς κατασκευή αποτελέσματος λογαριασμού ή QR.
- Ο αυθεντικός ανώνυμος κατάλογος Home επέστρεψε HTTP 200 με 7 ενότητες και 74 στοιχεία. Η εμφάνιση και η πλοήγησή του παραμένουν επόμενο βήμα· δες το [checkpoint σύνδεσης](docs/AUTHENTICATION.md).

## Ερευνητικές εικόνες

<table>
<tr><td width="50%"><img src="docs/screenshots/apple-tv-original-splash.png" alt="Αυθεντικό Apple TV splash." width="480" /><br />Αυθεντικό Apple TV splash.</td><td width="50%"><img src="docs/screenshots/apple-tv-original-welcome-partial.png" alt="Μερικό αυθεντικό Welcome — χωρίς επιβεβαίωση σύνδεσης/βίντεο." width="480" /><br />Μερικό αυθεντικό Welcome — χωρίς επιβεβαίωση σύνδεσης/βίντεο.</td></tr>
</table>

## Διαθεσιμότητα

Δεν προσφέρεται AppImage ως λειτουργικός player. Ο κώδικας, οι μετρήσεις και οι οθόνες παραμένουν χρήσιμα ερευνητικά checkpoints. Σύνδεση, προστατευμένη αναπαραγωγή, ποιότητα και φυσικό Steam Deck χρειάζονται χωριστή επιβεβαίωση.

## Συνεισφορά

Ξεκίνα από τα συνδεδεμένα ευρήματα και κράτησε σαφή τη διάκριση ανάμεσα σε στατική ανάλυση, UI rendering και πραγματική αναπαραγωγή. Μην ανεβάζεις λογαριασμούς, tokens, QR/κωδικούς, άδειες, αρχικά πακέτα ή raw ιδιωτικά diagnostics.

## Άδεια και credits

Δικός μας host, εργαλεία και τεκμηρίωση: [MIT](LICENSE), συντελεστές SteamDeckConsoleAPPS. Το Apple TV for Linux, η διεπαφή, η υπηρεσία και το περιεχόμενο ανήκουν στους κατόχους τους. Ανεξάρτητο project, χωρίς επίσημη σχέση με τον πάροχο. Δεν διανέμονται αρχικά πακέτα, ιδιόκτητοι πόροι του frontend, στοιχεία λογαριασμού ή DRM υλικό.
