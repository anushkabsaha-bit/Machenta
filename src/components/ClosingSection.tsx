import React, { useState } from 'react';
import { ArrowUpRight, Check, AlertTriangle, RotateCcw } from 'lucide-react';
import { usePersistedState } from '../hooks/usePersistedState';

interface ClosingSectionProps {
  onResetAll: () => void;
  onJumpTop: () => void;
}

export const ClosingSection: React.FC<ClosingSectionProps> = ({
  onResetAll,
  onJumpTop,
}) => {
  const [notes, setNotes] = usePersistedState<
    { id: string; sender: string; message: string; time: string }[]
  >('closing_notes_v2', []);
  const [sender, setSender] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sender.trim() || !message.trim()) {
      setError('Pop your name and a quick question or thought down first.');
      return;
    }
    setError('');
    setNotes((prev) => [
      {
        id: `note-${Date.now()}`,
        sender: sender.trim(),
        message: message.trim(),
        time: 'Saved locally',
      },
      ...prev,
    ]);
    setSender('');
    setMessage('');
    setSent(true);
    window.setTimeout(() => setSent(false), 3500);
  };

  return (
    <footer className="bg-[#171717] text-[#F2EBDD] py-16 lg:py-24">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-7">
            <div className="font-mono-tech text-xs uppercase tracking-widest text-[#D94B2B]">
              CLOSING NOTE / MACHENTA FIELD NOTES
            </div>

            <h2 className="mt-4 font-display text-5xl font-extrabold uppercase leading-[0.93] text-[#F2EBDD] sm:text-6xl lg:text-7xl [text-wrap:balance]">
              ANYWAY, I HAVE A FEW QUESTIONS FOR THE ROBOTICS TEAM.
            </h2>

            <div className="mt-8 max-w-xl space-y-5 text-lg leading-relaxed text-[#F2EBDD]/90 sm:text-xl">
              <p>I don’t know if a robot can make a crochet snake.</p>
              <p>But I’d quite like to find out.</p>
              <p>
                And I’d like to find the people who would want to find out with me.
              </p>
              <p className="font-semibold text-[#D94B2B]">
                That’s the kind of community I’d be excited to build around Machenta.
              </p>
            </div>

            <div className="mt-10 border-t border-[#F2EBDD]/20 pt-6">
              <div className="font-display text-3xl font-bold uppercase tracking-wide text-[#F2EBDD]">
                ANUSHKA SAHA.
              </div>
              <div className="mt-1 font-mono-tech text-xs text-[#F2EBDD]/65">
                London / Community &amp; Growth Lead Portfolio for Machenta
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onJumpTop}
                  className="border border-[#D94B2B] bg-[#D94B2B] px-5 py-3 font-mono-tech text-xs font-semibold uppercase text-[#FFFFFF] transition-colors hover:bg-[#F2EBDD] hover:text-[#171717] hover:border-[#F2EBDD] cursor-pointer"
                >
                  LET’S EXPERIMENT.
                </button>

                <a
                  href="https://anushkabsaha-bit.github.io/Conduct/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 border border-[#F2EBDD] px-5 py-3 font-mono-tech text-xs font-semibold uppercase text-[#F2EBDD] transition-colors hover:bg-[#F2EBDD] hover:text-[#171717]"
                >
                  <span>Conduct Portfolio</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>

                <button
                  type="button"
                  onClick={onResetAll}
                  className="inline-flex items-center gap-1.5 border border-[#F2EBDD]/25 px-4 py-3 font-mono-tech text-xs text-[#F2EBDD]/75 hover:border-[#D94B2B] hover:text-[#D94B2B] cursor-pointer"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Reset All Demo Data</span>
                </button>
              </div>
            </div>
          </div>

          {/* Interactive Question Scratchpad */}
          <div className="border-2 border-[#F2EBDD]/30 bg-[#F2EBDD] p-6 text-[#171717] sm:p-8 lg:col-span-5">
            <div className="font-mono-tech text-xs uppercase text-[#D94B2B]">
              Session Scratchpad
            </div>
            <h3 className="mt-2 font-display text-4xl font-extrabold uppercase leading-none">
              GOT A WEIRD TASK FOR THE BENCH?
            </h3>
            <p className="mt-3 text-xs leading-relaxed text-[#171717]/80">
              Leave a note or test prompt locally in this browser session while
              reviewing the portfolio.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              <div>
                <label className="block font-mono-tech text-xs text-[#171717]">
                  Your Name
                </label>
                <input
                  type="text"
                  value={sender}
                  onChange={(e) => setSender(e.target.value)}
                  placeholder="e.g. Someone on the robotics team"
                  className="mt-1 w-full border border-[#171717] bg-[#FFFFFF] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#D94B2B]"
                />
              </div>

              <div>
                <label className="block font-mono-tech text-xs text-[#171717]">
                  Question or Weird Task Idea
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="e.g. Try getting an arm to butter warm toast without tearing it."
                  className="mt-1 w-full border border-[#171717] bg-[#FFFFFF] px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#D94B2B]"
                />
              </div>

              {error && (
                <div className="flex items-center gap-1.5 font-mono-tech text-xs text-[#D94B2B]">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  <span>{error}</span>
                </div>
              )}

              {sent && (
                <div className="flex items-center gap-1.5 border border-[#171717] bg-[#E8DFCE] px-3 py-2 font-mono-tech text-xs text-[#171717]">
                  <Check className="h-3.5 w-3.5 text-[#D94B2B]" />
                  <span>Jotted down locally in this session.</span>
                </div>
              )}

              <button
                type="submit"
                className="w-full border border-[#171717] bg-[#D94B2B] px-5 py-3 font-mono-tech text-xs font-semibold uppercase tracking-wider text-[#FFFFFF] hover:bg-[#171717] transition-colors cursor-pointer"
              >
                Jot Down Note
              </button>
            </form>

            {notes.length > 0 && (
              <div className="mt-6 border-t border-[#171717]/20 pt-4 space-y-2 max-h-40 overflow-y-auto">
                {notes.map((n) => (
                  <div
                    key={n.id}
                    className="border border-[#171717]/25 bg-[#FFFFFF] p-3 text-xs"
                  >
                    <div className="font-mono-tech text-[10px] font-semibold text-[#D94B2B]">
                      {n.sender} · {n.time}
                    </div>
                    <p className="mt-1 text-[#171717]">{n.message}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
