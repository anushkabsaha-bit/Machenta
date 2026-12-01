import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { EditorialImage, ASSETS } from './EditorialImage';
import { SCRAPBOOK_TIMELINE, THREE_AUDIENCES } from '../data/aboutAndOpportunityData';

export const AboutStorySection: React.FC = () => {
  const [selectedTimelineId, setSelectedTimelineId] = useState<string>(
    SCRAPBOOK_TIMELINE[0].id
  );
  const [audienceId, setAudienceId] = useState<'engineer' | 'ops' | 'friend'>(
    'engineer'
  );

  const activeAudience =
    THREE_AUDIENCES.find((a) => a.id === audienceId) ?? THREE_AUDIENCES[0];

  return (
    <section
      id="ch-about"
      className="border-b border-[#171717] bg-[#E8DFCE] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        {/* Chapter Strip */}
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171717] pb-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono-tech text-sm font-semibold text-[#D94B2B]">
              01 / ABOUT ME
            </span>
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[#89867E]">
              Scrapbook &amp; Context
            </span>
          </div>
          <span className="font-mono-tech text-xs text-[#171717]">
            Anushka Saha / Community &amp; Growth Lead Candidate
          </span>
        </div>

        {/* Conversational Opening + Uploaded Pottery Photograph */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.95] text-[#171717] sm:text-5xl lg:text-6xl [text-wrap:balance]">
              SO, WHO IS THE PERSON ASKING ROBOTS TO MAKE{' '}
              <span className="marker-highlight">CROCHET SNAKES?</span>
            </h2>

            <div className="mt-8 space-y-5 border border-[#171717] bg-[#FFFFFF] p-6 sm:p-8 scrapbook-shadow text-base leading-relaxed text-[#171717] sm:text-lg">
              <p>
                I’m Anushka. My background is a slightly unusual combination of
                psychology, storytelling, hospitality operations and building things on
                the internet.
              </p>
              <p>
                I’ve spent time understanding people, running operations, building
                communities and experimenting with how technology can make complicated
                things easier to understand.
              </p>
              <p className="font-semibold">
                I tend to get interested in the things other people walk past. And then I
                usually end up building something around them.
              </p>
            </div>

            {/* Connecting Observation Callout */}
            <div className="mt-6 border border-[#171717] bg-[#171717] p-6 text-[#F2EBDD]">
              <div className="font-mono-tech text-xs uppercase text-[#D94B2B]">
                The thread connecting all of it
              </div>
              <p className="mt-2 text-lg font-medium leading-snug sm:text-xl">
                “I’ve noticed that the best communities have something in common. People
                don’t just consume. They participate.”
              </p>
            </div>
          </div>

          {/* Exact Uploaded Pottery Photograph in Polaroid Scrapbook Frame */}
          <div className="lg:col-span-5 lg:pt-2">
            <div className="relative mx-auto max-w-md lg:rotate-1">
              <EditorialImage
                src={ASSETS.anushkaPottery}
                alt="Anushka Saha at a pottery workshop smiling and holding a handmade clay bowl with a sculpted rose detail"
                figureNumber="FIG. 01 / ACTUAL PHOTO"
                caption="“Usually found making something, writing something or asking a question nobody thought to ask.”"
                aspectClass="aspect-[4/5]"
                imgClassName="object-cover object-[50%_38%]"
                polaroid
                priority
              />

              {/* Hand-drawn SVG arrow annotation */}
              <div className="mt-4 flex items-center gap-3 pl-4">
                <svg
                  width="36"
                  height="28"
                  viewBox="0 0 36 28"
                  fill="none"
                  aria-hidden="true"
                  className="shrink-0"
                >
                  <path
                    d="M4 24 C10 10, 22 10, 30 6 M24 3 L31 6 L27 12"
                    stroke="#D94B2B"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
                <span className="font-mono-tech text-xs text-[#171717]">
                  Pottery workshop: shaping clay by hand makes you appreciate how hard
                  robot grippers actually have it.
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Scrapbook Timeline (Not a CV!) */}
        <div className="mt-16 border-t border-[#171717] pt-12">
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <div className="font-mono-tech text-xs uppercase text-[#D94B2B]">
                Field Scrapbook
              </div>
              <h3 className="mt-1 font-display text-3xl font-bold uppercase text-[#171717] sm:text-4xl">
                Seven Things I Have Actually Done &amp; Built
              </h3>
            </div>
            <span className="font-mono-tech text-xs text-[#89867E]">
              Click any card to read the story behind it
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
            {SCRAPBOOK_TIMELINE.map((item, idx) => {
              const selected = item.id === selectedTimelineId;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setSelectedTimelineId(item.id)}
                  className={`flex flex-col justify-between border border-[#171717] p-5 text-left transition-transform cursor-pointer ${
                    idx % 2 === 0 ? 'lg:-rotate-[0.4deg]' : 'lg:rotate-[0.4deg]'
                  } ${
                    selected
                      ? 'bg-[#171717] text-[#F2EBDD] scrapbook-shadow'
                      : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#F2EBDD]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between font-mono-tech text-[11px]">
                      <span className="font-semibold text-[#D94B2B]">
                        {item.stamp}
                      </span>
                      <span className={selected ? 'text-[#F2EBDD]/60' : 'text-[#89867E]'}>
                        {item.noteTag}
                      </span>
                    </div>
                    <h4 className="mt-2 font-display text-2xl font-bold uppercase leading-tight">
                      {item.title}
                    </h4>
                  </div>

                  <div className="mt-4 border-t border-current/15 pt-2 font-mono-tech text-xs">
                    {item.shortStat}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Scrapbook Story Expanded View */}
          {(() => {
            const active =
              SCRAPBOOK_TIMELINE.find((t) => t.id === selectedTimelineId) ??
              SCRAPBOOK_TIMELINE[0];
            return (
              <div className="mt-6 border-2 border-[#171717] bg-[#FFFFFF] p-6 sm:p-8">
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
                  <div className="lg:col-span-8">
                    <div className="font-mono-tech text-xs font-semibold text-[#D94B2B]">
                      {active.stamp} · {active.shortStat}
                    </div>
                    <h4 className="mt-1 font-display text-3xl font-bold uppercase text-[#171717]">
                      {active.title}
                    </h4>
                    <p className="mt-3 text-base leading-relaxed text-[#171717]/90">
                      {active.story}
                    </p>
                  </div>

                  <div className="border border-[#171717] bg-[#F2EBDD] p-5 lg:col-span-4">
                    <div className="font-mono-tech text-[11px] uppercase text-[#D94B2B]">
                      What It Taught Me
                    </div>
                    <p className="mt-2 text-sm font-medium leading-relaxed text-[#171717]">
                      {active.whatItTaughtMe}
                    </p>
                    {active.externalUrl && (
                      <a
                        href={active.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-flex items-center gap-1.5 border border-[#171717] bg-[#171717] px-3 py-2 font-mono-tech text-xs text-[#F2EBDD] hover:bg-[#D94B2B] hover:border-[#D94B2B]"
                      >
                        <span>Open Conduct Portfolio</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Machenta Mental Model Note: Explain It Three Ways */}
        <div className="mt-14 border border-[#171717] bg-[#F2EBDD] p-6 sm:p-8">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[#171717]/20 pb-4">
            <div>
              <div className="font-mono-tech text-xs uppercase text-[#D94B2B]">
                How I Talk About Machenta (Without Sounding Like a Brochure)
              </div>
              <h3 className="mt-1 font-display text-3xl font-bold uppercase text-[#171717]">
                Explain Instant Robot Learning to Three Different People
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {THREE_AUDIENCES.map((aud) => (
                <button
                  key={aud.id}
                  type="button"
                  onClick={() => setAudienceId(aud.id)}
                  className={`border border-[#171717] px-3 py-1.5 font-mono-tech text-xs cursor-pointer ${
                    audienceId === aud.id
                      ? 'bg-[#D94B2B] text-[#FFFFFF] border-[#D94B2B]'
                      : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#E8DFCE]'
                  }`}
                >
                  {aud.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="lg:col-span-8">
              <h4 className="font-display text-3xl font-bold uppercase text-[#171717]">
                {activeAudience.headline}
              </h4>
              <p className="mt-3 text-base leading-relaxed text-[#171717]/90">
                {activeAudience.copy}
              </p>
            </div>
            <div className="border border-[#171717] bg-[#FFFFFF] p-4 lg:col-span-4">
              <div className="font-mono-tech text-[11px] uppercase text-[#D94B2B]">
                Honest Follow-Up Reaction
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#171717]">
                {activeAudience.realQuestion}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
