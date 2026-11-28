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
    },
    {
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
    },
    {
      n: 4,
      title: 'Cybersecurity and Privacy',
      question: 'How safe is my data, and what am I trading for convenience?',
      colors: { main: '#B42B2B', light: '#F9E3E1', dark: '#5E1515' },
      blurb: 'Learn how real attacks work, protect yourself without making your devices impossible to use, find out what companies collect about you, and work as a security consultant for a family whose digital life is a mess.',
      project: {
        key: 'u4project',
        title: 'Security Audit Project Guide',
        text: 'One shared file for your whole group (up to 4 people). One person clicks first and types in up to 3 teammates’ emails. After that, teammates click the same button to open the group’s file.'
      },
      lessons: [
        { n: 1, title: 'Why Cybersecurity Matters', key: 'u4l1', status: 'soon' },
        { n: 2, title: 'Phishing and Social Engineering', key: 'u4l2', status: 'soon' },
        { n: 3, title: 'Malware and Ransomware', key: 'u4l3', status: 'soon' },
        { n: 4, title: 'Passwords, Passphrases and 2FA', key: 'u4l4', status: 'soon' },
        { n: 5, title: 'Encryption: Locks and Keys', key: 'u4l5', status: 'soon' },
        { n: 6, title: 'Security vs. Usability', key: 'u4l6', status: 'soon' },
        { n: 7, title: 'Privacy vs. Security', key: 'u4l7', status: 'soon' },
        { n: 8, title: 'What Apps Know About You', key: 'u4l8', status: 'soon' },
        { n: 9, title: 'Privacy Policies and Permissions', key: 'u4l9', status: 'soon' },
        { n: 10, title: 'Audit Check-In', key: 'u4l10', status: 'soon' },
        {
          n: 11, title: 'Who Owns It?', key: 'u4l11', status: 'ready',
          q: 'Who owns what you make, and what are you allowed to use?',
          plan: [
            ['Warm-up: Who Owns It?', 3], ['Read This First: Four Kinds of Ownership', 6], ['Part 1: Myth or Fact?', 5],
            ['Part 2: You Be the Judge', 11], ['Part 3: Real Cases', 4],
            ['Part 4: Project with your group (Case File and Project Guide)', 12], ['Wrap Up', 3]
          ],
          checks: [
            {
              label: 'Check: Who Owns It?', when: 'after Read This First',
              html: '<table><tr><th>Thing</th><th>Who owns it</th></tr>' +
                '<tr><td>The song stuck in your head</td><td>Usually more than one owner. The songwriters own the song itself, and a record label often owns the recording.</td></tr>' +
                '<tr><td>Your art-class drawing</td><td><b>You do.</b> Copyright is automatic.</td></tr>' +
                '<tr><td>The check-mark sneaker logo</td><td>The sneaker company. That’s a <b>trademark</b>.</td></tr>' +
                '<tr><td>A picture made from one sentence in an AI tool</td><td>Probably <b>nobody</b>. Typing a prompt isn’t enough to own it.</td></tr>' +
                '<tr><td>A game where you throw a ball to catch creatures</td><td>Possibly a company with a <b>patent</b> on how the game works. That’s what you’ll judge in Case 8.</td></tr></table>'
            },
            {
              label: 'Check: Myth or Fact', when: 'after all six rows in Part 1',
              html: '<table><tr><th>#</th><th>Answer</th><th>Why</th></tr>' +
                '<tr><td>1 · Less than 10 seconds</td><td>Myth</td><td>There’s no safe number of seconds or words.</td></tr>' +
                '<tr><td>2 · Giving credit</td><td>Myth</td><td>Credit is polite, but it isn’t permission.</td></tr>' +
                '<tr><td>3 · Google Images</td><td>Myth</td><td>Search results still belong to the people who made them.</td></tr>' +
                '<tr><td>4 · Not making money</td><td>Myth</td><td>It helps, but it isn’t automatically fair use. All four questions count.</td></tr>' +
                '<tr><td>5 · My own work</td><td>Fact</td><td>Copyright starts the moment you create and save it.</td></tr>' +
                '<tr><td>6 · Parody</td><td>Fact</td><td>Parody can be fair use, but it’s still judged case by case.</td></tr></table>'
            },
            {
              label: 'Check: You Be the Judge', when: 'after all eight cases and Questions 2 and 3',
              html: '<p>Your one-sentence rulings will be worded differently. Look for the same reasons.</p>' +
                '<table><tr><th>Case</th><th>Kind</th><th>Ruling</th><th>Why</th></tr>' +
                '<tr><td>1 · Class project</td><td>Copyright</td><td>OK</td><td>For school, a small piece, only the class sees it, and it doesn’t replace buying the song.</td></tr>' +
                '<tr><td>2 · Same video, online</td><td>Copyright</td><td>Not OK (or Depends)</td><td>Public and earning ad money. YouTube would likely mute it, block it or take the ad money.</td></tr>' +
                '<tr><td>3 · Fan art</td><td>Copyright</td><td>Depends</td><td>The company owns the character. Many allow free fan art, but they could ask him to take it down.</td></tr>' +
                '<tr><td>4 · Fan art for sale</td><td>Copyright / trademark</td><td>Not OK</td><td>Selling it makes money from someone else’s character and competes with official stickers.</td></tr>' +
                '<tr><td>5 · Logo shirt</td><td>Trademark</td><td>Not OK</td><td>Buyers would think the company made or approved the shirt.</td></tr>' +
                '<tr><td>6 · The review</td><td>Copyright</td><td>Likely OK</td><td>Commentary and criticism with short clips. It doesn’t replace the movie.</td></tr>' +
                '<tr><td>7 · The AI picture</td><td>Copyright</td><td>Depends (likely OK to copy)</td><td>A picture from one prompt probably has no copyright, so Jordan likely can’t stop the copying.</td></tr>' +
                '<tr><td>8 · Copycat game</td><td>Patent</td><td>Depends</td><td>A real case: Nintendo vs. the maker of Palworld in Japan. Patents can cover how a game works.</td></tr></table>' +
                '<p><b>Question 2:</b> In class it’s for school and only classmates see it. Online with ads, she’s making money from someone else’s song, and anyone can watch it instead of buying the song.</p>'
            }
          ],
          finish: [
            'Every part of your guide is filled in, including Question 5.',
            'All three checks are done, with notes added where you missed something.',
            'Your group finished Part 6, Step 1 and Question 12 in the Project Guide.',
            'The Think about it question is answered.'
          ]
        },
        {
          n: 12, title: 'Piracy, Creative Commons and the Law', key: 'u4l12', status: 'ready',
          q: 'Is free ever really free?',
          plan: [
            ['Warm-up: Free or Not?', 4], ['Read This First: Free Is Never Free', 5], ['Part 1: License Decoder', 6],
            ['Part 2: The Creative Commons Hunt (openverse.org)', 9], ['Part 3: Copyright Letter with your group (Project Guide)', 14], ['Wrap Up', 4]
          ],
          checks: [
            {
              label: 'Check: Free or Not?', when: 'after Read This First',
              html: '<table><tr><th>#</th><th>Answer</th><th>Why</th></tr>' +
                '<tr><td>1 · Free stream of the big game</td><td>Illegal</td><td>The site doesn’t have the rights to stream it. Sites like this also spread malware and scams.</td></tr>' +
                '<tr><td>2 · Cracked $70 game</td><td>Illegal</td><td>That’s piracy. Cracked games are one of the most common ways malware spreads.</td></tr>' +
                '<tr><td>3 · Library streaming app</td><td>Legal</td><td>The library pays for a license so its members can watch.</td></tr>' +
                '<tr><td>4 · 10-second clip in a review</td><td>Depends (likely legal)</td><td>A short clip used to comment on the movie, for school, is a strong fair use case.</td></tr>' +
                '<tr><td>5 · Radio song in a business ad</td><td>Illegal</td><td>It’s commercial use. The business would need a license for the song.</td></tr>' +
                '<tr><td>6 · 1930 Nancy Drew book</td><td>Legal</td><td>Works from 1930 entered the public domain on January 1, 2026.</td></tr></table>'
            },
            {
              label: 'Check: License Decoder', when: 'after the decoder table and Question 1',
              html: '<table><tr><th>Work</th><th>School slideshow?</th><th>Ad for a shop?</th><th>Edit or remix?</th><th>Credit?</th></tr>' +
                '<tr><td>A · CC BY</td><td>Yes</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>' +
                '<tr><td>B · CC BY-NC</td><td>Yes</td><td><b>No</b></td><td>Yes</td><td>Yes</td></tr>' +
                '<tr><td>C · CC BY-ND</td><td>Yes</td><td>Yes, unedited</td><td><b>No</b></td><td>Yes</td></tr>' +
                '<tr><td>D · CC0</td><td>Yes</td><td>Yes</td><td>Yes</td><td>Not required (nice to do)</td></tr>' +
                '<tr><td>E · © All rights reserved</td><td>Maybe (a short clip with commentary may be fair use)</td><td>No</td><td>No</td><td>Credit doesn’t make it legal</td></tr>' +
                '<tr><td>F · Public domain</td><td>Yes</td><td>Yes</td><td>Yes</td><td>Not required</td></tr></table>' +
                '<p>The tricky ones are usually <b>C</b> (ND allows selling it, but no edits) and <b>E</b> (it depends on how you use it).</p>'
            },
            {
              label: 'Check: Credit Line', when: 'after your TASL table and Question 2',
              html: '<p>Everyone’s image is different, so check yours against this list:</p>' +
                '<table><tr><th>Look for</th><th>Why it matters</th></tr>' +
                '<tr><td>The license does <b>not</b> include NC</td><td>Dana sells candles, so this is commercial use.</td></tr>' +
                '<tr><td>All four parts: Title, Author, Source, License</td><td>That’s a complete TASL credit.</td></tr>' +
                '<tr><td>The license name is copied exactly (like CC BY 4.0)</td><td>Different versions have different rules.</td></tr>' +
                '<tr><td>If it’s BY-ND, Dana can’t crop it or add text</td><td>ND means no changes.</td></tr></table>' +
                '<p><b>Example:</b> “Fireplace at the Cabin” by J. Rivera, from Flickr, is licensed under CC BY 2.0.</p>'
            }
          ],
          finish: [
            'Every part of your guide is filled in, including the TASL table and Question 2.',
            'All three checks are done, with notes added where you missed something.',
            'Your group’s Copyright Letter (Project Guide Part 6, Step 2) is 150 to 250 words.',
            'The Think about it question and the exit ticket (Question 3) are answered.'
          ]
        },
        {
          n: 13, title: 'AI-Powered Scams', key: 'u4l13', status: 'ready',
          q: 'Can you still trust a voice you know?',
          plan: [
            ['Warm-up: Make a Guess', 3], ['Read This First: Can You Trust a Voice?', 5], ['Part 1: Real or Scam?', 10],
            ['Part 2: Pause, Ask, Check (role-play)', 6], ['Part 3: Test the Code Words', 4],
            ['Part 4: Family Scam Plan with your group (Project Guide)', 10], ['Wrap Up', 5]
          ],
          checks: [
            {
              label: 'Check: Make a Guess', when: 'after Read This First',
              html: '<p><b>3 seconds.</b> Researchers found that 3 seconds of someone’s voice was enough for an AI tool to make an 85% match. ' +
                'Most people guess much higher. Keep your guess in your guide. You’ll come back to it in the exit ticket.</p>'
            },
            {
              label: 'Check: Real or Scam?', when: 'after all 8 cards and Question 3',
              html: '<table><tr><th>Card</th><th>Answer and clues</th><th>A good verification move</th></tr>' +
                '<tr><td>A · “Mom” voicemail</td><td><b>Scam.</b> Unknown number, gift cards, “hurry,” “don’t call.”</td><td>Buy nothing. Call Mom on her real number or reach another family member.</td></tr>' +
                '<tr><td>B · “Coach Reyes” video</td><td><b>Scam (likely deepfake).</b> Mouth doesn’t match, deadline tonight, money to an account, “don’t bother the office.”</td><td>Ask the coach in person or check with the athletics office.</td></tr>' +
                '<tr><td>C · Sam’s voice message</td><td><b>Real.</b> Normal request, no money, no rush.</td><td>No special check needed (and don’t just hand over answers).</td></tr>' +
                '<tr><td>D · Basketball star ad</td><td><b>Scam (deepfake).</b> Too good to be true, crypto, one-hour deadline.</td><td>Don’t send anything. Check the player’s real account and report the ad.</td></tr>' +
                '<tr><td>E · Aunt Mel’s call</td><td><b>Real.</b> Known number, no money, nothing secret.</td><td>None needed.</td></tr>' +
                '<tr><td>F · “Cousin” needs bail</td><td><b>Scam.</b> Unknown number, “don’t tell anyone,” money, a “lawyer” will call.</td><td>Hang up. Contact your cousin or their parent on a number you already have.</td></tr>' +
                '<tr><td>G · Classmate video</td><td><b>Likely a deepfake.</b> They deny it, the lighting is off, it’s spreading to hurt someone.</td><td>Don’t share or comment. Tell a trusted adult and report it.</td></tr>' +
                '<tr><td>H · “Principal” message</td><td><b>Real.</b> Asks for nothing and points you to the official website.</td><td>Check the district website, like it says.</td></tr></table>'
            },
            {
              label: 'Check: Code Words', when: 'after all 6 code words and Question 6',
              html: '<table><tr><th>Code word</th><th>Rating</th><th>Why</th></tr>' +
                '<tr><td>Brutus</td><td>👎</td><td>It’s in Marcus’s password note (Exhibit C) and his leaked password.</td></tr>' +
                '<tr><td>Pepper</td><td>👎</td><td>Rose posted it publicly in a quiz (Exhibit N).</td></tr>' +
                '<tr><td>Westfield12</td><td>👎</td><td>Jaden’s school and jersey number are in his public photos (Exhibit N).</td></tr>' +
                '<tr><td>purple waffle submarine</td><td>👍</td><td>Random, easy to remember and not posted anywhere.</td></tr>' +
                '<tr><td>I love you</td><td>👎</td><td>The scammer said it in the voicemail (Exhibit P). Anyone would say it.</td></tr>' +
                '<tr><td>Jaden’s birthday</td><td>👎</td><td>Birthdays are easy to find (the FitTrack breach, social media).</td></tr></table>' +
                '<p><b>Good rules for Question 6:</b> never something posted online; random but easy for everyone to remember; only used when someone asks for money or help.</p>'
            }
          ],
          finish: [
            'Every part of your guide is filled in, including Questions 4 and 5 from the role-play.',
            'All three checks are done, with notes added where you missed something.',
            'Your group answered Questions 6 and 7 (the Family Scam Plan) in the Project Guide.',
            'The Think about it question and the exit ticket (Question 7) are answered.'
          ]
        },
        {
          n: 14, title: 'When Privacy Breaks', key: 'u4l14', status: 'ready',
          q: 'What happens when your information ends up in the wrong hands?',
          plan: [
            ['Warm-up: One Post, Three Clues', 3], ['Read This First: When Information Gets Loose', 6], ['Part 1: Footprint Trace', 10],
            ['Part 2: When It Happens for Real', 9], ['Part 3: Harms map and Project Guide with your group', 12], ['Wrap Up', 2]
          ],
          checks: [
            {
              label: 'Check: Footprint Trace', when: 'after the footprint table and Questions 2 to 4',
              html: '<p><b>Warm-up:</b> a stranger knows Theo just turned 15, his first dog’s name (a common security question), and his house number 2217.</p>' +
                '<table><tr><th>Post</th><th>What a stranger learns</th></tr>' +
                '<tr><td>1 · Bio</td><td>First name, jersey #4, his school, graduating ’29 (so he’s a freshman), his town.</td></tr>' +
                '<tr><td>2 · June</td><td>Exactly where he’ll be every Tuesday and Thursday, 6 to 8 p.m.</td></tr>' +
                '<tr><td>3 · August</td><td>Confirms his school and what it looks like.</td></tr>' +
                '<tr><td>4 · Mom’s comment</td><td>His last name (Marsh), his mom’s account, his exact birthday (March 9).</td></tr>' +
                '<tr><td>5 · October</td><td>His street (Oak St). With the house number, his full address.</td></tr>' +
                '<tr><td>6 · December</td><td>The family is away December 20 to 27, so the house will be empty.</td></tr></table>' +
                '<p><b>Question 3:</b> the warm-up gives his first pet (Biscuit), and post 4 gives his birthday. ' +
                '<b>Question 4:</b> a good rewrite keeps the fun and drops one detail, like posting the cruise photo after they get home.</p>'
            },
            {
              label: 'Check: Which Law Applies?', when: 'after the table and Question 5',
              html: '<table><tr><th>#</th><th>Answer</th><th>Why, or what to do instead</th></tr>' +
                '<tr><td>1 · Game app sells kids’ voices</td><td>COPPA</td><td>An app for kids under 13 collecting personal information without parent permission.</td></tr>' +
                '<tr><td>2 · Test scores on the door</td><td>FERPA</td><td>Test scores are school records. A school can’t share them with other families.</td></tr>' +
                '<tr><td>3 · Credit card in a 10-year-old’s name</td><td>Neither</td><td>It’s identity theft. Freeze the child’s credit with all three bureaus and report it at IdentityTheft.gov.</td></tr>' +
                '<tr><td>4 · Parents ask for the discipline file</td><td>FERPA</td><td>Until a student turns 18, parents can see their child’s school records.</td></tr>' +
                '<tr><td>5 · Address posted in a group chat</td><td>Neither</td><td>Report it to the platform and a trusted adult or the school. Threats can be a crime.</td></tr>' +
                '<tr><td>6 · People-search site lists a teacher</td><td>Neither</td><td>These sites are usually legal. Send an opt-out request, and check back later.</td></tr></table>' +
                '<p><b>Question 5:</b> COPPA doesn’t really protect Lily. It applies when an app knows a user is under 13, and she said she was 13.</p>'
            }
          ],
          finish: [
            'Every part of your guide is filled in, including the harms map and Question 6.',
            'Both checks are done, with notes added where you missed something.',
            'Your group answered Questions 10 and 11 in the Project Guide.',
            'The Think about it question is answered.'
          ]
        },
        {
          n: 15, title: 'Security Audit Report', key: 'u4l15', status: 'ready',
          q: 'How safe is my data, and what am I trading for convenience?',
          plan: [
            ['Warm-up: Which Sheet Goes on the Fridge?', 4], ['Part 1: Translate the Jargon', 3],
            ['Part 2: Build the Fridge Sheet with your group', 13], ['Part 3: Rehearse your 1-minute briefing', 4],
            ['Part 4: Client Briefings (whole class)', 15], ['Part 5: Final Reflection (Project Guide)', 5]
          ],
          checks: [
            {
              label: 'Check: Which Sheet?', when: 'after Question 1',
              html: '<p><b>Sheet B</b> is the one that protects the family, even though Sheet A has more information.</p>' +
                '<table><tr><th>Sheet B</th><th>Sheet A</th></tr>' +
                '<tr><td>Big text you can read from across the kitchen</td><td>One small paragraph nobody will finish</td></tr>' +
                '<tr><td>Only 3 steps, so it isn’t overwhelming</td><td>Nine things at once, so the family does nothing</td></tr>' +
                '<tr><td>Says who does each step (Marcus, Rose, Jaden)</td><td>Never says who should do what</td></tr>' +
                '<tr><td>Plain words anyone at dinner would say</td><td>Jargon like “endpoints” and “attack surface”</td></tr>' +
                '<tr><td>Has a short scam plan</td><td>Buries the scam advice in the middle</td></tr></table>' +
                '<p>Any three of these differences is a strong answer.</p>'
            },
            {
              label: 'Check: Plain Words', when: 'after the jargon table',
              html: '<p>Your wording will be different. Look for one short line that starts with an action word.</p>' +
                '<table><tr><th>Consultant says…</th><th>Plain version</th></tr>' +
                '<tr><td>Enable multi-factor authentication on your email account.</td><td>Turn on the extra login code for your email.</td></tr>' +
                '<tr><td>Disable remote management and change the router’s default admin credentials.</td><td>Change the Wi-Fi box’s password and turn off remote access.</td></tr>' +
                '<tr><td>Implement a backup strategy for irreplaceable data.</td><td>Save a second copy of Grandma’s photos somewhere else.</td></tr>' +
                '<tr><td>Establish a verification protocol for unsolicited calls requesting money.</td><td>If a call asks for money, hang up and call the person back.</td></tr></table>'
            }
          ],
          finish: [
            'Question 1, the jargon table, the Steal One Idea card (3 groups) and Question 2 are done.',
            'Both checks are done, with notes added where you missed something.',
            'Your Fridge Sheet is shared with your teacher, and its link is in Part 7 of the Project Guide.',
            'Your group answered Question 13 with two exhibits, and you wrote your own Question 14.',
            'The Think about it question is answered.'
          ]
        }
      ]
    }
  ]
};
