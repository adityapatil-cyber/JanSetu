/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { CivicToolbar } from './components/CivicToolbar';
import { UI_TRANSLATIONS } from './data/i18n';
import { ALL_RECORDS } from './data/records';
import {
  CivicRecord,
  LanguageCode,
  PageRoute,
  RecordKind,
  SectorCategory,
} from './types/jansetu';
import { audioController, VoiceEngineMode } from './utils/audio';
import {
  buildSpeechScript,
  getPathForRoute,
  parseRouteFromPath,
} from './utils/schemeLogic';
import { OverviewPage } from './pages/OverviewPage';
import { FinderPage } from './pages/FinderPage';
import { DirectoryPage } from './pages/DirectoryPage';
import { CompliancesPage } from './pages/CompliancesPage';
import { DetailPage } from './pages/DetailPage';
import { StatesPage } from './pages/StatesPage';
import { BookmarksPage } from './pages/BookmarksPage';
import { SyncPage } from './pages/SyncPage';
import { AdvisorPage } from './pages/AdvisorPage';

function loadStoredJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

const ROUTE_TITLES: Record<PageRoute, string> = {
  overview: 'JanSetu — Indian Citizen Schemes, Policies & Compliances',
  finder: 'Scheme Finder & Benefit Calculator · JanSetu',
  directory: 'Verified Schemes Directory · JanSetu',
  compliances: 'Tax, GST & Statutory Compliances · JanSetu',
  states: 'All 36 States & Union Territories · JanSetu',
  bookmarks: 'My Document Wallet & Saved Plans · JanSetu',
  sync: 'Analytics & Live .gov.in Portal Sync · JanSetu',
  advisor: 'JanSetu AI Civic Advisor',
  detail: 'Scheme & Compliance Guide · JanSetu',
};

export default function App() {
  const initialRoute =
    typeof window !== 'undefined'
      ? parseRouteFromPath(window.location.pathname)
      : { page: 'overview' as PageRoute };

  const [activePage, setActivePage] = useState<PageRoute>(initialRoute.page);
  const [detailId, setDetailId] = useState<string>(initialRoute.detailId ?? 'pm-kisan');
  const [returnPage, setReturnPage] = useState<PageRoute>('directory');

  const [language, setLanguage] = useState<LanguageCode>(() =>
    loadStoredJson<LanguageCode>('jansetu.lang', 'en')
  );
  const [selectedState, setSelectedState] = useState<string>(() =>
    loadStoredJson<string>('jansetu.state', 'ALL')
  );
  const [voiceMode, setVoiceMode] = useState<VoiceEngineMode>(() =>
    loadStoredJson<VoiceEngineMode>('jansetu.voiceMode', 'browser')
  );
  const [easyMode, setEasyMode] = useState<boolean>(() =>
    loadStoredJson<boolean>('jansetu.easyMode', false)
  );
  const [bookmarks, setBookmarks] = useState<string[]>(() =>
    loadStoredJson<string[]>('jansetu.bookmarks', [])
  );
  const [checklistState, setChecklistState] = useState<Record<string, string[]>>(() =>
    loadStoredJson<Record<string, string[]>>('jansetu.checklists', {})
  );
  const [ownedDocs, setOwnedDocs] = useState<string[]>(() =>
    loadStoredJson<string[]>('jansetu.docs', ['aadhaar', 'bank'])
  );

  // Directory filters
  const [searchQuery, setSearchQuery] = useState('');
  const [kindFilter, setKindFilter] = useState<'all' | RecordKind>('all');
  const [sectorFilter, setSectorFilter] = useState<'all' | SectorCategory>('all');
  const [onlySelectedState, setOnlySelectedState] = useState(false);

  // Audio playback UI state
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [speakingTitle, setSpeakingTitle] = useState<string | null>(null);
  const [audioNotice, setAudioNotice] = useState<string | null>(null);

  // AI Advisor deep-link prompt
  const [advisorPrompt, setAdvisorPrompt] = useState<string>('');

  useEffect(() => {
    localStorage.setItem('jansetu.lang', JSON.stringify(language));
  }, [language]);

  useEffect(() => {
    localStorage.setItem('jansetu.state', JSON.stringify(selectedState));
  }, [selectedState]);

  useEffect(() => {
    localStorage.setItem('jansetu.voiceMode', JSON.stringify(voiceMode));
  }, [voiceMode]);

  useEffect(() => {
    localStorage.setItem('jansetu.easyMode', JSON.stringify(easyMode));
  }, [easyMode]);

  useEffect(() => {
    localStorage.setItem('jansetu.bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem('jansetu.checklists', JSON.stringify(checklistState));
  }, [checklistState]);

  useEffect(() => {
    localStorage.setItem('jansetu.docs', JSON.stringify(ownedDocs));
  }, [ownedDocs]);

  useEffect(() => {
    const onPopState = () => {
      const parsed = parseRouteFromPath(window.location.pathname);
      setActivePage(parsed.page);
      if (parsed.detailId) setDetailId(parsed.detailId);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const activeDetailRecord =
    ALL_RECORDS.find((r) => r.id === detailId) ?? ALL_RECORDS[0];

  useEffect(() => {
    if (activePage === 'detail' && activeDetailRecord) {
      document.title = `${activeDetailRecord.title} · JanSetu`;
    } else {
      document.title = ROUTE_TITLES[activePage];
    }
  }, [activePage, activeDetailRecord]);

  const labels = UI_TRANSLATIONS[language];

  const handleStopAudio = () => {
    audioController.stop();
    setSpeakingId(null);
    setSpeakingTitle(null);
  };

  const handleSpeakText = (id: string, title: string, text: string, rate = 1) => {
    if (speakingId === id) {
      handleStopAudio();
      return;
    }
    setAudioNotice(null);
    setSpeakingId(id);
    setSpeakingTitle(title);
    audioController.speak({
      text,
      language,
      mode: voiceMode,
      rate,
      onEnd: () => {
        setSpeakingId(null);
        setSpeakingTitle(null);
      },
      onFallback: (msg) => {
        setAudioNotice(msg);
      },
    });
  };

  const handleSpeakRecord = (record: CivicRecord, rate = 1) => {
    const script = buildSpeechScript(record, language);
    handleSpeakText(record.id, record.title, script, rate);
  };

  const handleToggleBookmark = (id: string) => {
    setBookmarks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleStep = (recordId: string, stepId: string) => {
    setChecklistState((prev) => {
      const current = prev[recordId] ?? [];
      const next = current.includes(stepId)
        ? current.filter((s) => s !== stepId)
        : [...current, stepId];
      return { ...prev, [recordId]: next };
    });
  };

  const handleToggleDoc = (docId: string) => {
    setOwnedDocs((prev) =>
      prev.includes(docId) ? prev.filter((d) => d !== docId) : [...prev, docId]
    );
  };

  const handleNavigate = useCallback((page: PageRoute) => {
    setActivePage(page);
    const targetPath = getPathForRoute(page);
    if (window.location.pathname !== targetPath) {
      window.history.pushState({ page }, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenDetail = useCallback(
    (id: string) => {
      if (activePage !== 'detail') {
        setReturnPage(activePage);
      }
      setDetailId(id);
      setActivePage('detail');
      const targetPath = getPathForRoute('detail', id);
      if (window.location.pathname !== targetPath) {
        window.history.pushState({ page: 'detail', detailId: id }, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [activePage]
  );

  const handleExploreSector = (sector: SectorCategory) => {
    setSectorFilter(sector);
    setKindFilter('all');
    setOnlySelectedState(false);
    handleNavigate('directory');
  };

  const handleBrowseStateSchemes = (stateCode: string) => {
    setSelectedState(stateCode);
    setOnlySelectedState(false);
    setKindFilter('all');
    handleNavigate('directory');
  };

  const handleVoiceSearchNavigate = (query: string) => {
    setSearchQuery(query);
    setKindFilter('all');
    setSectorFilter('all');
    setOnlySelectedState(false);
    handleNavigate('directory');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F5F0] text-[#0B192C]">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        labels={labels}
        bookmarkCount={bookmarks.length}
      />

      <CivicToolbar
        language={language}
        onLanguageChange={setLanguage}
        selectedState={selectedState}
        onStateChange={setSelectedState}
        voiceMode={voiceMode}
        onVoiceModeChange={setVoiceMode}
        easyMode={easyMode}
        onEasyModeChange={setEasyMode}
        speakingTitle={speakingTitle}
        onStopAudio={handleStopAudio}
        audioNotice={audioNotice}
        labels={labels}
      />

      <main className="flex-1">
        {activePage === 'overview' && (
          <OverviewPage
            labels={labels}
            language={language}
            selectedState={selectedState}
            easyMode={easyMode}
            bookmarkCount={bookmarks.length}
            speakingId={speakingId}
            onSpeakText={handleSpeakText}
            onStopAudio={handleStopAudio}
            onNavigate={handleNavigate}
            onVoiceSearchNavigate={handleVoiceSearchNavigate}
          />
        )}

        {activePage === 'finder' && (
          <FinderPage
            labels={labels}
            language={language}
            selectedState={selectedState}
            easyMode={easyMode}
            speakingId={speakingId}
            onSpeakText={handleSpeakText}
            onStopAudio={handleStopAudio}
            onOpenDetail={handleOpenDetail}
            onExploreSector={handleExploreSector}
            onExplorePersonaInDirectory={handleVoiceSearchNavigate}
          />
        )}

        {activePage === 'directory' && (
          <DirectoryPage
            labels={labels}
            language={language}
            easyMode={easyMode}
            selectedState={selectedState}
            searchQuery={searchQuery}
            onSearchChange={setSearchQuery}
            kindFilter={kindFilter}
            onKindFilterChange={setKindFilter}
            sectorFilter={sectorFilter}
            onSectorFilterChange={setSectorFilter}
            onlySelectedState={onlySelectedState}
            onOnlySelectedStateChange={setOnlySelectedState}
            bookmarks={bookmarks}
            speakingId={speakingId}
            onToggleBookmark={handleToggleBookmark}
            onSpeakRecord={handleSpeakRecord}
            onOpenDetail={handleOpenDetail}
          />
        )}

        {activePage === 'compliances' && (
          <CompliancesPage
            labels={labels}
            easyMode={easyMode}
            bookmarks={bookmarks}
            speakingId={speakingId}
            onToggleBookmark={handleToggleBookmark}
            onSpeakRecord={handleSpeakRecord}
            onOpenDetail={handleOpenDetail}
          />
        )}

        {activePage === 'detail' && activeDetailRecord && (
          <DetailPage
            record={activeDetailRecord}
            labels={labels}
            easyMode={easyMode}
            isBookmarked={bookmarks.includes(activeDetailRecord.id)}
            completedSteps={checklistState[activeDetailRecord.id] ?? []}
            isSpeaking={speakingId === activeDetailRecord.id}
            onBack={() => handleNavigate(returnPage === 'detail' ? 'directory' : returnPage)}
            onToggleBookmark={handleToggleBookmark}
            onToggleStep={handleToggleStep}
            onSpeak={handleSpeakRecord}
            onStopAudio={handleStopAudio}
            onAskAiAboutRecord={(rec) => {
              setAdvisorPrompt(
                `Explain eligibility, required documents, and step-by-step application process for ${rec.title} (${rec.officialPortalName}).`
              );
              handleNavigate('advisor');
            }}
          />
        )}

        {activePage === 'states' && (
          <StatesPage
            labels={labels}
            selectedState={selectedState}
            speakingId={speakingId}
            onSpeakText={handleSpeakText}
            onStopAudio={handleStopAudio}
            onSelectMyState={(code) => setSelectedState(code)}
            onBrowseStateSchemes={handleBrowseStateSchemes}
            onOpenDetail={handleOpenDetail}
          />
        )}

        {activePage === 'bookmarks' && (
          <BookmarksPage
            labels={labels}
            bookmarks={bookmarks}
            checklistState={checklistState}
            ownedDocs={ownedDocs}
            speakingId={speakingId}
            onToggleDoc={handleToggleDoc}
            onRemoveBookmark={handleToggleBookmark}
            onOpenDetail={handleOpenDetail}
            onSpeakRecord={handleSpeakRecord}
            onBrowseDirectory={() => handleNavigate('directory')}
          />
        )}

        {activePage === 'sync' && (
          <SyncPage labels={labels} onExploreSector={handleExploreSector} />
        )}

        {activePage === 'advisor' && (
          <AdvisorPage
            labels={labels}
            language={language}
            selectedState={selectedState}
            initialPrompt={advisorPrompt}
            onClearInitialPrompt={() => setAdvisorPrompt('')}
            speakingId={speakingId}
            onSpeakText={handleSpeakText}
            onStopAudio={handleStopAudio}
          />
        )}
      </main>

      <footer className="border-t border-stone-200 bg-white mt-auto">
        <div className="mx-auto max-w-[1320px] px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-600">
          <div>
            <span className="font-bold text-[#0B192C]">JanSetu</span> · Public Citizen Schemes, Policies & Statutory Compliances Index
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href="https://www.india.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C2410C]"
            >
              india.gov.in
            </a>
            <a
              href="https://www.myscheme.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C2410C]"
            >
              myscheme.gov.in
            </a>
            <a
              href="https://www.gst.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C2410C]"
            >
              gst.gov.in
            </a>
            <a
              href="https://www.incometax.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#C2410C]"
            >
              incometax.gov.in
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
