import { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bookmark,
  Brush,
  Check,
  CircleDot,
  Download,
  Eraser,
  Pencil,
  PenLine,
  Redo2,
  Trash2,
  Undo2,
} from 'lucide-react';
import {
  MIXER_STARTER_SWATCHES,
  SavedCombo,
  StudioUnderlay,
} from '../data/colorData';
import { getColorName, hexToRgb, mixPigments } from '../utils/colorMath';

interface PracticeStudioProps {
  activeColor: string;
  onChangeActiveColor: (hex: string) => void;
  underlay: StudioUnderlay;
  onChangeUnderlay: (u: StudioUnderlay) => void;
  savedCombos: SavedCombo[];
  onSaveCombo: (combo: Omit<SavedCombo, 'id' | 'createdAt'>) => void;
  onDeleteCombo: (id: string) => void;
}

type BrushType = 'pencil' | 'soft' | 'chalk' | 'hatch' | 'eraser';
type PaperType = 'white' | 'cotton' | 'tooth';

const BRUSH_LIST: { id: BrushType; label: string; icon: typeof Pencil }[] = [
  { id: 'pencil', label: 'Pencil', icon: Pencil },
  { id: 'soft', label: 'Soft Blend', icon: Brush },
  { id: 'chalk', label: 'Pastel', icon: CircleDot },
  { id: 'hatch', label: 'Hatching', icon: PenLine },
  { id: 'eraser', label: 'Eraser', icon: Eraser },
];

const UNDERLAY_OPTIONS: { id: StudioUnderlay; label: string }[] = [
  { id: 'sphere', label: 'Sphere' },
  { id: 'cube', label: 'Cube' },
  { id: 'cylinder', label: 'Cylinder' },
  { id: 'apple', label: 'Apple' },
  { id: 'value-strip', label: 'Value Strip' },
  { id: 'blank', label: 'Blank' },
];

const PAPER_META: Record<PaperType, { label: string; bg: string; className: string }> = {
  white: { label: 'Smooth', bg: '#FFFFFF', className: 'bg-white' },
  cotton: { label: 'Cotton', bg: '#FCFBF7', className: 'paper-cotton' },
  tooth: { label: 'Sketch', bg: '#F4F5F7', className: 'paper-tooth' },
};

const CANVAS_W = 900;
const CANVAS_H = 600;

function UnderlayGuide({ underlay }: { underlay: StudioUnderlay }) {
  if (underlay === 'blank') return null;

  return (
    <svg
      viewBox="0 0 900 600"
      className="absolute inset-0 w-full h-full pointer-events-none select-none opacity-45"
      aria-hidden="true"
    >
      {underlay === 'sphere' && (
        <g fill="none" stroke="#6B7280" strokeWidth="1.5" strokeDasharray="5 5">
          <line x1="60" y1="395" x2="840" y2="395" />
          <circle cx="420" cy="295" r="145" />
          <ellipse cx="520" cy="442" rx="135" ry="30" />
          {/* Light direction indicator */}
          <circle cx="195" cy="120" r="14" stroke="#9CA3AF" strokeDasharray="none" />
          <line x1="212" y1="134" x2="310" y2="205" stroke="#9CA3AF" />
        </g>
      )}
      {underlay === 'cube' && (
        <g fill="none" stroke="#6B7280" strokeWidth="1.6" strokeDasharray="5 4">
          <line x1="60" y1="430" x2="840" y2="430" />
          <polygon points="450,145 635,235 450,325 265,235" />
          <polygon points="265,235 450,325 450,485 265,395" />
          <polygon points="450,325 635,235 635,395 450,485" />
          <polygon points="450,485 635,452 745,395 635,395" stroke="#9CA3AF" />
        </g>
      )}
      {underlay === 'cylinder' && (
        <g fill="none" stroke="#6B7280" strokeWidth="1.6" strokeDasharray="5 4">
          <line x1="60" y1="445" x2="840" y2="445" />
          <ellipse cx="440" cy="175" rx="110" ry="36" />
          <line x1="330" y1="175" x2="330" y2="445" />
          <line x1="550" y1="175" x2="550" y2="445" />
          <path d="M330,445 A110,36 0 0 0 550,445" />
          <ellipse cx="560" cy="462" rx="125" ry="26" stroke="#9CA3AF" />
        </g>
      )}
      {underlay === 'apple' && (
        <g fill="none" stroke="#6B7280" strokeWidth="1.6" strokeDasharray="5 4">
          <line x1="60" y1="430" x2="840" y2="430" />
          <path d="M450,205 C395,165 295,195 300,315 C304,415 375,468 450,455 C525,468 596,415 600,315 C605,195 505,165 450,205 Z" />
          <path d="M450,210 C454,175 468,145 486,132" strokeDasharray="none" />
          <path d="M468,162 C508,140 532,148 548,176 C512,188 486,184 468,162 Z" />
          <ellipse cx="515" cy="462" rx="145" ry="24" stroke="#9CA3AF" />
        </g>
      )}
      {underlay === 'value-strip' && (
        <g fill="none" stroke="#6B7280" strokeWidth="1.5">
          {Array.from({ length: 7 }, (_, i) => (
            <g key={i}>
              <rect x={90 + i * 103} y={190} width={96} height={210} rx="6" strokeDasharray="5 4" />
              <text
                x={138 + i * 103}
                y={428}
                textAnchor="middle"
                fill="#6B7280"
                stroke="none"
                style={{ fontSize: '14px', fontFamily: 'IBM Plex Mono, monospace' }}
              >
                {i + 1}
              </text>
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}

export function PracticeStudio({
  activeColor,
  onChangeActiveColor,
  underlay,
  onChangeUnderlay,
  savedCombos,
  onSaveCombo,
  onDeleteCombo,
}: PracticeStudioProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);
  const historyRef = useRef<ImageData[]>([]);
  const redoRef = useRef<ImageData[]>([]);

  const [brush, setBrush] = useState<BrushType>('soft');
  const [brushSize, setBrushSize] = useState<number>(22);
  const [opacity, setOpacity] = useState<number>(55);
  const [paper, setPaper] = useState<PaperType>('cotton');
  const [showGuide, setShowGuide] = useState<boolean>(true);
  const [canUndo, setCanUndo] = useState<boolean>(false);
  const [canRedo, setCanRedo] = useState<boolean>(false);

  // Compact inline mixer state for mixing fresh shades directly inside Studio
  const [mixA, setMixA] = useState<string>('#D92B2B');
  const [mixB, setMixB] = useState<string>('#F6CE1B');
  const [mixRatio, setMixRatio] = useState<number>(50);
  const [saveLabel, setSaveLabel] = useState<string>('');
  const [justSaved, setJustSaved] = useState<boolean>(false);

  const mixedResult = useMemo(
    () => mixPigments(mixA, mixB, mixRatio / 100),
    [mixA, mixB, mixRatio]
  );

  const syncHistoryFlags = () => {
    setCanUndo(historyRef.current.length > 0);
    setCanRedo(redoRef.current.length > 0);
  };

  const pushSnapshot = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    try {
      const snap = ctx.getImageData(0, 0, canvas.width, canvas.height);
      historyRef.current.push(snap);
      if (historyRef.current.length > 24) historyRef.current.shift();
      redoRef.current = [];
      syncHistoryFlags();
    } catch {
      // Ignore rare memory issues
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    canvas.width = CANVAS_W;
    canvas.height = CANVAS_H;
  }, []);

  const getCanvasPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * CANVAS_W,
      y: ((e.clientY - rect.top) / rect.height) * CANVAS_H,
    };
  };

  const drawSegment = (
    from: { x: number; y: number },
    to: { x: number; y: number },
    pressureScale = 1
  ) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { r, g, b } = hexToRgb(activeColor);
    const alpha = Math.max(0.03, Math.min(1, (opacity / 100) * pressureScale));

    ctx.save();

    if (brush === 'eraser') {
      ctx.globalCompositeOperation = 'destination-out';
      ctx.strokeStyle = `rgba(0,0,0,${Math.min(1, alpha * 1.4)})`;
      ctx.lineWidth = brushSize * 1.3;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(from.x, from.y);
      ctx.lineTo(to.x, to.y);
      ctx.stroke();
      ctx.restore();
      return;
    }

    ctx.globalCompositeOperation = 'source-over';

    if (brush === 'soft') {
      const dist = Math.hypot(to.x - from.x, to.y - from.y);
      const steps = Math.max(1, Math.ceil(dist / (brushSize * 0.22)));
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const x = from.x + (to.x - from.x) * t;
        const y = from.y + (to.y - from.y) * t;
        const radius = brushSize * 0.8;
        const grad = ctx.createRadialGradient(x, y, 0, x, y, radius);
        grad.addColorStop(0, `rgba(${r},${g},${b},${alpha * 0.26})`);
        grad.addColorStop(1, `rgba(${r},${g},${b},0)`);
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
    } else if (brush === 'pencil') {
      const dist = Math.hypot(to.x - from.x, to.y - from.y);
      const steps = Math.max(1, Math.ceil(dist / 2));
      ctx.fillStyle = `rgba(${r},${g},${b},${alpha * 0.34})`;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const cx = from.x + (to.x - from.x) * t;
        const cy = from.y + (to.y - from.y) * t;
        const grains = Math.max(2, Math.round(brushSize * 0.35));
        for (let k = 0; k < grains; k++) {
          const rx = cx + (Math.random() - 0.5) * brushSize * 0.65;
          const ry = cy + (Math.random() - 0.5) * brushSize * 0.65;
          ctx.fillRect(rx, ry, 1.8, 1.8);
        }
      }
    } else if (brush === 'chalk') {
      const dist = Math.hypot(to.x - from.x, to.y - from.y);
      const steps = Math.max(1, Math.ceil(dist / 3.5));
      ctx.fillStyle = `rgba(${r},${g},${b},${alpha * 0.22})`;
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const cx = from.x + (to.x - from.x) * t;
        const cy = from.y + (to.y - from.y) * t;
        const dots = Math.max(4, Math.round(brushSize * 0.7));
        for (let k = 0; k < dots; k++) {
          const angle = Math.random() * Math.PI * 2;
          const rad = Math.sqrt(Math.random()) * brushSize * 0.65;
          ctx.fillRect(cx + Math.cos(angle) * rad, cy + Math.sin(angle) * rad, 2.2, 2.2);
        }
      }
    } else if (brush === 'hatch') {
      // Draws neat diagonal parallel hatching ticks along the cursor path
      ctx.strokeStyle = `rgba(${r},${g},${b},${Math.min(1, alpha * 0.8)})`;
      ctx.lineWidth = Math.max(1.1, brushSize * 0.06);
      ctx.lineCap = 'round';
      const dist = Math.hypot(to.x - from.x, to.y - from.y);
      const steps = Math.max(1, Math.ceil(dist / 6));
      const len = Math.max(10, brushSize * 0.9);
      for (let i = 0; i <= steps; i++) {
        const t = i / steps;
        const cx = from.x + (to.x - from.x) * t;
        const cy = from.y + (to.y - from.y) * t;
        ctx.beginPath();
        ctx.moveTo(cx - len * 0.45, cy + len * 0.45);
        ctx.lineTo(cx + len * 0.45, cy - len * 0.45);
        ctx.stroke();
      }
    }

    ctx.restore();
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    pushSnapshot();
    isDrawingRef.current = true;
    const pt = getCanvasPoint(e);
    lastPointRef.current = pt;
    const pressure = e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 1;
    drawSegment(pt, pt, pressure);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current || !lastPointRef.current) return;
    const pt = getCanvasPoint(e);
    const pressure = e.pointerType === 'pen' && e.pressure > 0 ? e.pressure : 1;
    drawSegment(lastPointRef.current, pt, pressure);
    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || historyRef.current.length === 0) return;
    const current = ctx.getImageData(0, 0, canvas.width, canvas.height);
    redoRef.current.push(current);
    const prev = historyRef.current.pop();
    if (prev) ctx.putImageData(prev, 0, 0);
    syncHistoryFlags();
  };

  const handleRedo = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx || redoRef.current.length === 0) return;
    const current = ctx.getImageData(0, 0, canvas.width, canvas.height);
    historyRef.current.push(current);
    const next = redoRef.current.pop();
    if (next) ctx.putImageData(next, 0, 0);
    syncHistoryFlags();
  };

  const handleClear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;
    pushSnapshot();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };

  const handleDownload = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const exportCanvas = document.createElement('canvas');
    exportCanvas.width = CANVAS_W;
    exportCanvas.height = CANVAS_H;
    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return;
    ctx.fillStyle = PAPER_META[paper].bg;
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);
    ctx.drawImage(canvas, 0, 0);
    const link = document.createElement('a');
    link.download = 'colorcraft-practice.png';
    link.href = exportCanvas.toDataURL('image/png');
    link.click();
  };

  const handleSaveInlineMix = (e: React.FormEvent) => {
    e.preventDefault();
    const label = saveLabel.trim() || `${getColorName(mixedResult)} Mix`;
    onSaveCombo({
      name: label,
      colorA: mixA,
      colorB: mixB,
      ratioB: mixRatio,
      result: mixedResult,
    });
    onChangeActiveColor(mixedResult);
    setSaveLabel('');
    setJustSaved(true);
    window.setTimeout(() => setJustSaved(false), 1600);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-6">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-blue-700">Digital Sketchpad</p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900">
            Practice Studio
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleUndo}
            disabled={!canUndo}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <Undo2 className="w-4 h-4" />
            Undo
          </button>
          <button
            type="button"
            onClick={handleRedo}
            disabled={!canRedo}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
          >
            <Redo2 className="w-4 h-4" />
            Redo
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-sm font-medium rounded-lg border border-gray-200 bg-white text-gray-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-colors cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            Clear
          </button>
          <button
            type="button"
            onClick={handleDownload}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg bg-gray-900 text-white hover:bg-gray-800 transition-colors cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Save PNG
          </button>
        </div>
      </div>

      {/* Main Studio Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Canvas Column */}
        <div className="xl:col-span-8 space-y-4">
          {/* Brush & Guide Strip */}
          <div className="bg-white border border-gray-200 rounded-xl p-3 sm:p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {BRUSH_LIST.map((item) => {
                const Icon = item.icon;
                const active = brush === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setBrush(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-gray-900 text-white'
                        : 'text-gray-700 bg-gray-100 hover:bg-gray-200'
                    }`}
                  >
                    <Icon className="w-3.5 h-3.5" />
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3 text-xs text-gray-600">
              <span>Paper:</span>
              <div className="inline-flex gap-1">
                {(Object.keys(PAPER_META) as PaperType[]).map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setPaper(p)}
                    className={`px-2.5 py-1 rounded-md font-medium border transition-colors cursor-pointer ${
                      paper === p
                        ? 'bg-blue-50 text-blue-800 border-blue-200'
                        : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                    }`}
                  >
                    {PAPER_META[p].label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Drawing Surface */}
          <div
            className={`relative w-full aspect-[3/2] rounded-2xl border border-gray-300 overflow-hidden shadow-sm ${PAPER_META[paper].className}`}
          >
            {showGuide && <UnderlayGuide underlay={underlay} />}
            <canvas
              ref={canvasRef}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              onPointerLeave={handlePointerUp}
              style={{ touchAction: 'none' }}
              className="relative z-10 w-full h-full cursor-crosshair block"
            />
          </div>

          {/* Practice Underlay Selector */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="text-xs font-medium text-gray-500 mr-1">Practice guide:</span>
              {UNDERLAY_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => {
                    onChangeUnderlay(opt.id);
                    setShowGuide(true);
                  }}
                  className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                    underlay === opt.id && showGuide
                      ? 'bg-gray-900 text-white border-gray-900'
                      : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {underlay !== 'blank' && (
              <button
                type="button"
                onClick={() => setShowGuide((v) => !v)}
                className="text-xs font-medium text-blue-700 hover:text-blue-800 cursor-pointer"
              >
                {showGuide ? 'Hide outline' : 'Show outline'}
              </button>
            )}
          </div>
        </div>

        {/* Tool Sidebar: Active Color, Brush Sliders, Inline Mixer & Favorites */}
        <div className="xl:col-span-4 space-y-5">
          {/* Active Color & Brush Controls */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-5">
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-3 min-w-0">
                <input
                  type="color"
                  aria-label="Pick active brush color"
                  value={activeColor}
                  onChange={(e) => onChangeActiveColor(e.target.value.toUpperCase())}
                  className="w-11 h-11 rounded-lg border border-gray-300 p-0.5 bg-white cursor-pointer shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-gray-900 truncate">
                    {getColorName(activeColor)}
                  </p>
                  <p className="text-xs font-mono-tabular text-gray-500">{activeColor}</p>
                </div>
              </div>
              <span className="text-xs text-gray-500">Active brush</span>
            </div>

            {/* Quick palette */}
            <div className="flex flex-wrap gap-1.5">
              {MIXER_STARTER_SWATCHES.map((sw) => (
                <button
                  key={sw.hex}
                  type="button"
                  onClick={() => {
                    onChangeActiveColor(sw.hex);
                    if (brush === 'eraser') setBrush('soft');
                  }}
                  title={sw.name}
                  className={`w-7 h-7 rounded-md border transition-transform hover:scale-110 cursor-pointer ${
                    activeColor.toUpperCase() === sw.hex.toUpperCase()
                      ? 'ring-2 ring-blue-700 ring-offset-1 border-transparent'
                      : 'border-black/15'
                  }`}
                  style={{ backgroundColor: sw.hex }}
                />
              ))}
            </div>

            {/* Brush Size & Pressure/Opacity */}
            <div className="space-y-4 pt-3 border-t border-gray-100">
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <label htmlFor="studio-size" className="font-medium text-gray-800">
                    Brush Size
                  </label>
                  <span className="font-mono-tabular text-gray-600">{brushSize} px</span>
                </div>
                <input
                  id="studio-size"
                  type="range"
                  min={4}
                  max={72}
                  value={brushSize}
                  onChange={(e) => setBrushSize(Number(e.target.value))}
                  className="studio-slider"
                />
              </div>

              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <label htmlFor="studio-opacity" className="font-medium text-gray-800">
                    Pressure / Opacity
                  </label>
                  <span className="font-mono-tabular text-gray-600">{opacity}%</span>
                </div>
                <input
                  id="studio-opacity"
                  type="range"
                  min={8}
                  max={100}
                  value={opacity}
                  onChange={(e) => setOpacity(Number(e.target.value))}
                  className="studio-slider"
                />
              </div>
            </div>
          </div>

          {/* Inline Shade Mixer */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-4">
            <h2 className="text-sm font-semibold text-gray-900">Quick Mix Palette</h2>

            <div className="flex items-center gap-3">
              <input
                type="color"
                aria-label="Mix color 1"
                value={mixA}
                onChange={(e) => setMixA(e.target.value.toUpperCase())}
                className="w-10 h-10 rounded-lg border border-gray-300 p-0.5 bg-white cursor-pointer"
              />
              <span className="text-gray-400 text-sm">+</span>
              <input
                type="color"
                aria-label="Mix color 2"
                value={mixB}
                onChange={(e) => setMixB(e.target.value.toUpperCase())}
                className="w-10 h-10 rounded-lg border border-gray-300 p-0.5 bg-white cursor-pointer"
              />
              <span className="text-gray-400 text-sm">=</span>
              <button
                type="button"
                onClick={() => {
                  onChangeActiveColor(mixedResult);
                  if (brush === 'eraser') setBrush('soft');
                }}
                title="Click to paint with this mixed shade"
                className="flex-1 h-10 rounded-lg border border-black/15 cursor-pointer transition-transform hover:scale-[1.02]"
                style={{ backgroundColor: mixedResult }}
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs text-gray-500 font-mono-tabular">
                <span>{100 - mixRatio}%</span>
                <span>{getColorName(mixedResult)}</span>
                <span>{mixRatio}%</span>
              </div>
              <input
                type="range"
                aria-label="Quick mix ratio"
                min={0}
                max={100}
                value={mixRatio}
                onChange={(e) => setMixRatio(Number(e.target.value))}
                className="studio-slider"
                style={{
                  background: `linear-gradient(to right, ${mixA}, ${mixedResult}, ${mixB})`,
                }}
              />
            </div>

            <form onSubmit={handleSaveInlineMix} className="flex gap-2">
              <input
                type="text"
                value={saveLabel}
                onChange={(e) => setSaveLabel(e.target.value)}
                placeholder="Name this mix..."
                maxLength={28}
                className="flex-1 min-w-0 px-3 py-1.5 text-sm border border-gray-300 rounded-lg bg-white text-gray-900 placeholder:text-gray-400"
              />
              <button
                type="submit"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-white bg-gray-900 hover:bg-gray-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {justSaved ? <Check className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                {justSaved ? 'Saved' : 'Save'}
              </button>
            </form>
          </div>

          {/* Saved Favorites */}
          <div className="bg-white border border-gray-200 rounded-2xl p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-semibold text-gray-900">Saved Combinations</h2>
              <span className="text-xs font-mono-tabular text-gray-500">
                {savedCombos.length}
              </span>
            </div>

            {savedCombos.length === 0 ? (
              <p className="text-xs text-gray-500 py-2">
                Mix colors above and click Save to keep your favorite shades handy.
              </p>
            ) : (
              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {savedCombos.map((combo) => (
                  <div
                    key={combo.id}
                    className="flex items-center justify-between gap-2 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        onChangeActiveColor(combo.result);
                        setMixA(combo.colorA);
                        setMixB(combo.colorB);
                        setMixRatio(combo.ratioB);
                        if (brush === 'eraser') setBrush('soft');
                      }}
                      className="flex items-center gap-2.5 min-w-0 text-left cursor-pointer"
                    >
                      <span
                        className="w-8 h-8 rounded-md border border-black/15 shrink-0"
                        style={{ backgroundColor: combo.result }}
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-gray-900 truncate">
                          {combo.name}
                        </p>
                        <p className="text-[11px] font-mono-tabular text-gray-500">
                          {combo.result}
                        </p>
                      </div>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteCombo(combo.id)}
                      aria-label={`Remove ${combo.name}`}
                      className="p-1.5 text-gray-400 hover:text-red-600 rounded-md transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
