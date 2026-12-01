export type PipelineStage =
  | 'RESEARCHED'
  | 'NOTE DRAFTED'
  | 'INVITE SENT'
  | 'CHATTING'
  | 'BENCH VISIT'
  | 'FOLLOW-UP'
  | 'ONGOING ORBIT';

export const PIPELINE_STAGES: PipelineStage[] = [
  'RESEARCHED',
  'NOTE DRAFTED',
  'INVITE SENT',
  'CHATTING',
  'BENCH VISIT',
  'FOLLOW-UP',
  'ONGOING ORBIT',
];

export interface InviteeProfile {
  id: string;
  name: string;
  groupType:
    | 'Industrial / Commercial'
    | 'OEM / Ecosystem'
    | 'Startups & Builders'
    | 'Research & Universities'
    | 'Creators';
  location: string;
  defaultStage: PipelineStage;
  whyResearchThem: string;
  whatTheyMightFindInteresting: string;
  whoToMeet: string;
  demoToPrepare: string;
  questionToAsk: string;
  usefulNextStep: string;
  personalisedInvite: string;
  noteTag: string;
}

export const INVITEE_PROFILES: InviteeProfile[] = [
  {
    id: 'inv-ocado',
    name: 'Ocado Technology',
    groupType: 'Industrial / Commercial',
    location: 'Hatfield & London, UK',
    defaultStage: 'RESEARCHED',
    whyResearchThem:
      'They are practically next door in UK terms and deal with one of the messiest manipulation puzzles in the country: tens of thousands of grocery SKUs changing packaging every season.',
    whatTheyMightFindInteresting:
      'Whether showing a robot a new carton or irregular pouch once could save engineers from collecting new grasp datasets every time a supplier swaps packaging.',
    whoToMeet: 'Manipulation engineers, Perception ML leads, and Automation Innovation scouts.',
    demoToPrepare:
      'Show one demonstration on a standard box, then swap in three unfamiliar consumer packets and slightly shift the crate mid-attempt.',
    questionToAsk:
      'When a supermarket supplier changes packaging shape overnight, how long does it actually take your pick cells to stop complaining?',
    usefulNextStep:
      'Invite two manipulation engineers to The Robot Social Club in London, then scope a small bench chat with five tricky non-perishable items.',
    personalisedInvite:
      'Hi [Name], I am putting together a small gathering in London around a question that has been on my mind: what happens when you teach a robot something rather than programme every step? Thought it might be an interesting conversation given the work you are doing on high-mix picking at Ocado Technology. No pitch deck, just live bench experiments and honest edge cases. Would you fancy dropping by?',
    noteTag: 'Proposed Research Target (Not an existing partner)',
  },
  {
    id: 'inv-dyson',
    name: 'Dyson',
    groupType: 'Industrial / Commercial',
    location: 'Malmesbury & Hullavington, UK',
    defaultStage: 'RESEARCHED',
    whyResearchThem:
      'Dyson cares deeply about both precision physical hardware and long-term unstructured robotics R&D. Very few UK companies invest as seriously in mechatronics.',
    whatTheyMightFindInteresting:
      'Seeing how simulation-first pretraining handles weird household shapes or prototyping trays without rigid fixtures.',
    whoToMeet: 'Robotics Manipulation Research Leads and Advanced Prototyping Managers.',
    demoToPrepare:
      'Tidying unfamiliar everyday household objects on a cluttered table with zero custom jigs.',
    questionToAsk:
      'In your prototyping bays, which repetitive assembly tests still get done by hand simply because programming a cell takes longer than the build sprint?',
    usefulNextStep:
      'Offer a quiet, off-the-record bench visit in London with Machenta’s engineers to compare notes on sim-to-real boundaries.',
    personalisedInvite:
      'Hi [Name], I am putting together a small gathering around a question that has been on my mind: what happens when you teach a robot something rather than programme every step? Given Dyson’s obsession with physical mechanisms and unstructured robotics, I would love to know what your team thinks breaks first when objects stop sitting neatly in fixtures. Happy to save two spots if anyone is in London.',
    noteTag: 'Proposed Research Target (Not an existing partner)',
  },
  {
    id: 'inv-airbus',
    name: 'Airbus',
    groupType: 'Industrial / Commercial',
    location: 'Filton (UK) & Toulouse',
    defaultStage: 'RESEARCHED',
    whyResearchThem:
      'Aerospace runs on low batch volumes and endlessly varied kitting. Traditional fixed automation rarely pays back on small runs.',
    whatTheyMightFindInteresting:
      'Fast technician-style kitting for non-flight-critical workshop tools and tray staging where safety certification does not block curiosity.',
    whoToMeet: 'UK Manufacturing Innovation leads and Human-Robot Collaboration specialists.',
    demoToPrepare:
      'Sorting awkward workshop tools into a foam tray and recovering cleanly when an operator nudges the tray.',
    questionToAsk:
      'Away from certified flight assembly, which messy tool-prep or kitting chores still eat up technician hours every week?',
    usefulNextStep:
      'Agree on one non-critical workshop kitting question worth watching on video or testing on a UK innovation visit.',
    personalisedInvite:
      'Hi [Name], I am putting together a small gathering around a question that has been on my mind: what happens when you teach a robot something rather than programme every step? Thought it might be an interesting conversation given Airbus’s low-volume workshop kitting work in Filton. Would love to trade notes on where adaptable robots actually earn their keep.',
    noteTag: 'Proposed Research Target (Not an existing partner)',
  },
  {
    id: 'inv-abb',
    name: 'ABB Robotics',
    groupType: 'OEM / Ecosystem',
    location: 'Milton Keynes, UK',
    defaultStage: 'NOTE DRAFTED',
    whyResearchThem:
      'Machenta is hardware-agnostic, which means the people building trusted industrial arms and cobots (like ABB in Milton Keynes) are natural allies for reaching UK integrators.',
    whatTheyMightFindInteresting:
      'Seeing their cobot hardware tackle messy, fast-changeover jobs after one human demonstration without custom integrator code.',
    whoToMeet: 'UK Software Partner Managers and Collaborative Application Engineers.',
    demoToPrepare:
      'Clean cross-morphology demonstration showing how one demonstration travels onto standard industrial cobot hardware.',
    questionToAsk:
      'What makes an external AI software partner genuinely helpful to your UK integrators rather than another headache on site?',
    usefulNextStep:
      'Bring an ABB UK application engineer into the Builder’s Table to discuss real controller interfaces.',
    personalisedInvite:
      'Hi [Name], I am putting together a small gathering in King’s Cross around a question that has been on my mind: what happens when you teach a robot something rather than programme every step? Since ABB Robotics UK sees exactly where cobot integrators lose time on site, I would love your honest view at our Builder’s Table.',
    noteTag: 'Proposed Ecosystem Target (Not an existing partner)',
  },
  {
    id: 'inv-ur',
    name: 'Universal Robots',
    groupType: 'OEM / Ecosystem',
    location: 'Odense & UK Partner Network',
    defaultStage: 'NOTE DRAFTED',
    whyResearchThem:
      'UR arms sit inside half the robot learning labs and agile SME workshops in Europe. Their developer and distributor culture already gets experimentation.',
    whatTheyMightFindInteresting:
      'Pairing "Physical Vibe Coding" with accessible UR cobots for community workshops and SME tasks.',
    whoToMeet: 'UR+ Ecosystem Leads, Academic Programme Managers, and UK Channel Leads.',
    demoToPrepare:
      'Playful, relatable desktop demonstration: sorting workshop bits and recovering gracefully from a human bump.',
    questionToAsk:
      'When small factories buy their first cobot, what is the moment they realise programming new tasks is harder than buying the arm?',
    usefulNextStep:
      'Test interest in co-hosting a Saturday Builder’s Table session for London makers and SME engineers.',
    personalisedInvite:
      'Hi [Name], I am putting together a small gathering around a question that has been on my mind: what happens when you teach a robot something rather than programme every step? Given how many labs and small workshops build on Universal Robots, it felt odd not to ask if you would like to join the room in London.',
    noteTag: 'Proposed Ecosystem Target (Not an existing partner)',
  },
  {
    id: 'inv-startups',
    name: 'Relevant Robotics Startups',
    groupType: 'Startups & Builders',
    location: 'London / Cambridge / Bristol',
    defaultStage: 'RESEARCHED',
    whyResearchThem:
      'Early hardware and automation startups feel deployment pain immediately: every bespoke client task steals engineering months.',
    whatTheyMightFindInteresting:
      'Cutting on-site commissioning time and watching honest failure modes rather than slick marketing reels.',
    whoToMeet: 'Technical Co-Founders and Heads of Field Deployment.',
    demoToPrepare:
      'Live messy-bin pick-and-place using random customer-style packaging.',
    questionToAsk:
      'Which weird customer edge case cost your engineering team the most sleep last month?',
    usefulNextStep:
      'Get them to pin their worst edge case onto The Weird Task Wall and test one on the bench.',
    personalisedInvite:
      'Hi [Name], I am putting together a small gathering in London around a question that has been on my mind: what happens when you teach a robot something rather than programme every step? Bring the most annoying packaging or sorting task your customers keep throwing at you and let us put it on the table.',
    noteTag: 'Proposed Startup Cohort',
  },
  {
    id: 'inv-research',
    name: 'Robotics Research Communities',
    groupType: 'Research & Universities',
    location: 'Imperial / UCL / King’s / UK-RAS',
    defaultStage: 'RESEARCHED',
    whyResearchThem:
      'Machenta spun out of Imperial College’s Robot Learning Lab. Staying close to academic curiosity keeps the company credible and attracts brilliant talent.',
    whatTheyMightFindInteresting:
      'Unfiltered Failure Wall analyses, simulation-first discussions, and candid conversations about contact physics.',
    whoToMeet: 'PhD researchers, postdocs in manipulation, and sim-to-real reading group organisers.',
    demoToPrepare:
      'Transparent stress test on tricky transparent or asymmetrical objects with live telemetry discussion.',
    questionToAsk:
      'Which failure mode do you think the robotics community is quietly sweeping under the rug right now?',
    usefulNextStep:
      'Invite three researchers to contribute a "What broke?" card to The Failure Wall.',
    personalisedInvite:
      'Hi [Name], I am putting together a small gathering in King’s Cross around a question that has been on my mind: what happens when you teach a robot something rather than programme every step? We are setting up a proper Failure Wall alongside the live rig so researchers can poke holes in edge cases without marketing fluff.',
    noteTag: 'Proposed Research Circle',
  },
  {
    id: 'inv-societies',
    name: 'University Robotics Societies',
    groupType: 'Research & Universities',
    location: 'Imperial, UCL, King’s, Bath',
    defaultStage: 'RESEARCHED',
    whyResearchThem:
      'Students build the strangest, most joyful side projects on earth when someone gives them a table and permission to break things.',
    whatTheyMightFindInteresting:
      'Hands-on bench time, meeting Machenta engineers informally, and testing bizarre student-proposed tasks.',
    whoToMeet: 'Society Presidents, Hackathon Leads, and Undergraduate Makers.',
    demoToPrepare:
      'Fast-paced One-Shot Challenge where students bring two mystery items from their rucksacks.',
    questionToAsk:
      'If your society had a robot arm for one rainy Sunday afternoon, what ridiculous thing would you try first?',
    usefulNextStep:
      'Reserve 10 free student experimenter passes and run a mini society challenge.',
    personalisedInvite:
      'Hi [Name], I am putting together a small gathering in King’s Cross around a question that has been on my mind: what happens when you teach a robot something rather than programme every step? We are saving passes for university robotics societies to bring mystery desk objects and try to stump the setup.',
    noteTag: 'Proposed Student Cohort',
  },
  {
    id: 'inv-creators',
    name: 'Independent Robotics Creators',
    groupType: 'Creators',
    location: 'London & Online (YouTube / Substack / TikTok)',
    defaultStage: 'RESEARCHED',
    whyResearchThem:
      'Independent creators carry real audience trust because they film things failing in their bedrooms and garages.',
    whatTheyMightFindInteresting:
      'Total freedom to film unedited first takes, interview guests at The Content Corner, and roast misses fondly.',
    whoToMeet: 'Hardware YouTubers, physical AI writers, and London maker-vloggers.',
    demoToPrepare:
      'Uncut single-take challenge (such as the crochet snake or chaotic drawer) filmed overhead.',
    questionToAsk:
      'What makes you immediately close a press release from a robotics company, and what makes you pull out your camera?',
    usefulNextStep:
      'Give them early access to the room 45 minutes before doors open to set up unscripted shots.',
    personalisedInvite:
      'Hi [Name], I am putting together a small gathering in London around a question that has been on my mind: what happens when you teach a robot something rather than programme every step? Zero embargoed scripts: just an open bench, a Failure Wall, and cameras welcome from take one.',
    noteTag: 'Proposed Creator Network',
  },
];

export interface MeetingNode {
  id: string;
  speaker: string;
  dialogue: string;
  choices?: {
    label: string;
    whyItWorks: string;
    nextNodeId: string;
  }[];
  outcome?: {
    title: string;
    sendAfterwards: string;
  };
}

export interface MeetingSimScenario {
  id: string;
  attendeeType: string;
  openingQuestion: string;
  whatIdDemonstrate: string;
  whatIdListenFor: string;
  potentialObjections: string;
  whatIdSendAfterwards: string;
  startNodeId: string;
  nodes: Record<string, MeetingNode>;
}

export const MEETING_SIM_SCENARIOS: MeetingSimScenario[] = [
  {
    id: 'sim-founder',
    attendeeType: 'Robotics startup founder',
    openingQuestion:
      '“Where do your engineers lose the most unbillable days when setting up a new customer site?”',
    whatIdDemonstrate:
      'One human demonstration followed by rearranged packaging without re-recording teleop.',
    whatIdListenFor:
      'Mentions of fragile vision scripts, customer SKU swaps, or expensive integrator travel.',
    potentialObjections:
      '“Look, my customers want 99.9% reliability, not a science project.”',
    whatIdSendAfterwards:
      'The uncut clip of their exact packaging question plus a 25-minute engineering call invite (zero fluff).',
    startNodeId: 's1',
    nodes: {
      s1: {
        id: 's1',
        speaker: 'Robotics Startup Founder',
        dialogue:
          '“Neat demo on wooden blocks. Honest question though: our customers throw crumpled polybags and weird cartons at us. Every new client costs us three weeks of setup.”',
        choices: [
          {
            label: 'Ask what part of those three weeks hurts most before claiming anything.',
            whyItWorks: 'Listening first stops you sounding like every hype vendor they already ignore.',
            nextNodeId: 's2a',
          },
          {
            label: 'Promise Machenta will fix crumpled polybags out of the box tomorrow.',
            whyItWorks: 'Overclaiming unverified tasks kills engineering trust on the spot.',
            nextNodeId: 's2b',
          },
        ],
      },
      s2a: {
        id: 's2a',
        speaker: 'Robotics Startup Founder',
        dialogue:
          '“It is mostly re-teaching grasp poses whenever a client swaps box sizes mid-quarter. Collecting hundreds of teleop demos per client kills our margins.”',
        choices: [
          {
            label: 'Invite them to test two of their awkward box sizes on the bench right now.',
            whyItWorks: 'Moves straight from chat to shared curiosity.',
            nextNodeId: 's3a',
          },
          {
            label: 'Hand them a card and tell them to check our newsletter.',
            whyItWorks: 'Too passive when someone just handed you a real problem.',
            nextNodeId: 's3b',
          },
        ],
      },
      s2b: {
        id: 's2b',
        speaker: 'Robotics Startup Founder',
        dialogue:
          '“Everyone claims that until deformable plastic hits a conveyor. Do you actually have benchmarks on soft bags?”',
        choices: [
          {
            label: 'Backtrack honestly: explain what is proven vs. what we want to test together.',
            whyItWorks: 'Candour saves the conversation and shows adult judgement.',
            nextNodeId: 's3a',
          },
        ],
      },
      s3a: {
        id: 's3a',
        speaker: 'Robotics Startup Founder',
        dialogue:
          '“Alright, I respect the honesty. Let us test two of our rigid-plus-awkward cartons next Thursday with your engineers.”',
        outcome: {
          title: 'Real Technical Follow-Up Booked',
          sendAfterwards:
            'Send a short note tonight naming the two cartons they mentioned, plus two times next Thursday for engineering.',
        },
      },
      s3b: {
        id: 's3b',
        speaker: 'Robotics Startup Founder',
        dialogue: '“Sure, ping me a link if I have a spare Friday.”',
        outcome: {
          title: 'Polite Brush-Off (Missed Moment)',
          sendAfterwards:
            'Follow up with a specific question about their box-swap problem to reopen the thread.',
        },
      },
    },
  },
  {
    id: 'sim-ops',
    attendeeType: 'Manufacturing ops leader',
    openingQuestion:
      '“Which stations in your building are still manual purely because products change too often?”',
    whatIdDemonstrate:
      'Tool or part kitting where someone bumps the tray mid-reach and the arm recovers.',
    whatIdListenFor:
      'Short seasonal runs, high fixture costs, or operator frustration.',
    potentialObjections:
      '“My main line runs at 99.8% uptime. Do not tell me AI is replacing my PLC.”',
    whatIdSendAfterwards:
      'A one-page plain-English summary focused strictly on their secondary kitting bottleneck.',
    startNodeId: 'o1',
    nodes: {
      o1: {
        id: 'o1',
        speaker: 'Manufacturing Ops Leader',
        dialogue:
          '“Our main bottling line is rigid, fast, and never needs changing. Why would I want a robot learning from a human wave?”',
        choices: [
          {
            label: 'Agree completely on the main line, and ask about seasonal kitting or returns.',
            whyItWorks: 'Respecting classical automation shows commercial sense.',
            nextNodeId: 'o2a',
          },
          {
            label: 'Tell them rigid PLC automation is obsolete.',
            whyItWorks: 'Guaranteed way to lose an experienced operations director in ten seconds.',
            nextNodeId: 'o2b',
          },
        ],
      },
      o2a: {
        id: 'o2a',
        speaker: 'Manufacturing Ops Leader',
        dialogue:
          '“Fair. My actual migraine is the 15% of gift-pack kitting and returns sorting that changes every six weeks.”',
        choices: [
          {
            label: 'Ask them to bring two tricky gift-pack items for an informal sandbox test.',
            whyItWorks: 'Turns vague interest into a concrete, low-risk test.',
            nextNodeId: 'o3a',
          },
        ],
      },
      o2b: {
        id: 'o2b',
        speaker: 'Manufacturing Ops Leader',
        dialogue: '“Come back in five years when you have run three shifts without a fault.”',
        outcome: {
          title: 'Lost Credibility',
          sendAfterwards:
            'Send a humble follow-up acknowledging where rigid lines win and asking about high-mix corners.',
        },
      },
      o3a: {
        id: 'o3a',
        speaker: 'Manufacturing Ops Leader',
        dialogue:
          '“If I do not have to sign a six-figure integrator PO just to see it try two gift packs, I will send my automation lead.”',
        outcome: {
          title: 'Low-Friction Sandbox Visit Agreed',
          sendAfterwards:
            'Email a 4-line recap confirming the two items and proposing a 45-minute bench slot.',
        },
      },
    },
  },
  {
    id: 'sim-researcher',
    attendeeType: 'Robotics researcher / creator',
    openingQuestion:
      '“Where do you think simulation-first policies still get tripped up in the real world?”',
    whatIdDemonstrate:
      'Unfamiliar object attempt plus an honest Failure Wall miss.',
    whatIdListenFor:
      'Specific curiosities around occlusion, transparent surfaces, or tactile feedback.',
    potentialObjections:
      '“Every company edits out the 14 failed takes before posting.”',
    whatIdSendAfterwards:
      'Uncut raw bench footage plus an invite to the next Builder’s Table reading session.',
    startNodeId: 'r1',
    nodes: {
      r1: {
        id: 'r1',
        speaker: 'Researcher / Creator',
        dialogue:
          '“Cool run, though I assume you filmed twenty takes and skipped the shiny metal mug?”',
        choices: [
          {
            label: 'Walk them straight to The Failure Wall and ask them to pick a shiny mug right now.',
            whyItWorks: 'Radical transparency turns sceptics into collaborators.',
            nextNodeId: 'r2a',
          },
        ],
      },
      r2a: {
        id: 'r2a',
        speaker: 'Researcher / Creator',
        dialogue:
          '“Wait, you actually brought the failed clips to your own party? Okay, let us put my metal bottle on the bench and see what happens.”',
        outcome: {
          title: 'Sceptic Turned Into Advocate',
          sendAfterwards:
            'Send the unedited clip of their metal bottle test tonight so they can post or dissect it.',
        },
      },
    },
  },
];
