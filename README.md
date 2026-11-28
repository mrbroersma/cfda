# CFDA class website

Computing Foundations for a Digital Age, DeMotte Christian School. Live at https://cfda.dmcsemail.org

- `index.html` - the site (pages for the course, each unit and each lesson)
- `course.js` - shared settings: `SCRIPT_URL`, `STATUS_URL`, `GEMS`, course title. No unit content.
- `units/uN.js` - one file per unit (`u1.js`, `u2.js`, `u4.js`). Edit only the unit you're working on. To add a unit, create `units/uN.js` (starts with `COURSE.units.push({`) and add a `<script src="units/uN.js">` line in `index.html` after `course.js`.
- `about.js` - the "About this course" text on the home page (from the Course Overview doc).
- `CNAME` - custom domain for GitHub Pages

Every "Open my guide" button goes to `SCRIPT_URL?a=<key>`. The Apps Script makes the student's copy in CFDA Student Work and opens it. Keys match the CFDA Assignment Registry sheet.
