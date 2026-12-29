import { useState } from 'react';
import { ArrowRight, Check, Copy, Palette } from 'lucide-react';
import {
  LIBRARY_CATEGORIES,
  LibraryCategoryId,
  SwatchItem,
} from '../data/colorData';
import { getContrastText } from '../utils/colorMath';

interface ColorLibraryProps {
  onMixColor: (hex: string) => void;
  onSendToStudio: (hex: string) => void;
}

const WHEEL_SEGMENTS = [
  { name: 'Red', hex: '#D92B2B', group: 'primary' },
  { name: 'Red-Orange', hex: '#E34B26', group: 'tertiary' },
  { name: 'Orange', hex: '#EB6D1E', group: 'secondary' },
  { name: 'Yellow-Orange', hex: '#F2A01C', group: 'tertiary' },
  { name: 'Yellow', hex: '#F6CE1B', group: 'primary' },
  { name: 'Yellow-Green', hex: '#7DB82C', group: 'tertiary' },
  { name: 'Green', hex: '#228B4E', group: 'secondary' },
  { name: 'Blue-Green', hex: '#14848F', group: 'tertiary' },
  { name: 'Blue', hex: '#1E4DB7', group: 'primary' },
  { name: 'Blue-Violet', hex: '#3D3B9E', group: 'tertiary' },
  { name: 'Violet', hex: '#6B36A8', group: 'secondary' },
  { name: 'Red-Violet', hex: '#A52B6E', group: 'tertiary' },
];

function polarToCartesian(cx: number, cy: number, r: number, angleDeg: number) {
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  return { x: cx + r * Math.cos(rad), y: cy + r * Math.sin(rad) };
}

function describeArcWedge(
  cx: number,
  cy: number,
  innerR: number,
  outerR: number,
  startAngle: number,
  endAngle: number
) {
  const outerStart = polarToCartesian(cx, cy, outerR, endAngle);
  const outerEnd = polarToCartesian(cx, cy, outerR, startAngle);
  const innerStart = polarToCartesian(cx, cy, innerR, endAngle);
  const innerEnd = polarToCartesian(cx, cy, innerR, startAngle);
  return [
    `M ${outerStart.x} ${outerStart.y}`,
    `A ${outerR} ${outerR} 0 0 0 ${outerEnd.x} ${outerEnd.y}`,
    `L ${innerEnd.x} ${innerEnd.y}`,
    `A ${innerR} ${innerR} 0 0 1 ${innerStart.x} ${innerStart.y}`,
    'Z',
  ].join(' ');
}

export function ColorLibrary({ onMixColor, onSendToStudio }: ColorLibraryProps) {
  const [activeId, setActiveId] = useState<LibraryCategoryId>('primary');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [selectedWheelIdx, setSelectedWheelIdx] = useState<number>(0);

  const activeCategory =
    LIBRARY_CATEGORIES.find((c) => c.id === activeId) ?? LIBRARY_CATEGORIES[0];

  const handleCopy = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1300);
  };

  // Highlight active segments on the 12-part wheel based on the selected category
  const getSegmentOpacity = (idx: number, group: string) => {
    if (activeId === 'primary') return group === 'primary' ? 1 : 0.22;
    if (activeId === 'secondary') return group === 'secondary' ? 1 : 0.22;
    if (activeId === 'tertiary') return group === 'tertiary' ? 1 : 0.22;
    if (activeId === 'complementary') {
      const opp = (selectedWheelIdx + 6) % 12;
      return idx === selectedWheelIdx || idx === opp ? 1 : 0.22;
    }
    if (activeId === 'analogous') {
      const prev = (selectedWheelIdx + 11) % 12;
      const next = (selectedWheelIdx + 1) % 12;
      return idx === selectedWheelIdx || idx === prev || idx === next ? 1 : 0.22;
    }
    return 1;
  };

  const renderSwatchCard = (swatch: SwatchItem) => {
    const contrast = getContrastText(swatch.hex);
    return (
      <div
        key={`${swatch.name}-${swatch.hex}`}
        className="bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col"
      >
        <div
          className="h-28 p-4 flex flex-col justify-between"
          style={{ backgroundColor: swatch.hex, color: contrast }}
        >
          <span className="text-xs font-medium opacity-85">{swatch.role}</span>
          <button
            type="button"
            onClick={() => handleCopy(swatch.hex)}
            className="self-start inline-flex items-center gap-1.5 text-xs font-mono-tabular font-medium hover:opacity-80 cursor-pointer"
            style={{ color: contrast }}
          >
            {copiedHex === swatch.hex ? (
              <>
                <Check className="w-3.5 h-3.5" />
                Copied
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                {swatch.hex}
              </>
            )}
          </button>
        </div>
        <div className="p-4 flex-1 flex flex-col justify-between gap-4">
          <div className="space-y-1">
            <h3 className="text-base font-semibold text-gray-900">{swatch.name}</h3>
            <p className="text-sm text-gray-600 leading-relaxed">{swatch.tip}</p>
          </div>
          <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
            <button
              type="button"
              onClick={() => onMixColor(swatch.hex)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-800 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              Mix color
            </button>
            <button
              type="button"
              onClick={() => onSendToStudio(swatch.hex)}
              className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors whitespace-nowrap cursor-pointer"
            >
              <Palette className="w-3.5 h-3.5" />
              Use in Studio
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-10">
      {/* Header */}
      <div className="max-w-2xl space-y-3">
        <p className="text-sm font-medium text-blue-700">Reference Guide</p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-gray-900">
          Color Library
        </h1>
        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
          Explore the eight core color families every artist uses. Click any wedge on the color wheel to inspect relationships, or send a swatch straight to the mixer.
        </p>
      </div>

      {/* Category Filter Tabs */}
      <div
        className="flex items-center gap-1.5 overflow-x-auto pb-2 border-b border-gray-200"
        role="tablist"
        aria-label="Color categories"
      >
        {LIBRARY_CATEGORIES.map((cat) => {
          const active = cat.id === activeId;
          return (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveId(cat.id)}
              className={`px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                active
                  ? 'bg-gray-900 text-white'
                  : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Overview Row: Interactive Color Wheel + Category Explanation */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-gray-200 rounded-2xl p-6 sm:p-8">
        <div className="lg:col-span-5 flex flex-col items-center gap-3">
          <div className="w-60 h-60 sm:w-64 sm:h-64 relative">
            <svg viewBox="0 0 240 240" className="w-full h-full" role="img" aria-label="12-part interactive artist color wheel">
              {WHEEL_SEGMENTS.map((seg, i) => {
                const start = i * 30 - 15;
                const end = i * 30 + 15;
                const isSelected = i === selectedWheelIdx;
                const opacity = getSegmentOpacity(i, seg.group);
                return (
                  <path
                    key={seg.name}
                    d={describeArcWedge(120, 120, 52, 108, start, end)}
                    fill={seg.hex}
                    fillOpacity={opacity}
                    stroke={isSelected ? '#111827' : '#FFFFFF'}
                    strokeWidth={isSelected ? 2.5 : 2}
                    className="cursor-pointer transition-opacity duration-200"
                    onClick={() => setSelectedWheelIdx(i)}
                  >
                    <title>{seg.name}</title>
                  </path>
                );
              })}

              {/* Center relationship line for complementary / analogous */}
              {activeId === 'complementary' && (
                <>
                  <line
                    x1={polarToCartesian(120, 120, 52, selectedWheelIdx * 30).x}
                    y1={polarToCartesian(120, 120, 52, selectedWheelIdx * 30).y}
                    x2={polarToCartesian(120, 120, 52, ((selectedWheelIdx + 6) % 12) * 30).x}
                    y2={polarToCartesian(120, 120, 52, ((selectedWheelIdx + 6) % 12) * 30).y}
                    stroke="#111827"
                    strokeWidth="2"
                    strokeDasharray="4 3"
                  />
                </>
              )}

              {/* Warm / Cool divider */}
              {activeId === 'warm-cool' && (
                <line
                  x1="120"
                  y1="8"
                  x2="120"
                  y2="232"
                  stroke="#111827"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                />
              )}

              <circle cx="120" cy="120" r="46" fill="#FFFFFF" />
              <text
                x="120"
                y="114"
                textAnchor="middle"
                className="fill-gray-900 font-semibold"
                style={{ fontSize: '11px' }}
              >
                {WHEEL_SEGMENTS[selectedWheelIdx].name}
              </text>
              <text
                x="120"
                y="131"
                textAnchor="middle"
                className="fill-gray-500"
                style={{ fontSize: '10px', fontFamily: 'IBM Plex Mono, monospace' }}
              >
                {WHEEL_SEGMENTS[selectedWheelIdx].hex}
              </text>
            </svg>
          </div>
          <p className="text-xs text-gray-500 text-center">
            {activeId === 'complementary'
              ? `Opposite of ${WHEEL_SEGMENTS[selectedWheelIdx].name} is ${WHEEL_SEGMENTS[(selectedWheelIdx + 6) % 12].name}`
              : activeId === 'analogous'
              ? `Neighbors: ${WHEEL_SEGMENTS[(selectedWheelIdx + 11) % 12].name}, ${WHEEL_SEGMENTS[selectedWheelIdx].name}, ${WHEEL_SEGMENTS[(selectedWheelIdx + 1) % 12].name}`
              : activeId === 'warm-cool'
              ? 'Warm hues glow on the right · Cool hues calm the left'
              : 'Tap any segment to inspect its hue'}
          </p>
        </div>

        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-gray-900">
            {activeCategory.headline}
          </h2>
          <p className="text-base text-gray-600 leading-relaxed max-w-2xl">
            {activeCategory.summary}
          </p>
          <div className="pt-3 border-t border-gray-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-sm text-gray-800">
              <span className="font-semibold">Rule of thumb:</span> {activeCategory.ruleOfThumb}
            </p>
            <button
              type="button"
              onClick={() => onMixColor(WHEEL_SEGMENTS[selectedWheelIdx].hex)}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Mix {WHEEL_SEGMENTS[selectedWheelIdx].name}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Category Swatches / Groups / Harmonies */}
      {activeCategory.swatches && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {activeCategory.swatches.map(renderSwatchCard)}
        </div>
      )}

      {activeCategory.groups && (
        <div className="space-y-8">
          {activeCategory.groups.map((group) => (
            <div key={group.title} className="space-y-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h3 className="font-display text-xl font-semibold text-gray-900">
                  {group.title}
                </h3>
                <p className="text-sm text-gray-500">{group.subtitle}</p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {group.swatches.map(renderSwatchCard)}
              </div>
            </div>
          ))}
        </div>
      )}

      {activeCategory.harmonies && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {activeCategory.harmonies.map((harmony) => (
            <div
              key={harmony.title}
              className="bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col"
            >
              <div className="grid grid-cols-4 h-28">
                {harmony.colors.map((c) => (
                  <button
                    key={`${harmony.title}-${c.hex}`}
                    type="button"
                    title={`Copy ${c.name} (${c.hex})`}
                    onClick={() => handleCopy(c.hex)}
                    className="h-full relative group cursor-pointer"
                    style={{ backgroundColor: c.hex }}
                  >
                    <span
                      className="absolute inset-x-0 bottom-1.5 text-center text-[10px] font-mono-tabular opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ color: getContrastText(c.hex) }}
                    >
                      {copiedHex === c.hex ? 'Copied' : c.hex}
                    </span>
                  </button>
                ))}
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                <div className="space-y-2">
                  <h3 className="text-lg font-semibold text-gray-900">{harmony.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed">
                    {harmony.description}
                  </p>
                  <p className="text-xs text-gray-500 pt-1">
                    Best for: {harmony.bestFor}
                  </p>
                </div>
                <div className="flex items-center justify-between gap-2 pt-3 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() => onMixColor(harmony.colors[0].hex)}
                    className="text-sm font-medium text-gray-800 hover:text-blue-700 transition-colors cursor-pointer"
                  >
                    Load in Mixer
                  </button>
                  <button
                    type="button"
                    onClick={() => onSendToStudio(harmony.colors[0].hex)}
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-700 hover:text-blue-800 cursor-pointer"
                  >
                    <Palette className="w-3.5 h-3.5" />
                    Paint palette
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
