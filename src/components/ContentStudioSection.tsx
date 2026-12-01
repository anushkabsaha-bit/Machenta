import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Copy, Check, RotateCcw } from 'lucide-react';
import { EditorialImage, ASSETS } from './EditorialImage';
import {
  CONTENT_SERIES,
  INITIAL_CONTENT_CALENDAR,
  CONTENT_PREVIEWS,
  LINKEDIN_VOICE_POSTS,
  type PlatformType,
  type CalendarPost,
} from '../data/editorialAndCommunityData';
import { usePersistedState } from '../hooks/usePersistedState';

const PLATFORMS: ('All' | PlatformType)[] = [
  'All',
  'LinkedIn',
  'Instagram',
  'YouTube',
  'Community',
  'Newsletter',
];

export const ContentStudioSection: React.FC = () => {
  const [calendar, setCalendar] = usePersistedState<CalendarPost[]>(
    'content_calendar_30',
    INITIAL_CONTENT_CALENDAR
  );
  const [platformFilter, setPlatformFilter] = useState<'All' | PlatformType>('All');
  const [seriesFilter, setSeriesFilter] = useState<string>('All');
  const [selectedDay, setSelectedDay] = useState<number>(1);

  const [previewId, setPreviewId] = useState<
    'carousel' | 'storyboard' | 'event' | 'founder' | 'newsletter'
  >('carousel');
  const [slideIdx, setSlideIdx] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filteredPosts = calendar.filter((p) => {
    const platOk = platformFilter === 'All' || p.platform === platformFilter;
    const serOk = seriesFilter === 'All' || p.series === seriesFilter;
    return platOk && serOk;
  });

  const activePost =
    calendar.find((p) => p.day === selectedDay) ?? calendar[0];

  const activePreview =
    CONTENT_PREVIEWS.find((c) => c.id === previewId) ?? CONTENT_PREVIEWS[0];

  const handleCopy = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(id);
    }
  };

  const updatePostField = (
    day: number,
    field: 'hook' | 'summary' | 'cta',
    value: string
  ) => {
    setCalendar((prev) =>
      prev.map((item) => (item.day === day ? { ...item, [field]: value } : item))
    );
  };

  return (
    <section
      id="ch-content"
      className="border-b border-[#171717] bg-[#E8DFCE] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171717] pb-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono-tech text-sm font-semibold text-[#D94B2B]">
              05 / THE CONTENT STUDIO
            </span>
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[#89867E]">
              Editorial Voice, Formats &amp; Calendar
            </span>
          </div>
          <span className="font-mono-tech text-xs text-[#171717]">
            Specific, Playful, Technically Honest
          </span>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <h2 className="font-display text-4xl font-extrabold uppercase leading-[0.94] text-[#171717] sm:text-5xl lg:text-6xl [text-wrap:balance]">
              I DON’T THINK WE NEED ANOTHER POST ABOUT{' '}
              <span className="marker-highlight">HOW EXCITING THE FUTURE IS.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#171717]/85">
              People scroll past breathless AI hype in half a second. They stop for
              something weirdly specific, slightly funny, and honest enough to admit
              what broke on take one.
            </p>
          </div>
          <div className="lg:col-span-4">
            <EditorialImage
              src={ASSETS.fieldNotes}
              alt="Research notebooks, Swiss typographic guides, orange archival markers, and 35mm contact sheets"
              figureNumber="FIG. 04"
              caption="The editorial desk mood: zines, contact sheets, and zero stock photography."
              aspectClass="aspect-[4/3]"
            />
          </div>
        </div>

        {/* 6 Content Series */}
        <div className="mt-12 grid grid-cols-1 border-l border-t border-[#171717] sm:grid-cols-2 lg:grid-cols-3">
          {CONTENT_SERIES.map((ser) => {
            const active = seriesFilter === ser.name;
            return (
              <button
                key={ser.id}
                type="button"
                onClick={() =>
                  setSeriesFilter((prev) => (prev === ser.name ? 'All' : ser.name))
                }
                className={`flex flex-col justify-between border-r border-b border-[#171717] p-5 text-left transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#171717] text-[#F2EBDD]'
                    : 'bg-[#F2EBDD] text-[#171717] hover:bg-[#FFFFFF]'
                }`}
              >
                <div>
                  <div className="font-mono-tech text-xs font-semibold text-[#D94B2B]">
                    {ser.number}
                  </div>
                  <h3 className="mt-1.5 font-display text-2xl font-bold uppercase">
                    {ser.name}
                  </h3>
                  <p
                    className={`mt-1 text-xs font-semibold ${
                      active ? 'text-[#F2EBDD]' : 'text-[#171717]'
                    }`}
                  >
                    {ser.tagline}
                  </p>
                  <p
                    className={`mt-2 text-xs leading-relaxed ${
                      active ? 'text-[#F2EBDD]/75' : 'text-[#89867E]'
                    }`}
                  >
                    {ser.description}
                  </p>
                </div>
                <div className="mt-4 border-t border-current/15 pt-2 text-[11px] italic">
                  {ser.exampleHook}
                </div>
              </button>
            );
          })}
        </div>

        {/* Sample LinkedIn Posts in Anushka's Voice */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {LINKEDIN_VOICE_POSTS.map((p) => (
            <div
              key={p.id}
              className="border-2 border-[#171717] bg-[#FFFFFF] p-6 scrapbook-shadow flex flex-col justify-between"
            >
              <div>
                <div className="mb-3 flex items-center justify-between border-b border-[#171717]/20 pb-2">
                  <span className="font-mono-tech text-xs font-semibold uppercase text-[#D94B2B]">
                    Sample LinkedIn Voice / {p.label}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(p.post, p.id)}
                    className="inline-flex items-center gap-1 border border-[#171717] px-2.5 py-1 font-mono-tech text-[11px] hover:bg-[#171717] hover:text-[#F2EBDD] cursor-pointer"
                  >
                    {copiedId === p.id ? (
                      <>
                        <Check className="h-3 w-3 text-[#D94B2B]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#171717]">
                  {p.post}
                </pre>
              </div>
            </div>
          ))}
        </div>

        {/* Content Preview Studio */}
        <div className="mt-10 border-2 border-[#171717] bg-[#FFFFFF]">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#171717] bg-[#171717] px-6 py-4 text-[#F2EBDD]">
            <div>
              <div className="font-mono-tech text-xs uppercase text-[#D94B2B]">
                Content Preview Studio
              </div>
              <h3 className="font-display text-3xl font-bold uppercase">
                Five Real Draft Formats
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CONTENT_PREVIEWS.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    setPreviewId(c.id);
                    setSlideIdx(0);
                  }}
                  className={`border px-3 py-1.5 font-mono-tech text-xs cursor-pointer whitespace-nowrap ${
                    previewId === c.id
                      ? 'border-[#D94B2B] bg-[#D94B2B] text-[#FFFFFF]'
                      : 'border-[#F2EBDD]/30 text-[#F2EBDD] hover:border-[#F2EBDD]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 sm:p-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-[#171717]/20 pb-3">
              <div>
                <div className="font-mono-tech text-xs text-[#D94B2B]">
                  {activePreview.series} / {activePreview.platform}
                </div>
                <h4 className="mt-1 font-display text-3xl font-bold uppercase text-[#171717]">
                  {activePreview.title}
                </h4>
              </div>
            </div>

            {activePreview.slides && (
              <div>
                <div className="border border-[#171717] bg-[#171717] p-8 text-[#F2EBDD]">
                  <div className="font-mono-tech text-xs text-[#D94B2B]">
                    {activePreview.slides[slideIdx].slideNo} / 0
                    {activePreview.slides.length}
                  </div>
                  <h5 className="mt-3 font-display text-4xl font-bold uppercase leading-tight">
                    {activePreview.slides[slideIdx].headline}
                  </h5>
                  <p className="mt-3 max-w-xl text-base text-[#F2EBDD]/85">
                    {activePreview.slides[slideIdx].body}
                  </p>
                </div>
                <div className="mt-3 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIdx((i) =>
                        i === 0 ? activePreview.slides!.length - 1 : i - 1
                      )
                    }
                    className="inline-flex items-center gap-1 border border-[#171717] px-3 py-1.5 font-mono-tech text-xs hover:bg-[#F2EBDD] cursor-pointer"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setSlideIdx((i) => (i + 1) % activePreview.slides!.length)
                    }
                    className="inline-flex items-center gap-1 border border-[#171717] px-3 py-1.5 font-mono-tech text-xs hover:bg-[#F2EBDD] cursor-pointer"
                  >
                    <span>Next</span>
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {activePreview.shots && (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {activePreview.shots.map((shot) => (
                  <div
                    key={shot.timecode}
                    className="border border-[#171717] bg-[#F2EBDD] p-4"
                  >
                    <div className="font-mono-tech text-xs font-semibold text-[#D94B2B]">
                      {shot.timecode}
                    </div>
                    <p className="mt-2 text-xs font-medium text-[#171717]">
                      {shot.visual}
                    </p>
                    <p className="mt-2 text-xs italic text-[#171717]/80">
                      {shot.audio}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {activePreview.copyText && (
              <div className="border border-[#171717]/30 bg-[#F2EBDD] p-6">
                <pre className="whitespace-pre-wrap font-sans text-sm leading-relaxed text-[#171717]">
                  {activePreview.copyText}
                </pre>
              </div>
            )}
          </div>
        </div>

        {/* Editable & Filterable 30-Day Content Calendar */}
        <div className="mt-10 border-2 border-[#171717] bg-[#FFFFFF]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#171717] bg-[#F2EBDD] px-5 py-4">
            <div>
              <div className="font-mono-tech text-xs uppercase text-[#D94B2B]">
                30-Day Content Calendar (Filterable &amp; Editable)
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-[#171717]">
                Showing {filteredPosts.length} of 30 Posts
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {PLATFORMS.map((plat) => (
                <button
                  key={plat}
                  type="button"
                  onClick={() => setPlatformFilter(plat)}
                  className={`border border-[#171717] px-2.5 py-1 font-mono-tech text-[11px] cursor-pointer ${
                    platformFilter === plat
                      ? 'bg-[#171717] text-[#F2EBDD]'
                      : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#E8DFCE]'
                  }`}
                >
                  {plat}
                </button>
              ))}
              {seriesFilter !== 'All' && (
                <button
                  type="button"
                  onClick={() => setSeriesFilter('All')}
                  className="border border-[#D94B2B] px-2.5 py-1 font-mono-tech text-[11px] text-[#D94B2B] cursor-pointer"
                >
                  Clear Series
                </button>
              )}
              <button
                type="button"
                onClick={() => setCalendar(INITIAL_CONTENT_CALENDAR)}
                title="Reset edited calendar posts"
                className="inline-flex items-center gap-1 border border-[#171717]/40 px-2.5 py-1 font-mono-tech text-[11px] hover:border-[#D94B2B] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>Reset</span>
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            <div className="max-h-[400px] divide-y divide-[#171717]/15 overflow-y-auto border-b border-[#171717] lg:col-span-7 lg:border-r lg:border-b-0">
              {filteredPosts.map((post) => {
                const active = post.day === activePost.day;
                return (
                  <button
                    key={post.day}
                    type="button"
                    onClick={() => setSelectedDay(post.day)}
                    className={`flex w-full items-start justify-between gap-3 p-4 text-left cursor-pointer ${
                      active
                        ? 'bg-[#171717] text-[#F2EBDD]'
                        : 'bg-[#FFFFFF] text-[#171717] hover:bg-[#F2EBDD]'
                    }`}
                  >
                    <div>
                      <div className="font-mono-tech text-[11px]">
                        <span className="font-semibold text-[#D94B2B]">
                          {post.dateLabel}
                        </span>{' '}
                        · {post.platform} · {post.series}
                      </div>
                      <div className="mt-1 font-display text-xl font-bold uppercase leading-tight">
                        {post.hook}
                      </div>
                    </div>
                    <span className="font-mono-tech text-[10px] text-[#89867E] shrink-0">
                      {post.format}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Editable Post Brief */}
            <div className="bg-[#F2EBDD]/60 p-6 lg:col-span-5 space-y-4">
              <div className="font-mono-tech text-xs font-semibold text-[#D94B2B]">
                EDIT POST: {activePost.dateLabel} ({activePost.platform})
              </div>
              <div>
                <label className="block font-mono-tech text-[11px] uppercase text-[#89867E]">
                  Hook
                </label>
                <input
                  type="text"
                  value={activePost.hook}
                  onChange={(e) =>
                    updatePostField(activePost.day, 'hook', e.target.value)
                  }
                  className="mt-1 w-full border border-[#171717] bg-[#FFFFFF] px-3 py-2 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#D94B2B]"
                />
              </div>
              <div>
                <label className="block font-mono-tech text-[11px] uppercase text-[#89867E]">
                  Summary
                </label>
                <textarea
                  rows={3}
                  value={activePost.summary}
                  onChange={(e) =>
                    updatePostField(activePost.day, 'summary', e.target.value)
                  }
                  className="mt-1 w-full border border-[#171717] bg-[#FFFFFF] px-3 py-2 text-xs leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#D94B2B]"
                />
              </div>
              <div>
                <label className="block font-mono-tech text-[11px] uppercase text-[#89867E]">
                  Question / Prompt (CTA)
                </label>
                <input
                  type="text"
                  value={activePost.cta}
                  onChange={(e) =>
                    updatePostField(activePost.day, 'cta', e.target.value)
                  }
                  className="mt-1 w-full border border-[#171717] bg-[#FFFFFF] px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#D94B2B]"
                />
              </div>
              <p className="font-mono-tech text-[10px] text-[#89867E]">
                Edits save automatically in your browser.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
