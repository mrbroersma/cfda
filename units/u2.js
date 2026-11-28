// Unit 2. Loaded by index.html after course.js. Edit this file to change Unit 2.
// Shared settings (SCRIPT_URL, STATUS_URL, GEMS) live in course.js.

COURSE.units.push({
  n: 2,
  title: 'How Computers Work',
  question: 'What is the right computer for this person?',
  colors: { main: '#1F5FA8', light: '#E3EDF8', dark: '#1F2A44' },
  blurb: 'See how computers went from filling a room to fitting in your backpack, find out what each part inside does, and work as a tech consultant choosing and setting up the right computer for a real client.',
  project: {
    key: 'u2project',
    title: 'Tech Consultant Project Guide',
    text: 'One shared file for your whole group (up to 4 people). One person clicks first and types in up to 3 teammates’ emails. After that, teammates click the same button to open the group’s file.'
  },
  lessons: [
    {
      n: 1, title: 'Computing Through Time', key: 'u2l1', status: 'ready',
      q: 'How did computers go from filling a room to fitting in your backpack?',
      plan: [
        ['Warm-up: Guess Before You Know', 4], ['Read This First: From Rooms to Backpacks', 5], ['Part 1: Put It in Order', 9],
        ['Part 2: Then and Now', 6], ['Part 3: Meet Your Client (with your group)', 12], ['Wrap Up', 5]
      ],
      checks: [
        {
          label: 'Check: Guess Before You Know', when: 'after Read This First',
          html: '<table><tr><th>#</th><th>Answer</th><th>Why</th></tr>' +
            '<tr><td>1 · “Computer” used to mean…</td><td><b>B.</b> a person who did math for a living</td><td>Before the 1940s, “computer” was a job title. NASA still had human computers in the 1950s and 1960s.</td></tr>' +
            '<tr><td>2 · ENIAC weighed about…</td><td><b>C.</b> 30 tons</td><td>About 60,000 pounds, with about 18,000 vacuum tubes filling a large room.</td></tr>' +
            '<tr><td>3 · The first iPhone came out in…</td><td><b>B.</b> 2007</td><td>Smartphones are newer than most people think.</td></tr>' +
            '<tr><td>4 · The first Chromebooks went on sale in…</td><td><b>B.</b> 2011</td><td>Your Chromebook’s whole family of computers is only about 15 years old.</td></tr></table>' +
            '<p>Look at your “how sure” numbers. Were you most sure about the ones you got right?</p>'
        },
        {
          label: 'Check: Put It in Order', when: 'after your order row is done',
          html: '<table><tr><th>Order</th><th>Card</th><th>Year</th><th>Milestone</th></tr>' +
            '<tr><td>1st</td><td>D</td><td>1843</td><td>Ada Lovelace publishes what is often called the first computer program.</td></tr>' +
            '<tr><td>2nd</td><td>B</td><td>1946</td><td>ENIAC is unveiled. It weighs about 30 tons.</td></tr>' +
            '<tr><td>3rd</td><td>G</td><td>1947</td><td>The transistor is invented at Bell Labs.</td></tr>' +
            '<tr><td>4th</td><td>E</td><td>1958</td><td>The first integrated circuit (chip) is demonstrated.</td></tr>' +
            '<tr><td>5th</td><td>H</td><td>1969</td><td>Apollo 11 lands on the Moon with help from a computer that weighed about 70 pounds.</td></tr>' +
            '<tr><td>6th</td><td>A</td><td>1981</td><td>IBM sells the IBM Personal Computer.</td></tr>' +
            '<tr><td>7th</td><td>F</td><td>1991</td><td>The World Wide Web opens to the public.</td></tr>' +
            '<tr><td>8th</td><td>C</td><td>2007</td><td>Apple releases the iPhone.</td></tr></table>' +
            '<p>The order row should read <b>D B G E H A F C</b>. The closest two are ENIAC and the transistor, only a year apart. Now answer Questions 1 and 2.</p>'
        },
        {
          label: 'Check: Then and Now', when: 'after your Chromebook column is filled in',
          html: '<table><tr><th>Measure</th><th>ENIAC (1946)</th><th>Your Chromebook (typical answer)</th></tr>' +
            '<tr><td>Weight</td><td>About 30 tons</td><td>About 3 pounds, roughly 20,000 times lighter</td></tr>' +
            '<tr><td>Size</td><td>Filled a large room</td><td>Fits in a backpack</td></tr>' +
            '<tr><td>Cost</td><td>About $500,000 in 1946 (millions today)</td><td>A few hundred dollars</td></tr>' +
            '<tr><td>Speed</td><td>About 5,000 additions per second</td><td>Billions of operations per second</td></tr>' +
            '<tr><td>Who could use it</td><td>Trained engineers and operators, mostly for the government</td><td>Almost anyone, including every student in the school</td></tr></table>' +
            '<p>Your estimates don’t have to match exactly. If you were off by a lot, fix that box, then answer Questions 3 and 4.</p>'
        }
      ],
      finish: [
        'Every part of your guide is filled in, including your client profile and three interview questions.',
        'All three checks are done, with fixes or notes added where you missed something.',
        'Questions 1 to 5 and the Think about it question are answered.',
        'Keep your client profile handy. You will use it all unit.'
      ]
    },
    { n: 2, title: 'Inside the Box', key: 'u2l2', status: 'soon' }
  ]
});
