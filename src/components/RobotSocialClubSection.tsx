import React, { useState } from 'react';
import { MapPin, Calendar, Check, AlertTriangle, Plus, RotateCcw } from 'lucide-react';
import { EditorialImage, ASSETS } from './EditorialImage';
import { usePersistedState } from '../hooks/usePersistedState';
import {
  SOCIAL_CLUB_ZONES,
  INITIAL_RUN_OF_SHOW,
  INITIAL_WEIRD_TASKS,
  type RunOfShowItem,
} from '../data/activationData';

export const RobotSocialClubSection: React.FC = () => {
  const [selectedZoneId, setSelectedZoneId] = useState<string>(
    SOCIAL_CLUB_ZONES[2].id
  );
  const [weirdTasks, setWeirdTasks] = usePersistedState<string[]>(
    'social_weird_tasks',
    INITIAL_WEIRD_TASKS
  );
  const [newWeirdTask, setNewWeirdTask] = useState('');

  const [rsvps, setRsvps] = usePersistedState<
    { id: string; name: string; broughtProp: string }[]
  >('social_rsvps', []);
  const [rsvpName, setRsvpName] = useState('');
  const [rsvpProp, setRsvpProp] = useState('');
  const [rsvpErr, setRsvpErr] = useState('');
  const [rsvpOk, setRsvpOk] = useState(false);

  const [runOfShow, setRunOfShow] = usePersistedState<RunOfShowItem[]>(
    'social_run_of_show',
    INITIAL_RUN_OF_SHOW
  );

  const activeZone =
    SOCIAL_CLUB_ZONES.find((z) => z.id === selectedZoneId) ??
    SOCIAL_CLUB_ZONES[0];

  const handlePinTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWeirdTask.trim()) return;
    setWeirdTasks((prev) => [newWeirdTask.trim(), ...prev]);
    setNewWeirdTask('');
  };

  const handleRsvp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rsvpName.trim()) {
      setRsvpErr('Pop your name down so we can hold a seat.');
      return;
    }
    setRsvpErr('');
    setRsvps((prev) => [
      {
        id: `rsvp-${Date.now()}`,
        name: rsvpName.trim(),
        broughtProp: rsvpProp.trim() || 'Pure curiosity',
      },
      ...prev,
    ]);
    setRsvpName('');
    setRsvpProp('');
    setRsvpOk(true);
    window.setTimeout(() => setRsvpOk(false), 3000);
  };

  return (
    <section
      id="ch-social"
      className="border-b border-[#171717] bg-[#E8DFCE] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171717] pb-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono-tech text-sm font-semibold text-[#D94B2B]">
              03 / THE ROBOT SOCIAL CLUB
            </span>
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[#89867E]">
              London Edition (Proposed Event Concept)
            </span>
          </div>
          <span className="font-mono-tech text-xs text-[#171717]">
            King’s Cross, London / Experiential Blueprint
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <h2 className="font-display text-5xl font-extrabold uppercase leading-[0.92] text-[#171717] sm:text-6xl lg:text-7xl [text-wrap:balance]">
              ROBOT PEOPLE. REAL PEOPLE.{' '}
              <span className="marker-highlight">QUESTIONABLE EXPERIMENTS.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#171717]/85 sm:text-lg">
              THE ROBOT SOCIAL CLUB: LONDON EDITION. A playful, curated Thursday
              evening where engineers, makers, researchers, ops leaders, and curious
              friends gather around a live workbench instead of watching another panel.
            </p>
          </div>
          <div className="lg:col-span-5">
            <EditorialImage
              src={ASSETS.londonVenue}
              alt="Brick warehouse gallery in King's Cross London with engineers and designers around a robotics table"
              figureNumber="FIG. 03"
              caption="Proposed King’s Cross atmosphere: brick walls, plywood tables, and live experiments."
              aspectClass="aspect-[16/10]"
            />
          </div>
        </div>

        {/* Digital Event Invitation + Demo RSVP */}
        <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="border-2 border-[#171717] bg-[#171717] p-6 text-[#F2EBDD] sm:p-10 scrapbook-shadow lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#F2EBDD]/20 pb-3 font-mono-tech text-xs">
              <span className="font-semibold text-[#D94B2B]">
                YOU ARE INVITED / PROPOSED LONDON GATHERING
              </span>
              <span>ADMIT ONE CURIOUS HUMAN</span>
            </div>

            <h3 className="mt-5 font-display text-4xl font-extrabold uppercase leading-none sm:text-5xl">
              THE ROBOT SOCIAL CLUB: LONDON EDITION
            </h3>

            <div className="mt-5 grid grid-cols-1 gap-4 border-y border-[#F2EBDD]/20 py-4 font-mono-tech text-xs sm:grid-cols-2">
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 text-[#D94B2B]" />
                <div>
                  <div className="text-[#89867E]">WHERE</div>
                  <div>King’s Cross Studio Space, London</div>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Calendar className="mt-0.5 h-4 w-4 text-[#D94B2B]" />
                <div>
                  <div className="text-[#89867E]">WHEN (PROPOSED)</div>
                  <div>Thursday Evening, 18:00 to 21:00</div>
                </div>
              </div>
            </div>

            <div className="mt-6 space-y-3 text-sm leading-relaxed text-[#F2EBDD]/85">
              <p>
                No velvet ropes. No hour-long slide deck. Come pin an absurd chore on
                The Weird Task Wall, bet on The One-Shot Challenge before we shift the
                table, laugh at The Failure Wall, and chat over a decent drink.
              </p>
              <p className="font-mono-tech text-xs text-[#D94B2B]">
                Guest experience includes: Welcome desk / Experiment cards / Live
                demonstration / Make-your-own-challenge station / Small group chats /
                Creator interviews / Networking
              </p>
            </div>
          </div>

          {/* Demo RSVP */}
          <div className="border-2 border-[#171717] bg-[#FFFFFF] p-6 sm:p-8 lg:col-span-5">
            <div className="font-mono-tech text-xs uppercase text-[#D94B2B]">
              Interactive Ticket Stub
            </div>
            <h4 className="mt-1 font-display text-3xl font-bold uppercase text-[#171717]">
              Put Your Name on the Door
            </h4>
            <p className="mt-1 text-xs text-[#89867E]">
              Saved locally in your browser to preview the guest check-in flow.
            </p>

            <form onSubmit={handleRsvp} className="mt-4 space-y-3">
              <div>
                <label className="block font-mono-tech text-xs text-[#171717]">
                  Your Name
                </label>
                <input
                  type="text"
                  value={rsvpName}
                  onChange={(e) => setRsvpName(e.target.value)}
                  placeholder="e.g. Samira Patel"
                  className="mt-1 w-full border border-[#171717] bg-[#F2EBDD] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#D94B2B]"
                />
              </div>
              <div>
                <label className="block font-mono-tech text-xs text-[#171717]">
                  One odd object you would bring in your pocket
                </label>
                <input
                  type="text"
                  value={rsvpProp}
                  onChange={(e) => setRsvpProp(e.target.value)}
                  placeholder="e.g. A wooden spoon or tangled headphones"
                  className="mt-1 w-full border border-[#171717] bg-[#F2EBDD] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#D94B2B]"
                />
              </div>

              {rsvpErr && (
                <div className="flex items-center gap-1.5 font-mono-tech text-xs text-[#D94B2B]">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>{rsvpErr}</span>
                </div>
              )}
              {rsvpOk && (
                <div className="flex items-center gap-1.5 border border-[#171717] bg-[#E8DFCE] px-3 py-2 font-mono-tech text-xs">
                  <Check className="h-3.5 w-3.5 text-[#D94B2B]" />
                  <span>Ticket stub saved locally for London Edition.</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full border border-[#171717] bg-[#D94B2B] px-4 py-3 font-mono-tech text-xs font-semibold uppercase text-[#FFFFFF] hover:bg-[#171717] transition-colors cursor-pointer"
              >
                Stamp Demo Ticket
              </button>
            </form>

            {rsvps.length > 0 && (
              <div className="mt-4 border-t border-[#171717]/20 pt-3 space-y-1.5 max-h-28 overflow-y-auto">
                {rsvps.map((r) => (
                  <div
                    key={r.id}
                    className="flex justify-between bg-[#F2EBDD] px-2.5 py-1.5 text-xs"
                  >
                    <span className="font-semibold">{r.name}</span>
                    <span className="font-mono-tech text-[11px] text-[#89867E]">
                      Prop: {r.broughtProp}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Interactive Floor Plan */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="border-2 border-[#171717] bg-[#FFFFFF] p-5 lg:col-span-7">
            <div className="mb-3 flex items-center justify-between font-mono-tech text-xs">
              <span className="font-semibold uppercase text-[#171717]">
                Interactive Event Floor Plan
              </span>
              <span className="text-[#D94B2B]">Click any station to explore</span>
            </div>

            <svg
              viewBox="0 0 640 375"
              className="h-auto w-full border border-[#171717] bg-[#F2EBDD]"
              role="img"
              aria-label="Clickable floor plan for The Robot Social Club"
            >
              {SOCIAL_CLUB_ZONES.map((z) => {
                const active = z.id === activeZone.id;
                return (
                  <g
                    key={z.id}
                    onClick={() => setSelectedZoneId(z.id)}
                    className="cursor-pointer"
                  >
                    <rect
                      x={z.coords.x}
                      y={z.coords.y}
                      width={z.coords.w}
                      height={z.coords.h}
                      fill={active ? '#171717' : '#FFFFFF'}
                      stroke={active ? '#D94B2B' : '#171717'}
                      strokeWidth={active ? '3' : '1.5'}
                    />
                    <text
                      x={z.coords.x + 12}
                      y={z.coords.y + 24}
                      fontFamily="IBM Plex Mono, monospace"
                      fontSize="10"
                      fontWeight="600"
                      fill="#D94B2B"
                    >
                      {z.code}
                    </text>
                    <text
                      x={z.coords.x + 12}
                      y={z.coords.y + 44}
                      fontFamily="Barlow Condensed, sans-serif"
                      fontSize="16"
                      fontWeight="700"
                      fill={active ? '#F2EBDD' : '#171717'}
                    >
                      {z.name.length > 24 ? z.name.slice(0, 23) + '...' : z.name}
                    </text>
                    <text
                      x={z.coords.x + 12}
                      y={z.coords.y + 64}
                      fontFamily="Plus Jakarta Sans, sans-serif"
                      fontSize="10"
                      fill={active ? '#F2EBDD' : '#89867E'}
                    >
                      {z.capacity}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          <div className="border-2 border-[#171717] bg-[#FFFFFF] p-6 lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="font-mono-tech text-xs font-semibold text-[#D94B2B]">
                {activeZone.code} / {activeZone.capacity}
              </div>
              <h4 className="mt-1 font-display text-3xl font-bold uppercase text-[#171717]">
                {activeZone.name}
              </h4>
              <p className="mt-1 text-xs font-medium text-[#89867E]">
                {activeZone.subtitle}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#171717]">
                {activeZone.whatHappensHere}
              </p>

              <div className="mt-5 border-t border-[#171717]/20 pt-4">
                <div className="font-mono-tech text-[11px] uppercase text-[#89867E]">
                  On the table
                </div>
                <ul className="mt-2 grid grid-cols-2 gap-1.5 text-xs text-[#171717]">
                  {activeZone.propsOnTable.map((p) => (
                    <li key={p}>· {p}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6 border border-[#171717] bg-[#F2EBDD] p-4">
              <div className="font-mono-tech text-[11px] uppercase text-[#D94B2B]">
                Host note
              </div>
              <p className="mt-1 text-xs text-[#171717]">{activeZone.anushkaNote}</p>
            </div>
          </div>
        </div>

        {/* Interactive Weird Task Wall + Run of Show */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Pin a Card to The Weird Task Wall */}
          <div className="border-2 border-[#171717] bg-[#F2EBDD] p-6 lg:col-span-5">
            <div className="font-mono-tech text-xs uppercase text-[#D94B2B]">
              Station 02 Preview
            </div>
            <h3 className="mt-1 font-display text-3xl font-bold uppercase text-[#171717]">
              THE WEIRD TASK WALL
            </h3>
            <p className="mt-1 text-xs text-[#171717]/80">
              Pin your own physical task card to the wall below.
            </p>

            <form onSubmit={handlePinTask} className="mt-4 flex gap-2">
              <input
                type="text"
                value={newWeirdTask}
                onChange={(e) => setNewWeirdTask(e.target.value)}
                placeholder="e.g. Spread butter on cold toast without tearing it"
                className="flex-1 border border-[#171717] bg-[#FFFFFF] px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#D94B2B]"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1 border border-[#171717] bg-[#171717] px-3 py-2 font-mono-tech text-xs text-[#F2EBDD] hover:bg-[#D94B2B] cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Pin</span>
              </button>
            </form>

            <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {weirdTasks.map((task, idx) => (
                <div
                  key={`${task}-${idx}`}
                  className={`border border-[#171717] bg-[#FFFFFF] p-3 text-xs font-medium text-[#171717] ${
                    idx % 2 === 0 ? '-rotate-1' : 'rotate-1'
                  }`}
                >
                  <div className="mb-1 font-mono-tech text-[10px] text-[#D94B2B]">
                    CARD #{idx + 1}
                  </div>
                  {task}
                </div>
              ))}
            </div>
          </div>

          {/* Editable Run of Show */}
          <div className="border-2 border-[#171717] bg-[#FFFFFF] p-6 lg:col-span-7">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#171717] pb-3">
              <div>
                <div className="font-mono-tech text-xs uppercase text-[#D94B2B]">
                  Editable Evening Schedule
                </div>
                <h3 className="font-display text-3xl font-bold uppercase text-[#171717]">
                  Run of Show (18:00 to 21:00)
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setRunOfShow(INITIAL_RUN_OF_SHOW)}
                className="inline-flex items-center gap-1 border border-[#171717] px-2.5 py-1 font-mono-tech text-[11px] hover:bg-[#F2EBDD] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            </div>

            <div className="divide-y divide-[#171717]/15">
              {runOfShow.map((row) => (
                <div
                  key={row.id}
                  className="grid grid-cols-1 gap-2 py-3 sm:grid-cols-12 sm:items-center"
                >
                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      aria-label={`Time for ${row.segment}`}
                      value={row.time}
                      onChange={(e) =>
                        setRunOfShow((prev) =>
                          prev.map((item) =>
                            item.id === row.id ? { ...item, time: e.target.value } : item
                          )
                        )
                      }
                      className="w-20 border border-[#171717] bg-[#F2EBDD] px-2 py-1 font-mono-tech text-xs font-semibold text-[#D94B2B]"
                    />
                  </div>
                  <div className="sm:col-span-5">
                    <div className="font-display text-lg font-bold uppercase leading-tight text-[#171717]">
                      {row.segment}
                    </div>
                    <div className="font-mono-tech text-[10px] text-[#89867E]">
                      {row.zone}
                    </div>
                  </div>
                  <div className="sm:col-span-5">
                    <input
                      type="text"
                      aria-label={`Notes for ${row.segment}`}
                      value={row.notes}
                      onChange={(e) =>
                        setRunOfShow((prev) =>
                          prev.map((item) =>
                            item.id === row.id ? { ...item, notes: e.target.value } : item
                          )
                        )
                      }
                      className="w-full border border-[#171717]/20 px-2.5 py-1 text-xs text-[#171717]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
