import React, { useState } from 'react';
import { ArrowUp, MessageSquare, Check, AlertTriangle } from 'lucide-react';
import {
  RECOGNITION_TITLES,
  INITIAL_COMMUNITY_THREADS,
  type CommunityThread,
} from '../data/editorialAndCommunityData';
import { usePersistedState } from '../hooks/usePersistedState';

const PARTICIPATION_REASONS = [
  'Weekly challenges',
  'Experiment submissions',
  'Builder profiles',
  'Discussion threads',
  'Tutorials',
  'Community meetups',
  'Member-created content',
];

export const CommunitySection: React.FC = () => {
  const [spaceFilter, setSpaceFilter] = useState<string>('All');
  const [threads, setThreads] = usePersistedState<CommunityThread[]>(
    'community_threads_v2',
    INITIAL_COMMUNITY_THREADS
  );
  const [votedIds, setVotedIds] = usePersistedState<string[]>(
    'community_voted_v2',
    []
  );
  const [replyDrafts, setReplyDrafts] = useState<Record<string, string>>({});

  const [newSpace, setNewSpace] = useState('Weekly Challenges');
  const [newAuthor, setNewAuthor] = useState('');
  const [newTitle, setNewTitle] = useState('');
  const [newBody, setNewBody] = useState('');
  const [err, setErr] = useState('');
  const [ok, setOk] = useState(false);

  const visibleThreads =
    spaceFilter === 'All'
      ? threads
      : threads.filter((t) => t.space === spaceFilter);

  const toggleVote = (id: string) => {
    const voted = votedIds.includes(id);
    setVotedIds((prev) =>
      voted ? prev.filter((x) => x !== id) : [...prev, id]
    );
    setThreads((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, votes: t.votes + (voted ? -1 : 1) } : t
      )
    );
  };

  const addReply = (threadId: string) => {
    const txt = (replyDrafts[threadId] ?? '').trim();
    if (!txt) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              replies: [
                ...t.replies,
                {
                  id: `rep-${Date.now()}`,
                  author: 'Visitor (Demo Reply)',
                  role: 'THE CURIOUS ONE',
                  text: txt,
                  time: 'Just now',
                },
              ],
            }
          : t
      )
    );
    setReplyDrafts((prev) => ({ ...prev, [threadId]: '' }));
  };

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAuthor.trim() || !newTitle.trim() || !newBody.trim()) {
      setErr('Add your name, a headline, and what you want to share.');
      return;
    }
    setErr('');
    const post: CommunityThread = {
      id: `ct-${Date.now()}`,
      space: newSpace,
      authorName: `${newAuthor.trim()} (Demo Post)`,
      authorTitle: 'THE EXPERIMENTER',
      title: newTitle.trim(),
      body: newBody.trim(),
      timestamp: 'Just now · Local Demo Session',
      votes: 1,
      replies: [],
    };
    setThreads((prev) => [post, ...prev]);
    setNewAuthor('');
    setNewTitle('');
    setNewBody('');
    setSpaceFilter('All');
    setOk(true);
    window.setTimeout(() => setOk(false), 3000);
  };

  return (
    <section
      id="ch-community"
      className="border-b border-[#171717] bg-[#F2EBDD] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4 border-b border-[#171717] pb-4">
          <div className="flex items-baseline gap-3">
            <span className="font-mono-tech text-sm font-semibold text-[#D94B2B]">
              06 / THE COMMUNITY
            </span>
            <span className="font-mono-tech text-xs uppercase tracking-wider text-[#89867E]">
              More Than Opening a Discord Server
            </span>
          </div>
          <span className="font-mono-tech text-xs text-[#171717]">
            Simulated Community Space (No Existing Platform Implied)
          </span>
        </div>

        <h2 className="max-w-5xl font-display text-4xl font-extrabold uppercase leading-[0.95] text-[#171717] sm:text-5xl lg:text-6xl [text-wrap:balance]">
          PEOPLE DON’T STAY BECAUSE YOU ASKED THEM TO JOIN. THEY STAY BECAUSE THEY{' '}
          <span className="marker-highlight">HAVE SOMETHING TO DO.</span>
        </h2>

        {/* 7 Reasons to Return */}
        <div className="mt-8 grid grid-cols-2 border-l border-t border-[#171717] sm:grid-cols-4 lg:grid-cols-7">
          {PARTICIPATION_REASONS.map((item, idx) => (
            <div
              key={item}
              className="border-r border-b border-[#171717] bg-[#FFFFFF] p-4"
            >
              <div className="font-mono-tech text-[11px] font-semibold text-[#D94B2B]">
                0{idx + 1}
              </div>
              <div className="mt-2 font-display text-xl font-bold uppercase leading-tight text-[#171717]">
                {item}
              </div>
            </div>
          ))}
        </div>

        {/* Community Recognition System */}
        <div className="mt-12 border-2 border-[#171717] bg-[#171717] p-6 text-[#F2EBDD] sm:p-8">
          <div className="mb-6">
            <div className="font-mono-tech text-xs uppercase text-[#D94B2B]">
              Community Recognition System
            </div>
            <h3 className="mt-1 font-display text-3xl font-bold uppercase sm:text-4xl">
              Five Titles People Earn By Doing Interesting Things
            </h3>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {RECOGNITION_TITLES.map((rec) => (
              <div
                key={rec.id}
                className="border border-[#F2EBDD]/25 bg-[#F2EBDD]/5 p-4 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-tech text-xs font-semibold text-[#D94B2B]">
                    {rec.badge}
                  </span>
                  <h4 className="mt-2 font-display text-2xl font-bold uppercase text-[#F2EBDD]">
                    {rec.title}
                  </h4>
                  <p className="mt-2 text-xs leading-relaxed text-[#F2EBDD]/85">
                    {rec.howYouEarnIt}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#F2EBDD]/15 pt-2 text-[11px] italic text-[#F2EBDD]/65">
                  {rec.whyItMatters}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Simulated Community Threads */}
        <div className="mt-10 border-2 border-[#171717] bg-[#FFFFFF]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#171717] bg-[#E8DFCE] px-6 py-4">
            <div>
              <div className="font-mono-tech text-xs uppercase text-[#D94B2B]">
                Demo Community Board
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-[#171717]">
                Test Submitting a Challenge or Question
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                'All',
                'Weekly Challenges',
                'Experiment Submissions',
                'Discussion Threads',
                'Tutorials & Meetups',
              ].map((sp) => (
                <button
                  key={sp}
                  type="button"
                  onClick={() => setSpaceFilter(sp)}
                  className={`border border-[#171717] px-3 py-1 font-mono-tech text-[11px] cursor-pointer ${
                    spaceFilter === sp
                      ? 'bg-[#171717] text-[#F2EBDD]'
                      : 'bg-[#FFFFFF] text-[#171717]'
                  }`}
                >
                  {sp}
                </button>
              ))}
            </div>
          </div>

          <div className="p-6 space-y-6">
            <form
              onSubmit={handleSubmitPost}
              className="border border-[#171717] bg-[#F2EBDD] p-4 space-y-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-xs font-semibold uppercase text-[#D94B2B]">
                  + Start a Thread or Submit an Experiment
                </span>
                <select
                  aria-label="Choose community category"
                  value={newSpace}
                  onChange={(e) => setNewSpace(e.target.value)}
                  className="border border-[#171717] bg-[#FFFFFF] px-2.5 py-1 font-mono-tech text-xs"
                >
                  <option value="Weekly Challenges">Weekly Challenges</option>
                  <option value="Experiment Submissions">Experiment Submissions</option>
                  <option value="Discussion Threads">Discussion Threads</option>
                  <option value="Tutorials & Meetups">Tutorials &amp; Meetups</option>
                </select>
              </div>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                <input
                  type="text"
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                  placeholder="Your name"
                  className="border border-[#171717] bg-[#FFFFFF] px-3 py-1.5 text-xs"
                />
                <input
                  type="text"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  placeholder="Thread title or challenge idea"
                  className="border border-[#171717] bg-[#FFFFFF] px-3 py-1.5 text-xs sm:col-span-2"
                />
              </div>
              <textarea
                rows={2}
                value={newBody}
                onChange={(e) => setNewBody(e.target.value)}
                placeholder="What happened on your table, or what would you like the team to test?"
                className="w-full border border-[#171717] bg-[#FFFFFF] px-3 py-1.5 text-xs"
              />
              {err && (
                <div className="flex items-center gap-1.5 font-mono-tech text-xs text-[#D94B2B]">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>{err}</span>
                </div>
              )}
              {ok && (
                <div className="flex items-center gap-1.5 font-mono-tech text-xs">
                  <Check className="h-3.5 w-3.5 text-[#D94B2B]" />
                  <span>Added locally to the board.</span>
                </div>
              )}
              <button
                type="submit"
                className="border border-[#171717] bg-[#171717] px-4 py-2 font-mono-tech text-xs font-semibold uppercase text-[#F2EBDD] hover:bg-[#D94B2B] hover:border-[#D94B2B] cursor-pointer"
              >
                Post to Demo Board
              </button>
            </form>

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
              {visibleThreads.map((th) => {
                const voted = votedIds.includes(th.id);
                return (
                  <article
                    key={th.id}
                    className="border border-[#171717] bg-[#FFFFFF] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3">
                        <div>
                          <div className="font-mono-tech text-[11px] text-[#89867E]">
                            <span className="font-semibold text-[#D94B2B]">
                              {th.space}
                            </span>{' '}
                            · {th.timestamp}
                          </div>
                          <h4 className="mt-1 font-display text-2xl font-bold uppercase text-[#171717]">
                            {th.title}
                          </h4>
                          <div className="font-mono-tech text-[11px] text-[#171717]/75">
                            {th.authorName} · {th.authorTitle}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => toggleVote(th.id)}
                          className={`flex flex-col items-center border px-2.5 py-1 font-mono-tech text-xs cursor-pointer ${
                            voted
                              ? 'border-[#D94B2B] bg-[#D94B2B] text-[#FFFFFF]'
                              : 'border-[#171717] bg-[#F2EBDD] text-[#171717]'
                          }`}
                        >
                          <ArrowUp className="h-3.5 w-3.5" />
                          <span className="font-semibold">{th.votes}</span>
                        </button>
                      </div>

                      <p className="mt-3 text-sm leading-relaxed text-[#171717]/90">
                        {th.body}
                      </p>

                      {th.replies.length > 0 && (
                        <div className="mt-3 space-y-2 border-t border-[#171717]/15 pt-3">
                          {th.replies.map((r) => (
                            <div key={r.id} className="bg-[#F2EBDD] p-3 text-xs">
                              <div className="font-mono-tech text-[10px] font-semibold text-[#D94B2B]">
                                {r.author} · {r.role} · {r.time}
                              </div>
                              <p className="mt-1">{r.text}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    <div className="mt-4 flex gap-2 pt-2">
                      <input
                        type="text"
                        value={replyDrafts[th.id] ?? ''}
                        onChange={(e) =>
                          setReplyDrafts((prev) => ({
                            ...prev,
                            [th.id]: e.target.value,
                          }))
                        }
                        placeholder="Add a quick reply..."
                        className="flex-1 border border-[#171717]/40 bg-[#F2EBDD]/40 px-2.5 py-1.5 text-xs"
                      />
                      <button
                        type="button"
                        onClick={() => addReply(th.id)}
                        className="inline-flex items-center gap-1 border border-[#171717] bg-[#F2EBDD] px-3 py-1.5 font-mono-tech text-xs hover:bg-[#171717] hover:text-[#F2EBDD] cursor-pointer"
                      >
                        <MessageSquare className="h-3 w-3" />
                        <span>Reply</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
