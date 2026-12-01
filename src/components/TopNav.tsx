import React, { useState } from 'react';
import { CHAPTERS } from '../data/chaptersMeta';
import { RotateCcw, Menu, X } from 'lucide-react';

interface TopNavProps {
  activeChapterId: string;
  scrollProgress: number;
  onSelectChapter: (id: string) => void;
  onResetDemo: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  activeChapterId,
  scrollProgress,
  onSelectChapter,
  onResetDemo,
}) => {
  const [indexOpen, setIndexOpen] = useState(false);
  const [resetConfirmed, setResetConfirmed] = useState(false);

  const activeChapter =
    CHAPTERS.find((c) => c.id === activeChapterId) ?? CHAPTERS[0];

  const handleJump = (id: string) => {
    setIndexOpen(false);
    onSelectChapter(id);
  };

  const handleReset = () => {
    onResetDemo();
    setResetConfirmed(true);
    window.setTimeout(() => setResetConfirmed(false), 2000);
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-[#171717] bg-[#F2EBDD]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between gap-4 px-4 py-3 sm:px-8">
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-xl font-bold uppercase tracking-tight text-[#171717] whitespace-nowrap shrink-0 sm:text-2xl"
        >
          THE MACHENTA FIELD NOTES
        </a>

        <nav
          aria-label="Primary Sections"
          className="hidden lg:flex items-center gap-6 text-xs font-medium tracking-wide text-[#171717]/75"
        >
          {[
            { id: 'top', label: '00 The Game' },
            { id: 'ch-about', label: '01 About Me' },
            { id: 'ch-experiments', label: '02 Experiment Room' },
            { id: 'ch-social', label: '03 Social Club' },
            { id: 'ch-invite', label: "04 Who I'd Invite" },
          ].map((item) => {
            const isActive = activeChapterId === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleJump(item.id)}
                className={`whitespace-nowrap shrink-0 cursor-pointer border-b pb-0.5 transition-colors ${
                  isActive
                    ? 'border-[#D94B2B] text-[#D94B2B] font-semibold'
                    : 'border-transparent hover:border-[#171717] hover:text-[#171717]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => setIndexOpen((prev) => !prev)}
            className={`whitespace-nowrap shrink-0 cursor-pointer border-b pb-0.5 transition-colors ${
              ['ch-content', 'ch-community', 'ch-commercial', 'ch-30days'].includes(
                activeChapterId
              )
                ? 'border-[#D94B2B] text-[#D94B2B] font-semibold'
                : 'border-transparent hover:border-[#171717] hover:text-[#171717]'
            }`}
          >
            05 to 08 Index
          </button>
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIndexOpen((prev) => !prev)}
            aria-expanded={indexOpen}
            className="inline-flex items-center gap-2 border border-[#171717] bg-[#FFFFFF] px-3 py-1.5 font-mono-tech text-xs font-medium text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#F2EBDD] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="text-[#D94B2B] font-semibold">
              {activeChapter.number}
            </span>
            <span className="hidden sm:inline">
              / 08 · {activeChapter.shortTitle}
            </span>
            {indexOpen ? <X className="h-3.5 w-3.5" /> : <Menu className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={handleReset}
            title="Reset all local demo changes back to defaults"
            className="hidden sm:inline-flex items-center gap-1.5 border border-[#171717]/30 px-2.5 py-1.5 font-mono-tech text-[11px] text-[#171717]/80 transition-colors hover:border-[#D94B2B] hover:text-[#D94B2B] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="h-3 w-3" />
            <span>{resetConfirmed ? 'Reset Done' : 'Reset Demo'}</span>
          </button>
        </div>
      </div>

      <div className="h-[2px] w-full bg-[#171717]/10">
        <div
          className="h-full bg-[#D94B2B] transition-transform duration-150 origin-left"
          style={{
            transform: `scaleX(${Math.max(0.03, Math.min(1, scrollProgress))})`,
          }}
        />
      </div>

      {indexOpen && (
        <div className="border-t border-[#171717] bg-[#E8DFCE] shadow-md">
          <div className="mx-auto max-w-[1440px] px-4 py-5 sm:px-8">
            <div className="mb-3 flex items-center justify-between border-b border-[#171717]/20 pb-2">
              <span className="font-mono-tech text-xs uppercase tracking-wider text-[#171717]/70">
                Field Notes Notebook: Jump to any section
              </span>
              <button
                type="button"
                onClick={handleReset}
                className="sm:hidden inline-flex items-center gap-1.5 font-mono-tech text-xs text-[#D94B2B] cursor-pointer"
              >
                <RotateCcw className="h-3 w-3" />
                <span>{resetConfirmed ? 'Reset Done' : 'Reset Demo'}</span>
              </button>
            </div>
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 lg:grid-cols-9">
              {CHAPTERS.map((chap) => {
                const active = chap.id === activeChapterId;
                return (
                  <button
                    key={chap.id}
                    type="button"
                    onClick={() => handleJump(chap.id)}
                    className={`flex flex-col items-start justify-between border p-3 text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-[#D94B2B] bg-[#171717] text-[#F2EBDD]'
                        : 'border-[#171717]/25 bg-[#F2EBDD] text-[#171717] hover:border-[#171717] hover:bg-[#FFFFFF]'
                    }`}
                  >
                    <span className="font-mono-tech text-xs font-semibold text-[#D94B2B]">
                      {chap.number}
                    </span>
                    <span className="mt-2 font-display text-base font-bold uppercase leading-tight">
                      {chap.shortTitle}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
