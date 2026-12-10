# mini-apps
Small personal web apps, hosted free on GitHub Pages.

Home page: https://ayan-blen.github.io/mini-apps/

| App | Folder | Address |
|---|---|---|
| Arabic Alphabet Studio | `arabic/` | https://ayan-blen.github.io/mini-apps/arabic/ |
| Dukhoon & Bakhoor Studio | `bakhoor/` | https://ayan-blen.github.io/mini-apps/bakhoor/ |
| Business Statistics | `business-statistics/` | https://ayan-blen.github.io/mini-apps/business-statistics/ |
| Pass Line (RTA theory test prep) | `pass-line/` | https://ayan-blen.github.io/mini-apps/pass-line/ |

## How it is organised
- Each app lives in its own folder with an `index.html`. The folder name becomes part of its address.
- The home page (`index.html` at the top) lists the apps. To add one, add a line to the `APPS` list in that file.
- `.nojekyll` tells GitHub Pages to serve the files exactly as they are.

## Rules for every app
- Apps run entirely in the browser. No passwords, API keys or personal data in this repository: it is public.
- All apps here share one browser storage area (the `ayan-blen.github.io` site). Each app must save under its own key prefix, for example `aas.` for Arabic Alphabet Studio, `dbs_` for Dukhoon & Bakhoor Studio, `ibs2e-` for Business Statistics and `passline.` for Pass Line, so apps never overwrite each other's data.

## Business Statistics
- Course content adapted from *Introductory Business Statistics 2e* by Alexander Holmes, Barbara Illowsky and Susan Dean, published by OpenStax at Rice University under CC BY 4.0 (https://openstax.org/details/books/introductory-business-statistics-2e). Not made or endorsed by OpenStax or Rice University; the attribution footer in the app must stay.
- `index.html` is the engine; `chapters/ch1.js` to `ch13.js` hold the skills; `explain2.js`, `charts.js`, `why.js`, `cards.js` and `activities.js` hold explanation layout, charts, why prompts, reference cards and applied activities; `stats.js` holds the statistics functions.
- Progress is saved in this browser under `ibs2e-course-v2`. Use Progress, then "Save progress to a file" and "Load progress from a file" to move it between devices or from the Claude-hosted copy.

## Pass Line
- Study app for the Dubai RTA theory (knowledge) test. Lessons and questions are written from the RTA *Light Motor Vehicle Handbook*, 10th edition, with handbook page references; the 30-of-40 pass mark is from rta.ae. Not made or endorsed by the RTA. Road signs are redrawn as SVG in `data/signs.js`.
- `index.html` loads `app.css` and `app.js` (the engine). Content lives in `data/`: `lessons-1.js` to `lessons-3.js` (12 exits), `questions-1.js` to `questions-3.js` (question bank, correct answer listed first, shuffled at run time), `signs.js` and `numbers.js`.
- Fonts (Barlow Condensed, Atkinson Hyperlegible) are bundled in `fonts/` under the SIL Open Font License.
- Progress is saved in this browser under `passline.v1`. Settings has "Save progress to a file" and "Load progress from a file" to move it between devices.
- School bank: `data/school-bank.bin` holds the Drive Dubai theory question bank (617 questions with their pictures), encrypted with AES-256-GCM. The key comes from a passcode through PBKDF2-SHA256 (310,000 rounds); the passcode is not stored in this repository. Once unlocked, the decrypted bank is kept in this browser's IndexedDB database `passline`, and Settings has "Lock" to remove it. Questions where the school's answer key disagrees with the handbook carry a note in the app explaining the change.
