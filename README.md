# IlmRaah · علم راہ
Education Beyond Connectivity • Debugging • Digital Pakistan Problem 04

On a shared family phone, a learner's turn may arrive after data runs out. Quaid-e-Azam's emphasis on education informs three design choices. One small download serves siblings, lessons switch language in place, and practice needs no account.

## Run
Use Node 24. Run `npm ci`, then `npm run dev` for development. For offline use run `npm run build` then `npm run preview` and visit the printed localhost URL. Download the pack once on that origin. Keep the same browser and port. Keep dist and installed dependencies on the demo laptop. Never open index.html as a file.

## Check and publish
Run `npm test`, `npm run lint` and `npm run build` (includes TypeScript). In Windows PowerShell run `.\verify.ps1` with Edge installed. For HTTPS testing run `node browser.mjs https://masamqureshi.github.io/illmRaah/`. Select GitHub Actions in repository Pages settings. Push main to publish dist.

React + TypeScript + Vite, CSS, Lucide, local Manrope and Noto fonts. Browser storage holds profiles, the service worker caches the shell and Cache Storage holds one optional pack. See [judge checks](docs/FEATURE_CHECKLIST.md), [architecture](docs/ARCHITECTURE.md) and [demo](docs/DEMO_SCRIPT.md).

## Grade 5 course library
The dashboard offers Maths, English, Urdu, Science, Social Studies and Islamiat. Maths covers basic maths in six lessons. Four introductory lessons per other subject add 40 checks reused in five eight-question quizzes. These are starter units, not complete textbooks. Search in Lessons, bookmark a reading, or reopen Practice to resume. The app shell includes units.txt. Save the separate Maths pack once to enable the full offline journey. The byte count covers the Maths JSON only.

