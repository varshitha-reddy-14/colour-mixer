import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  DEFAULT_SAVED_COMBOS,
  PageId,
  SavedCombo,
  StudioUnderlay,
} from './data/colorData';
import { HomeView } from './components/HomeView';
import { ColorMixer } from './components/ColorMixer';
import { ColorLibrary } from './components/ColorLibrary';
import { ShadingTutorials } from './components/ShadingTutorials';
import { DrawingLessons } from './components/DrawingLessons';
import { PracticeStudio } from './components/PracticeStudio';

const STORAGE_COMBOS_KEY = 'colorcraft_saved_combos_v1';
const STORAGE_LESSONS_KEY = 'colorcraft_completed_lessons_v1';

const NAV_ITEMS: { id: PageId; label: string }[] = [
  { id: 'mixer', label: 'Mixer' },
  { id: 'library', label: 'Library' },
  { id: 'shading', label: 'Shading' },
  { id: 'lessons', label: 'Lessons' },
  { id: 'studio', label: 'Studio' },
];

function loadSavedCombos(): SavedCombo[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_COMBOS_KEY);
    if (!raw) return DEFAULT_SAVED_COMBOS;
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Fallback to starter combinations if localStorage is unavailable
  }
  return DEFAULT_SAVED_COMBOS;
}

function loadCompletedLessons(): string[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_LESSONS_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (Array.isArray(parsed)) return parsed;
  } catch {
    // Ignore storage read failure
  }
  return [];
}

export default function App() {
  const [page, setPage] = useState<PageId>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Shared mixer state so any swatch from Home/Library loads right in
  const [mixerA, setMixerA] = useState<string>('#D92B2B');
  const [mixerB, setMixerB] = useState<string>('#F6CE1B');
  const [mixerRatioB, setMixerRatioB] = useState<number>(52);

  // Shared studio state
  const [studioColor, setStudioColor] = useState<string>('#3F4652');
  const [studioUnderlay, setStudioUnderlay] = useState<StudioUnderlay>('sphere');

  // Persisted favorites & lesson progress
  const [savedCombos, setSavedCombos] = useState<SavedCombo[]>(loadSavedCombos);
  const [completedLessons, setCompletedLessons] = useState<string[]>(loadCompletedLessons);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_COMBOS_KEY, JSON.stringify(savedCombos));
    } catch {
      // Ignore storage quota issues
    }
  }, [savedCombos]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_LESSONS_KEY, JSON.stringify(completedLessons));
    } catch {
      // Ignore storage quota issues
    }
  }, [completedLessons]);

  const navigate = (nextPage: PageId) => {
    setPage(nextPage);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSaveCombo = (combo: Omit<SavedCombo, 'id' | 'createdAt'>) => {
    const entry: SavedCombo = {
      ...combo,
      id: `combo-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      createdAt: Date.now(),
    };
    setSavedCombos((prev) => [entry, ...prev]);
  };

  const handleDeleteCombo = (id: string) => {
    setSavedCombos((prev) => prev.filter((item) => item.id !== id));
  };

  const handleToggleLessonComplete = (id: string) => {
    setCompletedLessons((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const handleSendToStudio = (hex: string, underlay?: StudioUnderlay) => {
    setStudioColor(hex);
    if (underlay) setStudioUnderlay(underlay);
    navigate('studio');
  };

  const handleMixColor = (hex: string) => {
    setMixerA(hex);
    setMixerRatioB(50);
    navigate('mixer');
  };

  const handleOpenMixerPreset = (a: string, b: string, ratio: number) => {
    setMixerA(a);
    setMixerB(b);
    setMixerRatioB(ratio);
    navigate('mixer');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F9FB] text-gray-900">
      {/* Strict 3-Zone Top Bar */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <button
            type="button"
            onClick={() => navigate('home')}
            className="font-display text-xl font-semibold tracking-tight text-gray-900 whitespace-nowrap shrink-0 cursor-pointer"
          >
            ColorCraft
          </button>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            className="hidden md:flex items-center gap-7 text-sm font-medium text-gray-600"
            aria-label="Primary navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    active
                      ? 'text-gray-900 border-blue-700'
                      : 'border-transparent hover:text-gray-900 hover:border-gray-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action (desktop) + mobile menu toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => navigate('studio')}
              className="hidden sm:inline-flex items-center px-4 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Open Studio
            </button>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile navigation drawer */}
        {mobileMenuOpen && (
          <nav
            className="md:hidden bg-white border-t border-gray-200 px-4 py-3 space-y-1 shadow-sm"
            aria-label="Mobile navigation"
          >
            {NAV_ITEMS.map((item) => {
              const active = page === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  className={`w-full text-left px-3 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-50 text-blue-800'
                      : 'text-gray-700 hover:bg-gray-50'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {page === 'home' && (
          <HomeView
            onNavigate={navigate}
            onOpenMixerPreset={handleOpenMixerPreset}
            onOpenStudioWithColor={(hex) => handleSendToStudio(hex)}
          />
        )}

        {page === 'mixer' && (
          <ColorMixer
            colorA={mixerA}
            colorB={mixerB}
            ratioB={mixerRatioB}
            onChangeColorA={setMixerA}
            onChangeColorB={setMixerB}
            onChangeRatioB={setMixerRatioB}
            savedCombos={savedCombos}
            onSaveCombo={handleSaveCombo}
            onDeleteCombo={handleDeleteCombo}
            onSendToStudio={(hex) => handleSendToStudio(hex)}
          />
        )}

        {page === 'library' && (
          <ColorLibrary
            onMixColor={handleMixColor}
            onSendToStudio={(hex) => handleSendToStudio(hex)}
          />
        )}

        {page === 'shading' && (
          <ShadingTutorials
            onPracticeInStudio={(underlay) => handleSendToStudio('#3F4652', underlay)}
          />
        )}

        {page === 'lessons' && (
          <DrawingLessons
            completedIds={completedLessons}
            onToggleComplete={handleToggleLessonComplete}
            onStartPractice={(underlay, color) =>
              handleSendToStudio(color ?? '#3F4652', underlay)
            }
          />
        )}

        {page === 'studio' && (
          <PracticeStudio
            activeColor={studioColor}
            onChangeActiveColor={setStudioColor}
            underlay={studioUnderlay}
            onChangeUnderlay={setStudioUnderlay}
            savedCombos={savedCombos}
            onSaveCombo={handleSaveCombo}
            onDeleteCombo={handleDeleteCombo}
          />
        )}
      </main>

      {/* Clean Quiet Footer */}
      <footer className="border-t border-gray-200 bg-white mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-600">
            <span className="font-display font-semibold text-gray-900">ColorCraft</span>
            <span className="mx-2 text-gray-300" aria-hidden="true">·</span>
            Interactive color mixing and shading studio
          </p>
          <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-gray-600">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => navigate(item.id)}
                className="hover:text-gray-900 transition-colors cursor-pointer"
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
