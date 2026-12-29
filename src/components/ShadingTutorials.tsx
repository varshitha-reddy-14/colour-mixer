import { useState } from 'react';
import { ArrowRight, Lightbulb, Palette } from 'lucide-react';
import {
  SHADING_TUTORIALS,
  ShadingTechniqueId,
  StudioUnderlay,
} from '../data/colorData';

interface ShadingTutorialsProps {
  onPracticeInStudio: (underlay: StudioUnderlay) => void;
}

export function ShadingTutorials({ onPracticeInStudio }: ShadingTutorialsProps) {
  const [activeId, setActiveId] = useState<ShadingTechniqueId>('light-dark');

  // Interactive parameters tailored to each shading lab
  const [valueSteps, setValueSteps] = useState<number>(7);
  const [pressure, setPressure] = useState<number>(55);
  const [blendSoftness, setBlendSoftness] = useState<number>(75);
  const [hatchDensity, setHatchDensity] = useState<number>(60);
  const [crossLayers, setCrossLayers] = useState<number>(2);
  const [lightAngle, setLightAngle] = useState<number>(35); // degrees from upper-left to upper-right
  const [showLabels, setShowLabels] = useState<boolean>(true);

  const tutorial =
    SHADING_TUTORIALS.find((t) => t.id === activeId) ?? SHADING_TUTORIALS[0];

  // Derived coordinates for live shaded sphere
  const rad = ((lightAngle - 90) * Math.PI) / 180;
  const cx = 190;
  const cy = 128;
  const r = 74;
  // Light vector direction on 2D plane (normalized -1..1 horizontally)
  const lightX = Math.sin(rad); // -1 left, 1 right
  const highlightX = cx + lightX * 30;
  const highlightY = cy - 26;
  const shadowDir = -lightX; // cast shadow points away from light
  const castCx = cx + shadowDir * 68;
  const castRx = 62 + Math.abs(shadowDir) * 24;

  const renderInteractiveStage = () => {
    if (activeId === 'light-dark') {
      return (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-gray-500">
            <span>Brightest Highlight (1)</span>
            <span>Midtone</span>
            <span>Deepest Shadow ({valueSteps})</span>
          </div>
          <div className="grid gap-1.5 rounded-xl overflow-hidden border border-gray-200 bg-gray-100 p-2"
            style={{ gridTemplateColumns: `repeat(${valueSteps}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: valueSteps }, (_, i) => {
              const pct = Math.round((i / (valueSteps - 1)) * 100);
              const shade = Math.round(250 - (i / (valueSteps - 1)) * 226);
              const hex = `rgb(${shade}, ${shade}, ${shade + 2 > 255 ? 255 : shade + 2})`;
              return (
                <div key={i} className="flex flex-col items-center gap-2">
                  <div
                    className="w-full h-36 sm:h-44 rounded-lg border border-black/10 transition-colors"
                    style={{ backgroundColor: hex }}
                  />
                  <span className="text-xs font-mono-tabular text-gray-600">{pct}%</span>
                </div>
              );
            })}
          </div>
          <div className="space-y-2 pt-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="value-steps-slider" className="font-medium text-gray-900">
                Value Scale Steps
              </label>
              <span className="font-mono-tabular text-gray-600">{valueSteps} steps</span>
            </div>
            <input
              id="value-steps-slider"
              type="range"
              min={3}
              max={9}
              step={2}
              value={valueSteps}
              onChange={(e) => setValueSteps(Number(e.target.value))}
              className="studio-slider"
            />
          </div>
        </div>
      );
    }

    if (activeId === 'pressure') {
      const strokeCount = 26;
      const strokeOpacity = 0.08 + (pressure / 100) * 0.85;
      const strokeWidth = 1.6 + (pressure / 100) * 3.8;
      const pressureLabel =
        pressure < 30 ? 'Light (2H feel)' : pressure < 70 ? 'Medium (HB feel)' : 'Firm (4B–6B feel)';

      return (
        <div className="space-y-6">
          <div className="bg-[#FAF9F6] border border-gray-200 rounded-xl p-5 sm:p-6">
            <svg
              viewBox="0 0 380 175"
              className="w-full h-auto"
              role="img"
              aria-label={`Pencil pressure stroke preview at ${pressure}% pressure`}
            >
              {/* Soft paper baseline */}
              <rect x="0" y="0" width="380" height="175" rx="8" fill="#FAF9F6" />
              {/* Simulated angled graphite pass */}
              {Array.from({ length: strokeCount }, (_, i) => {
                const x = 28 + i * 12.5;
                const jitter = ((i * 17) % 9) - 4;
                const localOpacity = Math.min(1, strokeOpacity * (0.72 + ((i * 7) % 5) * 0.1));
                return (
                  <line
                    key={i}
                    x1={x - 16}
                    y1={134 + jitter}
                    x2={x + 18}
                    y2={36 - jitter * 0.6}
                    stroke="#24272E"
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeOpacity={localOpacity}
                  />
                );
              })}
              {/* Progressive pressure swatch bar below */}
              <defs>
                <linearGradient id="pressureGrad" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#1F242C" stopOpacity={0.05} />
                  <stop offset="100%" stopColor="#1F242C" stopOpacity={0.95} />
                </linearGradient>
              </defs>
              <rect x="28" y="148" width="324" height="12" rx="6" fill="url(#pressureGrad)" />
              <circle
                cx={28 + (pressure / 100) * 324}
                cy="154"
                r="8"
                fill="#FFFFFF"
                stroke="#111827"
                strokeWidth="2.5"
              />
            </svg>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="pressure-slider" className="font-medium text-gray-900">
                Hand Pressure · {pressureLabel}
              </label>
              <span className="font-mono-tabular text-gray-600">{pressure}%</span>
            </div>
            <input
              id="pressure-slider"
              type="range"
              min={5}
              max={100}
              value={pressure}
              onChange={(e) => setPressure(Number(e.target.value))}
              className="studio-slider"
            />
          </div>
        </div>
      );
    }

    if (activeId === 'blending') {
      // Lower blendSoftness shows distinct stepped bands; high shows silky gradient
      const bandCount = Math.max(4, Math.round(4 + (blendSoftness / 100) * 16));
      const blurPx = (blendSoftness / 100) * 24;
      return (
        <div className="space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium text-gray-500">Layered (Unblended)</p>
              <div className="h-44 rounded-xl overflow-hidden border border-gray-200 flex">
                {Array.from({ length: 5 }, (_, i) => {
                  const v = Math.round(245 - i * 50);
                  return (
                    <div
                      key={i}
                      className="flex-1 h-full"
                      style={{ backgroundColor: `rgb(${v},${v},${v})` }}
                    />
                  );
                })}
              </div>
            </div>
            <div className="space-y-2">
              <p className="text-xs font-medium text-gray-500">
                With Blending ({blendSoftness}%)
              </p>
              <div className="h-44 rounded-xl overflow-hidden border border-gray-200 relative bg-gray-100">
                <div
                  className="absolute -inset-6 flex"
                  style={{ filter: `blur(${blurPx}px)` }}
                >
                  {Array.from({ length: bandCount }, (_, i) => {
                    const v = Math.round(246 - (i / (bandCount - 1)) * 214);
                    return (
                      <div
                        key={i}
                        className="flex-1 h-full"
                        style={{ backgroundColor: `rgb(${v},${v},${v})` }}
                      />
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="blend-slider" className="font-medium text-gray-900">
                Blending Smoothness
              </label>
              <span className="font-mono-tabular text-gray-600">{blendSoftness}%</span>
            </div>
            <input
              id="blend-slider"
              type="range"
              min={0}
              max={100}
              value={blendSoftness}
              onChange={(e) => setBlendSoftness(Number(e.target.value))}
              className="studio-slider"
            />
          </div>
        </div>
      );
    }

    if (activeId === 'hatching') {
      const spacing = Math.max(4, Math.round(22 - (hatchDensity / 100) * 16));
      const lines = [];
      for (let x = -120; x < 500; x += spacing) {
        lines.push(x);
      }
      return (
        <div className="space-y-6">
          <div className="bg-[#FAF9F6] border border-gray-200 rounded-xl p-4 overflow-hidden">
            <svg
              viewBox="0 0 380 200"
              className="w-full h-auto"
              role="img"
              aria-label={`Parallel hatching strokes spaced ${spacing} pixels apart`}
            >
              <defs>
                <clipPath id="hatchClip">
                  <rect x="20" y="20" width="340" height="160" rx="10" />
                </clipPath>
              </defs>
              <rect x="20" y="20" width="340" height="160" rx="10" fill="#FFFFFF" stroke="#D1D5DB" />
              <g clipPath="url(#hatchClip)">
                {lines.map((x) => (
                  <line
                    key={x}
                    x1={x}
                    y1={190}
                    x2={x + 115}
                    y2={10}
                    stroke="#1F242C"
                    strokeWidth={1.3 + (hatchDensity / 100) * 0.9}
                    strokeLinecap="round"
                  />
                ))}
              </g>
            </svg>
          </div>
          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="hatch-slider" className="font-medium text-gray-900">
                Line Density (tighter = darker tone)
              </label>
              <span className="font-mono-tabular text-gray-600">{hatchDensity}%</span>
            </div>
            <input
              id="hatch-slider"
              type="range"
              min={10}
              max={100}
              value={hatchDensity}
              onChange={(e) => setHatchDensity(Number(e.target.value))}
              className="studio-slider"
            />
          </div>
        </div>
      );
    }

    if (activeId === 'cross-hatching') {
      const spacing = 11;
      const offsets = [];
      for (let x = -160; x < 520; x += spacing) offsets.push(x);

      return (
        <div className="space-y-6">
          <div className="bg-[#FAF9F6] border border-gray-200 rounded-xl p-4 overflow-hidden">
            <svg
              viewBox="0 0 380 200"
              className="w-full h-auto"
              role="img"
              aria-label={`Cross-hatching demo with ${crossLayers} angled layers`}
            >
              <defs>
                <clipPath id="crossClip">
                  <rect x="20" y="20" width="340" height="160" rx="10" />
                </clipPath>
              </defs>
              <rect x="20" y="20" width="340" height="160" rx="10" fill="#FFFFFF" stroke="#D1D5DB" />
              <g clipPath="url(#crossClip)">
                {/* Layer 1: Primary diagonal */}
                {offsets.map((x) => (
                  <line
                    key={`l1-${x}`}
                    x1={x}
                    y1={190}
                    x2={x + 115}
                    y2={10}
                    stroke="#1F242C"
                    strokeWidth="1.25"
                    strokeOpacity="0.65"
                  />
                ))}
                {/* Layer 2: Opposing diagonal (~55 deg) */}
                {crossLayers >= 2 &&
                  offsets.map((x) => (
                    <line
                      key={`l2-${x}`}
                      x1={x + 95}
                      y1={190}
                      x2={x - 10}
                      y2={10}
                      stroke="#1F242C"
                      strokeWidth="1.25"
                      strokeOpacity="0.58"
                    />
                  ))}
                {/* Layer 3: Shallow cross contour */}
                {crossLayers >= 3 &&
                  offsets
                    .filter((_, idx) => idx % 1 === 0)
                    .map((y, idx) =>
                      idx < 22 ? (
                        <line
                          key={`l3-${y}`}
                          x1={15}
                          y1={16 + idx * 8.5}
                          x2={365}
                          y2={28 + idx * 8.5}
                          stroke="#111827"
                          strokeWidth="1.1"
                          strokeOpacity="0.45"
                        />
                      ) : null
                    )}
                {/* Layer 4: Vertical core accent */}
                {crossLayers >= 4 &&
                  offsets
                    .filter((x) => x > 10 && x < 370)
                    .map((x) => (
                      <line
                        key={`l4-${x}`}
                        x1={x}
                        y1={18}
                        x2={x + 4}
                        y2={182}
                        stroke="#111827"
                        strokeWidth="1.15"
                        strokeOpacity="0.4"
                      />
                    ))}
              </g>
            </svg>
          </div>
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-900">Select layered stroke passes:</p>
            <div className="grid grid-cols-4 gap-2">
              {[1, 2, 3, 4].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setCrossLayers(num)}
                  className={`py-2 px-3 rounded-lg text-sm font-medium border transition-colors cursor-pointer ${
                    crossLayers === num
                      ? 'bg-gray-900 text-white border-gray-900'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {num} {num === 1 ? 'Layer' : 'Layers'}
                </button>
              ))}
            </div>
          </div>
        </div>
      );
    }

    // highlights-shadows: interactive 3D sphere lighting lab!
    return (
      <div className="space-y-5">
        <div className="bg-[#F3F4F6] border border-gray-200 rounded-xl p-4 sm:p-5 overflow-hidden">
          <svg
            viewBox="0 0 380 240"
            className="w-full h-auto"
            role="img"
            aria-label="Interactive sphere demonstrating highlight, midtone, core shadow, reflected light, and cast shadow"
          >
            <defs>
              <radialGradient
                id="sphereShade"
                cx={`${50 + lightX * 26}%`}
                cy="30%"
                r="68%"
              >
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="22%" stopColor="#E5E7EB" />
                <stop offset="56%" stopColor="#8C929C" />
                <stop offset="80%" stopColor="#262A31" />
                <stop offset="94%" stopColor="#4B515C" />
                <stop offset="100%" stopColor="#727986" />
              </radialGradient>
              <radialGradient id="castGrad" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#1F242C" stopOpacity="0.58" />
                <stop offset="70%" stopColor="#1F242C" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#1F242C" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Horizon table plane */}
            <rect x="0" y="156" width="380" height="84" fill="#E9EBEF" />
            <line x1="0" y1="156" x2="380" y2="156" stroke="#D1D5DB" strokeWidth="1" />

            {/* Light source bulb indicator */}
            <circle cx={cx + lightX * 145} cy="34" r="10" fill="#FDE047" stroke="#CA8A04" strokeWidth="1.5" />
            <line
              x1={cx + lightX * 133}
              y1="44"
              x2={highlightX + lightX * 12}
              y2={highlightY - 12}
              stroke="#CA8A04"
              strokeWidth="1.2"
              strokeDasharray="3 3"
              opacity="0.7"
            />

            {/* Cast shadow */}
            <ellipse cx={castCx} cy="197" rx={castRx} ry="18" fill="url(#castGrad)" />

            {/* Main sphere */}
            <circle cx={cx} cy={cy} r={r} fill="url(#sphereShade)" />

            {/* Specular highlight glint */}
            <ellipse
              cx={highlightX}
              cy={highlightY}
              rx="13"
              ry="9"
              fill="#FFFFFF"
              opacity="0.88"
              transform={`rotate(${lightX * 22} ${highlightX} ${highlightY})`}
            />

            {/* Optional anatomical labels */}
            {showLabels && (
              <g className="fill-gray-800" style={{ fontSize: '10px', fontWeight: 600 }}>
                <text x={highlightX - 24} y={highlightY - 22}>
                  Highlight
                </text>
                <text x={cx + shadowDir * 44 - 22} y={cy + 34} className="fill-white">
                  Core Shadow
                </text>
                <text x={castCx - 28} y="226">
                  Cast Shadow
                </text>
                <text x={cx + shadowDir * 78 - 32} y={cy + 62}>
                  Reflected Light
                </text>
              </g>
            )}
          </svg>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="flex-1 space-y-2">
            <div className="flex items-center justify-between text-sm">
              <label htmlFor="light-angle-slider" className="font-medium text-gray-900">
                Move Light Source
              </label>
              <span className="font-mono-tabular text-gray-600">
                {lightAngle < 0 ? 'Left' : lightAngle > 0 ? 'Right' : 'Overhead'}
              </span>
            </div>
            <input
              id="light-angle-slider"
              type="range"
              min={-55}
              max={55}
              value={lightAngle}
              onChange={(e) => setLightAngle(Number(e.target.value))}
              className="studio-slider"
            />
          </div>
          <button
            type="button"
            onClick={() => setShowLabels((v) => !v)}
            className="px-3.5 py-2 text-xs font-medium rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {showLabels ? 'Hide labels' : 'Show labels'}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Header */}
      <div className="max-w-2xl space-y-3">
        <p className="text-sm font-medium text-blue-700">Interactive Technique Labs</p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-gray-900">
          Shading Tutorials
        </h1>
        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
          Learn how light, pressure, and pencil strokes turn flat shapes into convincing 3D forms. Adjust each live demo below, then try it yourself in the studio.
        </p>
      </div>

      {/* Technique Selector Tabs */}
      <div
        className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-gray-200"
        role="tablist"
        aria-label="Shading techniques"
      >
        {SHADING_TUTORIALS.map((item) => {
          const active = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(item.id)}
              className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {item.number}. {item.title.split(' (')[0]}
            </button>
          );
        })}
      </div>

      {/* 2-Zone Tutorial Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left/Primary Zone: Interactive Stage */}
        <div className="lg:col-span-7 bg-white border border-gray-200 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs text-gray-500">
                Technique {tutorial.number} · {tutorial.difficulty}
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-semibold text-gray-900 mt-1">
                {tutorial.title}
              </h2>
            </div>
          </div>

          <p className="text-base text-gray-600 leading-relaxed">
            {tutorial.shortSummary}
          </p>

          {renderInteractiveStage()}
        </div>

        {/* Right Zone: Step-by-Step Guidance */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-gray-200 rounded-2xl p-6 space-y-5">
            <h3 className="text-base font-semibold text-gray-900">How to practice it</h3>
            <ol className="space-y-4">
              {tutorial.steps.map((step, idx) => (
                <li key={idx} className="flex gap-3.5 text-sm leading-relaxed text-gray-700">
                  <span className="w-6 h-6 rounded-full bg-gray-100 text-gray-800 text-xs font-mono-tabular font-medium flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <div className="pt-4 border-t border-gray-100 space-y-3">
              <div className="flex gap-2.5 text-sm text-gray-700">
                <Lightbulb className="w-4 h-4 text-blue-700 shrink-0 mt-0.5" />
                <p>
                  <span className="font-semibold text-gray-900">Key takeaway:</span>{' '}
                  {tutorial.keyTakeaway}
                </p>
              </div>
              <p className="text-sm text-gray-600">
                <span className="font-semibold text-gray-900">Watch out for:</span>{' '}
                {tutorial.mistakesToAvoid}
              </p>
            </div>

            <button
              type="button"
              onClick={() => onPracticeInStudio(tutorial.practiceUnderlay)}
              className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors cursor-pointer"
            >
              <Palette className="w-4 h-4" />
              Try this in Practice Studio
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
