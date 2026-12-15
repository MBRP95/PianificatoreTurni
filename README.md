# Pianificatore Turni

A store planner for shifts, rest days, overtime, holidays, leave and PTO, with Excel reporting. It can run from a folder on the computer, or online with a store login.

The interface is in Italian because that is the working language of the stores that use it.

**Live page:** https://mbrp95.github.io/PianificatoreTurni/

Portfolio: https://mbrp95.github.io/

## Problem

Planning a store week means more than filling hours. The person building the rota has to see who is working, who is on a rest day, who is on leave, how much PAR remains, and what must be handed to HR in Excel. Doing that in scattered spreadsheets makes the exceptions — a holiday that falls on a rest day, overtime, a partial month — easy to miss.

## Solution

One browser planner holds the month, the leave and PAR accounts, and the people. Offline, the archive stays in a folder on the computer (the documented path is OneDrive). Online, each store signs in and the same archive is kept in Firestore. Excel files are still produced on the computer.

This public repository is a single initial tree of the application files. It does not include sample shift archives.

## Main features

Verified in `planner/index.html` and the online login:

- Monthly shift grid with working hours, rest (`RIPOSO`), public holidays, leave (`FERIE`), overtime (`straordinario`) and other absence marks used by the planner (leave of absence, study leave, sickness).
- Annual leave and PTO view, and a month-by-month balance of matured, taken and remaining days and hours.
- Excel export for the month (HR), the year, the annual leave plan, and hours worked per day.
- Employee records for the store.
- Offline open and save through a local folder.
- Online login for an admin and for a store account, with Firebase Authentication and Firestore.

## How it is used

1. **Offline.** Open `planner/index.html` in Chrome or Edge, choose the archive folder, and load it. Exports are written back to that folder.
2. **Online.** Open the [GitHub Pages login](https://mbrp95.github.io/PianificatoreTurni/). The store signs in with its username and password. The password checked by Firebase is the person’s own password. The planner then reads and writes that store’s year archive.
3. An admin can create a store and its first account. The store replaces the temporary password at first login. The exact reset path for an account already on direct Authentication is described in `docs/MIGRAZIONE-AUTH-DIRETTA.md` and still needs the Firebase console in one case.
4. Excel export uses the included ExcelJS library and stays on the PC.

```text
Store computer
  ├─ Login (index.html) ── Firebase Authentication
  ├─ Planner (shifts, leave, PAR, Excel)
  ├─ Local folder, for offline work
  └─ Firestore, for the online shop archive
```

Firestore paths used by the online app, from `docs/ONLINE-FIREBASE.md`:

| Path | What it holds |
| --- | --- |
| `users/{uid}` | Admin or store profile |
| `shops/{shopId}` | Store record |
| `archives/{shopId}/years/{year}` | Shifts, leave and people for that year |
| `settings/initialized` | Whether the first admin has been created |

`loginKeys` and `staffSecrets` are legacy collections. The current rules deny normal use.

## Technologies

These are the technologies in the repository, not a personal skill list:

- HTML, CSS and JavaScript in the browser.
- ExcelJS, vendored, for the workbooks.
- Firebase Authentication and Cloud Firestore. The web configuration is in `js/firebase-config.js`.
- Firestore security rules in `firestore.rules`.
- GitHub Pages for the public login page.

## Screenshots

Public login page:

![Pianificatore Turni public login](screenshots/01-login-home.png)

The manual screenshots below use a fictional Demo Store. They are not a live roster.

![November schedule with fictional names](manuale/shots/03-turni.png)

![Leave and PAR balances with fictional names](manuale/shots/05-ferie.png)

A longer store manual is in [`manuale/`](https://mbrp95.github.io/PianificatoreTurni/manuale/), including `manuale/Pianificatore-Turni-manuale-store.pdf`.

## Installation and demonstration

Public page (login): <https://mbrp95.github.io/PianificatoreTurni/>

Offline, from this folder:

```bash
python3 -m http.server 8765 --bind 127.0.0.1
```

Then open `http://127.0.0.1:8765/planner/` in Chrome or Edge and select an archive folder that you control. This public repository does not include a `samples/` directory.

Publishing Firestore rules is a separate step, documented in `docs/ONLINE-FIREBASE.md`. Do not redeploy rules or Authentication from this README.

## Security and privacy

- Firestore rules require a signed-in, active user. A store can reach its own shop, not another store’s archive.
- The first admin can be created only while `settings/initialized` does not exist. That document already exists on the live project. The public pages `bootstrap-admin.html` and `diagnostics.html` are not in this tree.
- `docs/APP-CHECK.md` describes App Check and says enforcement is not turned on. This README does not claim that App Check is enforced.
- Do not commit offline backups or real rosters.
- The client Firebase configuration (including the web API key) is public, as it is for any Firebase web app. That is not a service-account private key. Restrict the key by HTTP referrer and keep the rules in place. The key value is not repeated here.

## Limitations

- App Check is documented, not enforced.
- Password reset for an account already moved to direct Authentication can require the Firebase console.
- This public copy does not include sample shift archives.
- A company VPN must allow Google and Firebase. The online design deliberately does not depend on a Cloudflare Worker for login.

## Role

I defined the requirements and the workflow, chose the functions, tested the result and coordinated development using AI tools. This is an operational tool, not evidence of professional software authorship.
