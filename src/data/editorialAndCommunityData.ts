export interface ContentSeries {
  id: string;
  number: string;
  name: string;
  tagline: string;
  description: string;
  exampleHook: string;
}

export const CONTENT_SERIES: ContentSeries[] = [
  {
    id: 'ser-1',
    number: 'SERIES 01',
    name: 'THE ROBOT DIARIES',
    tagline: 'Weekly experiments and discoveries from the bench.',
    description:
      'Short, conversational dispatches following whatever strange or surprisingly useful physical task the workbench tried that week.',
    exampleHook: '“Diary Entry 04: Three mugs, one Allen key, and an uninvited studio cat.”',
  },
  {
    id: 'ser-2',
    number: 'SERIES 02',
    name: 'THINGS WE ASKED A ROBOT',
    tagline: 'Unexpected community questions put straight onto the table.',
    description:
      'Taking absurd, playful, or oddly specific viewer suggestions (like crochet snakes or tangled lanyards) and actually testing them.',
    exampleHook: '“Someone in the comments asked if it can open a jam jar lid. Let us see.”',
  },
  {
    id: 'ser-3',
    number: 'SERIES 03',
    name: 'IT DIDN’T GO TO PLAN',
    tagline: 'Funny, honest, genuinely useful experiment failures.',
    description:
      'Showing the moments where the gripper missed, knocked a cup over, or stared thoughtfully at a clear glass, plus what engineers learned.',
    exampleHook: '“It confidently placed the spoon next to the mug instead of inside it. Twice.”',
  },
  {
    id: 'ser-4',
    number: 'SERIES 04',
    name: 'MEET THE PEOPLE BUILDING THIS',
    tagline: 'Quick chats with developers, researchers and curious tinkerers.',
    description:
      'Unpolished human portraits of the people behind the hardware, the PhD students asking hard questions, and hobbyists building weird setups.',
    exampleHook: '“Why an embedded dev in Peckham spent Sunday teaching an arm to sort Lego.”',
  },
  {
    id: 'ser-5',
    number: 'SERIES 05',
    name: 'ONE MINUTE OF ROBOTICS',
    tagline: 'Sharp, jargon-free explanations of technical ideas.',
    description:
      'Explaining simulation-first pretraining, in-context learning, and Physical Vibe Coding in sixty seconds without dumbing down the science.',
    exampleHook: '“Why Machenta trains in fake physics worlds instead of hoarding real-world video.”',
  },
  {
    id: 'ser-6',
    number: 'SERIES 06',
    name: 'THE FIELD REPORT',
    tagline: 'Event recaps, Weird Task Wall highlights and room energy.',
    description:
      'Postcards from The Robot Social Club in London: what guests bet on, what broke on take one, and which ideas are coming back next month.',
    exampleHook: '“24 live prompts, 1 spilled cup of cold tea, and 65 people arguing over grippers.”',
  },
];

export type PlatformType = 'LinkedIn' | 'Instagram' | 'YouTube' | 'Community' | 'Newsletter';

export interface CalendarPost {
  day: number;
  dateLabel: string;
  platform: PlatformType;
  series: string;
  hook: string;
  format: string;
  summary: string;
  cta: string;
}

export const INITIAL_CONTENT_CALENDAR: CalendarPost[] = [
  { day: 1, dateLabel: 'Day 01 / Mon', platform: 'LinkedIn', series: 'THINGS WE ASKED A ROBOT', hook: 'Someone asked me whether a robot could make a crochet snake.', format: 'Text Post + Sketch', summary: 'My actual LinkedIn voice post unpacking what counts as a crochet snake, how many demos it needs, and why weird questions open robotics up.', cta: 'What weird everyday task would you test first?' },
  { day: 2, dateLabel: 'Day 02 / Tue', platform: 'Instagram', series: 'THE ROBOT DIARIES', hook: 'One demonstration. Four mismatched mugs. Slightly messy bench.', format: '35s Uncut Reel', summary: 'Overhead clip of a human showing one tidy placement, then scrambling the mugs.', cta: 'Drop a stranger desk item for next Tuesday.' },
  { day: 3, dateLabel: 'Day 03 / Wed', platform: 'Community', series: 'THINGS WE ASKED A ROBOT', hook: 'Weekly Challenge 01: Pitch a messy drawer.', format: 'Thread + Photo Prompt', summary: 'Invite builders and newcomers to propose what goes inside Friday’s chaos drawer.', cta: 'Submit three objects.' },
  { day: 4, dateLabel: 'Day 04 / Thu', platform: 'YouTube', series: 'ONE MINUTE OF ROBOTICS', hook: 'Simulation-first pretraining explained without the buzzwords.', format: '3-min Workbench Breakdown', summary: 'Compare rigid scripts, teleoperation datasets, and one-shot conditioning.', cta: 'Leave tough questions in the thread.' },
  { day: 5, dateLabel: 'Day 05 / Fri', platform: 'Newsletter', series: 'THE ROBOT DIARIES', hook: 'Field Notes 01: What we broke on Tuesday.', format: 'Weekly Zine Email', summary: 'Three bench surprises, one honest miss, and the London salon date.', cta: 'Reply with a question for the robotics team.' },
  { day: 6, dateLabel: 'Day 06 / Sat', platform: 'Instagram', series: 'MEET THE PEOPLE BUILDING THIS', hook: '60 seconds with an engineer testing their own lunchbox.', format: 'Quick Portrait Clip', summary: 'Casual studio moment showing personality and curiosity.', cta: 'Tag someone who builds things.' },
  { day: 7, dateLabel: 'Day 07 / Sun', platform: 'Community', series: 'ONE MINUTE OF ROBOTICS', hook: 'Sunday Paper Club: Instant Policy in plain English.', format: 'Annotated Notes', summary: 'Readable breakdown of the research lineage and open puzzles.', cta: 'Vote on next Sunday’s paper.' },
  { day: 8, dateLabel: 'Day 08 / Mon', platform: 'LinkedIn', series: 'IT DIDN’T GO TO PLAN', hook: 'Why showing only polished robot videos makes engineers suspicious.', format: 'Side-by-Side Post', summary: 'Publish two clean runs next to one hilarious missed grasp on a glossy bottle.', cta: 'What is the funniest robot fail you have seen?' },
  { day: 9, dateLabel: 'Day 09 / Tue', platform: 'Instagram', series: 'THINGS WE ASKED A ROBOT', hook: 'Testing the weirdest suggestion from Tuesday’s comments.', format: '40s Split Reel', summary: 'Put a viewer-suggested object straight onto the workbench on take one.', cta: 'Suggest next Tuesday’s curveball.' },
  { day: 10, dateLabel: 'Day 10 / Wed', platform: 'Community', series: 'MEET THE PEOPLE BUILDING THIS', hook: 'Builder Spotlight: Sorting tangled headphones.', format: 'Member Feature', summary: 'Share a community member’s cable-sorting setup and edge cases.', cta: 'Ask the builder how they staged it.' },
  { day: 11, dateLabel: 'Day 11 / Thu', platform: 'LinkedIn', series: 'ONE MINUTE OF ROBOTICS', hook: 'Three ways to explain Instant Robot Learning (Engineer, Factory Manager, Mate at Pub).', format: 'Carousel (5 slides)', summary: 'Playful multi-audience translation guide.', cta: 'Which version clicked fastest for you?' },
  { day: 12, dateLabel: 'Day 12 / Fri', platform: 'Newsletter', series: 'THE FIELD REPORT', hook: 'Inviting London to The Robot Social Club.', format: 'Invite Dispatch', summary: 'Announce King’s Cross evening, The Weird Task Wall, and open RSVP cards.', cta: 'Claim a spot at the Builder’s Table.' },
  { day: 13, dateLabel: 'Day 13 / Sat', platform: 'YouTube', series: 'IT DIDN’T GO TO PLAN', hook: 'We nudged the tray mid-reach to see if it recovered.', format: '4-min Uncut Test', summary: 'Slow-motion reaction showing retry behaviour and where it still gets confused.', cta: 'Propose our next disturbance.' },
  { day: 14, dateLabel: 'Day 14 / Sun', platform: 'Community', series: 'THE ROBOT DIARIES', hook: 'Fortnightly Triage: Five questions we took straight to engineering.', format: 'Feedback Loop Post', summary: 'Report back honestly on what engineering tested from community threads.', cta: 'Upvote the next edge case.' },
  { day: 15, dateLabel: 'Day 15 / Mon', platform: 'LinkedIn', series: 'THE ROBOT DIARIES', hook: 'Seasonal packaging swaps drive factory teams mad. Here is why.', format: 'Opinion Essay', summary: 'Connect high-mix changeovers to one-shot demonstration without sales hype.', cta: 'Message if your team deals with messy kitting.' },
  { day: 16, dateLabel: 'Day 16 / Tue', platform: 'Instagram', series: 'THINGS WE ASKED A ROBOT', hook: 'POV: You are teaching the robot arm tonight.', format: 'First-Person Clip', summary: 'Human hand demonstrating a task once in real time.', cta: 'See link for London evening.' },
  { day: 17, dateLabel: 'Day 17 / Wed', platform: 'Community', series: 'THE FIELD REPORT', hook: 'Vote on the four mystery objects for The Robot Social Club.', format: 'Poll + Thread', summary: 'Let London attendees pick props before doors even open.', cta: 'Vote and claim a test slot.' },
  { day: 18, dateLabel: 'Day 18 / Thu', platform: 'YouTube', series: 'THE ROBOT DIARIES', hook: 'Can a robot stack uneven wooden offcuts when the pile shifts?', format: '5-min Bench Test', summary: 'Live run of Experiment 003 with candid commentary.', cta: 'Try predicting the outcome.' },
  { day: 19, dateLabel: 'Day 19 / Fri', platform: 'Newsletter', series: 'THE FIELD REPORT', hook: 'Field Notes 03: Inside our Weird Task Wall prep.', format: 'Weekly Zine', summary: 'Preview the six stations for King’s Cross and spotlight guest builders.', cta: 'Reply with your weird task.' },
  { day: 20, dateLabel: 'Day 20 / Sat', platform: 'Instagram', series: 'ONE MINUTE OF ROBOTICS', hook: 'Move a mug four centimetres and watch old code panic.', format: '30s Visual Joke', summary: 'Playful comparison of rigid coordinates vs. adaptive demonstration.', cta: 'Send to a friend outside tech.' },
  { day: 21, dateLabel: 'Day 21 / Sun', platform: 'Community', series: 'THINGS WE ASKED A ROBOT', hook: 'Sunday Prompt: Describe a kitchen chore in three motions.', format: 'Light Prompt', summary: 'Keep Sunday playful and conversational.', cta: 'Drop your three steps.' },
  { day: 22, dateLabel: 'Day 22 / Mon', platform: 'LinkedIn', series: 'THE FIELD REPORT', hook: 'Why rooms still matter in an internet full of AI demo videos.', format: 'Founder / Community Note', summary: 'Why watching hardware react live with 50 real people builds genuine belief.', cta: 'Say hello if you are in London Thursday.' },
  { day: 23, dateLabel: 'Day 23 / Tue', platform: 'Instagram', series: 'THE ROBOT DIARIES', hook: 'Packing the props: calipers, clay bowls, and wooden offcuts.', format: 'Studio Stills', summary: 'Tactile preparation photos before the London gathering.', cta: 'See you at 6pm.' },
  { day: 24, dateLabel: 'Day 24 / Wed', platform: 'Community', series: 'MEET THE PEOPLE BUILDING THIS', hook: 'Say hello before tomorrow night.', format: 'Intro Thread', summary: 'So nobody walks into the room feeling like the only person who arrived alone.', cta: 'Introduce your weirdest side project.' },
  { day: 25, dateLabel: 'Day 25 / Thu', platform: 'Instagram', series: 'THE FIELD REPORT', hook: 'Live from King’s Cross: The Weird Task Wall in full chaos.', format: 'Event Night Clips', summary: 'Guests pinning tasks, betting on runs, and laughing at misses.', cta: 'Full Field Report tomorrow.' },
  { day: 26, dateLabel: 'Day 26 / Fri', platform: 'Newsletter', series: 'THE FIELD REPORT', hook: 'The Field Report 01: 24 prompts, 3 surprises, 1 confused gripper.', format: 'Post-Event Issue', summary: 'Best clips from The Content Corner + top Weird Task Wall requests.', cta: 'Nominate a task for Edition 02.' },
  { day: 27, dateLabel: 'Day 27 / Sat', platform: 'YouTube', series: 'THE FIELD REPORT', hook: '65 Londoners tried to stump a one-shot robot.', format: '6-min Mini-Doc', summary: 'Highlights from Station 03 and candid Content Corner reactions.', cta: 'Subscribe for Edition 02.' },
  { day: 28, dateLabel: 'Day 28 / Sun', platform: 'Community', series: 'IT DIDN’T GO TO PLAN', hook: 'Every edge case guests discovered on Thursday night.', format: 'Retrospective Thread', summary: 'Honest log of the tasks that tripped the arm up and why.', cta: 'Add your own notes.' },
  { day: 29, dateLabel: 'Day 29 / Mon', platform: 'LinkedIn', series: 'THE FIELD REPORT', hook: 'What a room full of engineers, potters and ops managers taught us.', format: 'Editorial Carousel', summary: 'Synthesise the sharpest commercial and creative observations from the night.', cta: 'Message to test a task next month.' },
  { day: 30, dateLabel: 'Day 30 / Tue', platform: 'Community', series: 'THE ROBOT DIARIES', hook: 'Pick next month’s obsession.', format: 'Community Vote', summary: 'Members vote on the next theme: Chaotic Drawers, Kitchen Tools, or Crochet Snakes.', cta: 'Cast your vote.' },
];

export interface ContentPreviewItem {
  id: 'carousel' | 'storyboard' | 'event' | 'founder' | 'newsletter';
  label: string;
  series: string;
  platform: string;
  title: string;
  slides?: { slideNo: string; headline: string; body: string }[];
  shots?: { timecode: string; visual: string; audio: string }[];
  copyText?: string;
}

export const CONTENT_PREVIEWS: ContentPreviewItem[] = [
  {
    id: 'carousel',
    label: 'LinkedIn Carousel',
    series: 'ONE MINUTE OF ROBOTICS',
    platform: 'LinkedIn',
    title: 'Software got vibe coding. Meanwhile, robots still panic if you move a mug.',
    slides: [
      { slideNo: 'SLIDE 01', headline: 'Nudge a coffee cup 4 cm left.', body: 'A rigidly programmed robot arm will happily grab empty air until someone rewrites its waypoints.' },
      { slideNo: 'SLIDE 02', headline: 'Why data hoarding hit a wall.', body: 'Teaching robots via teleoperation means someone has to act out a task 500 times before it generalises.' },
      { slideNo: 'SLIDE 03', headline: 'Show it once. Let simulation carry the weight.', body: 'Machenta pretrains inside simulated physics worlds so one real demonstration at runtime is enough context.' },
      { slideNo: 'SLIDE 04', headline: 'Physical Vibe Coding gets interesting when normal people try it.', body: 'The moment setup stops needing a PhD, makers, operators, and curious weirdos start inventing uses nobody planned.' },
    ],
  },
  {
    id: 'storyboard',
    label: 'Short-Form Video Storyboard',
    series: 'IT DIDN’T GO TO PLAN',
    platform: 'Instagram / TikTok',
    title: 'Can a robot stack uneven wooden offcuts after one demo?',
    shots: [
      { timecode: '00:00 to 00:04', visual: 'Tight overhead shot. Anushka’s hand stacks three uneven offcuts once.', audio: 'Room noise + voiceover: “One demonstration. That is the whole brief.”' },
      { timecode: '00:04 to 00:11', visual: 'Cut: blocks scattered across the mat. Arm moves in smoothly.', audio: '“Now we scatter them and swap in a wedge-shaped piece it has never seen.”' },
      { timecode: '00:11 to 00:18', visual: 'Gripper places two blocks, then nudges the wedge awkwardly. Tower wobbles and tips.', audio: 'Actual laugh in the background. Zero dramatic sci-fi synth.' },
      { timecode: '00:18 to 00:25', visual: 'Handwritten note slapped onto frame: "3/4 stacked. Wedge slipped on bevel."', audio: '“Not bad for take one. Still hates sharp angles. Putting it on the Failure Wall.”' },
    ],
  },
  {
    id: 'event',
    label: 'Event Announcement',
    series: 'THE FIELD REPORT',
    platform: 'Community & LinkedIn',
    title: 'THE ROBOT SOCIAL CLUB: LONDON EDITION',
    copyText:
      'Most tech events put a robot behind velvet rope while four panellists talk about the next decade.\n\nWe are doing the opposite on a Thursday night in King’s Cross.\n\nRobot people. Real people. Questionable experiments.\n\nPin an absurd chore onto The Weird Task Wall, bet on The One-Shot Challenge before we shift the table, browse The Failure Wall, and grab a drink at The Builder’s Table.\n\n65 spots. Come ready to test something.',
  },
  {
    id: 'founder',
    label: 'Founder Interview',
    series: 'MEET THE PEOPLE BUILDING THIS',
    platform: 'YouTube & Substack',
    title: '“Why we bet on virtual physics worlds instead of scraping human YouTube videos.”',
    copyText:
      'Q: Everyone in robotics seems obsessed with collecting massive real-world video datasets. Why go simulation-first?\n\nFounder note: Watching humans on YouTube does not tell a robot how friction, mass, or gripper contacts actually behave when your arm touches a ceramic bowl. Inside simulation, we can test millions of variations of physics and geometry before a robot ever walks onto a workbench.\n\nQ: What still surprises you when outsiders walk into the lab?\n\nFounder note: Engineers always ask about repeatability. Non-engineers immediately bring bizarre everyday objects from their pockets and ask if we can try them right now. Usually those end up being our favourite tests.',
  },
  {
    id: 'newsletter',
    label: 'Newsletter',
    series: 'THE ROBOT DIARIES',
    platform: 'Email Dispatch',
    title: 'FIELD NOTES 01: THE CROCHET SNAKE QUESTION',
    copyText:
      'Morning,\n\nThree quick notes from the workbench this week:\n\n1. THE QUESTION THAT STARTED AN ARGUMENT: Someone asked whether a robot could make a crochet snake. Short answer: deformable yarn is still brutal for grippers, which immediately turned into a great 20-minute chat about why rigid blocks lie to us.\n\n2. WHAT BROKE ON TUESDAY: Clear plastic cups. Lighting glared straight through them and the gripper politely hovered two centimetres too high.\n\n3. LONDON THURSDAY: Doors open at 18:00 in King’s Cross for The Robot Social Club. Bring one strange item in your coat pocket.\n\nSee you on the bench,\nAnushka',
  },
];

export const LINKEDIN_VOICE_POSTS = [
  {
    id: 'li-1',
    label: 'The Crochet Snake Post',
    post: `Someone asked me whether a robot could make a crochet snake.

I have three questions.

1. What exactly counts as a successful crochet snake?
2. How many demonstrations would it need?
3. Who is going to explain to the robot that the head should probably be attached to the body?

Jokes aside, this is the kind of question I think makes robotics interesting to more people. Start with something familiar, then get curious about what is happening underneath.`,
  },
  {
    id: 'li-2',
    label: 'The Pottery Bowl & Grippers Note',
    post: `Spent Saturday at a pottery workshop trying to shape a clay bowl without collapsing the rim.

Halfway through, I caught myself thinking about robot grippers. Humans adjust pressure constantly without even noticing the feedback loop. A tiny slip, a slight wobble, a micro-correction.

That is why watching one-shot robot learning in person feels so different from reading a paper. You suddenly notice all the tiny physical assumptions we make every five seconds.`,
  },
];

export interface RecognitionTitle {
  id: string;
  badge: string;
  title: string;
  howYouEarnIt: string;
  whyItMatters: string;
}

export const RECOGNITION_TITLES: RecognitionTitle[] = [
  {
    id: 'rec-1',
    badge: '01',
    title: 'THE EXPERIMENTER',
    howYouEarnIt: 'Submitted three physical task challenges or tested an unfamiliar object prompt.',
    whyItMatters: 'Rewards people who actually get their hands dirty rather than lurking silently.',
  },
  {
    id: 'rec-2',
    badge: '02',
    title: 'THE TROUBLESHOOTER',
    howYouEarnIt: 'Helped diagnose why a simulated or live attempt went wrong in a thread.',
    whyItMatters: 'Turns failure analysis into a badge of honour instead of something hidden.',
  },
  {
    id: 'rec-3',
    badge: '03',
    title: 'THE CURIOUS ONE',
    howYouEarnIt: 'Asked the disarmingly simple question everyone else was too polite to ask.',
    whyItMatters: 'Keeps newcomers, designers, and non-engineers feeling welcome in the room.',
  },
  {
    id: 'rec-4',
    badge: '04',
    title: 'THE BUILDER',
    howYouEarnIt: 'Shared a working tabletop setup, tutorial remix, or Physical Vibe Coding workflow.',
    whyItMatters: 'Spotlights developers and makers turning theory into real artefacts.',
  },
  {
    id: 'rec-5',
    badge: '05',
    title: 'THE DOCUMENTARIAN',
    howYouEarnIt: 'Recorded an honest reaction, annotated a Failure Wall card, or wrote a field recap.',
    whyItMatters: 'Helps ideas travel outside the room to people who could not attend in person.',
  },
];

export interface CommunityThread {
  id: string;
  space: string;
  authorName: string;
  authorTitle: string;
  title: string;
  body: string;
  timestamp: string;
  votes: number;
  replies: { id: string; author: string; role: string; text: string; time: string }[];
}

export const INITIAL_COMMUNITY_THREADS: CommunityThread[] = [
  {
    id: 'ct-1',
    space: 'Weekly Challenges',
    authorName: 'Tariq A. (Demo Member)',
    authorTitle: 'THE EXPERIMENTER',
    title: 'Challenge 01: Sorting mixed Allen keys beside a ceramic mug after a bump',
    body: 'Tried staging four skinny metal hex keys next to an uneven mug. Curious if metallic glare confuses overhead depth before the gripper even reaches.',
    timestamp: '2h ago · Illustrative thread',
    votes: 19,
    replies: [
      {
        id: 'rep-1',
        author: 'Anushka Saha',
        role: 'Community Lead Proposal',
        text: 'Pinned straight onto The Failure Wall watchlist for Friday. Will film take one uncut regardless of what happens.',
        time: '1h ago',
      },
    ],
  },
  {
    id: 'ct-2',
    space: 'Discussion Threads',
    authorName: 'Dr. Tobias L. (Demo Member)',
    authorTitle: 'THE TROUBLESHOOTER',
    title: 'Viewpoint shifts between human demo and robot camera mount',
    body: 'When a person demonstrates a task from the side of the table, how sensitive is one-shot spatial alignment if the robot camera sits on the wrist?',
    timestamp: '5h ago · Illustrative thread',
    votes: 24,
    replies: [],
  },
  {
    id: 'ct-3',
    space: 'Experiment Submissions',
    authorName: 'Priya D. (Demo Member)',
    authorTitle: 'THE BUILDER',
    title: 'What 12 web engineers immediately asked a robot to do',
    body: 'Ran a casual whiteboard night with software devs. Zero people asked for warehouse pallets. Everyone wanted tangled USB cables, dishwasher unloading, and snack sorting.',
    timestamp: '1d ago · Illustrative thread',
    votes: 33,
    replies: [],
  },
  {
    id: 'ct-4',
    space: 'Tutorials & Meetups',
    authorName: 'Maeve O. (Demo Member)',
    authorTitle: 'THE DOCUMENTARIAN',
    title: 'Why our worst dropped-cup clip got 4x the comments of the clean run',
    body: 'People genuinely stay longer when you annotate what actually confused the gripper instead of pretending every demo worked first try.',
    timestamp: '2d ago · Illustrative thread',
    votes: 28,
    replies: [],
  },
];

export interface NotebookTask {
  id: string;
  week: 1 | 2 | 3 | 4;
  title: string;
  deliverable: string;
}

export const NOTEBOOK_WEEKS = [
  { week: 1 as const, label: 'WEEK ONE', summary: 'Learn the product and meet the people building it.' },
  { week: 2 as const, label: 'WEEK TWO', summary: 'Find the first group of people worth bringing together.' },
  { week: 3 as const, label: 'WEEK THREE', summary: 'Launch the first challenge and begin content distribution.' },
  { week: 4 as const, label: 'WEEK FOUR', summary: 'Run a small gathering, review feedback and plan the next experiment.' },
];

export const INITIAL_NOTEBOOK_TASKS: NotebookTask[] = [
  { id: 'nb-1', week: 1, title: 'Sit next to the engineers and watch live robot runs without interrupting first.', deliverable: 'Honest list of what works effortlessly vs. what still breaks.' },
  { id: 'nb-2', week: 1, title: 'Have 1:1 coffees with founders and ML team to align on voice and technical boundaries.', deliverable: 'Shared "Say This / Do Not Overclaim This" sheet.' },
  { id: 'nb-3', week: 1, title: 'Read the Imperial Robot Learning Lab papers (Instant Policy & Science Robotics).', deliverable: 'Three plain-English explanations tested on non-engineers.' },
  { id: 'nb-4', week: 1, title: 'Set up an internal Voice of Customer scratchpad (Suna Health style) ready for external questions.', deliverable: 'Tagged feedback tracker.' },

  { id: 'nb-5', week: 2, title: 'Map 25 London robotics societies, startup founders, creators, and curious builders.', deliverable: 'Curated Week 4 invite shortlist.' },
  { id: 'nb-6', week: 2, title: 'Draft personalised, human invites to 5 priority UK research targets (Ocado, Dyson, Airbus, ABB, UR).', deliverable: '15 warm, non-salesy messages sent.' },
  { id: 'nb-7', week: 2, title: 'Lock in King’s Cross venue logistics, table layout, and Weird Task Wall supplies.', deliverable: 'Run of show & event budget signed off.' },
  { id: 'nb-8', week: 2, title: 'Film raw overhead B-roll of 5 funny and serious bench experiments.', deliverable: 'First batch of Robot Diaries & It Did Not Go To Plan clips.' },

  { id: 'nb-9', week: 3, title: 'Launch Weekly Challenge 01 ("Pitch a chaotic drawer") across LinkedIn and community.', deliverable: '10+ external task ideas logged.' },
  { id: 'nb-10', week: 3, title: 'Publish first One Minute of Robotics explainer + honest failure clip.', deliverable: 'Early practitioner engagement & tough technical questions.' },
  { id: 'nb-11', week: 3, title: 'Hold 6 to 8 informal discovery chats with creators, startups, and automation leads.', deliverable: 'Notes on real deployment headaches.' },
  { id: 'nb-12', week: 3, title: 'Confirm final guest mix for The Robot Social Club so newcomers and engineers balance nicely.', deliverable: 'Balanced room list (no awkward cliques).' },

  { id: 'nb-13', week: 4, title: 'Host The Robot Social Club: London Edition in King’s Cross.', deliverable: '24+ Weird Task cards, Content Corner clips, and live Failure Wall.' },
  { id: 'nb-14', week: 4, title: 'Publish The Field Report within 48 hours while energy in the room is still warm.', deliverable: 'Recap zine + short highlight reel.' },
  { id: 'nb-15', week: 4, title: 'Bring the top 5 community edge cases and buyer objections straight to engineering.', deliverable: '1-page Community-to-Product Signal Note.' },
  { id: 'nb-16', week: 4, title: 'Follow up personally with target-account guests and plan Edition 02 around what surprised us.', deliverable: 'Month 2 calendar + scoped bench visits.' },
];
