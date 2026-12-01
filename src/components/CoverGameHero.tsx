import React, { useState, useEffect, useRef } from 'react';
import { ArrowDownRight, Play, RotateCcw } from 'lucide-react';

interface CoverGameHeroProps {
  onMeetPerson: () => void;
  onJumpToSection: (id: string) => void;
}

type ChoiceId = 'snake' | 'drawer' | 'stack' | 'tea';

interface GameChoice {
  id: ChoiceId;
  letter: string;
  title: string;
  blurb: string;
  quirk: string;
}

const CHOICES: GameChoice[] = [
  {
    id: 'snake',
    letter: 'A',
    title: 'MAKE A CROCHET SNAKE.',
    blurb: 'Floppy yarn, tiny loops, and the philosophical question of where the head goes.',
    quirk: 'Deformable yarn is an absolute nightmare for rigid grippers.',
  },
  {
    id: 'drawer',
    letter: 'B',
    title: 'SORT A MESSY DRAWER.',
    blurb: 'Two dead AA batteries, four paperclips, a spare button, and one mystery key.',
    quirk: 'The drawer everyone pretends is organised until guests look inside.',
  },
  {
    id: 'stack',
    letter: 'C',
    title: 'STACK A SET OF UNEVEN OBJECTS.',
    blurb: 'Wooden offcuts, a brass weight, and an espresso cup that really should not be on top.',
    quirk: 'One tiny nudge turns engineering into modern art.',
  },
  {
    id: 'tea',
    letter: 'D',
    title: 'MAKE A CUP OF TEA.',
    blurb: 'Mug, teabag, kettle pour, slight stir. Honestly, the true British Turing test.',
    quirk: 'Put the milk in first in front of strangers and watch the comments explode.',
  },
];

type ComplexityOpt = 'Simple' | 'Complicated';
type ObjectTypeOpt = 'Familiar' | 'Unfamiliar';
type EnvOpt = 'Same' | 'Changed';
type DemoOpt = 'One demonstration' | 'Several demonstrations';

type OutcomeType =
  | 'Surprisingly successful'
  | 'Almost, but not quite'
  | 'Completely confused'
  | 'Needs another demonstration';

interface SimResult {
  outcome: OutcomeType;
  commentary: string;
  whatItTeaches: string;
  stageNotes: string[];
}

function ChoiceIllustration({ id, active }: { id: ChoiceId; active: boolean }) {
  const stroke = active ? '#F2EBDD' : '#171717';
  const accent = '#D94B2B';
  if (id === 'snake') {
    return (
      <svg viewBox="0 0 120 64" className="h-14 w-28" aria-hidden="true">
        <path
          d="M12 46 Q26 16 42 42 T74 36 T104 24"
          fill="none"
          stroke={accent}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <circle cx="105" cy="24" r="7" fill={stroke} />
        <circle cx="107" cy="22" r="1.5" fill={accent} />
        <path d="M112 24 L118 22 M112 24 L118 27" stroke={accent} strokeWidth="1.5" />
      </svg>
    );
  }
  if (id === 'drawer') {
    return (
      <svg viewBox="0 0 120 64" className="h-14 w-28" aria-hidden="true">
        <rect x="14" y="14" width="92" height="38" fill="none" stroke={stroke} strokeWidth="2" />
        <line x1="60" y1="14" x2="60" y2="52" stroke={stroke} strokeWidth="1.5" />
        <rect x="22" y="22" width="16" height="8" fill={accent} />
        <circle cx="44" cy="40" r="5" fill="none" stroke={stroke} strokeWidth="2" />
        <path d="M70 24 L94 28 M72 38 L96 34" stroke={accent} strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  if (id === 'stack') {
    return (
      <svg viewBox="0 0 120 64" className="h-14 w-28" aria-hidden="true">
        <rect x="34" y="42" width="52" height="12" fill={stroke} />
        <rect x="42" y="29" width="38" height="12" transform="rotate(-4 60 35)" fill={accent} />
        <polygon points="52,12 72,18 66,28 48,26" fill="none" stroke={stroke} strokeWidth="2" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 120 64" className="h-14 w-28" aria-hidden="true">
      <rect x="38" y="24" width="32" height="28" fill="none" stroke={stroke} strokeWidth="2" />
      <path d="M70 30 Q82 30 82 38 Q82 46 70 46" fill="none" stroke={stroke} strokeWidth="2" />
      <line x1="54" y1="24" x2="54" y2="34" stroke={accent} strokeWidth="1.5" />
      <rect x="49" y="34" width="10" height="8" fill={accent} />
      <path d="M46 16 Q48 10 46 6 M56 17 Q58 11 56 7" fill="none" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function computeOutcome(
  choice: ChoiceId,
  complexity: ComplexityOpt,
  objects: ObjectTypeOpt,
  env: EnvOpt,
  demos: DemoOpt
): SimResult {
  let difficulty = 0;
  if (choice === 'snake' || choice === 'tea') difficulty += 2;
  if (choice === 'stack') difficulty += 1;
  if (complexity === 'Complicated') difficulty += 2;
  if (objects === 'Unfamiliar') difficulty += 1;
  if (env === 'Changed') difficulty += 1;
  if (demos === 'Several demonstrations') difficulty -= 1;

  if (difficulty <= 1) {
    return {
      outcome: 'Surprisingly successful',
      commentary:
        choice === 'snake'
          ? 'Okay, nobody expected a gripper to manage half a yarn coil without tying itself in knots, yet here we are.'
          : 'Clean grasp, tidy transfer, zero drama. Even after we nudged the layout, it read the room.',
      whatItTeaches:
        'When physics and visual context stay clear, a single good demonstration goes a surprisingly long way.',
      stageNotes: [
        'Demo watched once: clean grasp trajectory logged.',
        env === 'Changed' ? 'Table shifted: arm re-aligned smoothly.' : 'Baseline layout held steady.',
        'Attempt finished without dropping a thing.',
      ],
    };
  }
  if (difficulty <= 3) {
    return {
      outcome: 'Almost, but not quite',
      commentary:
        'Well. We have taught it something. Whether that something was the actual task is another question.',
      whatItTeaches:
        'The arm understood the general idea (move A to B), which is brilliant, until an unfamiliar edge or lighting shift threw off the final centimetre.',
      stageNotes: [
        'Demo watched: grasped main intention quickly.',
        'Environment change caused slight hesitation near the target.',
        'Final placement landed sideways, but honestly the effort was admirable.',
      ],
    };
  }
  if (difficulty === 4) {
    return {
      outcome: 'Needs another demonstration',
      commentary:
        'Halfway through, the gripper paused with the exact posture of someone who walked into the kitchen and forgot why.',
      whatItTeaches:
        'Complicated deformable tasks plus changed surroundings show where one demonstration hits ambiguity and why humans love watching the retry.',
      stageNotes: [
        'Initial motion looked promising.',
        'Unfamiliar geometry under changed setup confused the final orientation.',
        'Ready for a second look (which is half the fun of testing live).',
      ],
    };
  }
  return {
    outcome: 'Completely confused',
    commentary:
      choice === 'snake'
        ? 'It picked up the yarn, looked at the crochet hook, and gently placed both inside the coffee mug. Modern art, really.'
        : 'It confidently stacked the wrong object in the opposite corner. Ten out of ten for enthusiasm, zero for accuracy.',
    whatItTeaches:
      'Throwing complicated, unfamiliar, deformable chaos at take one breaks things fast, which turns out to be the exact best starting point for an honest conversation with robotics engineers.',
    stageNotes: [
      'High complexity + unfamiliar props + changed bench stacked all at once.',
      'Arm improvised a brand new chore nobody asked for.',
      'Straight onto The Failure Wall it goes.',
    ],
  };
}

export const CoverGameHero: React.FC<CoverGameHeroProps> = ({
  onMeetPerson,
  onJumpToSection,
}) => {
  const [selectedChoice, setSelectedChoice] = useState<ChoiceId>('snake');
  const [complexity, setComplexity] = useState<ComplexityOpt>('Simple');
  const [objectType, setObjectType] = useState<ObjectTypeOpt>('Unfamiliar');
  const [envState, setEnvState] = useState<EnvOpt>('Changed');
  const [demos, setDemos] = useState<DemoOpt>('One demonstration');

  const [simPhase, setSimPhase] = useState<0 | 1 | 2 | 3>(0);
  // 0 = idle setup, 1 = watching demo, 2 = changing env & attempting, 3 = outcome revealed
  const [result, setResult] = useState<SimResult | null>(null);
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  const activeChoiceObj =
    CHOICES.find((c) => c.id === selectedChoice) ?? CHOICES[0];

  const handleRunGame = () => {
    clearTimers();
    setResult(null);
    setSimPhase(1);

    const t1 = window.setTimeout(() => {
      setSimPhase(2);
    }, 950);

    const t2 = window.setTimeout(() => {
      const computed = computeOutcome(
        selectedChoice,
        complexity,
        objectType,
        envState,
        demos
      );
      setResult(computed);
      setSimPhase(3);
    }, 2000);

    timersRef.current.push(t1, t2);
  };

  const handleSelectChoice = (id: ChoiceId) => {
    clearTimers();
    setSelectedChoice(id);
    setSimPhase(0);
    setResult(null);
  };

  return (
    <section
      id="top"
      className="border-b border-[#171717] bg-[#F2EBDD] editorial-grain"
    >
      <div className="mx-auto max-w-[1440px] px-4 pt-6 pb-14 sm:px-8 lg:pt-10 lg:pb-20">
        {/* Zine Top Strip */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[#171717] pb-3 font-mono-tech text-xs">
          <div className="flex items-center gap-3">
            <span className="bg-[#171717] px-2 py-0.5 font-semibold text-[#F2EBDD]">
              MACHENTA FIELD NOTES / EXPERIMENT 001
            </span>
            <span className="hidden sm:inline text-[#89867E]">
              An interactive portfolio by Anushka Saha (London)
            </span>
          </div>
          <button
            type="button"
            onClick={() => onJumpToSection('ch-about')}
            className="font-mono-tech text-xs text-[#D94B2B] underline-offset-4 hover:underline cursor-pointer"
          >
            Skip straight to About Me
          </button>
        </div>

        {/* Playful Opening Headline */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h1 className="font-display text-5xl font-extrabold uppercase leading-[0.92] tracking-tight text-[#171717] sm:text-6xl lg:text-[5rem] [text-wrap:balance]">
              CAN A ROBOT MAKE A{' '}
              <span className="marker-highlight">CROCHET SNAKE?</span>
            </h1>
            <p className="mt-4 text-lg font-medium text-[#171717]/85 sm:text-xl">
              I have absolutely no idea. But now I want to find out.
            </p>
          </div>

          {/* Hand-drawn margin scribble */}
          <div className="lg:col-span-4 lg:pb-1">
            <div className="relative border border-[#171717] bg-[#FFFFFF] p-4 scrapbook-shadow -rotate-1">
              <div className="font-mono-tech text-[11px] uppercase text-[#D94B2B]">
                Margin Note from Anushka
              </div>
              <p className="mt-1 text-xs leading-relaxed text-[#171717]">
                Instead of opening with a three-paragraph CV, pick a ridiculous chore
                below and see what happens when you try teaching it to a robot.
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Opening Game */}
        <div className="mt-10 border-2 border-[#171717] bg-[#FFFFFF] scrapbook-shadow">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#171717] bg-[#171717] px-5 py-4 text-[#F2EBDD]">
            <div>
              <span className="font-mono-tech text-xs uppercase text-[#D94B2B]">
                Opening Game
              </span>
              <h2 className="font-display text-3xl font-bold uppercase leading-none sm:text-4xl">
                What would you like to teach a robot?
              </h2>
            </div>
            <span className="font-mono-tech text-xs text-[#F2EBDD]/70">
              Pick one of four choices below
            </span>
          </div>

          {/* 4 Illustrated Choices */}
          <div className="grid grid-cols-1 border-b border-[#171717] sm:grid-cols-2 lg:grid-cols-4">
            {CHOICES.map((ch, idx) => {
              const active = ch.id === selectedChoice;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleSelectChoice(ch.id)}
                  className={`flex flex-col justify-between p-5 text-left transition-colors cursor-pointer ${
                    idx < 3
                      ? 'border-b border-[#171717] lg:border-r lg:border-b-0'
                      : ''
                  } ${
                    active
                      ? 'bg-[#171717] text-[#F2EBDD]'
                      : 'bg-[#F2EBDD]/50 text-[#171717] hover:bg-[#E8DFCE]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between">
                      <span className="font-mono-tech text-xs font-semibold text-[#D94B2B]">
                        OPTION {ch.letter}
                      </span>
                      {active && (
                        <span className="font-mono-tech text-[10px] uppercase text-[#F2EBDD]">
                          CHOSEN
                        </span>
                      )}
                    </div>
                    <div className="my-4">
                      <ChoiceIllustration id={ch.id} active={active} />
                    </div>
                    <h3 className="font-display text-2xl font-bold uppercase leading-tight">
                      {ch.title}
                    </h3>
                    <p
                      className={`mt-2 text-xs leading-relaxed ${
                        active ? 'text-[#F2EBDD]/85' : 'text-[#171717]/80'
                      }`}
                    >
                      {ch.blurb}
                    </p>
                  </div>
                  <p
                    className={`mt-4 border-t pt-2 font-mono-tech text-[11px] ${
                      active
                        ? 'border-[#F2EBDD]/20 text-[#D94B2B]'
                        : 'border-[#171717]/15 text-[#89867E]'
                    }`}
                  >
                    {ch.quirk}
                  </p>
                </button>
              );
            })}
          </div>

          {/* Experiment Setup + Live Simulation Panel */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Setup Controls */}
            <div className="border-b border-[#171717] bg-[#E8DFCE]/55 p-6 lg:col-span-5 lg:border-r lg:border-b-0 space-y-5">
              <div className="font-mono-tech text-xs font-semibold uppercase text-[#D94B2B]">
                Set Up Your Attempt: {activeChoiceObj.title}
              </div>

              <div>
                <div className="font-mono-tech text-[11px] uppercase text-[#171717]">
                  1. Task difficulty
                </div>
                <div className="mt-1.5 grid grid-cols-2 border border-[#171717]">
                  {(['Simple', 'Complicated'] as ComplexityOpt[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setComplexity(opt)}
                      className={`py-2 font-mono-tech text-xs cursor-pointer ${
                        complexity === opt
                          ? 'bg-[#171717] text-[#F2EBDD] font-semibold'
                          : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#F2EBDD]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono-tech text-[11px] uppercase text-[#171717]">
                  2. Objects on the table
                </div>
                <div className="mt-1.5 grid grid-cols-2 border border-[#171717]">
                  {(['Familiar', 'Unfamiliar'] as ObjectTypeOpt[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setObjectType(opt)}
                      className={`py-2 font-mono-tech text-xs cursor-pointer ${
                        objectType === opt
                          ? 'bg-[#171717] text-[#F2EBDD] font-semibold'
                          : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#F2EBDD]'
                      }`}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono-tech text-[11px] uppercase text-[#171717]">
                  3. Surroundings
                </div>
                <div className="mt-1.5 grid grid-cols-2 border border-[#171717]">
                  {(['Same', 'Changed'] as EnvOpt[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      onClick={() => setEnvState(opt)}
                      className={`py-2 font-mono-tech text-xs cursor-pointer ${
                        envState === opt
                          ? 'bg-[#171717] text-[#F2EBDD] font-semibold'
                          : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#F2EBDD]'
                      }`}
                    >
                      {opt} environment
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="font-mono-tech text-[11px] uppercase text-[#171717]">
                  4. How many times do we show it?
                </div>
                <div className="mt-1.5 grid grid-cols-2 border border-[#171717]">
                  {(['One demonstration', 'Several demonstrations'] as DemoOpt[]).map(
                    (opt) => (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => setDemos(opt)}
                        className={`px-2 py-2 font-mono-tech text-[11px] cursor-pointer ${
                          demos === opt
                            ? 'bg-[#D94B2B] text-[#FFFFFF] font-semibold'
                            : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#F2EBDD]'
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  )}
                </div>
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="button"
                  onClick={handleRunGame}
                  className="flex-1 inline-flex items-center justify-center gap-2 border border-[#171717] bg-[#D94B2B] px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#171717] transition-colors cursor-pointer"
                >
                  <Play className="h-3.5 w-3.5" />
                  <span>Try Teaching It Now</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    clearTimers();
                    setSimPhase(0);
                    setResult(null);
                  }}
                  aria-label="Reset game"
                  className="border border-[#171717] bg-[#FFFFFF] px-3 py-3 text-[#171717] hover:bg-[#F2EBDD] cursor-pointer"
                >
                  <RotateCcw className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Live Stage & Branching Outcome */}
            <div className="p-6 sm:p-8 lg:col-span-7 flex flex-col justify-between bg-[#FFFFFF]">
              <div>
                {/* Stage Indicator */}
                <div className="grid grid-cols-3 gap-2 border-b border-[#171717]/20 pb-3 font-mono-tech text-[11px]">
                  <span className={simPhase >= 1 ? 'font-semibold text-[#D94B2B]' : 'text-[#89867E]'}>
                    01. Initial demo
                  </span>
                  <span className={simPhase >= 2 ? 'font-semibold text-[#D94B2B]' : 'text-[#89867E]'}>
                    02. {envState} table attempt
                  </span>
                  <span className={simPhase >= 3 ? 'font-semibold text-[#171717]' : 'text-[#89867E]'}>
                    03. What happened
                  </span>
                </div>

                {/* Animated Visual Stage */}
                <div className="mt-4 border border-[#171717] bg-[#F2EBDD] p-4">
                  <svg
                    viewBox="0 0 460 150"
                    className="h-auto w-full"
                    role="img"
                    aria-label="Illustrative robot arm experiment stage"
                  >
                    <rect width="460" height="150" fill={envState === 'Changed' && simPhase >= 2 ? '#E8DFCE' : '#F2EBDD'} />
                    <line x1="20" y1="125" x2="440" y2="125" stroke="#171717" strokeWidth="2" />

                    {/* Object & Target */}
                    <rect
                      x={envState === 'Changed' && simPhase >= 2 ? 320 : 290}
                      y="96"
                      width="70"
                      height="29"
                      fill="#FFFFFF"
                      stroke="#171717"
                      strokeWidth="1.5"
                    />
                    <text
                      x={envState === 'Changed' && simPhase >= 2 ? 328 : 298}
                      y="114"
                      fontFamily="IBM Plex Mono, monospace"
                      fontSize="9"
                      fill="#89867E"
                    >
                      TARGET ZONE
                    </text>

                    {/* Task Prop */}
                    <g
                      transform={`translate(${
                        simPhase === 3 && result?.outcome === 'Surprisingly successful'
                          ? envState === 'Changed'
                            ? 352
                            : 322
                          : simPhase === 3 && result?.outcome === 'Completely confused'
                          ? 70
                          : 130
                      }, ${simPhase === 2 ? 75 : 108})`}
                      className="transition-all duration-700"
                    >
                      <circle r="14" fill="#D94B2B" stroke="#171717" strokeWidth="2" />
                      <text
                        x="-16"
                        y="28"
                        fontFamily="IBM Plex Mono, monospace"
                        fontSize="8"
                        fill="#171717"
                      >
                        {selectedChoice.toUpperCase()}
                      </text>
                    </g>

                    {/* Articulated Sketch Arm */}
                    <g>
                      <rect x="208" y="114" width="44" height="12" fill="#171717" />
                      <line
                        x1="230"
                        y1="114"
                        x2={simPhase === 1 ? 185 : simPhase === 2 ? 255 : 230}
                        y2={simPhase === 1 ? 52 : simPhase === 2 ? 44 : 58}
                        stroke="#171717"
                        strokeWidth="8"
                        strokeLinecap="round"
                        className="transition-all duration-500"
                      />
                      <line
                        x1={simPhase === 1 ? 185 : simPhase === 2 ? 255 : 230}
                        y1={simPhase === 1 ? 52 : simPhase === 2 ? 44 : 58}
                        x2={simPhase === 1 ? 130 : simPhase === 2 ? 310 : simPhase === 3 && result?.outcome === 'Completely confused' ? 95 : 295}
                        y2={simPhase === 1 ? 88 : simPhase === 2 ? 68 : 82}
                        stroke="#171717"
                        strokeWidth="6"
                        strokeLinecap="round"
                        className="transition-all duration-500"
                      />
                      <circle cx="230" cy="114" r="6" fill="#D94B2B" />
                    </g>

                    {simPhase === 1 && (
                      <text x="20" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#D94B2B" fontWeight="600">
                        WATCHING {demos.toUpperCase()}...
                      </text>
                    )}
                    {simPhase === 2 && (
                      <text x="20" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#171717" fontWeight="600">
                        ATTEMPTING TASK IN {envState.toUpperCase()} ENVIRONMENT...
                      </text>
                    )}
                    {simPhase === 3 && result && (
                      <text x="20" y="24" fontFamily="IBM Plex Mono, monospace" fontSize="10" fill="#D94B2B" fontWeight="700">
                        OUTCOME: {result.outcome.toUpperCase()}
                      </text>
                    )}
                  </svg>
                </div>

                {/* Branching Result Area */}
                {result ? (
                  <div className="mt-5 space-y-4">
                    <div className="border-2 border-[#171717] bg-[#171717] p-5 text-[#F2EBDD]">
                      <div className="font-mono-tech text-xs uppercase text-[#D94B2B]">
                        Simulated Outcome
                      </div>
                      <h3 className="mt-1 font-display text-3xl font-bold uppercase">
                        {result.outcome}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#F2EBDD]/90">
                        {result.commentary}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 text-xs">
                      <div className="border border-[#171717]/30 bg-[#F2EBDD] p-4">
                        <div className="font-mono-tech text-[11px] uppercase text-[#D94B2B]">
                          What this might teach us
                        </div>
                        <p className="mt-1.5 leading-relaxed text-[#171717]">
                          {result.whatItTeaches}
                        </p>
                      </div>
                      <div className="border border-[#171717]/30 bg-[#F2EBDD] p-4">
                        <div className="font-mono-tech text-[11px] uppercase text-[#89867E]">
                          Step-by-step trace
                        </div>
                        <ul className="mt-1.5 space-y-1 text-[#171717]">
                          {result.stageNotes.map((n, i) => (
                            <li key={i}>· {n}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="mt-5 border border-dashed border-[#171717]/40 bg-[#F2EBDD]/50 p-6 text-sm text-[#171717]/80">
                    {simPhase === 0
                      ? 'Pick your settings on the left and press "Try Teaching It Now" to watch what happens.'
                      : 'Running the simulated attempt right now...'}
                  </div>
                )}
              </div>

              {/* Honest Disclaimer + Reveal */}
              <div className="mt-6 border-t border-[#171717]/20 pt-4">
                <p className="font-mono-tech text-[11px] text-[#89867E]">
                  This is an illustrative experiment, not a live connection to Machenta’s model. The point is to make people curious about how robot learning works.
                </p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4 bg-[#E8DFCE] p-4 border border-[#171717]">
                  <div className="font-display text-xl font-bold uppercase text-[#171717] sm:text-2xl">
                    THIS IS HOW I’D WANT PEOPLE TO DISCOVER MACHENTA.
                  </div>
                  <button
                    type="button"
                    onClick={onMeetPerson}
                    className="inline-flex items-center gap-2 border border-[#171717] bg-[#171717] px-4 py-2.5 font-mono-tech text-xs font-semibold uppercase text-[#F2EBDD] hover:bg-[#D94B2B] hover:border-[#D94B2B] transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <span>MEET THE PERSON BEHIND THE EXPERIMENT</span>
                    <ArrowDownRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
