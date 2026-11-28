// Unit 3. Loaded by index.html after course.js. Edit this file to change Unit 3.
// Shared settings (SCRIPT_URL, STATUS_URL, GEMS) live in course.js.
// Lesson list from the Unit 3 Overview doc in Drive. Lessons 1-9 are self-run; Lesson 10 (walkthroughs) is teacher-led.

COURSE.units.push({
  n: 3,
  title: 'Networks and the Internet',
  question: 'How does a message get from my Chromebook to a server across the world?',
  colors: { main: '#13807A', light: '#E0F2F1', dark: '#0B4542' },
  blurb: 'Follow a message from your Chromebook to a server on the other side of the world, learn how addresses and routers get it there, and design a working network for a real kind of small business.',
  project: {
    key: 'u3project', status: 'soon',
    title: 'Network Architect',
    text: 'Design a computer network for a small business like a coffee shop or a dentist’s office. Draw the network, plan its addresses, explain what happens if the business grows or a part fails, and show how the internet changed that kind of business.'
  },
  lessons: [
    { n: 1, title: 'What Is a Network?', key: 'u3l1', status: 'soon', q: 'What happens to our school when the internet goes down?' },
    { n: 2, title: 'Every Device Needs an Address', key: 'u3l2', status: 'soon', q: 'How does your Chromebook find a website?' },
    { n: 3, title: 'Packets and Routers', key: 'u3l3', status: 'soon', q: 'How does a video cross an ocean in less than a second?' },
    { n: 4, title: 'Protocols: The Rules of the Road', key: 'u3l4', status: 'soon', q: 'How do two computers that have never met agree to talk?' },
    { n: 5, title: 'Wires, Wi-Fi and Speed', key: 'u3l5', status: 'soon', q: 'Why is the internet faster in some places than others?' },
    { n: 6, title: 'What’s in the Network Closet?', key: 'u3l6', status: 'soon', q: 'What does each box in a network actually do?' },
    { n: 7, title: 'Topology and Address Plans', key: 'u3l7', status: 'soon', q: 'How should all the pieces be connected?' },
    { n: 8, title: 'What If It Grows? What If It Breaks?', key: 'u3l8', status: 'soon', q: 'What happens when one part fails?' },
    { n: 9, title: 'How the Internet Changed Business', key: 'u3l9', status: 'soon', q: 'Could this business survive without the internet?' },
    { n: 10, title: 'Network Architect Walkthroughs', key: 'u3l10', status: 'soon', q: 'Would you trust your business to this network?' }
  ]
});
