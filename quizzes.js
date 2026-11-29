// Quizzes and tests, listed in each unit's lesson list after the lesson in "after".
// form: the student link from the Forms tab of the CFDA Quiz Bank sheet (after you run the build in Apps Script).
// Leave form '' until the Form is built; the website shows "Coming soon".
// Open or close a quiz in the Form itself (Responses > Accepting responses).
COURSE.quizzes = {
  1: [
    { key: 'u1quiz1', title: 'Quiz 1: Lessons 1–5', after: 5, form: '' },
    { key: 'u1quiz2', title: 'Quiz 2: Lessons 6–10', after: 10, form: '' },
    { key: 'u1test', title: 'Unit 1 Test', after: 15, form: '' }
  ],
  2: [
    { key: 'u2quiz1', title: 'Quiz 1: Lessons 1–5', after: 5, form: 'https://docs.google.com/forms/d/e/1FAIpQLSfp1NlqO5mmT6toFa2liL8uannya3G9EcKcMmg35n1lBbqLCg/viewform' }
  ],
  4: [
    { key: 'u4quiz1', title: 'Quiz 1: Lessons 1–9', after: 9, form: 'https://docs.google.com/forms/d/1GUa-aDSfNscxRVvMrtL3kZ6TpHkRwTM_OrM9S_qDbrI/viewform' },
    { key: 'u4quiz2', title: 'Quiz 2: Lessons 11–14', after: 14, form: 'https://docs.google.com/forms/d/e/1FAIpQLSe0VnT6COUz3whyQ4lN3GVU5qSKDHGJxRk3TnotAq8HMzTCAQ/viewform' },
    { key: 'u4test', title: 'Unit 4 Test', after: 15, form: 'https://docs.google.com/forms/d/e/1FAIpQLSfNWECeogRJZEm2IY8lH0HLt86kD80Xan-TW-YblEM-pi6j3A/viewform' }
  ],
  3: [
    { key: 'u3quiz1', title: 'Quiz 1: Lessons 1–5', after: 5, form: 'https://docs.google.com/forms/d/e/1FAIpQLSc8Bgya8wbTXXrcsPvuwp_wY7-x9MCP-lzqn9wbAyPbolQKYQ/viewform' },
    { key: 'u3test', title: 'Unit 3 Test', after: 10, form: 'https://docs.google.com/forms/d/e/1FAIpQLSef-ROAT__7tLhQtn0cjRxQZ0sTUf6azq1TKFLB3TZdVwETxA/viewform' }
  ],
  5: [
    { key: 'u5quiz1', title: 'Quiz 1: Lessons 1–5', after: 5, form: 'https://docs.google.com/forms/d/e/1FAIpQLSc9L7jvn2KNTYT8QgfHf9T6B-2vP-OFO3qHkwgTn5FCNDqGAQ/viewform' },
    { key: 'u5quiz2', title: 'Quiz 2: Lessons 6–10', after: 10, form: 'https://docs.google.com/forms/d/e/1FAIpQLScEEwT1lErraxH3ByCAkYjHahBUDsPkYtznObTNGLc0uCze6A/viewform' },
    { key: 'u5test', title: 'Unit 5 Test', after: 15, form: 'https://docs.google.com/forms/d/e/1FAIpQLScSlf1wQK7AoUlC7RKkoqT3_eEoYSo3elfTeAlwGNkt0_EFQw/viewform' }
  ],
  6: [
    { key: 'u6quiz1', title: 'Quiz 1: Lessons 1–5', after: 5, form: 'https://docs.google.com/forms/d/e/1FAIpQLScKo5qrxMePVqmNNC-HUJIQKblZwmi9X2qkMOUBUei_MnNkpg/viewform' },
    { key: 'u6quiz2', title: 'Quiz 2: Lessons 6–10', after: 10, form: 'https://docs.google.com/forms/d/e/1FAIpQLSccVLdZ3KkMiSDiQpb5a1adTm3RM1zOEZXF2FEw-_0_yCQ9ig/viewform' },
    { key: 'u6quiz3', title: 'Quiz 3: Lessons 11–15', after: 15, form: 'https://docs.google.com/forms/d/e/1FAIpQLSe61AiLmGyG667F4PqnyjbJDuCanIYcU1PP2GUZotvEbWPz3Q/viewform' },
    { key: 'u6test', title: 'Unit 6 Test', after: 20, form: 'https://docs.google.com/forms/d/e/1FAIpQLSfqQNQRz8MNyTnf69Jf9Wajk8yLJZ6DDZdReagg6C920zDDAQ/viewform' }
  ]
};
