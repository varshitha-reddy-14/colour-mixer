import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Circle,
  Palette,
} from 'lucide-react';
import {
  DRAWING_LESSONS,
  DrawingLesson,
  StudioUnderlay,
} from '../data/colorData';

interface DrawingLessonsProps {
  completedIds: string[];
  onToggleComplete: (id: string) => void;
  onStartPractice: (underlay: StudioUnderlay, firstColor?: string) => void;
}

type LevelFilter = 'All' | 'Beginner' | 'Intermediate' | 'Advanced';

function LessonSvgArt({ theme }: { theme: 'cube' | 'sky' }) {
  if (theme === 'cube') {
    return (
      <svg viewBox="0 0 400 300" className="w-full h-full object-cover bg-[#F4F5F7]">
        {/* Table horizon */}
        <line x1="0" y1="215" x2="400" y2="215" stroke="#D1D5DB" strokeWidth="1" />
        {/* Cast shadow */}
        <polygon points="200,248 292,226 354,188 265,172" fill="#2A303C" opacity="0.24" />
        {/* Left midtone face */}
        <polygon points="118,128 200,172 200,248 118,200" fill="#9CA3AF" />
        {/* Right shadow face */}
        <polygon points="200,172 282,128 282,200 200,248" fill="#3B4250" />
        {/* Top bright lit face */}
        <polygon points="200,82 282,128 200,172 118,128" fill="#F3F4F6" stroke="#D1D5DB" strokeWidth="1" />
        {/* Diagonal hatching detail on shadow face */}
        {Array.from({ length: 10 }, (_, i) => (
          <line
            key={i}
            x1={206 + i * 8}
            y1={240 - i * 4.2}
            x2={206 + i * 8}
            y2={169 - i * 4.2}
            stroke="#1F242C"
            strokeWidth="1.1"
            opacity="0.35"
          />
        ))}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 400 300" className="w-full h-full object-cover">
      <defs>
        <linearGradient id="duskSkyGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#26478B" />
          <stop offset="40%" stopColor="#6D5893" />
          <stop offset="72%" stopColor="#DA7C78" />
          <stop offset="100%" stopColor="#F5C97B" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#duskSkyGrad)" />
      {/* Distant cool ridge */}
      <path d="M0,210 Q90,172 185,204 T400,188 L400,300 L0,300 Z" fill="#4C5278" opacity="0.6" />
      {/* Mid ridge */}
      <path d="M0,235 Q120,198 250,232 T400,218 L400,300 L0,300 Z" fill="#323859" opacity="0.82" />
      {/* Crisp foreground silhouette */}
      <path d="M0,262 Q130,234 290,260 T400,248 L400,300 L0,300 Z" fill="#1C2135" />
    </svg>
  );
}

export function DrawingLessons({
  completedIds,
  onToggleComplete,
  onStartPractice,
}: DrawingLessonsProps) {
  const [filter, setFilter] = useState<LevelFilter>('All');
  const [selectedLesson, setSelectedLesson] = useState<DrawingLesson | null>(null);

  const filteredLessons =
    filter === 'All'
      ? DRAWING_LESSONS
      : DRAWING_LESSONS.filter((lesson) => lesson.level === filter);

  const completedCount = completedIds.length;
  const totalCount = DRAWING_LESSONS.length;

  if (selectedLesson) {
    const isDone = completedIds.includes(selectedLesson.id);
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
        <button
          type="button"
          onClick={() => setSelectedLesson(null)}
          className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to all lessons
        </button>

        {/* Lesson Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-gray-200 bg-gray-100 aspect-[4/3] lg:aspect-auto">
            {selectedLesson.image ? (
              <img
                src={selectedLesson.image}
                alt={selectedLesson.imageAlt ?? selectedLesson.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            ) : (
              <LessonSvgArt theme={selectedLesson.svgTheme ?? 'cube'} />
            )}
          </div>

          <div className="lg:col-span-6 bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="text-xs text-gray-500 flex items-center gap-2 flex-wrap">
                <span className="font-medium text-blue-700">{selectedLesson.level}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedLesson.duration}</span>
                <span aria-hidden="true">·</span>
                <span>{selectedLesson.medium}</span>
              </div>
              <h1 className="font-display text-2xl sm:text-3xl font-semibold text-gray-900">
                {selectedLesson.number}. {selectedLesson.title}
              </h1>
              <p className="text-base text-gray-600 leading-relaxed">
                {selectedLesson.summary}
              </p>

              <div className="space-y-2 pt-2">
                <p className="text-xs font-semibold text-gray-900">Suggested palette</p>
                <div className="flex flex-wrap gap-3">
                  {selectedLesson.palette.map((p) => (
                    <button
                      key={p.name}
                      type="button"
                      onClick={() => onStartPractice(selectedLesson.practiceUnderlay, p.hex)}
                      title={`Paint with ${p.name}`}
                      className="inline-flex items-center gap-2 text-xs text-gray-700 hover:text-blue-700 transition-colors cursor-pointer"
                    >
                      <span
                        className="w-6 h-6 rounded-md border border-black/15"
                        style={{ backgroundColor: p.hex }}
                      />
                      <span>{p.name}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-gray-100">
              <button
                type="button"
                onClick={() =>
                  onStartPractice(
                    selectedLesson.practiceUnderlay,
                    selectedLesson.palette[2]?.hex
                  )
                }
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Palette className="w-4 h-4" />
                Practice in Studio
              </button>
              <button
                type="button"
                onClick={() => onToggleComplete(selectedLesson.id)}
                className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                  isDone
                    ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                    : 'bg-white text-gray-800 border-gray-300 hover:bg-gray-50'
                }`}
              >
                {isDone ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 text-emerald-700" />
                    Completed
                  </>
                ) : (
                  <>
                    <Circle className="w-4 h-4 text-gray-400" />
                    Mark complete
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Step-by-step Instructions */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 className="font-display text-2xl font-semibold text-gray-900">
              Step-by-Step Guide
            </h2>
            <p className="text-sm text-gray-500">
              Materials: {selectedLesson.materials.join(' · ')}
            </p>
          </div>

          <div className="divide-y divide-gray-100">
            {selectedLesson.steps.map((step, index) => (
              <div key={step.title} className="py-5 first:pt-0 last:pb-0 flex gap-4 sm:gap-6">
                <span className="w-8 h-8 rounded-full bg-gray-900 text-white text-sm font-mono-tabular font-medium flex items-center justify-center shrink-0 mt-0.5">
                  {index + 1}
                </span>
                <div className="space-y-1.5">
                  <h3 className="text-base font-semibold text-gray-900">{step.title}</h3>
                  <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
                    {step.instruction}
                  </p>
                  <p className="text-sm text-blue-800 pt-0.5">
                    Tip: {step.tip}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Header + Progress */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div className="max-w-2xl space-y-3">
          <p className="text-sm font-medium text-blue-700">Guided Curriculum</p>
          <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-gray-900">
            Drawing Lessons
          </h1>
          <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
            Follow our progressive path from shading simple spheres to sculpting complex light planes and atmospheric color gradients.
          </p>
        </div>

        <div className="shrink-0 space-y-2 min-w-[200px]">
          <div className="flex items-center justify-between text-sm">
            <span className="font-medium text-gray-700">Your progress</span>
            <span className="font-mono-tabular text-gray-900">
              {completedCount} / {totalCount}
            </span>
          </div>
          <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-700 transition-all duration-300"
              style={{ width: `${(completedCount / totalCount) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Level Filter Tabs */}
      <div
        className="inline-flex items-center gap-1 p-1 bg-gray-100 rounded-xl overflow-x-auto max-w-full"
        role="tablist"
        aria-label="Filter lessons by level"
      >
        {(['All', 'Beginner', 'Intermediate', 'Advanced'] as LevelFilter[]).map((lvl) => (
          <button
            key={lvl}
            type="button"
            role="tab"
            aria-selected={filter === lvl}
            onClick={() => setFilter(lvl)}
            className={`px-4 py-1.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              filter === lvl
                ? 'bg-white text-gray-900 shadow-sm'
                : 'text-gray-600 hover:text-gray-900'
            }`}
          >
            {lvl}
          </button>
        ))}
      </div>

      {/* Lessons Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredLessons.map((lesson) => {
          const isDone = completedIds.includes(lesson.id);
          return (
            <article
              key={lesson.id}
              className="bg-white border border-gray-200 rounded-2xl overflow-hidden flex flex-col hover:border-gray-300 transition-colors"
            >
              <button
                type="button"
                onClick={() => setSelectedLesson(lesson)}
                className="aspect-[4/3] w-full overflow-hidden bg-gray-100 block cursor-pointer"
              >
                {lesson.image ? (
                  <img
                    src={lesson.image}
                    alt={lesson.imageAlt ?? lesson.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                  />
                ) : (
                  <LessonSvgArt theme={lesson.svgTheme ?? 'cube'} />
                )}
              </button>

              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2 text-xs text-gray-500">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-gray-800">{lesson.level}</span>
                      <span aria-hidden="true">·</span>
                      <span>{lesson.duration}</span>
                    </div>
                    {isDone && (
                      <span className="inline-flex items-center gap-1 text-emerald-700 font-medium">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Done
                      </span>
                    )}
                  </div>
                  <h2 className="font-display text-xl font-semibold text-gray-900">
                    {lesson.number}. {lesson.title}
                  </h2>
                  <p className="text-sm text-gray-600 leading-relaxed">{lesson.summary}</p>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3 border-t border-gray-100">
                  <div className="flex items-center -space-x-1" aria-label="Lesson color palette">
                    {lesson.palette.map((sw) => (
                      <span
                        key={sw.hex}
                        className="w-5 h-5 rounded-full border border-white ring-1 ring-black/10"
                        style={{ backgroundColor: sw.hex }}
                        title={sw.name}
                      />
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedLesson(lesson)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 cursor-pointer whitespace-nowrap"
                  >
                    Open lesson
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
