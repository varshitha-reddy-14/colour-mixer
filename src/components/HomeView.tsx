import { useMemo, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import {
  DRAWING_LESSONS,
  HERO_IMAGE,
  PageId,
} from '../data/colorData';
import { getColorName, getContrastText, mixPigments } from '../utils/colorMath';

interface HomeViewProps {
  onNavigate: (page: PageId) => void;
  onOpenMixerPreset: (a: string, b: string, ratio: number) => void;
  onOpenStudioWithColor: (hex: string) => void;
}

export function HomeView({
  onNavigate,
  onOpenMixerPreset,
  onOpenStudioWithColor,
}: HomeViewProps) {
  // Compact live demo right on the homepage so beginners mix within 1 second
  const [demoPair, setDemoPair] = useState<'orange' | 'green' | 'purple'>('orange');
  const [ratio, setRatio] = useState(52);

  const pairConfig = {
    orange: { a: '#D92B2B', nameA: 'Red', b: '#F6CE1B', nameB: 'Yellow' },
    green: { a: '#1E4DB7', nameA: 'Blue', b: '#F6CE1B', nameB: 'Yellow' },
    purple: { a: '#D92B2B', nameA: 'Red', b: '#1E4DB7', nameB: 'Blue' },
  }[demoPair];

  const mixedHex = useMemo(
    () => mixPigments(pairConfig.a, pairConfig.b, ratio / 100),
    [pairConfig.a, pairConfig.b, ratio]
  );

  const mixedName = useMemo(() => getColorName(mixedHex), [mixedHex]);

  return (
    <div className="space-y-20 sm:space-y-24 pb-16">
      {/* Hero Split */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 sm:pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center space-y-6">
            <p className="text-sm font-medium text-blue-700">
              Color Theory &amp; Shading Studio
            </p>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-gray-900">
              Learn color mixing and shading by doing.
            </h1>
            <p className="text-base sm:text-lg text-gray-600 leading-relaxed max-w-xl">
              ColorCraft helps beginners understand how pigments blend, why shadows have temperature, and how simple pencil strokes turn flat shapes into solid 3D art.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('mixer')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                Try the Color Mixer
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('studio')}
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-medium text-gray-900 bg-white border border-gray-300 hover:bg-gray-50 rounded-xl transition-colors whitespace-nowrap cursor-pointer"
              >
                Open Practice Studio
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full min-h-[280px] sm:min-h-[360px] rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm">
              <img
                src={HERO_IMAGE}
                alt="Hand-painted acrylic pigment swatches, colored pencils, and a smooth blue-to-red gradient wash on heavy white art paper"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Instant Interactive Mixing Teaser */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 space-y-5">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-gray-900">
                Mix like real paint
              </h2>
              <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                Slide between two primaries to see authentic pigment transitions—no muddy digital grays.
              </p>
            </div>

            <div className="inline-flex p-1 bg-gray-100 rounded-xl gap-1">
              {(
                [
                  { id: 'orange', label: 'Red + Yellow' },
                  { id: 'green', label: 'Blue + Yellow' },
                  { id: 'purple', label: 'Red + Blue' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setDemoPair(item.id);
                    setRatio(50);
                  }}
                  className={`px-3 py-1.5 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    demoPair === item.id
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-mono-tabular text-gray-600">
                <span>{pairConfig.nameA} ({100 - ratio}%)</span>
                <span>{pairConfig.nameB} ({ratio}%)</span>
              </div>
              <input
                type="range"
                aria-label="Preview mix proportion"
                min={0}
                max={100}
                value={ratio}
                onChange={(e) => setRatio(Number(e.target.value))}
                className="studio-slider"
                style={{
                  background: `linear-gradient(to right, ${pairConfig.a}, ${mixedHex}, ${pairConfig.b})`,
                }}
              />
            </div>

            <button
              type="button"
              onClick={() => onOpenMixerPreset(pairConfig.a, pairConfig.b, ratio)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 cursor-pointer"
            >
              Open full Color Mixer
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          <div className="lg:col-span-7 flex flex-col sm:flex-row items-stretch gap-4">
            <div className="flex sm:flex-col gap-3 sm:w-28 shrink-0">
              <div
                className="flex-1 h-16 sm:h-auto rounded-xl border border-black/10 p-3 flex items-end"
                style={{
                  backgroundColor: pairConfig.a,
                  color: getContrastText(pairConfig.a),
                }}
              >
                <span className="text-xs font-medium">{pairConfig.nameA}</span>
              </div>
              <div
                className="flex-1 h-16 sm:h-auto rounded-xl border border-black/10 p-3 flex items-end"
                style={{
                  backgroundColor: pairConfig.b,
                  color: getContrastText(pairConfig.b),
                }}
              >
                <span className="text-xs font-medium">{pairConfig.nameB}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onOpenStudioWithColor(mixedHex)}
              className="flex-1 min-h-[180px] sm:min-h-[220px] rounded-xl border border-black/10 p-6 flex flex-col justify-between text-left transition-transform hover:scale-[1.01] cursor-pointer"
              style={{
                backgroundColor: mixedHex,
                color: getContrastText(mixedHex),
              }}
            >
              <span className="text-xs font-medium opacity-85">
                {pairConfig.nameA} + {pairConfig.nameB}
              </span>
              <div className="space-y-1">
                <p className="font-display text-3xl font-semibold">{mixedName}</p>
                <p className="text-xs font-mono-tabular opacity-85">
                  {mixedHex} · Tap to paint with this color
                </p>
              </div>
            </button>
          </div>
        </div>
      </section>

      {/* Four Learning Pillars */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="max-w-xl space-y-2">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-gray-900">
            Everything you need to start
          </h2>
          <p className="text-base text-gray-600">
            Move at your own pace from simple primary mixes to confident light and shadow drawing.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {[
            {
              title: 'Color Library',
              meta: '8 Color Families',
              desc: 'Primary, secondary, tertiary, warm/cool, complementary, analogous, pastel, and neutral swatches.',
              action: () => onNavigate('library'),
              cta: 'Browse colors',
            },
            {
              title: 'Shading Tutorials',
              meta: '6 Live Labs',
              desc: 'Interactive demos for value scales, pencil pressure, blending, hatching, cross-hatching, and lighting.',
              action: () => onNavigate('shading'),
              cta: 'Explore shading',
            },
            {
              title: 'Drawing Lessons',
              meta: 'Beginner to Advanced',
              desc: 'Step-by-step projects with reference palettes, tips, and saved progress tracking.',
              action: () => onNavigate('lessons'),
              cta: 'View lessons',
            },
            {
              title: 'Practice Studio',
              meta: 'Digital Canvas',
              desc: 'Sketch and blend directly in your browser with guide outlines and saved favorite mixes.',
              action: () => onNavigate('studio'),
              cta: 'Start sketching',
            },
          ].map((card) => (
            <button
              key={card.title}
              type="button"
              onClick={card.action}
              className="bg-white border border-gray-200 hover:border-gray-300 rounded-2xl p-6 text-left flex flex-col justify-between gap-6 transition-colors cursor-pointer"
            >
              <div className="space-y-2">
                <p className="text-xs font-medium text-gray-500">{card.meta}</p>
                <h3 className="font-display text-xl font-semibold text-gray-900">
                  {card.title}
                </h3>
                <p className="text-sm text-gray-600 leading-relaxed">{card.desc}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700">
                {card.cta}
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Drawing Lessons Preview */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="space-y-2">
            <h2 className="font-display text-2xl sm:text-3xl font-semibold text-gray-900">
              Featured lessons
            </h2>
            <p className="text-base text-gray-600">
              Step-by-step studies designed to build confidence quickly.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('lessons')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 cursor-pointer"
          >
            See all {DRAWING_LESSONS.length} lessons
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[DRAWING_LESSONS[0], DRAWING_LESSONS[2], DRAWING_LESSONS[3]].map((lesson) => (
            <button
              key={lesson.id}
              type="button"
              onClick={() => onNavigate('lessons')}
              className="group bg-white border border-gray-200 rounded-2xl overflow-hidden text-left flex flex-col hover:border-gray-300 transition-colors cursor-pointer"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100">
                {lesson.image && (
                  <img
                    src={lesson.image}
                    alt={lesson.imageAlt ?? lesson.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                )}
              </div>
              <div className="p-5 space-y-2">
                <p className="text-xs text-gray-500">
                  {lesson.level} · {lesson.duration} · {lesson.medium}
                </p>
                <h3 className="font-display text-lg font-semibold text-gray-900 group-hover:text-blue-700 transition-colors">
                  {lesson.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}
