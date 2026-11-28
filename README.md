# CFDA class website

Computing Foundations for a Digital Age, DeMotte Christian School. Live at https://cfda.dmcsemail.org

- `index.html` - the site (pages for the course, each unit and each lesson)
- `course.js` - shared settings: `SCRIPT_URL`, `STATUS_URL`, `GEMS`, course title. No unit content.
- `units/uN.js` - one file per unit (`u1.js` to `u6.js`). Edit only the unit you're working on. To add a unit, create `units/uN.js` (starts with `COURSE.units.push({`) and add a `<script src="units/uN.js">` line in `index.html` after `course.js`.
- A unit project marked `status: 'soon'` shows "Coming soon" instead of the open button. Remove that line once the project guide is in the Registry. A unit with an empty `lessons` list shows "Lessons will be posted here soon."
- `units/u2-cases.js` - Unit 2 client case files (8 clients, Exhibits A-F, Computer Catalog) and which exhibits each lesson page shows. Students pick their client on the Unit 2 pages; the choice is saved on that Chromebook. Master copy: the Client Case Files doc in Drive.
- `about.js` - the "About this course" text on the home page (from the Course Overview doc).
- `CNAME` - custom domain for GitHub Pages

Every "Open my guide" button goes to `SCRIPT_URL?a=<key>`. The Apps Script makes the student's copy in CFDA Student Work and opens it. Keys match the CFDA Assignment Registry sheet.
