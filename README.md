# Pianificatore Turni

Copia pubblica operativa **senza** directory `samples/` e **senza** cronologia Git del repository precedente.

- **Repo:** https://github.com/MBRP95/PianificatoreTurni-v2
- **Pages:** https://mbrp95.github.io/PianificatoreTurni-v2/
- **Firebase:** progetto esistente `pianificatoreturni` (nessun DB nuovo)

Questa copia **non** modifica, rinomina o cancella `MBRP95/PianificatoreTurni`.  
La repository legacy `MBRP95/Pianificatore-Turni` resta privata e non è toccata.

## Online

1. Apri il login su GitHub Pages (URL sopra).
2. Auth Firebase: password umana = password Auth (niente `loginKeys` pubblici).
3. Manuale store: [`manuale/`](manuale/) · PDF in `manuale/Pianificatore-Turni-manuale-store.pdf`

Dettagli: [`docs/ONLINE-FIREBASE.md`](docs/ONLINE-FIREBASE.md).

## Locale (OneDrive)

1. Apri `planner/index.html` in Chrome/Edge  
   (oppure: `python3 -m http.server 8765` → `http://127.0.0.1:8765/planner/`)
2. Seleziona la cartella OneDrive dell’archivio e carica

Serve `vendor/exceljs.min.js` (inclusa) per Excel.

## Contenuto

| Path | Ruolo |
|------|--------|
| `index.html` | Login online (Firebase) |
| `planner/index.html` | Pianificatore |
| `vendor/exceljs.min.js` | Export Excel (HR, tabellone, piano ferie, ore/giorno) |
| `firestore.rules` | Regole Firestore |
| `js/` | Config e autenticazione Firebase |
| `manuale/` | Manuale store (HTML + PDF) |
| `scripts/security/` | Probe, rules tests, `verify-no-pii.sh` |

Non sono inclusi file sotto `samples/` (dati personali / archivi di esempio). L’app non li carica a runtime: i turni arrivano da Firestore o da cartella locale (OneDrive).

## Privacy

- Tree verificato senza marker PII noti prima del commit iniziale.
- Non pubblicare backup offline.
- Per la purge della repo precedente: vedi la richiesta GitHub Support già preparata; questa copia parte da una cronologia nuova.
