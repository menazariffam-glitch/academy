# Casino Academy

Learning and communications app for casino staff: courses per role, a quiz at the end of
each course, a level and a certificate per person, and messages from management to everyone
or to one department.

Built for Mina Fam's casino staff. Arabic and English, switchable in the header.

## What is in the demo

- **Sign in** with name and password. Roles: admin, manager, employee.
- **Behaviours & guests** (first course): four lessons - dealing with colleagues, dealing with
  guests, situations and problems, types of guests and their natures. Each lesson ends with
  multiple-choice questions that mark the answer, show the right one and give the reason.
  The course certificate opens when every lesson is done and at least 80% of the questions
  are right.
- **Games & payouts** (second course): eight lessons (wheel and layout, payouts, running a
  spin, chips and the float, call bets, guest service, handover, security), then a
  ten-question quiz, pass at 8 out of 10.
- **Inspector** and **Shift manager**: lesson outlines visible, marked as coming next.
- **Progress** saved per account: lessons done, best quiz score, level, certificate page.
- **Messages** tab: an admin writes to everyone or to one department; staff read them.
- **Team** screen for admin and manager: accounts, role, department, quiz best, progress.

## Demo accounts

| Name | Password | Role |
| --- | --- | --- |
| Mina Fam | demo1234 | admin |
| Karim Adel | demo1234 | manager |
| Ahmed Samir | demo1234 | employee |

Change these before real use.

## Files

- `index.html` - the app shell and styles.
- `content.js` - all course content and quiz questions, Arabic and English.
- `app.js` - app logic. `API` at the top of the file points at the Apps Script backend.
- `Code.gs` - the Google Apps Script backend (accounts, progress, messages). Runs as a web
  app in the owner's Google account, with data in one Google Sheet.
- `LICENSE` - copyright, all rights reserved.

## Backend setup

1. Create a Google Sheet and copy its ID into `SHEET_ID` in `Code.gs`.
2. In script.google.com, paste `Code.gs` into a new project.
3. Deploy as a web app: execute as the owner, access "anyone".
4. Put the `/exec` URL into `API` at the top of `app.js`.

The sheet is created and seeded automatically on the first request (four demo accounts and
three messages).

## Sources for the casino material

Payouts, the 37-pocket single-zero wheel and the 2.70% house edge were checked against the
Wizard of Odds roulette reference (wizardofodds.com/games/roulette/basics). The lesson order
follows a standard dealer curriculum. All lesson text is written for this app.

---

Created by Mina Fam · © 2026 Mina Fam. All rights reserved.
