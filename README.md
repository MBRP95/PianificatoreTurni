# Pianificatore Turni

A web-based application designed to manage employee shifts, working hours, holidays and leave balances.

**Live application:** https://mbrp95.github.io/PianificatoreTurni/

## The Problem

Annual workforce planning requires knowing how many holiday and PTO hours each employee has accrued, used and still has available.

However, the company did not provide a dedicated tool to calculate and monitor these balances. Without reliable information, planning holidays and leave throughout the year became difficult, making it challenging to build a consistent annual shift schedule.

The process required manually tracking employee balances and reconciling them with planned shifts and absences.

## The Solution

Pianificatore Turni was created to bring shift scheduling and leave management together in one application.

It tracks employee working schedules, holidays, PTO balances and absences, providing a clearer overview of current and future availability.

The application supports both offline and online operation, with Excel reporting for administrative use.

## Main Features

- **Shift Planning:** Monthly scheduling with working hours, rest days, public holidays, annual leave, overtime and other absence types.
- **Employee Management:** Employee records and store personnel management.
- **Leave Management:** Annual leave and PTO tracking, including accrued, used and remaining balances.
- **Excel Reporting:** Export of monthly schedules, annual plans, leave balances and daily working hours.
- **Offline Mode:** Work directly from a local archive folder on the computer.
- **Online Mode:** Store-specific access through Firebase Authentication, with data stored in Cloud Firestore.

## How It Works

The application supports two operating modes.

### Offline Mode

The planner runs directly in the browser. The user selects a local archive folder, loads the store data and saves changes back to the same location.

### Online Mode

Stores access the application through an authenticated account. Each store works with its own employee records and annual archive, stored in Firestore.

Excel exports are generated locally on the computer in both modes.

## Technologies

- HTML, CSS and JavaScript
- Firebase Authentication
- Cloud Firestore
- ExcelJS
- GitHub Pages

## Application Screenshots

![Monthly shift planning](manuale/shots/03-turni.png)

![Annual leave and PTO management](manuale/shots/05-ferie.png)

Screenshots use fictional demonstration data.

## Project Contribution

I identified the operational gap in the existing workforce planning process and defined the requirements for a tool that could address it.

My contribution focused on analysing the workflow, defining the planning and leave-management logic, designing the application features and coordinating AI-assisted development. I also tested the resulting functionality against the operational requirements.

## Notes

- The online version requires an active internet connection and a valid store account.
- The offline version stores its archive in a folder selected by the user.
- Firebase access is controlled through authentication and Firestore security rules.
- This public repository does not include real employee records or shift archives.

For setup instructions and additional documentation, see the [`manuale/`](manuale/) directory.
