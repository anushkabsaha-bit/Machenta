import { useEffect, useState, useCallback } from 'react';
import { TopNav } from './components/TopNav';
import { CoverGameHero } from './components/CoverGameHero';
import { AboutStorySection } from './components/AboutStorySection';
import { ExperimentRoomSection } from './components/ExperimentRoomSection';
import { RobotSocialClubSection } from './components/RobotSocialClubSection';
import { PeopleInviteSection } from './components/PeopleInviteSection';
import { ContentStudioSection } from './components/ContentStudioSection';
import { CommunitySection } from './components/CommunitySection';
import { CommercialSideSection } from './components/CommercialSideSection';
import { First30DaysSection } from './components/First30DaysSection';
import { ClosingSection } from './components/ClosingSection';
import { CHAPTERS } from './data/chaptersMeta';
import { resetAllDemoData } from './hooks/usePersistedState';

export function App() {
  const [activeChapterId, setActiveChapterId] = useState<string>('top');
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  const handleSelectChapter = useCallback((id: string) => {
    setActiveChapterId(id);
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleResetDemo = useCallback(() => {
    resetAllDemoData();
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const doc = document.documentElement;
      const maxScroll = Math.max(1, doc.scrollHeight - window.innerHeight);
      setScrollProgress(window.scrollY / maxScroll);

      const threshold = window.scrollY + 150;
      let current = CHAPTERS[0].id;
      for (const chap of CHAPTERS) {
        const el = document.getElementById(chap.id);
        if (el && el.offsetTop <= threshold) {
          current = chap.id;
        }
      }
      setActiveChapterId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#F2EBDD] text-[#171717] selection:bg-[#D94B2B] selection:text-[#FFFFFF]">
      <TopNav
        activeChapterId={activeChapterId}
        scrollProgress={scrollProgress}
        onSelectChapter={handleSelectChapter}
        onResetDemo={handleResetDemo}
      />

      <main>
        <CoverGameHero
          onMeetPerson={() => handleSelectChapter('ch-about')}
          onJumpToSection={handleSelectChapter}
        />
        <AboutStorySection />
        <ExperimentRoomSection />
        <RobotSocialClubSection />
        <PeopleInviteSection />
        <ContentStudioSection />
        <CommunitySection />
        <CommercialSideSection />
        <First30DaysSection />
      </main>

      <ClosingSection
        onResetAll={handleResetDemo}
        onJumpTop={() => handleSelectChapter('top')}
      />
    </div>
  );
}

export default App;
