import { useEffect, useState } from 'react';
import { Moon, Sun } from 'lucide-react';
import { ScreenExplorer } from './components/ScreenExplorer';
import { MenuExplorer } from './components/MenuExplorer';
import { ToolbarExplorer } from './components/ToolbarExplorer';
import { SandboxAndQuiz } from './components/SandboxAndQuiz';
import {
  CM2_QUIZ,
  MENU_SECTIONS,
  SCREEN_ZONES,
  TOOLBAR_ITEMS,
} from './data/googleDocsContent';

type ActiveSection = 'screen' | 'menus' | 'toolbar' | 'practice';
type ThemeMode = 'light' | 'dark';

interface ProgressState {
  completedZones: string[];
  exploredMenus: string[];
  exploredTools: string[];
  missionsDoneCount: number;
  quizBestScore: number | null;
}

const STORAGE_KEY = 'atelier_google_docs_cm2_v1';
const THEME_KEY = 'atelier_google_docs_theme_v1';

const DEFAULT_PROGRESS: ProgressState = {
  completedZones: ['titre'],
  exploredMenus: ['fichier'],
  exploredTools: ['tb-bold'],
  missionsDoneCount: 0,
  quizBestScore: null,
};

export default function App() {
  const [activeSection, setActiveSection] = useState<ActiveSection>('screen');
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = localStorage.getItem(THEME_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'light';
  });

  const [progress, setProgress] = useState<ProgressState>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        return { ...DEFAULT_PROGRESS, ...JSON.parse(raw) };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_PROGRESS;
  });

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage errors
    }
  }, [progress]);

  const toggleZoneComplete = (zoneId: string) => {
    setProgress((prev) => {
      const exists = prev.completedZones.includes(zoneId);
      const nextZones = exists
        ? prev.completedZones.filter((id) => id !== zoneId)
        : [...prev.completedZones, zoneId];
      return { ...prev, completedZones: nextZones };
    });
  };

  const markMenuExplored = (menuId: string) => {
    setProgress((prev) => {
      if (prev.exploredMenus.includes(menuId)) return prev;
      return { ...prev, exploredMenus: [...prev.exploredMenus, menuId] };
    });
  };

  const markToolExplored = (toolId: string) => {
    setProgress((prev) => {
      if (prev.exploredTools.includes(toolId)) return prev;
      return { ...prev, exploredTools: [...prev.exploredTools, toolId] };
    });
  };

  const updateMissionsCount = (count: number) => {
    setProgress((prev) => ({
      ...prev,
      missionsDoneCount: Math.max(prev.missionsDoneCount, count),
    }));
  };

  const saveQuizScore = (score: number) => {
    setProgress((prev) => ({
      ...prev,
      quizBestScore:
        prev.quizBestScore === null ? score : Math.max(prev.quizBestScore, score),
    }));
  };

  const resetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const navItems: { id: ActiveSection; step: string; label: string }[] = [
    { id: 'screen', step: '01', label: "L'écran" },
    { id: 'menus', step: '02', label: 'Les menus' },
    { id: 'toolbar', step: '03', label: "Barre d'outils" },
    { id: 'practice', step: '04', label: 'Atelier & Quiz' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors">
      {/* Top Bar: 3-zone contract */}
      <header className="sticky top-0 z-30 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line Wordmark */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              setActiveSection('screen');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100 whitespace-nowrap shrink-0"
          >
            Atelier Google Docs
          </a>

          {/* Zone 2: 4 single-line nav links */}
          <nav
            aria-label="Navigation principale"
            className="hidden md:flex items-center gap-6 text-sm font-medium"
          >
            {navItems.map((item) => {
              const active = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveSection(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    active
                      ? 'text-[#1A73E8] dark:text-blue-400 border-[#1A73E8] dark:border-blue-400'
                      : 'text-slate-600 dark:text-slate-300 border-transparent hover:text-slate-900 dark:hover:text-white hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={() => setActiveSection('practice')}
              className="px-4 py-1.5 text-xs md:text-sm font-semibold text-white bg-[#1A73E8] hover:bg-[#1557B0] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Défi CM2
            </button>
          </div>
        </div>

        {/* Compact Mobile Nav Row */}
        <nav
          aria-label="Navigation mobile"
          className="md:hidden border-t border-slate-100 dark:border-slate-800 px-3 py-1.5 flex items-center justify-between gap-1 overflow-x-auto"
        >
          {navItems.map((item) => {
            const active = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveSection(item.id)}
                className={`px-3 py-1 text-xs font-medium rounded-md whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-blue-50 dark:bg-blue-950 text-[#1A73E8] dark:text-blue-300'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Main Content */}
      <main id="top" className="flex-1 max-w-[1240px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-5 md:py-6 space-y-5">
        {/* Digest Workspace Strip: Compact Title + Theme Switcher + Progress */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-4 border-b border-slate-200 dark:border-slate-800">
          <div className="space-y-0.5">
            <h1 className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance">
              Guide Google Docs pour les CM2
            </h1>
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 dark:text-slate-400 tabular-nums">
              <span>Cycle 3</span>
              <span aria-hidden="true">·</span>
              <span>Écran {progress.completedZones.length}/{SCREEN_ZONES.length}</span>
              <span aria-hidden="true">·</span>
              <span>Menus {progress.exploredMenus.length}/{MENU_SECTIONS.length}</span>
              <span aria-hidden="true">·</span>
              <span>Outils {progress.exploredTools.length}/{TOOLBAR_ITEMS.length}</span>
              <span aria-hidden="true">·</span>
              <span>
                Quiz {progress.quizBestScore !== null ? `${progress.quizBestScore}/${CM2_QUIZ.length}` : 'à faire'}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 self-start md:self-auto">
            {/* Compact Step Pill-free Switcher */}
            <div
              role="group"
              aria-label="Choisir l'étape"
              className="hidden sm:inline-flex items-center gap-1 p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
            >
              {navItems.map((item) => {
                const active = activeSection === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveSection(item.id)}
                    className={`px-2.5 py-1 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#1A73E8] text-white'
                        : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="font-mono mr-1 opacity-75">{item.step}</span>
                    {item.label}
                  </button>
                );
              })}
            </div>

            {/* Light / Dark Theme Toggle */}
            <div
              role="group"
              aria-label="Choix du thème d'affichage"
              className="inline-flex items-center gap-1 p-1 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shrink-0"
            >
              <button
                type="button"
                onClick={() => setTheme('light')}
                aria-pressed={theme === 'light'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  theme === 'light'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Sun className="w-3.5 h-3.5" />
                <span>Clair</span>
              </button>
              <button
                type="button"
                onClick={() => setTheme('dark')}
                aria-pressed={theme === 'dark'}
                className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  theme === 'dark'
                    ? 'bg-[#1A73E8] text-white'
                    : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                }`}
              >
                <Moon className="w-3.5 h-3.5" />
                <span>Sombre</span>
              </button>
            </div>
          </div>
        </div>

        {/* Active Learning Stage */}
        {activeSection === 'screen' && (
          <ScreenExplorer
            completedZones={progress.completedZones}
            onToggleComplete={toggleZoneComplete}
            onGoToMenus={() => setActiveSection('menus')}
          />
        )}

        {activeSection === 'menus' && (
          <MenuExplorer
            exploredMenus={progress.exploredMenus}
            onMarkMenuExplored={markMenuExplored}
            onGoToToolbar={() => setActiveSection('toolbar')}
          />
        )}

        {activeSection === 'toolbar' && (
          <ToolbarExplorer
            exploredTools={progress.exploredTools}
            onMarkToolExplored={markToolExplored}
            onGoToPractice={() => setActiveSection('practice')}
          />
        )}

        {activeSection === 'practice' && (
          <SandboxAndQuiz
            quizBestScore={progress.quizBestScore}
            onSaveQuizScore={saveQuizScore}
            missionsDoneCount={progress.missionsDoneCount}
            onUpdateMissionsCount={updateMissionsCount}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 mt-8">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <p>
            Atelier Google Docs CM2 · Support pédagogique Cycle 3 pour les écoles primaires en France.
          </p>
          <button
            type="button"
            onClick={resetProgress}
            className="text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white underline underline-offset-4 cursor-pointer"
          >
            Réinitialiser la progression
          </button>
        </div>
      </footer>
    </div>
  );
}
