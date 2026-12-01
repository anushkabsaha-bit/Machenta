import React from 'react';
import { RotateCcw } from 'lucide-react';
import { usePersistedState } from '../hooks/usePersistedState';

interface GrowthInputs {
  eventGuests: number;
  signupRate: number;
  experimentRate: number;
  returnRate: number;
  targetAccountsContacted: number;
}

const DEFAULTS: GrowthInputs = {
  eventGuests: 65,
  signupRate: 70,
  experimentRate: 55,
  returnRate: 40,
  targetAccountsContacted: 15,
};

const COMMERCIAL_PILLARS = [
  {
    title: 'Community acquisition',
    copy: 'Interactive experiments and weird physical questions bring people in far more cheaply than paid ads, and filter for genuine curiosity.',
  },
  {
    title: 'Experiment activation',
    copy: 'Joining a community means nothing if nobody tries anything. Prompts and live tables turn observers into active testers within days.',
  },
  {
    title: 'Repeat participation',
    copy: 'When members see their Weird Task cards tested live and their questions answered by engineers, they actually come back next month.',
  },
  {
    title: 'Target-account relationships',
    copy: 'Inviting Ocado, Dyson, Airbus, ABB, or Universal Robots into an open London room beats cold-emailing a 12-slide deck.',
  },
  {
    title: 'Technical feedback',
    copy: 'Every failed mug grasp or edge-case debate turns into structured Voice of Customer notes straight for Machenta’s ML team.',
  },
  {
    title: 'Content distribution',
    copy: 'One London evening produces Weird Task clips, Content Corner reactions, and Failure Wall posts for three weeks afterwards.',
  },
  {
    title: 'Partnership opportunities',
    copy: 'Hardware OEMs, integrator shops, and startups spot real chemistry in person when they see their own messy tasks on the bench.',
  },
];

export const CommercialSideSection: React.FC = () => {
  const [inputs, setInputs, resetInputs] = usePersistedState<GrowthInputs>(
    'commercial_growth_inputs',
    DEFAULTS
  );

  const eventSignups = Math.round(inputs.eventGuests * (inputs.signupRate / 100));
  const totalNewMembers = Math.round(eventSignups * 2.4);
  const firstExperiments = Math.round(
    totalNewMembers * (inputs.experimentRate / 100)
  );
  const returningContributors = Math.round(
    totalNewMembers * (inputs.returnRate / 100)
  );
  const warmAccountChats = Math.max(
    2,
    Math.round(inputs.targetAccountsContacted * 0.4)
  );
  const scopedBenchDemos = Math.max(1, Math.round(warmAccountChats * 0.6));
  const engineeringSignals = Math.max(5, Math.round(firstExperiments * 0.4));

  return (
    <section
      id="ch-commercial"
      className="border-b border-[#171717] bg-[#E8DFCE] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171717] pb-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono-tech text-sm font-semibold text-[#D94B2B]">
              07 / THE COMMERCIAL SIDE
            </span>
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[#89867E]">
              Why Playfulness Pays Off
            </span>
          </div>
          <span className="font-mono-tech text-xs text-[#171717]">
            Hypothetical Growth Model (Zero Fabricated Machenta Results)
          </span>
        </div>

        <h2 className="max-w-5xl font-display text-4xl font-extrabold uppercase leading-[0.95] text-[#171717] sm:text-5xl lg:text-6xl [text-wrap:balance]">
          ALL THIS FUN SHOULD{' '}
          <span className="marker-highlight">ACTUALLY DO SOMETHING.</span>
        </h2>

        <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#171717]/85">
          I love weird experiments, but running hospitality operations taught me that
          atmosphere means nothing if the till does not balance. Here is how playful
          community work turns into real commercial momentum.
        </p>

        {/* 7 Commercial Mechanics */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {COMMERCIAL_PILLARS.map((item, idx) => (
            <div
              key={item.title}
              className="border border-[#171717] bg-[#FFFFFF] p-5"
            >
              <div className="font-mono-tech text-xs font-semibold text-[#D94B2B]">
                0{idx + 1}
              </div>
              <h3 className="mt-2 font-display text-2xl font-bold uppercase text-[#171717]">
                {item.title}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#171717]/80">
                {item.copy}
              </p>
            </div>
          ))}
        </div>

        {/* Clear Reality vs Hypothetical Legend */}
        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="border-2 border-[#171717] bg-[#FFFFFF] p-5">
            <div className="font-mono-tech text-xs font-semibold uppercase text-[#171717]">
              Actual Past Results (My Own Track Record)
            </div>
            <p className="mt-2 text-sm text-[#171717]/85">
              Approx. 70,000 Wattpad readers built organically, approx. 150 custom
              press-on nail sets sold on Etsy, Front of House operations at Kokoro
              Bath, and multi-site family hospitality accounts.
            </p>
          </div>
          <div className="border-2 border-[#171717] bg-[#FFFFFF] p-5">
            <div className="font-mono-tech text-xs font-semibold uppercase text-[#D94B2B]">
              Hypothetical Planning Targets (Below)
            </div>
            <p className="mt-2 text-sm text-[#171717]/85">
              Every number in the interactive model below is an editable assumption
              showing how I think about funnel math, never fake Machenta metrics.
            </p>
          </div>
        </div>

        {/* Interactive Growth Dashboard */}
        <div className="mt-6 border-2 border-[#171717] bg-[#171717] p-6 text-[#F2EBDD] sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#F2EBDD]/20 pb-4">
            <div>
              <div className="font-mono-tech text-xs uppercase text-[#D94B2B]">
                Interactive Hypothetical Targets
              </div>
              <h3 className="mt-1 font-display text-3xl font-bold uppercase">
                Test the Assumptions
              </h3>
            </div>
            <button
              type="button"
              onClick={resetInputs}
              className="inline-flex items-center gap-1.5 border border-[#F2EBDD]/40 px-3 py-1.5 font-mono-tech text-xs hover:bg-[#F2EBDD] hover:text-[#171717] cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Reset Sliders</span>
            </button>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              { key: 'eventGuests' as const, label: 'London Club Guests', min: 20, max: 120, suffix: '' },
              { key: 'signupRate' as const, label: 'Guest Sign-Up %', min: 20, max: 95, suffix: '%' },
              { key: 'experimentRate' as const, label: 'Run an Experiment %', min: 15, max: 90, suffix: '%' },
              { key: 'returnRate' as const, label: 'Come Back %', min: 15, max: 75, suffix: '%' },
              { key: 'targetAccountsContacted' as const, label: 'Accounts Contacted', min: 5, max: 35, suffix: '' },
            ].map((s) => (
              <div key={s.key} className="border border-[#F2EBDD]/25 p-4">
                <div className="font-mono-tech text-[11px] uppercase text-[#F2EBDD]/75">
                  {s.label}
                </div>
                <div className="mt-1 font-display text-3xl font-bold text-[#D94B2B] tabular-nums">
                  {inputs[s.key]}
                  {s.suffix}
                </div>
                <input
                  type="range"
                  aria-label={s.label}
                  min={s.min}
                  max={s.max}
                  value={inputs[s.key]}
                  onChange={(e) =>
                    setInputs((prev) => ({
                      ...prev,
                      [s.key]: Number(e.target.value),
                    }))
                  }
                  className="mt-3 w-full accent-[#D94B2B] cursor-pointer"
                />
              </div>
            ))}
          </div>

          <div className="mt-6 grid grid-cols-2 gap-4 border-t border-[#F2EBDD]/20 pt-6 sm:grid-cols-3 lg:grid-cols-6">
            {[
              { label: 'Hypothetical Members', val: totalNewMembers },
              { label: 'Event Sign-Ups', val: eventSignups },
              { label: 'Experiments Completed', val: firstExperiments },
              { label: 'Returning Contributors', val: returningContributors },
              { label: 'Target Account Chats', val: warmAccountChats },
              { label: 'Scoped Demos / Insights', val: `${scopedBenchDemos} / ${engineeringSignals}` },
            ].map((m) => (
              <div key={m.label} className="bg-[#F2EBDD] p-4 text-[#171717]">
                <div className="font-mono-tech text-[10px] uppercase text-[#89867E]">
                  {m.label}
                </div>
                <div className="mt-1 font-display text-3xl font-extrabold tabular-nums">
                  {m.val}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
