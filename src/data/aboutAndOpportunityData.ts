export interface ScrapbookTimelineItem {
  id: string;
  stamp: string;
  title: string;
  shortStat: string;
  story: string;
  whatItTaughtMe: string;
  noteTag: string;
  externalUrl?: string;
}

export const SCRAPBOOK_TIMELINE: ScrapbookTimelineItem[] = [
  {
    id: 'tl-wattpad',
    stamp: '01 / WATTPAD',
    title: 'Started with stories. Ended up with ~70,000 readers.',
    shortStat: 'Approx. 70,000 readers',
    story:
      'I started writing on Wattpad and accidentally learned the golden rule of internet communities. People do not stick around just because you publish regularly. They stick around because they have theories about what happens next and someone else in the comments agrees with them.',
    whatItTaughtMe:
      'People do not just return for content. They return because they feel part of something.',
    noteTag: 'Community Instinct',
  },
  {
    id: 'tl-etsy',
    stamp: '02 / ETSY SHOP',
    title: 'Turned readers into customers (~150 nail sets sold).',
    shortStat: 'Approx. 150 pieces sold',
    story:
      'While running that readership, I noticed people wanted something physical from the world I was writing about. So I started making custom press-on nails on Etsy. Hand-painted, photographed on my desk, packaged properly, and shipped out.',
    whatItTaughtMe:
      'Good products sell best when they grow out of an inside joke or shared taste people already care about.',
    noteTag: 'Selling Without Being Weird About It',
  },
  {
    id: 'tl-kokoro',
    stamp: '03 / KOKORO BATH',
    title: 'Front of House Manager at Kokoro, Bath.',
    shortStat: 'Service ops, reservations & team coordination',
    story:
      'Hospitality cures you of overthinking very quickly. At Kokoro in Bath, I ran front of house: juggling bookings, sorting out chaotic Friday rushes, coordinating the floor team, and making sure guests walked out happy even when the kitchen was slammed.',
    whatItTaughtMe:
      'An event or community feels effortless to guests only when someone behind the scenes is quietly watching every clock and doorway.',
    noteTag: 'Live Room Energy',
  },
  {
    id: 'tl-family',
    stamp: '04 / FAMILY BUSINESS',
    title: 'Operations and accounts across a multi-site hospitality business.',
    shortStat: 'Vendors, invoices & commercial negotiations',
    story:
      'Alongside service work, I handled operations and accounts across our family multi-site hospitality business. That meant supplier chasing, invoice reconciliation, vendor negotiations, and keeping processes tidy across more than one site.',
    whatItTaughtMe:
      'Big ideas are lovely, right up until an invoice goes missing or a supplier delivers to the wrong postcode.',
    noteTag: 'Operational Backbone',
  },
  {
    id: 'tl-bath',
    stamp: '05 / UNIVERSITY OF BATH',
    title: 'MSc Applied Clinical Psychology & Research Assistant.',
    shortStat: 'University of Bath',
    story:
      'Studying clinical psychology (and working as a Research Assistant at Bath) trained me to listen properly. Not waiting for my turn to speak, actually noticing why people hesitate, what makes them curious, and what makes them shut a tab.',
    whatItTaughtMe:
      'Research beats guessing. Always ask what people actually did, not just what they politely said on a form.',
    noteTag: 'Human Behaviour',
  },
  {
    id: 'tl-suna',
    stamp: '06 / SUNA HEALTH',
    title: 'Built a Voice of Customer prototype for Suna Health.',
    shortStat: 'Independent speculative prototype (not paid client work)',
    story:
      'I built an experimental Voice of Customer and product intelligence prototype for Suna Health, looking at why people drop off food logging, how retention behaves, and how messy user complaints can turn into useful product notes.',
    whatItTaughtMe:
      'A Community Lead should be the best listener in the building, feeding real human friction straight back to product teams.',
    noteTag: 'Product Curiosity',
  },
  {
    id: 'tl-conduct',
    stamp: '07 / CONDUCT',
    title: 'Created an independent portfolio for Conduct.',
    shortStat: 'Independent creative strategy (link below)',
    story:
      'Complex B2B tech tends to explain itself like a toaster manual written by a lawyer. For my Conduct portfolio, I built an editorial strategy and the Black Box Experiment to show how abstract technology can feel playful and understandable.',
    whatItTaughtMe:
      'If someone outside your engineering team cannot explain what you build after thirty seconds, the story needs work.',
    noteTag: 'Creative Tech Storytelling',
    externalUrl: 'https://anushkabsaha-bit.github.io/Conduct/',
  },
];

export interface AudienceTranslation {
  id: 'engineer' | 'ops' | 'friend';
  label: string;
  headline: string;
  copy: string;
  realQuestion: string;
}

export const THREE_AUDIENCES: AudienceTranslation[] = [
  {
    id: 'engineer',
    label: 'A robotics engineer',
    headline: 'In-context task conditioning without collecting 500 teleop demos.',
    copy:
      'Instead of training a narrow policy per task from huge real-world video or teleoperation datasets, Machenta pretrains inside simulated physics worlds. At runtime, one human demonstration acts as the prompt context, and the robot generalises across shifted objects and different arm morphologies.',
    realQuestion:
      'What they immediately ask: "Alright, where does it break? Deformables, glossy glass, or contact-heavy insertion?" (Which is exactly why showing real failures builds trust.)',
  },
  {
    id: 'ops',
    label: 'A factory ops manager',
    headline: 'Teach a station a new packing layout in minutes, not three weeks of integrator fees.',
    copy:
      'High-volume rigid lines work fine. What drives operations managers mad is the messy 15% of seasonal packaging swaps, kitting trays, and returns where reprogramming costs more than the job. Showing a task once could make those awkward changeovers realistic.',
    realQuestion:
      'What they immediately ask: "What happens if someone knocks the tray sideways mid-shift?"',
  },
  {
    id: 'friend',
    label: 'Someone at a London pub',
    headline: 'Show a robot how to tidy a mug once, and it gets the gist.',
    copy:
      'Most robots are painfully literal. Move a coffee mug two inches left and they grab thin air. Machenta teaches robots enough common sense in virtual worlds that you can show them a chore once, like showing a mate how you load the dishwasher, and they work out the rest.',
    realQuestion:
      'What they immediately ask: "Wait. Could it fold laundry or make a crochet snake?"',
  },
];
