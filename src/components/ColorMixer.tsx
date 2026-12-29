import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Check,
  Copy,
  Palette,
  RotateCcw,
  Shuffle,
  Trash2,
} from 'lucide-react';
import {
  MIXER_PRESETS,
  MIXER_STARTER_SWATCHES,
  SavedCombo,
} from '../data/colorData';
import {
  generateShades,
  generateTints,
  generateTones,
  getColorName,
  getColorTemperature,
  getContrastText,
  hexToRgb,
  mixPigments,
  rgbToHsl,
} from '../utils/colorMath';

interface ColorMixerProps {
  colorA: string;
  colorB: string;
  ratioB: number;
  onChangeColorA: (hex: string) => void;
  onChangeColorB: (hex: string) => void;
  onChangeRatioB: (ratio: number) => void;
  savedCombos: SavedCombo[];
  onSaveCombo: (combo: Omit<SavedCombo, 'id' | 'createdAt'>) => void;
  onDeleteCombo: (id: string) => void;
  onSendToStudio: (hex: string) => void;
}

export function ColorMixer({
  colorA,
  colorB,
  ratioB,
  onChangeColorA,
  onChangeColorB,
  onChangeRatioB,
  savedCombos,
  onSaveCombo,
  onDeleteCombo,
  onSendToStudio,
}: ColorMixerProps) {
  const [comboName, setComboName] = useState('');
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [justSaved, setJustSaved] = useState(false);

  const mixedHex = useMemo(
    () => mixPigments(colorA, colorB, ratioB / 100),
    [colorA, colorB, ratioB]
  );

  const nameA = useMemo(() => getColorName(colorA), [colorA]);
  const nameB = useMemo(() => getColorName(colorB), [colorB]);
  const mixedName = useMemo(() => getColorName(mixedHex), [mixedHex]);
  const temp = useMemo(() => getColorTemperature(mixedHex), [mixedHex]);
  const rgb = useMemo(() => hexToRgb(mixedHex), [mixedHex]);
  const hsl = useMemo(() => rgbToHsl(rgb), [rgb]);
  const textOnMix = useMemo(() => getContrastText(mixedHex), [mixedHex]);

  const gradientSteps = useMemo(
    () =>
      Array.from({ length: 7 }, (_, i) => {
        const pct = Math.round((i / 6) * 100);
        return { pct, hex: mixPigments(colorA, colorB, i / 6) };
      }),
    [colorA, colorB]
  );

  const tints = useMemo(() => generateTints(mixedHex, 5), [mixedHex]);
  const shades = useMemo(() => generateShades(mixedHex, 5), [mixedHex]);
  const tones = useMemo(() => generateTones(mixedHex, 5), [mixedHex]);

  const ratioA = 100 - ratioB;

  const handleCopy = (hex: string) => {
    navigator.clipboard?.writeText(hex).catch(() => {});
    setCopiedHex(hex);
    window.setTimeout(() => setCopiedHex(null), 1400);
  };

  const handleSwap = () => {
    const prevA = colorA;
    onChangeColorA(colorB);
    onChangeColorB(prevA);
    onChangeRatioB(100 - ratioB);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    const label = comboName.trim() || `${mixedName} Mix`;
    onSaveCombo({
      name: label,
      colorA,
      colorB,
      ratioB,
      result: mixedHex,
    });
    setComboName('');
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1800);
  };

  const applyPreset = (a: string, b: string, ratio: number) => {
    onChangeColorA(a);
    onChangeColorB(b);
    onChangeRatioB(ratio);
  };

  const activePreset = MIXER_PRESETS.find(
    (p) =>
      p.colorA.toUpperCase() === colorA.toUpperCase() &&
      p.colorB.toUpperCase() === colorB.toUpperCase()
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      {/* Header */}
      <div className="max-w-2xl space-y-3">
        <p className="text-sm font-medium text-blue-700">Interactive Pigment Lab</p>
        <h1 className="font-display text-3xl sm:text-5xl font-semibold tracking-tight text-gray-900">
          Color Mixer
        </h1>
        <p className="text-base sm:text-lg text-gray-600 leading-relaxed">
          Pick any two pigments and slide the balance to see how they blend like real paint—red and yellow mix into bright orange, blue and yellow into rich green.
        </p>
      </div>

      {/* Quick classic recipes */}
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="text-sm font-semibold text-gray-900">Classic recipes to try</h2>
          <button
            type="button"
            onClick={() => applyPreset('#D92B2B', '#F6CE1B', 50)}
            className="inline-flex items-center gap-1.5 text-sm text-gray-600 hover:text-gray-900 transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
        <div className="flex flex-wrap gap-2">
          {MIXER_PRESETS.map((preset) => {
            const isSelected =
              preset.colorA.toUpperCase() === colorA.toUpperCase() &&
              preset.colorB.toUpperCase() === colorB.toUpperCase();
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => applyPreset(preset.colorA, preset.colorB, preset.ratioB)}
                className={`inline-flex items-center gap-2.5 px-3.5 py-2 text-sm font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isSelected
                    ? 'bg-gray-900 text-white border-gray-900'
                    : 'bg-white text-gray-700 border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                }`}
              >
                <span className="inline-flex items-center -space-x-1" aria-hidden="true">
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white/80"
                    style={{ backgroundColor: preset.colorA }}
                  />
                  <span
                    className="w-3.5 h-3.5 rounded-full border border-white/80"
                    style={{ backgroundColor: preset.colorB }}
                  />
                </span>
                {preset.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main 2-Zone Mixer Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left/Primary Zone: Live Result Stage */}
        <div className="lg:col-span-7 space-y-6">
          {/* Mixed Result Display */}
          <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden">
            <div
              className="relative h-56 sm:h-72 flex flex-col justify-between p-6 sm:p-8 transition-colors duration-150"
              style={{ backgroundColor: mixedHex, color: textOnMix }}
            >
              {/* Visual formula top line */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="text-sm font-medium opacity-90 flex items-center gap-2 flex-wrap">
                  <span>{nameA}</span>
                  <span aria-hidden="true">({ratioA}%)</span>
                  <span aria-hidden="true">+</span>
                  <span>{nameB}</span>
                  <span aria-hidden="true">({ratioB}%)</span>
                </div>
                <span className="text-sm font-medium opacity-90">{temp} hue</span>
              </div>

              {/* Result name & hex */}
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-xs font-medium opacity-80 mb-1">Mixed Result</p>
                  <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight">
                    {mixedName}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(mixedHex)}
                  className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-mono-tabular font-medium transition-opacity hover:opacity-85 cursor-pointer"
                  style={{
                    backgroundColor:
                      textOnMix === '#FFFFFF'
                        ? 'rgba(255,255,255,0.18)'
                        : 'rgba(17,24,39,0.10)',
                    color: textOnMix,
                  }}
                >
                  {copiedHex === mixedHex ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      {mixedHex}
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Interactive 7-step gradient bridge */}
            <div className="p-5 sm:p-6 space-y-5 border-t border-gray-100">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>100% {nameA}</span>
                  <span>Tap any step to jump ratio</span>
                  <span>100% {nameB}</span>
                </div>
                <div className="grid grid-cols-7 rounded-xl overflow-hidden border border-gray-200">
                  {gradientSteps.map((step) => {
                    const isClosest = Math.abs(step.pct - ratioB) <= 8;
                    return (
                      <button
                        key={step.pct}
                        type="button"
                        title={`${100 - step.pct}% ${nameA} / ${step.pct}% ${nameB} (${step.hex})`}
                        onClick={() => onChangeRatioB(step.pct)}
                        className="h-12 sm:h-14 relative transition-transform hover:scale-[1.03] focus-visible:z-10 cursor-pointer"
                        style={{ backgroundColor: step.hex }}
                      >
                        {isClosest && (
                          <span
                            className="absolute inset-x-0 bottom-0 h-1"
                            style={{
                              backgroundColor: getContrastText(step.hex),
                              opacity: 0.75,
                            }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Technical color values & actions */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs sm:text-sm font-mono-tabular text-gray-600">
                  <span>RGB {rgb.r}, {rgb.g}, {rgb.b}</span>
                  <span>HSL {hsl.h}°, {hsl.s}%, {hsl.l}%</span>
                </div>
                <button
                  type="button"
                  onClick={() => onSendToStudio(mixedHex)}
                  className="inline-flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Palette className="w-4 h-4" />
                  Paint with this
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Tints, Shades & Tones breakdown */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 space-y-5">
            <div>
              <h3 className="text-base font-semibold text-gray-900">
                Light &amp; Shadow Variations of {mixedName}
              </h3>
              <p className="text-sm text-gray-600 mt-1">
                Tap any swatch to copy its code or load it into the Practice Studio.
              </p>
            </div>

            <div className="space-y-4">
              {[
                { label: 'Tints (with White)', desc: 'Highlights & soft pastels', items: tints },
                { label: 'Tones (with Gray)', desc: 'Natural muted midtones', items: tones },
                { label: 'Shades (with Black)', desc: 'Deep shadow accents', items: shades },
              ].map((row) => (
                <div key={row.label} className="space-y-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-medium text-gray-900">{row.label}</span>
                    <span className="text-xs text-gray-500">{row.desc}</span>
                  </div>
                  <div className="grid grid-cols-5 gap-2">
                    {row.items.map((swatchHex, idx) => (
                      <button
                        key={`${row.label}-${idx}`}
                        type="button"
                        onClick={() => handleCopy(swatchHex)}
                        className="group h-12 rounded-lg border border-black/10 relative transition-transform hover:-translate-y-0.5 cursor-pointer"
                        style={{ backgroundColor: swatchHex }}
                        title={`Copy ${swatchHex}`}
                      >
                        <span
                          className="sr-only"
                        >
                          {swatchHex}
                        </span>
                        <span
                          className="absolute inset-0 flex items-center justify-center text-[11px] font-mono-tabular opacity-0 group-hover:opacity-100 transition-opacity"
                          style={{ color: getContrastText(swatchHex) }}
                        >
                          {copiedHex === swatchHex ? 'Copied' : swatchHex}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Zone: Pickers, Proportion Slider & Save */}
        <div className="lg:col-span-5 space-y-6">
          <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 space-y-6">
            {/* Color Pickers */}
            <div className="space-y-5">
              {/* Color A */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="picker-a" className="text-sm font-semibold text-gray-900">
                    Color 1 · {nameA}
                  </label>
                  <span className="text-sm font-mono-tabular text-gray-600">{ratioA}%</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    id="picker-a"
                    type="color"
                    value={colorA}
                    onChange={(e) => onChangeColorA(e.target.value.toUpperCase())}
                    className="w-12 h-11 rounded-lg border border-gray-300 p-0.5 bg-white cursor-pointer shrink-0"
                  />
                  <span className="text-sm font-mono-tabular text-gray-700">{colorA}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {MIXER_STARTER_SWATCHES.map((sw) => (
                    <button
                      key={`a-${sw.hex}`}
                      type="button"
                      onClick={() => onChangeColorA(sw.hex)}
                      aria-label={`Choose ${sw.name} as Color 1`}
                      title={sw.name}
                      className={`w-7 h-7 rounded-md border transition-transform hover:scale-110 cursor-pointer ${
                        colorA.toUpperCase() === sw.hex.toUpperCase()
                          ? 'ring-2 ring-blue-700 ring-offset-1 border-transparent'
                          : 'border-black/15'
                      }`}
                      style={{ backgroundColor: sw.hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Swap divider */}
              <div className="flex items-center gap-3">
                <div className="h-px flex-1 bg-gray-200" />
                <button
                  type="button"
                  onClick={handleSwap}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors cursor-pointer"
                >
                  <Shuffle className="w-3.5 h-3.5" />
                  Swap colors
                </button>
                <div className="h-px flex-1 bg-gray-200" />
              </div>

              {/* Color B */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <label htmlFor="picker-b" className="text-sm font-semibold text-gray-900">
                    Color 2 · {nameB}
                  </label>
                  <span className="text-sm font-mono-tabular text-gray-600">{ratioB}%</span>
                </div>
                <div className="flex items-center gap-3">
                  <input
                    id="picker-b"
                    type="color"
                    value={colorB}
                    onChange={(e) => onChangeColorB(e.target.value.toUpperCase())}
                    className="w-12 h-11 rounded-lg border border-gray-300 p-0.5 bg-white cursor-pointer shrink-0"
                  />
                  <span className="text-sm font-mono-tabular text-gray-700">{colorB}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {MIXER_STARTER_SWATCHES.map((sw) => (
                    <button
                      key={`b-${sw.hex}`}
                      type="button"
                      onClick={() => onChangeColorB(sw.hex)}
                      aria-label={`Choose ${sw.name} as Color 2`}
                      title={sw.name}
                      className={`w-7 h-7 rounded-md border transition-transform hover:scale-110 cursor-pointer ${
                        colorB.toUpperCase() === sw.hex.toUpperCase()
                          ? 'ring-2 ring-blue-700 ring-offset-1 border-transparent'
                          : 'border-black/15'
                      }`}
                      style={{ backgroundColor: sw.hex }}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Proportion Slider */}
            <div className="pt-4 border-t border-gray-100 space-y-3">
              <div className="flex items-center justify-between">
                <label htmlFor="mix-ratio-slider" className="text-sm font-semibold text-gray-900">
                  Mix Proportion
                </label>
                <span className="text-sm font-mono-tabular text-gray-700">
                  {ratioA}% : {ratioB}%
                </span>
              </div>
              <input
                id="mix-ratio-slider"
                type="range"
                min={0}
                max={100}
                value={ratioB}
                onChange={(e) => onChangeRatioB(Number(e.target.value))}
                className="studio-slider"
                style={{
                  background: `linear-gradient(to right, ${colorA} 0%, ${mixedHex} 50%, ${colorB} 100%)`,
                }}
              />
              <div className="flex justify-between text-xs text-gray-500 font-mono-tabular">
                <button
                  type="button"
                  onClick={() => onChangeRatioB(25)}
                  className="hover:text-gray-900 cursor-pointer"
                >
                  75 / 25
                </button>
                <button
                  type="button"
                  onClick={() => onChangeRatioB(50)}
                  className="hover:text-gray-900 cursor-pointer"
                >
                  50 / 50
                </button>
                <button
                  type="button"
                  onClick={() => onChangeRatioB(75)}
                  className="hover:text-gray-900 cursor-pointer"
                >
                  25 / 75
                </button>
              </div>

              {activePreset && (
                <p className="text-sm text-gray-600 leading-relaxed pt-2">
                  {activePreset.note}
                </p>
              )}
            </div>

            {/* Save Favorite Form */}
            <form onSubmit={handleSave} className="pt-4 border-t border-gray-100 space-y-3">
              <label htmlFor="combo-name" className="text-sm font-semibold text-gray-900 block">
                Save this combination
              </label>
              <div className="flex gap-2">
                <input
                  id="combo-name"
                  type="text"
                  value={comboName}
                  onChange={(e) => setComboName(e.target.value)}
                  placeholder={`e.g. ${mixedName}`}
                  maxLength={32}
                  className="flex-1 min-w-0 px-3.5 py-2 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400 focus:border-blue-700"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  {justSaved ? <Check className="w-4 h-4" /> : <Bookmark className="w-4 h-4" />}
                  {justSaved ? 'Saved' : 'Save'}
                </button>
              </div>
            </form>
          </div>

          {/* Saved Combinations List */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 sm:p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-semibold text-gray-900">Saved Favorites</h3>
              <span className="text-xs font-mono-tabular text-gray-500">
                {savedCombos.length} saved
              </span>
            </div>

            {savedCombos.length === 0 ? (
              <p className="text-sm text-gray-500 py-4">
                No saved mixes yet. Pick two colors above and save your favorite recipe.
              </p>
            ) : (
              <ul className="divide-y divide-gray-100 max-h-80 overflow-y-auto pr-1">
                {savedCombos.map((combo) => (
                  <li
                    key={combo.id}
                    className="py-3 first:pt-0 last:pb-0 flex items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() => applyPreset(combo.colorA, combo.colorB, combo.ratioB)}
                      className="flex items-center gap-3 min-w-0 text-left group cursor-pointer"
                    >
                      <span
                        className="w-10 h-10 rounded-lg border border-black/10 shrink-0"
                        style={{ backgroundColor: combo.result }}
                      />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-gray-900 group-hover:text-blue-700 truncate transition-colors">
                          {combo.name}
                        </p>
                        <p className="text-xs font-mono-tabular text-gray-500">
                          {100 - combo.ratioB}% + {combo.ratioB}% · {combo.result}
                        </p>
                      </div>
                    </button>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSendToStudio(combo.result)}
                        aria-label={`Paint with ${combo.name}`}
                        title="Send to Practice Studio"
                        className="p-2 text-gray-500 hover:text-blue-700 hover:bg-blue-50 rounded-md transition-colors cursor-pointer"
                      >
                        <Palette className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => onDeleteCombo(combo.id)}
                        aria-label={`Delete ${combo.name}`}
                        title="Remove"
                        className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
