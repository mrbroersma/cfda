// Quizzes and tests, listed in each unit's lesson list after the lesson in "after".
// form: the student link from the Forms tab of the CFDA Quiz Bank sheet (after you run the build in Apps Script).
// Leave form '' until the Form is built; the website shows "Coming soon".
// Open or close a quiz in the Form itself (Responses > Accepting responses).
COURSE.quizzes = {
  2: [
    { key: 'u2quiz1', title: 'Quiz 1: Lessons 1–5', after: 5, form: 'https://docs.google.com/forms/d/e/1FAIpQLSfp1NlqO5mmT6toFa2liL8uannya3G9EcKcMmg35n1lBbqLCg/viewform' }
  ],
  3: [
    { key: 'u3quiz1', title: 'Quiz 1: Lessons 1–5', after: 5, form: '' },
    { key: 'u3test', title: 'Unit 3 Test', after: 10, form: '' }
  ]
};
