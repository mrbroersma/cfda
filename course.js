// ============================================================
//  CFDA course website data. Edit this file to add lessons.
// ============================================================
// SCRIPT_URL: the web app URL from Apps Script (Deploy > Manage deployments).
// Every "Start" button opens  SCRIPT_URL + "?a=" + key  (keys match the Registry sheet).
// STATUS_URL: the published-to-web CSV link for the "Website" tab of the Registry sheet.
// The open checkboxes in the Registry decide which lessons students can open. Leave '' to ignore it.
const STATUS_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vRSXdvPBlBIfMry3wNGGsVJq8RkWG4LZk8OY31bhECisMhRkZ1GZMjp5mND29Ppgbk4iMfMyH4Pw_Iu/pub?gid=873141140&single=true&output=csv';

const SCRIPT_URL = 'https://script.google.com/a/macros/dmcsemail.org/s/AKfycbzv__YIeeyJrUSW5Yn78beNYlgcox66W8vCB1RRMo1jxOm2bwaV1Yr5hqbbHilrqgbO/exec';

const COURSE = {
  title: 'Computing Foundations for a Digital Age',
  school: 'DeMotte Christian School',
  units: [
    {
      n: 1,
      title: 'AI Foundations',
      question: 'How does AI “think,” and when should we trust it?',
      colors: { main: '#5B3FA0', light: '#EEE8F8', dark: '#1F2A44' },
      blurb: 'Find out how AI actually learns, build and break an AI of your own, audit Gemini, and decide for yourself when AI can be trusted.',
      project: {
        key: 'u1project',
        title: 'AI Field Test Project Guide',
        text: 'One shared file for your whole group (up to 4 people). One person clicks first and types in up to 3 teammates’ emails. After that, teammates click the same button to open the group’s file.'
      },
      lessons: [
        {
          n: 1, title: 'Rules or Learning?', key: 'u1l1', status: 'ready',
          q: 'How does a computer know anything at all?',
          plan: [
            ['Warm-up: AI or Not?', 3], ['Read This First + Key Words', 5], ['Part 1: Write the Rules', 10],
            ['Part 2: You Are the AI (Blorp and Zib)', 10], ['Part 3: Sort It Out', 5],
            ['Part 4: What I Believe About AI (on your own)', 6], ['Wrap Up', 3]
          ],
          checks: [
            {
              label: 'Check: Blorp', when: 'after Question 3',
              html: '<p><b>The pattern: Blorps are round.</b></p>' +
                '<table><tr><th>Item</th><th>Answer</th></tr>' +
                '<tr><td>plate</td><td>Blorp</td></tr><tr><td>sun</td><td>Blorp</td></tr>' +
                '<tr><td>dice</td><td>Not</td></tr><tr><td>cookie</td><td>Blorp</td></tr>' +
                '<tr><td>TV</td><td>Not</td></tr><tr><td>frisbee</td><td>Blorp</td></tr>' +
                '<tr><td>envelope</td><td>Not</td></tr>' +
                '<tr><td>egg</td><td>Could go either way. It’s almost round, so a <b>low confidence</b> number was the smart answer.</td></tr></table>'
            },
            {
              label: 'Check: Zib', when: 'after you lock in your Zib labels',
              html: '<p><b>A Zib is any fruit.</b></p>' +
                '<table><tr><th>Item</th><th>Answer</th></tr>' +
                '<tr><td>banana</td><td>Zib</td></tr><tr><td>fire truck</td><td>Not</td></tr>' +
                '<tr><td>green apple</td><td>Zib</td></tr><tr><td>stop sign</td><td>Not</td></tr></table>' +
                '<p>Did you say “red things”? You didn’t make a mistake. The <b>examples</b> did. Every Zib you saw happened to be red, ' +
                'and you never saw a yellow fruit or a red thing that wasn’t a fruit. AI has this exact problem: when the examples are ' +
                'limited or one-sided, it learns the wrong pattern. Now answer Question 5.</p>'
            },
            {
              label: 'Check: Sort It Out', when: 'after your Part 3 table is finished',
              html: '<table><tr><th>Technology</th><th>Answer</th><th>Why</th></tr>' +
                '<tr><td>Calculator</td><td>Rule-based</td><td>Math rules never change. No examples needed.</td></tr>' +
                '<tr><td>Basic thermostat</td><td>Rule-based</td><td>IF/THEN temperature rules. (Some “smart” thermostats also learn your schedule.)</td></tr>' +
                '<tr><td>Netflix recommendations</td><td>Learned</td><td>Learns from what millions of people watched.</td></tr>' +
                '<tr><td>Face ID</td><td>Learned</td><td>Trained on huge numbers of face images.</td></tr>' +
                '<tr><td>Spell check</td><td>Both</td><td>Classic spell check compares words to a dictionary (rules). Modern autocorrect also learns from typing.</td></tr>' +
                '<tr><td>Gemini</td><td>Learned</td><td>Learned language patterns from enormous amounts of text.</td></tr></table>'
            }
          ],
          finish: [
            'Every part of your guide is filled in, including Part 4 on your own.',
            'All three checks are done, with notes added where you missed something.',
            'Question 13 (Think about it) is answered.',
            'Done early? Do the “Done Early?” challenge at the end of your guide.'
          ]
        },
        {
          n: 2, title: 'How Machines Learn', key: 'u1l2', status: 'ready',
          q: 'What actually happens when an AI “learns”?',
          plan: [
            ['Warm-up: Remember Zib?', 3], ['Read This First + Key Words', 5], ['Part 1: Be the Spam Filter', 11],
            ['Part 2: Score Your Model', 5], ['Part 3: Meet the Memorizer', 3],
            ['Part 4: Test a Real AI (Quick, Draw!)', 10], ['Wrap Up', 3]
          ],
          checks: [
            {
              label: 'Check: Test labels', when: 'after all 8 test messages have a label and a confidence number',
              html: '<table><tr><th>Message</th><th>Correct label</th><th>Why</th></tr>' +
                '<tr><td>A · WINNER! Claim your FREE prize</td><td>Spam</td><td>All caps, “FREE,” prize, rush.</td></tr>' +
                '<tr><td>B · Send me the notes from class?</td><td>Not spam</td><td>A normal question from a classmate.</td></tr>' +
                '<tr><td>C · Library book due tomorrow</td><td>Not spam</td><td>A real reminder. No link, no prize.</td></tr>' +
                '<tr><td>D · Act fast: 90% off designer shoes</td><td>Spam</td><td>Rush plus a deal that’s too good.</td></tr>' +
                '<tr><td>E · Congrats on making the team!</td><td>Not spam</td><td><b>Tricky.</b> “Congrats” and “!” look like spam clues, but it’s a real message.</td></tr>' +
                '<tr><td>F · Netflix payment failed (netf1ix link)</td><td>Spam</td><td><b>Tricky.</b> Sounds official, but the link is misspelled. This is phishing.</td></tr>' +
                '<tr><td>G · FREE pizza in the cafeteria</td><td>Not spam</td><td><b>Tricky.</b> “FREE” and “first 50” look like spam, but it’s a school announcement.</td></tr>' +
                '<tr><td>H · Grandma: Happy birthday sweetie!!</td><td>Not spam</td><td>Someone who knows you.</td></tr></table>' +
                '<p>Most groups get <b>5 or 6 out of 8</b>. Messages E, F and G fool a lot of models, because simple patterns like “has FREE” or “has a link” don’t always work. ' +
                'Now fill in the scoring table and answer Questions 3 to 5.</p>'
            }
          ],
          finish: [
            'Every part of your guide is filled in, including the Quick, Draw! table.',
            'The Test labels check is done and your scoring table is filled in.',
            'Question 9 (Think about it) is answered.',
            'Done early? Do the “Done Early?” challenge at the end of your guide.'
          ]
        },
        {
          n: 3, title: 'Bias In, Bias Out', key: 'u1l3', status: 'ready',
          q: 'Where do AI mistakes come from?',
          plan: [
            ['Warm-up: What Does a Shoe Look Like?', 4], ['Read This First + Key Words', 7], ['Part 1: Dataset Detectives', 14],
            ['Part 2: Edge Case Hunt (your project)', 10], ['Part 3: Whose Job Is It?', 4], ['Wrap Up', 3]
          ],
          checks: [
            {
              label: 'Check: Dataset Detectives', when: 'after all four cases and Question 2 are filled in',
              html: '<p>Your wording can be different. Look for the same big ideas.</p>' +
                '<table><tr><th>Case</th><th>Who or what is missing</th><th>Who it might fail</th><th>Data that would fix it</th></tr>' +
                '<tr><td>A · Voice assistant</td><td>Kids, teens, older adults, other regions and accents</td><td>Kids, older adults, people with accents</td><td>Recordings from every age, region and accent</td></tr>' +
                '<tr><td>B · Skin-check app</td><td>Darker skin (only about 10% of the photos)</td><td>People with darker skin. It might miss a serious problem.</td><td>Many more photos of every skin tone, checked by doctors</td></tr>' +
                '<tr><td>C · Produce scanner</td><td>Other stores, other lighting, bagged produce</td><td>Shoppers at stores with different lights</td><td>Photos from many stores, lighting and angles</td></tr>' +
                '<tr><td>D · Pedestrian detector</td><td>Night, rain, snow, fog; narrow streets; wheelchairs, strollers, bikes</td><td>People crossing at night or in bad weather</td><td>Video in every weather and time of day, with all kinds of people</td></tr></table>' +
                '<p>For Question 2, there’s no single right answer. Many people pick <b>D</b> (someone could be hit by a car) or <b>B</b> (a missed health problem). What matters is your reason.</p>'
            }
          ],
          finish: [
            'Every part of your guide is filled in, including 6 edge cases with 2 stars.',
            'The Dataset Detectives check is done, with notes added where you missed something.',
            'You talked about Questions 6 and 7 with your partner, then each wrote your own answers.',
            'Question 8 (Think about it) is answered.',
            'Done early? Do the “Done Early?” challenge at the end of your guide.'
          ]
        },
        { n: 4, title: 'Build It: Train an AI', key: 'u1l4', status: 'soon' },
        { n: 5, title: 'Break It: Stress-Test Your AI', key: 'u1l5', status: 'soon' },
        { n: 6, title: 'How Generative AI Works', key: 'u1l6', status: 'soon' },
        { n: 7, title: 'Talking to Machines', key: 'u1l7', status: 'soon' },
        { n: 8, title: 'When AI Gets It Wrong', key: 'u1l8', status: 'soon' },
        { n: 9, title: 'Gemini Audit Workshop', key: 'u1l9', status: 'soon', group: true },
        { n: 10, title: 'Using AI Responsibly', key: 'u1l10', status: 'soon', q: 'When should I use AI, and when shouldn’t I?' },
        { n: 11, title: 'Emerging Tech and Tradeoffs', key: 'u1l11', status: 'soon', q: 'Is every new technology worth it?' },
        { n: 12, title: 'Real Cases: Faces, Fakes and News', key: 'u1l12', status: 'soon', q: 'What happens when AI is used in the real world?' },
        { n: 13, title: 'AI and the Future of Work', key: 'u1l13', status: 'soon', q: 'Will AI take my future job?' },
        { n: 14, title: 'Building a Fair Argument', key: 'u1l14', status: 'soon', group: true, q: 'How do I make a case people will trust?' },
        { n: 15, title: 'Tech on Trial and Our AI Agreement', key: 'u1l15', status: 'teacher', q: 'What did we decide about AI?' }
      ]
    }
  ]
};
