import React, { useState, useEffect, useRef } from 'react';
import { Play, Download, Printer, RotateCcw, Plus } from 'lucide-react';
import { usePersistedState } from '../hooks/usePersistedState';
import { EditorialImage, ASSETS } from './EditorialImage';

type ExpId = 'exp-001' | 'exp-002' | 'exp-003' | 'exp-004';

interface ExperimentDef {
  id: ExpId;
  code: string;
  title: string;
  brief: string;
  propType: 'yarn' | 'desk' | 'stack' | 'unseen';
  questionsToInvestigate: string[];
  failureStory: string;
}

const EXPERIMENTS: ExperimentDef[] = [
  {
    id: 'exp-001',
    code: 'EXPERIMENT 001',
    title: 'Can a robot make a crochet snake?',
    brief:
      'Yarn bends, hooks slip, and tension changes every half-second. Even if a gripper cannot crochet a full scarf tomorrow, trying to teach it shows where rigid assumptions fall apart.',
    propType: 'yarn',
    questionsToInvestigate: [
      'What counts as a "good enough" crochet snake vs. an accidental yarn bird-nest?',
      'How many visual cues does a gripper actually need when cloth or yarn folds on itself?',
      'Which simpler yarn-looping step makes a fair test without pretending it is magic?',
    ],
    failureStory:
      'It looped the yarn nicely twice, got confused by a loose tail, and gently tucked the crochet hook inside the spare yarn ball.',
  },
  {
    id: 'exp-002',
    code: 'EXPERIMENT 002',
    title: 'Can a robot organise my chaotic desk?',
    brief:
      'Mugs, tangled earphones, loose pens, a half-eaten biscuit wrapper, and an Allen key. Show it where things go once, then scatter everything again.',
    propType: 'desk',
    questionsToInvestigate: [
      'Does it notice that pens roll when placed near the edge?',
      'What happens when you drop an unexpected coffee coaster right in the middle of the mat?',
      'How gracefully does it skip objects that were never part of the original demo?',
    ],
    failureStory:
      'Placed all three pens neatly into the mug, then attempted to put the computer mouse inside the mug as well.',
  },
  {
    id: 'exp-003',
    code: 'EXPERIMENT 003',
    title: 'Can a robot stack objects when the arrangement keeps changing?',
    brief:
      'Oddly weighted wooden offcuts and metal blocks. Demonstrate a tidy tower once, then move the base block five centimetres while the arm is already halfway down.',
    propType: 'stack',
    questionsToInvestigate: [
      'How fast does trajectory re-planning notice a moving target?',
      'Does a bevelled edge cause a slow slide that one-shot vision misses?',
      'How does a calm recovery look compared to a hard safety stop?',
    ],
    failureStory:
      'Built a surprisingly sturdy three-block tower, added a tiny brass wedge on top, and watched the whole thing slide like Jenga.',
  },
  {
    id: 'exp-004',
    code: 'EXPERIMENT 004',
    title: 'Can a robot learn to handle something it has never seen before?',
    brief:
      'Demonstrate picking up a wooden block, then swap it for a handmade clay bowl, a crumpled foil packet, or a weirdly shaped kitchen whisk.',
    propType: 'unseen',
    questionsToInvestigate: [
      'Which unfamiliar shapes generalise cleanly from one example?',
      'Where do transparent, shiny, or fragile items demand tactile feedback?',
      'How do onlookers react when a brand-new object works on take one?',
    ],
    failureStory:
      'Nailed the wooden cylinder, approached a transparent glass jar, and tried grasping two centimetres behind the rim.',
  },
];

interface NotebookEntry {
  id: string;
  experimentCode: string;
  setupSummary: string;
  outcome: string;
  note: string;
  timestamp: string;
}

const DEFAULT_NOTEBOOK: NotebookEntry[] = [
  {
    id: 'note-seed-1',
    experimentCode: 'EXPERIMENT 002',
    setupSummary: '1 demo / Chaotic desk / Mug moved mid-run',
    outcome: 'Almost, but not quite',
    note: 'Recovered nicely on the mug, got tripped up trying to pinch a flat paperclip off the mat.',
    timestamp: 'Sample notebook log',
  },
];

export const ExperimentRoomSection: React.FC = () => {
  const [activeExpId, setActiveExpId] = useState<ExpId>('exp-001');
  const [demoCount, setDemoCount] = useState<'1 demo' | '3 demos'>('1 demo');
  const [tableState, setTableState] = useState<'Tidy' | 'Shifted' | 'Chaotic'>('Shifted');
  const [bumpOn, setBumpOn] = useState<boolean>(true);

  const [running, setRunning] = useState(false);
  const [armTarget, setArmTarget] = useState<{ x: number; y: number }>({ x: 250, y: 80 });
  const [lastOutcome, setLastOutcome] = useState<{
    badge: string;
    detail: string;
  } | null>(null);

  const [notebook, setNotebook] = usePersistedState<NotebookEntry[]>(
    'experiment_room_notebook',
    DEFAULT_NOTEBOOK
  );
  const [customNote, setCustomNote] = useState('');
  const timersRef = useRef<number[]>([]);

  const activeExp = EXPERIMENTS.find((e) => e.id === activeExpId) ?? EXPERIMENTS[0];

  useEffect(() => {
    return () => timersRef.current.forEach((id) => window.clearTimeout(id));
  }, []);

  const runSimulation = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setRunning(true);
    setLastOutcome(null);

    setArmTarget({ x: 115, y: 145 });
    timersRef.current.push(
      window.setTimeout(() => setArmTarget({ x: 355, y: 120 }), 500)
    );
    timersRef.current.push(
      window.setTimeout(() => {
        if (bumpOn) setArmTarget({ x: 280, y: 95 });
      }, 1000)
    );
    timersRef.current.push(
      window.setTimeout(() => {
        setArmTarget({ x: 365, y: 148 });
      }, 1450)
    );
    timersRef.current.push(
      window.setTimeout(() => {
        setArmTarget({ x: 250, y: 80 });
        setRunning(false);

        let score = 0;
        if (activeExpId === 'exp-001' || activeExpId === 'exp-004') score += 1;
        if (tableState === 'Chaotic') score += 2;
        if (tableState === 'Shifted') score += 1;
        if (bumpOn) score += 1;
        if (demoCount === '3 demos') score -= 1;

        if (score <= 1) {
          setLastOutcome({
            badge: 'Surprisingly successful',
            detail:
              'Clean pick and placement even after we shifted the layout. Looked weirdly effortless.',
          });
        } else if (score <= 3) {
          setLastOutcome({
            badge: 'Almost, but not quite',
            detail: activeExp.failureStory,
          });
        } else {
          setLastOutcome({
            badge: 'Completely confused (Great content)',
            detail:
              'Between the chaotic table and the mid-reach nudge, it improvised a brand-new arrangement nobody asked for. Straight to the Failure Wall.',
          });
        }
      }, 1950)
    );
  };

  const handleSaveToNotebook = (e: React.FormEvent) => {
    e.preventDefault();
    const noteText =
      customNote.trim() ||
      lastOutcome?.detail ||
      'Observed how sensitive the attempt was to lighting and clutter.';
    const entry: NotebookEntry = {
      id: `note-${Date.now()}`,
      experimentCode: activeExp.code,
      setupSummary: `${demoCount} / ${tableState} table / ${bumpOn ? 'Bump on' : 'No bump'}`,
      outcome: lastOutcome?.badge ?? 'Observation logged',
      note: noteText,
      timestamp: 'Saved locally',
    };
    setNotebook((prev) => [entry, ...prev]);
    setCustomNote('');
  };

  const handleDownloadCard = () => {
    const content = [
      `MACHENTA FIELD NOTES / PRINTABLE EXPERIMENT CARD`,
      `${activeExp.code}: ${activeExp.title}`,
      `Note: Illustrative community prompt only (not live Machenta model data).`,
      `==================================================================`,
      `Brief: ${activeExp.brief}`,
      ``,
      `Current Test Parameters:`,
      `  Demonstrations: ${demoCount}`,
      `  Table Layout: ${tableState}`,
      `  Mid-reach Bump: ${bumpOn ? 'Yes' : 'No'}`,
      ``,
      `Last Simulated Outcome: ${lastOutcome ? `${lastOutcome.badge} (${lastOutcome.detail})` : 'Not run yet'}`,
      ``,
      `Questions To Investigate:`,
      ...activeExp.questionsToInvestigate.map((q, i) => `  ${i + 1}. ${q}`),
    ].join('\n');
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeExp.id}-card.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="ch-experiments"
      className="border-b border-[#171717] bg-[#F2EBDD] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171717] pb-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono-tech text-sm font-semibold text-[#D94B2B]">
              02 / THE EXPERIMENT ROOM
            </span>
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[#89867E]">
              Four Playable Curiosities
            </span>
          </div>
          <span className="font-mono-tech text-xs text-[#171717]">
            Illustrative Simulations (Not Live Machenta Model Benchmarks)
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.95] text-[#171717] sm:text-5xl lg:text-6xl [text-wrap:balance]">
              THE BEST PART IS{' '}
              <span className="marker-highlight">WHEN IT GOES WRONG.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#171717]/85">
              Most robotics marketing only shows take seventeen, after twenty minutes
              of tidying the lighting. Real people get curious when something unexpected
              happens on take one. Try the four workbench experiments below and log what
              you notice in the notebook.
            </p>
          </div>
          <div className="lg:col-span-4">
            <EditorialImage
              src={ASSETS.workbench}
              alt="Top-down workbench with calibrated grid, wooden blocks, calipers, and matte black robotic gripper"
              figureNumber="FIG. 02"
              caption="Studio workbench setup: grid mats, random hardware, and plenty of room to fail usefully."
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>

        {/* 4 Experiment Tabs */}
        <div className="mt-10 grid grid-cols-1 border border-[#171717] bg-[#FFFFFF] sm:grid-cols-2 lg:grid-cols-4">
          {EXPERIMENTS.map((exp, idx) => {
            const active = exp.id === activeExp.id;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => {
                  setActiveExpId(exp.id);
                  setLastOutcome(null);
                }}
                className={`flex flex-col justify-between p-5 text-left transition-colors cursor-pointer ${
                  idx < 3 ? 'border-b border-[#171717] lg:border-r lg:border-b-0' : ''
                } ${
                  active
                    ? 'bg-[#171717] text-[#F2EBDD]'
                    : 'bg-[#F2EBDD]/60 text-[#171717] hover:bg-[#E8DFCE]'
                }`}
              >
                <span className="font-mono-tech text-xs font-semibold text-[#D94B2B]">
                  {exp.code}
                </span>
                <span className="mt-2 font-display text-2xl font-bold uppercase leading-tight">
                  {exp.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Experiment Card + Simulator */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Controls & Printable Card Actions */}
          <div className="border-2 border-[#171717] bg-[#FFFFFF] p-6 lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="font-mono-tech text-xs font-semibold text-[#D94B2B]">
                {activeExp.code}
              </div>
              <h3 className="mt-1 font-display text-3xl font-bold uppercase text-[#171717]">
                {activeExp.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#171717]/85">
                {activeExp.brief}
              </p>

              {/* Parameters */}
              <div className="mt-6 space-y-4 border-t border-[#171717]/20 pt-5">
                <div>
                  <div className="font-mono-tech text-[11px] uppercase text-[#89867E]">
                    Demonstrations Shown
                  </div>
                  <div className="mt-1.5 grid grid-cols-2 border border-[#171717]">
                    {(['1 demo', '3 demos'] as const).map((d) => (
                      <button
                        key={d}
                        type="button"
                        onClick={() => setDemoCount(d)}
                        className={`py-2 font-mono-tech text-xs cursor-pointer ${
                          demoCount === d
                            ? 'bg-[#171717] text-[#F2EBDD] font-semibold'
                            : 'bg-[#F2EBDD] text-[#171717]'
                        }`}
                      >
                        {d}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="font-mono-tech text-[11px] uppercase text-[#89867E]">
                    Table Arrangement
                  </div>
                  <div className="mt-1.5 grid grid-cols-3 border border-[#171717]">
                    {(['Tidy', 'Shifted', 'Chaotic'] as const).map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTableState(t)}
                        className={`py-2 font-mono-tech text-xs cursor-pointer ${
                          tableState === t
                            ? 'bg-[#D94B2B] text-[#FFFFFF] font-semibold'
                            : 'bg-[#F2EBDD] text-[#171717]'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex items-center justify-between border border-[#171717] bg-[#F2EBDD] p-3 cursor-pointer">
                  <span className="font-mono-tech text-xs text-[#171717]">
                    Nudge the table halfway through
                  </span>
                  <input
                    type="checkbox"
                    checked={bumpOn}
                    onChange={(e) => setBumpOn(e.target.checked)}
                    className="h-4 w-4 accent-[#D94B2B]"
                  />
                </label>
              </div>
            </div>

            <div className="mt-6 space-y-2 border-t border-[#171717]/20 pt-4">
              <button
                type="button"
                disabled={running}
                onClick={runSimulation}
                className="flex w-full items-center justify-center gap-2 border border-[#171717] bg-[#D94B2B] px-4 py-3 font-mono-tech text-xs font-semibold uppercase text-[#FFFFFF] hover:bg-[#171717] disabled:opacity-60 cursor-pointer"
              >
                <Play className="h-3.5 w-3.5" />
                <span>{running ? 'Testing...' : 'Run Experiment Attempt'}</span>
              </button>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={handleDownloadCard}
                  className="inline-flex items-center justify-center gap-1.5 border border-[#171717] bg-[#F2EBDD] px-3 py-2 font-mono-tech text-[11px] hover:bg-[#E8DFCE] cursor-pointer"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Experiment Card</span>
                </button>
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="no-print inline-flex items-center justify-center gap-1.5 border border-[#171717] bg-[#FFFFFF] px-3 py-2 font-mono-tech text-[11px] hover:bg-[#F2EBDD] cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print Card</span>
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Canvas + Questions + Failure Lesson */}
          <div className="border-2 border-[#171717] bg-[#FFFFFF] p-6 lg:col-span-7 flex flex-col justify-between">
            <div>
              <div className="mb-3 flex items-center justify-between font-mono-tech text-xs">
                <span className="font-semibold text-[#171717]">
                  ILLUSTRATIVE WORKBENCH
                </span>
                <span className="text-[#89867E]">
                  {demoCount} / {tableState} / {bumpOn ? 'Disturbance On' : 'Steady'}
                </span>
              </div>

              <div className="border border-[#171717] bg-[#F2EBDD] p-3">
                <svg viewBox="0 0 500 200" className="h-auto w-full" aria-label="Experiment workbench visual">
                  <rect width="500" height="200" fill="#F2EBDD" />
                  <line x1="20" y1="175" x2="480" y2="175" stroke="#171717" strokeWidth="2" />

                  {/* Pickup zone */}
                  <rect x="45" y="115" width="135" height="60" fill="#FFFFFF" stroke="#171717" strokeDasharray="4 4" />
                  <text x="54" y="108" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#89867E">
                    START ({tableState.toUpperCase()})
                  </text>

                  {/* Target zone */}
                  <rect x="315" y="115" width="140" height="60" fill="#E8DFCE" stroke="#171717" strokeWidth="1.5" />
                  <text x="324" y="108" fontFamily="IBM Plex Mono, monospace" fontSize="9" fill="#D94B2B">
                    TARGET
                  </text>

                  {/* Props depending on experiment */}
                  {activeExp.propType === 'yarn' && (
                    <path
                      d="M80 155 Q95 130 112 152 T145 142"
                      fill="none"
                      stroke="#D94B2B"
                      strokeWidth="6"
                      strokeLinecap="round"
                    />
                  )}
                  {activeExp.propType === 'desk' && (
                    <g>
                      <circle cx="95" cy="148" r="12" fill="#D94B2B" stroke="#171717" />
                      <rect x="120" y="140" width="28" height="8" fill="#171717" />
                      <circle cx="155" cy="156" r="6" fill="#89867E" />
                    </g>
                  )}
                  {activeExp.propType === 'stack' && (
                    <g>
                      <rect x="85" y="152" width="36" height="14" fill="#171717" />
                      <rect x="92" y="137" width="26" height="14" fill="#D94B2B" transform="rotate(-6 105 144)" />
                    </g>
                  )}
                  {activeExp.propType === 'unseen' && (
                    <polygon points="108,132 128,154 96,162 84,144" fill="#D94B2B" stroke="#171717" strokeWidth="1.5" />
                  )}

                  {/* Animated Arm */}
                  <rect x="232" y="162" width="36" height="13" fill="#171717" />
                  <line
                    x1="250"
                    y1="162"
                    x2={(250 + armTarget.x) / 2}
                    y2="62"
                    stroke="#171717"
                    strokeWidth="9"
                    strokeLinecap="round"
                    className="transition-all duration-500"
                  />
                  <line
                    x1={(250 + armTarget.x) / 2}
                    y1="62"
                    x2={armTarget.x}
                    y2={armTarget.y}
                    stroke="#171717"
                    strokeWidth="7"
                    strokeLinecap="round"
                    className="transition-all duration-500"
                  />
                  <circle cx="250" cy="162" r="7" fill="#D94B2B" />
                  <circle cx={armTarget.x} cy={armTarget.y} r="6" fill="#D94B2B" className="transition-all duration-500" />
                </svg>
              </div>

              {lastOutcome && (
                <div className="mt-4 border border-[#171717] bg-[#171717] p-4 text-[#F2EBDD]">
                  <div className="font-mono-tech text-[11px] uppercase text-[#D94B2B]">
                    Result: {lastOutcome.badge}
                  </div>
                  <p className="mt-1 text-sm">{lastOutcome.detail}</p>
                </div>
              )}

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border border-[#171717]/25 bg-[#F2EBDD] p-4">
                  <div className="font-mono-tech text-[11px] uppercase text-[#D94B2B]">
                    Questions to investigate
                  </div>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#171717]">
                    {activeExp.questionsToInvestigate.map((q, i) => (
                      <li key={i}>· {q}</li>
                    ))}
                  </ul>
                </div>

                <div className="border border-[#171717]/25 bg-[#E8DFCE] p-4">
                  <div className="font-mono-tech text-[11px] uppercase text-[#171717]">
                    Why failures make great community fuel
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#171717]/85">
                    When an arm drops a mug or stares at yarn, people immediately lean
                    in to guess why. That starts a technical conversation, gives
                    engineering real edge cases, and makes content people actually share.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Experiment Notebook */}
        <div className="mt-8 border-2 border-[#171717] bg-[#FFFFFF] p-6 sm:p-8 notebook-lines">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171717] pb-4">
            <div>
              <div className="font-mono-tech text-xs uppercase text-[#D94B2B]">
                Participant Notebook (Saved Locally)
              </div>
              <h3 className="font-display text-3xl font-bold uppercase text-[#171717]">
                Log Observations &amp; Compare Attempts
              </h3>
            </div>
            <button
              type="button"
              onClick={() => setNotebook(DEFAULT_NOTEBOOK)}
              className="inline-flex items-center gap-1.5 border border-[#171717] bg-[#F2EBDD] px-3 py-1.5 font-mono-tech text-xs cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Clear Custom Notes</span>
            </button>
          </div>

          <form onSubmit={handleSaveToNotebook} className="mt-5 flex flex-col gap-3 sm:flex-row">
            <input
              type="text"
              value={customNote}
              onChange={(e) => setCustomNote(e.target.value)}
              placeholder={`Add a field note for ${activeExp.code} (or log the current run)...`}
              className="flex-1 border border-[#171717] bg-[#FFFFFF] px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[#D94B2B]"
            />
            <button
              type="submit"
              className="inline-flex items-center justify-center gap-2 border border-[#171717] bg-[#171717] px-5 py-2.5 font-mono-tech text-xs font-semibold uppercase text-[#F2EBDD] hover:bg-[#D94B2B] hover:border-[#D94B2B] cursor-pointer whitespace-nowrap"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Save to Notebook</span>
            </button>
          </form>

          <div className="mt-6 grid grid-cols-1 gap-3 md:grid-cols-2">
            {notebook.map((entry) => (
              <div
                key={entry.id}
                className="border border-[#171717] bg-[#F2EBDD] p-4"
              >
                <div className="flex items-center justify-between font-mono-tech text-[11px]">
                  <span className="font-semibold text-[#D94B2B]">
                    {entry.experimentCode}
                  </span>
                  <span className="text-[#89867E]">{entry.timestamp}</span>
                </div>
                <div className="mt-1 font-mono-tech text-xs font-semibold text-[#171717]">
                  {entry.outcome} ({entry.setupSummary})
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#171717]/85">
                  {entry.note}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
