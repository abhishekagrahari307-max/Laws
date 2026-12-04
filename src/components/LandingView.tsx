import React from 'react';
import { DraftTemplateId, AppView, LanguageMode, StatuteId, UserMode, CitizenHubTab } from '../types/legal';
import { AdSlot } from './AdSlot';
import { HomeHero } from './home/HomeHero';
import { HomeConstitution, HomeDashboard, HomeLawCategories } from './home/HomeKnowledge';
import { HomeJudiciary, HomeLearn, HomeServices, HomeTrust, HomeVidhiAi, HomeVidhiDraft } from './home/HomeServices';

interface LandingViewProps {
  lang: LanguageMode;
  userMode?: UserMode;
  onNavigate: (view: AppView, statute?: StatuteId | 'all', draftTemplate?: DraftTemplateId, section?: CitizenHubTab) => void;
  onOpenSearch: (query?: string) => void;
  studiedIds: string[];
  masteredFlashcards: string[];
  bookmarksCount?: number;
}

/**
 * VidhiSanhita 3.0 homepage — 10 sections:
 * 01 Hero · 02 Live dashboard · 03 Constitution · 04 Law categories · 05 VidhiAI ·
 * 06 VidhiDraft · 07 Judiciary · 08 Government services · 09 Learn & practise · 10 Sources & trust.
 */
export const LandingView: React.FC<LandingViewProps> = ({
  lang,
  userMode = 'student',
  onNavigate,
  onOpenSearch,
  studiedIds,
  masteredFlashcards,
  bookmarksCount = 0,
}) => (
  <div className="space-y-10 sm:space-y-16 pb-10 max-w-full">
    <HomeHero lang={lang} onNavigate={onNavigate} onOpenSearch={onOpenSearch} studiedCount={studiedIds.length} masteredCount={masteredFlashcards.length} />
    <HomeDashboard
      lang={lang}
      userMode={userMode}
      onNavigate={onNavigate}
      onOpenSearch={onOpenSearch}
      studiedCount={studiedIds.length}
      masteredCount={masteredFlashcards.length}
      bookmarksCount={bookmarksCount}
    />
    <HomeConstitution lang={lang} onNavigate={onNavigate} />
    <HomeLawCategories lang={lang} onNavigate={onNavigate} />
    <AdSlot placement="home" lang={lang} />
    <HomeVidhiAi lang={lang} onNavigate={onNavigate} />
    <HomeVidhiDraft lang={lang} onNavigate={onNavigate} />
    <HomeJudiciary lang={lang} onNavigate={onNavigate} />
    <HomeServices lang={lang} onNavigate={onNavigate} />
    <AdSlot placement="home" lang={lang} />
    <HomeLearn lang={lang} onNavigate={onNavigate} />
    <HomeTrust lang={lang} />
  </div>
);
