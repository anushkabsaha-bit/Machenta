import React, { useState } from 'react';
import { Copy, Check, ArrowLeft, ArrowRight } from 'lucide-react';
import {
  INVITEE_PROFILES,
  MEETING_SIM_SCENARIOS,
  PIPELINE_STAGES,
  type PipelineStage,
} from '../data/partnershipsData';
import { usePersistedState } from '../hooks/usePersistedState';

export const PeopleInviteSection: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(INVITEE_PROFILES[0].id);
  const [groupFilter, setGroupFilter] = useState<string>('All');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const [stages, setStages] = usePersistedState<Record<string, PipelineStage>>(
    'invite_pipeline_stages',
    Object.fromEntries(INVITEE_PROFILES.map((p) => [p.id, p.defaultStage]))
  );

  // Meeting simulator state
  const [simId, setSimId] = useState<string>(MEETING_SIM_SCENARIOS[0].id);
  const [nodeId, setNodeId] = useState<string>(MEETING_SIM_SCENARIOS[0].startNodeId);
  const [history, setHistory] = useState<
    { speaker: string; text: string; why?: string }[]
  >([]);

  const groups = [
    'All',
    'Industrial / Commercial',
    'OEM / Ecosystem',
    'Startups & Builders',
    'Research & Universities',
    'Creators',
  ];

  const visibleProfiles =
    groupFilter === 'All'
      ? INVITEE_PROFILES
      : INVITEE_PROFILES.filter((p) => p.groupType === groupFilter);

  const activeProfile =
    INVITEE_PROFILES.find((p) => p.id === selectedId) ?? INVITEE_PROFILES[0];

  const activeSim =
    MEETING_SIM_SCENARIOS.find((s) => s.id === simId) ??
    MEETING_SIM_SCENARIOS[0];
  const activeNode =
    activeSim.nodes[nodeId] ?? activeSim.nodes[activeSim.startNodeId];

  const handleCopyInvite = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(id);
    }
  };

  const movePipelineStage = (id: string, delta: -1 | 1) => {
    const cur = stages[id] ?? 'RESEARCHED';
    const idx = PIPELINE_STAGES.indexOf(cur);
    const next = Math.max(0, Math.min(PIPELINE_STAGES.length - 1, idx + delta));
    setStages((prev) => ({ ...prev, [id]: PIPELINE_STAGES[next] }));
  };

  const selectSim = (id: string) => {
    const nextSim =
      MEETING_SIM_SCENARIOS.find((s) => s.id === id) ??
      MEETING_SIM_SCENARIOS[0];
    setSimId(id);
    setNodeId(nextSim.startNodeId);
    setHistory([]);
  };

  const pickBranch = (choice: {
    label: string;
    whyItWorks: string;
    nextNodeId: string;
  }) => {
    setHistory((prev) => [
      ...prev,
      { speaker: activeNode.speaker, text: activeNode.dialogue },
      { speaker: 'Anushka', text: choice.label, why: choice.whyItWorks },
    ]);
    setNodeId(choice.nextNodeId);
  };

  return (
    <section
      id="ch-invite"
      className="border-b border-[#171717] bg-[#F2EBDD] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171717] pb-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono-tech text-sm font-semibold text-[#D94B2B]">
              04 / THE PEOPLE I’D INVITE
            </span>
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[#89867E]">
              Curated Account &amp; Guest Research
            </span>
          </div>
          <span className="font-mono-tech text-xs text-[#171717]">
            Research Targets Only (Not Existing Machenta Partners)
          </span>
        </div>

        <h2 className="max-w-5xl font-display text-4xl font-extrabold uppercase leading-[0.95] text-[#171717] sm:text-5xl lg:text-6xl [text-wrap:balance]">
          WHO ACTUALLY MAKES THE ROOM{' '}
          <span className="marker-highlight">INTERESTING?</span>
        </h2>

        <p className="mt-4 max-w-3xl text-base leading-relaxed text-[#171717]/85">
          A great London robotics evening needs more than one demographic talking to
          itself. Here is who I would research and invite across commercial UK robotics,
          OEM partners, startups, universities, and independent creators, along with the
          exact casual note I would send them.
        </p>

        {/* Filter Bar */}
        <div className="mt-8 flex flex-wrap gap-1.5">
          {groups.map((grp) => (
            <button
              key={grp}
              type="button"
              onClick={() => setGroupFilter(grp)}
              className={`border border-[#171717] px-3 py-1.5 font-mono-tech text-xs cursor-pointer ${
                groupFilter === grp
                  ? 'bg-[#171717] text-[#F2EBDD]'
                  : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#E8DFCE]'
              }`}
            >
              {grp}
            </button>
          ))}
        </div>

        {/* Interactive Guest Invitation Picker */}
        <div className="mt-6 grid grid-cols-1 border-2 border-[#171717] bg-[#FFFFFF] lg:grid-cols-12">
          {/* Left Selector List */}
          <div className="divide-y divide-[#171717]/20 border-b border-[#171717] lg:col-span-4 lg:border-r lg:border-b-0">
            {visibleProfiles.map((p) => {
              const active = p.id === activeProfile.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setSelectedId(p.id)}
                  className={`flex w-full flex-col items-start p-4 text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#171717] text-[#F2EBDD]'
                      : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#F2EBDD]'
                  }`}
                >
                  <div className="flex w-full items-center justify-between font-mono-tech text-[10px]">
                    <span className="text-[#D94B2B] font-semibold">
                      {p.groupType}
                    </span>
                    <span className={active ? 'text-[#F2EBDD]/60' : 'text-[#89867E]'}>
                      {stages[p.id] ?? p.defaultStage}
                    </span>
                  </div>
                  <div className="mt-1 font-display text-2xl font-bold uppercase">
                    {p.name}
                  </div>
                  <div className={`text-xs ${active ? 'text-[#F2EBDD]/70' : 'text-[#89867E]'}`}>
                    {p.location}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Right Invitation & Research Dossier */}
          <div className="p-6 sm:p-8 lg:col-span-8 flex flex-col justify-between bg-[#F2EBDD]/45">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono-tech text-xs">
                <span className="font-semibold text-[#D94B2B]">
                  {activeProfile.noteTag}
                </span>
                <span className="text-[#89867E]">{activeProfile.location}</span>
              </div>
              <h3 className="mt-2 font-display text-4xl font-bold uppercase text-[#171717]">
                {activeProfile.name}
              </h3>

              {/* Personalised Conversational Invitation */}
              <div className="mt-5 border-2 border-[#171717] bg-[#FFFFFF] p-5 scrapbook-shadow">
                <div className="mb-2 flex items-center justify-between">
                  <span className="font-mono-tech text-xs font-semibold uppercase text-[#D94B2B]">
                    Personalised Invitation Note
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopyInvite(
                        activeProfile.personalisedInvite,
                        activeProfile.id
                      )
                    }
                    className="inline-flex items-center gap-1.5 border border-[#171717] bg-[#F2EBDD] px-2.5 py-1 font-mono-tech text-[11px] hover:bg-[#171717] hover:text-[#F2EBDD] cursor-pointer"
                  >
                    {copiedId === activeProfile.id ? (
                      <>
                        <Check className="h-3 w-3 text-[#D94B2B]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy Invite</span>
                      </>
                    )}
                  </button>
                </div>
                <p className="text-sm leading-relaxed text-[#171717]">
                  “{activeProfile.personalisedInvite}”
                </p>
              </div>

              {/* 6 Key Research Questions */}
              <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 text-xs">
                <div className="border border-[#171717]/25 bg-[#FFFFFF] p-4">
                  <div className="font-mono-tech uppercase text-[#89867E]">
                    Why I would research them
                  </div>
                  <p className="mt-1.5 leading-relaxed text-[#171717]">
                    {activeProfile.whyResearchThem}
                  </p>
                </div>
                <div className="border border-[#171717]/25 bg-[#FFFFFF] p-4">
                  <div className="font-mono-tech uppercase text-[#89867E]">
                    What they might find interesting
                  </div>
                  <p className="mt-1.5 leading-relaxed text-[#171717]">
                    {activeProfile.whatTheyMightFindInteresting}
                  </p>
                </div>
                <div className="border border-[#171717]/25 bg-[#FFFFFF] p-4">
                  <div className="font-mono-tech uppercase text-[#89867E]">
                    Who I would want to meet
                  </div>
                  <p className="mt-1.5 font-medium text-[#171717]">
                    {activeProfile.whoToMeet}
                  </p>
                </div>
                <div className="border border-[#171717]/25 bg-[#FFFFFF] p-4">
                  <div className="font-mono-tech uppercase text-[#D94B2B]">
                    What demonstration I would prepare
                  </div>
                  <p className="mt-1.5 text-[#171717]">
                    {activeProfile.demoToPrepare}
                  </p>
                </div>
                <div className="border border-[#171717]/25 bg-[#FFFFFF] p-4">
                  <div className="font-mono-tech uppercase text-[#D94B2B]">
                    Question I would ask
                  </div>
                  <p className="mt-1.5 italic text-[#171717]">
                    {activeProfile.questionToAsk}
                  </p>
                </div>
                <div className="border border-[#171717]/25 bg-[#FFFFFF] p-4">
                  <div className="font-mono-tech uppercase text-[#89867E]">
                    Useful next step
                  </div>
                  <p className="mt-1.5 text-[#171717]">
                    {activeProfile.usefulNextStep}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Meeting Simulator */}
        <div className="mt-10 border-2 border-[#171717] bg-[#FFFFFF]">
          <div className="border-b border-[#171717] bg-[#171717] p-6 text-[#F2EBDD]">
            <div className="font-mono-tech text-xs uppercase text-[#D94B2B]">
              Interactive Meeting Simulator (Practice Dialogue)
            </div>
            <h3 className="mt-1 font-display text-3xl font-bold uppercase sm:text-4xl">
              Step Inside a Coffee or Bench Chat
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {MEETING_SIM_SCENARIOS.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => selectSim(s.id)}
                  className={`border px-3 py-1.5 font-mono-tech text-xs cursor-pointer ${
                    s.id === activeSim.id
                      ? 'border-[#D94B2B] bg-[#D94B2B] text-[#FFFFFF]'
                      : 'border-[#F2EBDD]/30 text-[#F2EBDD] hover:border-[#F2EBDD]'
                  }`}
                >
                  {s.attendeeType}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="space-y-4 border-b border-[#171717] bg-[#E8DFCE]/55 p-6 text-xs lg:col-span-5 lg:border-r lg:border-b-0">
              <div>
                <div className="font-mono-tech uppercase text-[#D94B2B]">
                  My Opening Question
                </div>
                <p className="mt-1 text-sm italic font-medium text-[#171717]">
                  {activeSim.openingQuestion}
                </p>
              </div>
              <div>
                <div className="font-mono-tech uppercase text-[#89867E]">
                  What I Would Demonstrate
                </div>
                <p className="mt-1 text-[#171717]">{activeSim.whatIdDemonstrate}</p>
              </div>
              <div>
                <div className="font-mono-tech uppercase text-[#89867E]">
                  What I Would Listen For
                </div>
                <p className="mt-1 text-[#171717]">{activeSim.whatIdListenFor}</p>
              </div>
              <div>
                <div className="font-mono-tech uppercase text-[#D94B2B]">
                  Likely Objection
                </div>
                <p className="mt-1 italic text-[#171717]">
                  {activeSim.potentialObjections}
                </p>
              </div>
              <div>
                <div className="font-mono-tech uppercase text-[#89867E]">
                  What I Would Send Afterwards
                </div>
                <p className="mt-1 text-[#171717]">
                  {activeSim.whatIdSendAfterwards}
                </p>
              </div>
            </div>

            <div className="p-6 lg:col-span-7">
              <div className="mb-4 flex items-center justify-between border-b border-[#171717]/20 pb-2">
                <span className="font-mono-tech text-xs font-semibold uppercase text-[#171717]">
                  Branching Conversation
                </span>
                <button
                  type="button"
                  onClick={() => selectSim(activeSim.id)}
                  className="font-mono-tech text-xs text-[#D94B2B] hover:underline cursor-pointer"
                >
                  Restart Chat
                </button>
              </div>

              <div className="space-y-3">
                {history.map((h, i) => (
                  <div
                    key={i}
                    className={`border p-3 text-sm ${
                      h.speaker === 'Anushka'
                        ? 'border-[#171717] bg-[#E8DFCE]'
                        : 'border-[#171717]/25 bg-[#F2EBDD]'
                    }`}
                  >
                    <div className="font-mono-tech text-[11px] font-semibold text-[#D94B2B]">
                      {h.speaker}
                    </div>
                    <p className="mt-1">{h.text}</p>
                    {h.why && (
                      <p className="mt-1 font-mono-tech text-[11px] text-[#89867E]">
                        Why this works: {h.why}
                      </p>
                    )}
                  </div>
                ))}

                <div className="border-2 border-[#171717] bg-[#FFFFFF] p-4">
                  <div className="font-mono-tech text-[11px] font-semibold text-[#D94B2B]">
                    {activeNode.speaker}
                  </div>
                  <p className="mt-1 text-base text-[#171717]">
                    {activeNode.dialogue}
                  </p>

                  {activeNode.choices && (
                    <div className="mt-4 space-y-2">
                      {activeNode.choices.map((ch, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => pickBranch(ch)}
                          className="block w-full border border-[#171717] bg-[#F2EBDD] p-3 text-left text-xs font-medium hover:bg-[#171717] hover:text-[#F2EBDD] transition-colors cursor-pointer"
                        >
                          {ch.label}
                        </button>
                      ))}
                    </div>
                  )}

                  {activeNode.outcome && (
                    <div className="mt-4 border border-[#171717] bg-[#171717] p-4 text-[#F2EBDD]">
                      <div className="font-mono-tech text-[11px] uppercase text-[#D94B2B]">
                        Result: {activeNode.outcome.title}
                      </div>
                      <p className="mt-1 text-xs text-[#F2EBDD]/85">
                        Follow-up: {activeNode.outcome.sendAfterwards}
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Simple Persisted Invite Pipeline */}
        <div className="mt-10 border border-[#171717] bg-[#FFFFFF] p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="font-mono-tech text-xs uppercase text-[#D94B2B]">
                Outreach Pipeline Tracker (Demo State)
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-[#171717]">
                Move Proposed Guests Across Stages
              </h3>
            </div>
            <span className="font-mono-tech text-xs text-[#89867E]">
              Saved locally in browser
            </span>
          </div>

          <div className="grid grid-cols-1 gap-2.5 md:grid-cols-7">
            {PIPELINE_STAGES.map((st) => {
              const items = INVITEE_PROFILES.filter(
                (p) => (stages[p.id] ?? p.defaultStage) === st
              );
              return (
                <div
                  key={st}
                  className="border border-[#171717] bg-[#F2EBDD] p-2.5 min-h-[120px]"
                >
                  <div className="border-b border-[#171717]/20 pb-1.5 font-mono-tech text-[10px] font-semibold">
                    {st}
                  </div>
                  <div className="mt-2 space-y-1.5">
                    {items.map((p) => {
                      const idx = PIPELINE_STAGES.indexOf(st);
                      return (
                        <div
                          key={p.id}
                          className="border border-[#171717] bg-[#FFFFFF] p-2"
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedId(p.id)}
                            className="text-left font-display text-sm font-bold uppercase leading-tight hover:text-[#D94B2B] cursor-pointer"
                          >
                            {p.name}
                          </button>
                          <div className="mt-1.5 flex justify-between">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => movePipelineStage(p.id, -1)}
                              aria-label={`Move ${p.name} back`}
                              className="border border-[#171717]/30 p-0.5 disabled:opacity-30 cursor-pointer"
                            >
                              <ArrowLeft className="h-3 w-3" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === PIPELINE_STAGES.length - 1}
                              onClick={() => movePipelineStage(p.id, 1)}
                              aria-label={`Advance ${p.name}`}
                              className="border border-[#171717]/30 p-0.5 hover:bg-[#D94B2B] hover:text-[#FFFFFF] disabled:opacity-30 cursor-pointer"
                            >
                              <ArrowRight className="h-3 w-3" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
