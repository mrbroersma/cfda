// Quizzes and tests, listed in each unit's lesson list after the lesson in "after".
// form: the student link from the Forms tab of the CFDA Quiz Bank sheet (after you run the build in Apps Script).
// Leave form '' until the Form is built; the website shows "Coming soon".
// Open or close a quiz in the Form itself (Responses > Accepting responses).
COURSE.quizzes = {
  2: [
    { key: 'u2quiz1', title: 'Quiz 1: Lessons 1–5', after: 5, form: 'https://docs.google.com/forms/d/e/1FAIpQLSfp1NlqO5mmT6toFa2liL8uannya3G9EcKcMmg35n1lBbqLCg/viewform' }
  ],
  4: [
    { key: 'u4quiz1', title: 'Quiz 1: Lessons 1–9', after: 9, form: 'https://docs.google.com/forms/d/1GUa-aDSfNscxRVvMrtL3kZ6TpHkRwTM_OrM9S_qDbrI/viewform' },
    { key: 'u4quiz2', title: 'Quiz 2: Lessons 11–14', after: 14, form: '' },
    { key: 'u4test', title: 'Unit 4 Test', after: 15, form: '' }
  ],
  3: [
    { key: 'u3quiz1', title: 'Quiz 1: Lessons 1–5', after: 5, form: '' },
    { key: 'u3test', title: 'Unit 3 Test', after: 10, form: '' }
  ],
  5: [
    { key: 'u5quiz1', title: 'Quiz 1: Lessons 1–5', after: 5, form: '' },
    { key: 'u5quiz2', title: 'Quiz 2: Lessons 6–10', after: 10, form: '' },
    { key: 'u5test', title: 'Unit 5 Test', after: 15, form: '' }
  ],
  6: [
    { key: 'u6quiz1', title: 'Quiz 1: Lessons 1–5', after: 5, form: '' },
    { key: 'u6quiz2', title: 'Quiz 2: Lessons 6–10', after: 10, form: '' },
    { key: 'u6quiz3', title: 'Quiz 3: Lessons 11–15', after: 15, form: '' },
    { key: 'u6test', title: 'Unit 6 Test', after: 20, form: '' }
  ]
};
