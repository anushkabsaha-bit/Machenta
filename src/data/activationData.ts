export interface FloorZone {
  id: string;
  code: string;
  name: string;
  subtitle: string;
  capacity: string;
  whatHappensHere: string;
  propsOnTable: string[];
  anushkaNote: string;
  coords: { x: number; y: number; w: number; h: number };
}

export const SOCIAL_CLUB_ZONES: FloorZone[] = [
  {
    id: 'zone-welcome',
    code: 'STATION 01',
    name: 'WELCOME DESK & EXPERIMENT CARDS',
    subtitle: 'No awkward name badges. Pick a prompt card at the door.',
    capacity: 'Entry Lobby',
    whatHappensHere:
      'Guests get a small field notebook, a sharpie, and a numbered Experiment Card asking one question: what slightly ridiculous physical task do you want to see tested tonight?',
    propsOnTable: ['Printed zine programmes', 'Blank Weird Task cards', 'Orange wax markers', 'Decent coffee & beers'],
    anushkaNote:
      'Giving someone a pen and a card within 30 seconds stops people hovering silently near the door.',
    coords: { x: 20, y: 20, w: 185, h: 155 },
  },
  {
    id: 'zone-weird-wall',
    code: 'STATION 02',
    name: 'THE WEIRD TASK WALL',
    subtitle: 'Guests pin physical tasks they wish a robot could learn.',
    capacity: 'Open Wall',
    whatHappensHere:
      'A giant cork-and-paper wall covered in honest, funny, and strangely specific tasks from guests: untangling headphones, cracking a pistachio, folding fitted sheets, sorting odd screws.',
    propsOnTable: ['Kraft sticky cards', 'String & brass pins', 'Red "Tested Live" stamp'],
    anushkaNote:
      'Every card on this wall doubles as next month’s social video prompt and product curiosity log.',
    coords: { x: 225, y: 20, w: 195, h: 155 },
  },
  {
    id: 'zone-oneshot',
    code: 'STATION 03',
    name: 'THE ONE-SHOT CHALLENGE',
    subtitle: 'Live demonstration + crowd prediction before the table shifts.',
    capacity: '35 guests around the bench',
    whatHappensHere:
      'An engineer demonstrates a task once. Before the robot tries, we alter the table (new lighting, moved box, weird object) and ask the room to vote on whether it succeeds, almost succeeds, or gets confused.',
    propsOnTable: ['Articulated arm rig', 'Overhead monitor', 'Prediction tally board'],
    anushkaNote:
      'Turning passive spectators into people making predictions makes a live demo ten times more memorable.',
    coords: { x: 440, y: 20, w: 180, h: 155 },
  },
  {
    id: 'zone-failure-wall',
    code: 'STATION 04',
    name: 'THE FAILURE WALL',
    subtitle: 'Experiments that went completely sideways (and why they matter).',
    capacity: 'Gallery Corner',
    whatHappensHere:
      'Instead of hiding dropped mugs and confused grippers, we frame the funniest and sharpest misses with tiny diagnostic notes underneath. Engineers love honesty far more than fake perfection.',
    propsOnTable: ['Looping miss clips', 'Annotated crash Polaroids', '"What broke?" cards'],
    anushkaNote:
      'Nothing wins over sceptical researchers faster than a robotics team willing to laugh at a dropped sponge.',
    coords: { x: 20, y: 195, w: 185, h: 160 },
  },
  {
    id: 'zone-builders',
    code: 'STATION 05',
    name: 'THE BUILDER’S TABLE',
    subtitle: 'Small-group debates, sketches, and make-your-own challenges.',
    capacity: '12 to 15 seated/standing',
    whatHappensHere:
      'Developers, robotics founders, and student society leads gather around random hardware bits to sketch possible tasks, grill the Machenta team on simulation pretraining, and swap war stories.',
    propsOnTable: ['A1 grid mats', 'Calipers & wooden blocks', 'Technical Q&A scratchpads'],
    anushkaNote:
      'Keep the music low enough here so people can actually hear an engineer explain an edge case.',
    coords: { x: 225, y: 195, w: 195, h: 160 },
  },
  {
    id: 'zone-content',
    code: 'STATION 06',
    name: 'THE CONTENT CORNER',
    subtitle: 'Short interviews asking one simple question.',
    capacity: '2 to 3 guests per clip',
    whatHappensHere:
      'One warm tungsten lamp, two clip-on mics, and one prompt: "What is one thing you would love a robot to learn?" Quick 30-second reactions captured right after guests watch the live rig.',
    propsOnTable: ['Tungsten desk lamp', 'Compact camera on tripod', 'Handwritten prompt board'],
    anushkaNote:
      'Never ask "What did you think of our brand?" Ask concrete, slightly cheeky questions and people give gold.',
    coords: { x: 440, y: 195, w: 180, h: 160 },
  },
];

export interface RunOfShowItem {
  id: string;
  time: string;
  segment: string;
  zone: string;
  notes: string;
}

export const INITIAL_RUN_OF_SHOW: RunOfShowItem[] = [
  {
    id: 'ros-1',
    time: '18:00',
    segment: 'Doors open, drinks & Weird Task Wall',
    zone: 'Welcome Desk & Wall',
    notes: 'Guests grab a notebook and pin one absurd or practical task onto the wall.',
  },
  {
    id: 'ros-2',
    time: '18:25',
    segment: 'Short welcome (five minutes, zero slides)',
    zone: 'Main Floor',
    notes: 'Explain why we are here: less talking about robots, more watching them try things.',
  },
  {
    id: 'ros-3',
    time: '18:35',
    segment: 'The One-Shot Challenge (live demo + crowd bets)',
    zone: 'Station 03',
    notes: 'One demonstration, three messy variations, and honest commentary when it slips.',
  },
  {
    id: 'ros-4',
    time: '19:05',
    segment: 'Make-your-own-challenge & Failure Wall browsing',
    zone: 'Stations 02, 04 & 05',
    notes: 'Guests test ideas at the Builder’s Table while small partner chats kick off.',
  },
  {
    id: 'ros-5',
    time: '19:45',
    segment: 'Content Corner sprints + Community Picks',
    zone: 'Station 06 & 03',
    notes: 'Pick two wild cards straight off the Weird Task Wall and attempt them live.',
  },
  {
    id: 'ros-6',
    time: '20:20',
    segment: 'Open floor, drinks & follow-up scribbling',
    zone: 'Everywhere',
    notes: 'Unstructured chats between founders, operators, students, and creators.',
  },
  {
    id: 'ros-7',
    time: '21:00',
    segment: 'Pack down & pocket the Weird Task cards',
    zone: 'Exit',
    notes: 'Next morning: turn the best moments into The Field Report.',
  },
];

export const INITIAL_WEIRD_TASKS: string[] = [
  'Fold a fitted bedsheet without crying',
  'Peel a clementine in one piece',
  'Untangle three festival lanyards',
  'Pick the right Allen key out of a jam jar',
  'Make a crochet snake (obviously)',
  'Place a slightly wobbly ceramic mug on a coaster',
];
