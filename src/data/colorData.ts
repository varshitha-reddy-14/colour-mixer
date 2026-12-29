export type PageId = 'home' | 'mixer' | 'library' | 'shading' | 'lessons' | 'studio';

export type StudioUnderlay = 'blank' | 'sphere' | 'cube' | 'cylinder' | 'apple' | 'value-strip';

export interface SavedCombo {
  id: string;
  name: string;
  colorA: string;
  colorB: string;
  ratioB: number; // 0..100
  result: string;
  createdAt: number;
}

export interface MixerPreset {
  id: string;
  label: string;
  colorA: string;
  nameA: string;
  colorB: string;
  nameB: string;
  ratioB: number;
  note: string;
}

export type LibraryCategoryId =
  | 'primary'
  | 'secondary'
  | 'tertiary'
  | 'warm-cool'
  | 'complementary'
  | 'analogous'
  | 'pastel'
  | 'neutral';

export interface SwatchItem {
  name: string;
  hex: string;
  role: string;
  tip: string;
}

export interface HarmonyExample {
  title: string;
  description: string;
  colors: { name: string; hex: string }[];
  bestFor: string;
}

export interface LibraryCategory {
  id: LibraryCategoryId;
  label: string;
  headline: string;
  summary: string;
  ruleOfThumb: string;
  swatches?: SwatchItem[];
  groups?: { title: string; subtitle: string; swatches: SwatchItem[] }[];
  harmonies?: HarmonyExample[];
}

export type ShadingTechniqueId =
  | 'light-dark'
  | 'pressure'
  | 'blending'
  | 'hatching'
  | 'cross-hatching'
  | 'highlights-shadows';

export interface ShadingTutorial {
  id: ShadingTechniqueId;
  number: string;
  title: string;
  difficulty: 'Beginner' | 'Intermediate';
  shortSummary: string;
  keyTakeaway: string;
  steps: string[];
  mistakesToAvoid: string;
  practiceUnderlay: StudioUnderlay;
}

export interface DrawingLessonStep {
  title: string;
  instruction: string;
  tip: string;
}

export interface DrawingLesson {
  id: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  number: string;
  title: string;
  duration: string;
  medium: string;
  image?: string;
  imageAlt?: string;
  svgTheme?: 'cube' | 'sky';
  summary: string;
  materials: string[];
  palette: { name: string; hex: string }[];
  practiceUnderlay: StudioUnderlay;
  steps: DrawingLessonStep[];
}

export const HERO_IMAGE = '/src/assets/images/hero_color_atelier_1798560707158.jpg';

export const MIXER_STARTER_SWATCHES: { name: string; hex: string }[] = [
  { name: 'Cadmium Red', hex: '#D92B2B' },
  { name: 'Cadmium Yellow', hex: '#F6CE1B' },
  { name: 'Ultramarine Blue', hex: '#1E4DB7' },
  { name: 'Titanium White', hex: '#FAFAFA' },
  { name: 'Ivory Black', hex: '#1F2024' },
  { name: 'Emerald Green', hex: '#1D8A4E' },
  { name: 'Burnt Sienna', hex: '#A44D28' },
  { name: 'Cobalt Teal', hex: '#168E9B' },
  { name: 'Crimson Rose', hex: '#BE255A' },
  { name: 'Violet', hex: '#6334A6' },
  { name: 'Yellow Ochre', hex: '#C89B2D' },
  { name: 'Orange', hex: '#EB6D1E' },
];

export const MIXER_PRESETS: MixerPreset[] = [
  {
    id: 'red-yellow',
    label: 'Red + Yellow = Orange',
    colorA: '#D92B2B',
    nameA: 'Red',
    colorB: '#F6CE1B',
    nameB: 'Yellow',
    ratioB: 52,
    note: 'A warm primary pair. Add more yellow for bright tangerine, or more red for fiery vermilion.',
  },
  {
    id: 'blue-yellow',
    label: 'Blue + Yellow = Green',
    colorA: '#1E4DB7',
    nameA: 'Blue',
    colorB: '#F6CE1B',
    nameB: 'Yellow',
    ratioB: 55,
    note: 'Shift toward yellow for sunny leaf greens, or push toward blue for cool pine and ocean shades.',
  },
  {
    id: 'red-blue',
    label: 'Red + Blue = Purple',
    colorA: '#D92B2B',
    nameA: 'Red',
    colorB: '#1E4DB7',
    nameB: 'Blue',
    ratioB: 50,
    note: 'Mixing two strong pigments deepens value. Add a touch of white to reveal lavender or plum.',
  },
  {
    id: 'orange-blue',
    label: 'Orange + Blue = Brown',
    colorA: '#EB6D1E',
    nameA: 'Orange',
    colorB: '#1E4DB7',
    nameB: 'Blue',
    ratioB: 44,
    note: 'Complementary colors cancel each other out into natural browns and muted grays—perfect for realistic shadows.',
  },
  {
    id: 'red-white',
    label: 'Red + White = Pastel Pink',
    colorA: '#D92B2B',
    nameA: 'Red',
    colorB: '#FAFAFA',
    nameB: 'White',
    ratioB: 68,
    note: 'Adding white raises lightness and creates a soft tint ideal for petals, skies, and highlights.',
  },
  {
    id: 'blue-white',
    label: 'Blue + White = Sky Blue',
    colorA: '#1E4DB7',
    nameA: 'Blue',
    colorB: '#FAFAFA',
    nameB: 'White',
    ratioB: 62,
    note: 'Use airy light blues for clear skies, reflections on water, and distant atmospheric mountains.',
  },
];

export const DEFAULT_SAVED_COMBOS: SavedCombo[] = [
  {
    id: 'starter-sunset',
    name: 'Sunset Orange',
    colorA: '#D92B2B',
    colorB: '#F6CE1B',
    ratioB: 50,
    result: '#E77B23',
    createdAt: 1710000000001,
  },
  {
    id: 'starter-meadow',
    name: 'Spring Meadow',
    colorA: '#1E4DB7',
    colorB: '#F6CE1B',
    ratioB: 60,
    result: '#4C9E59',
    createdAt: 1710000000002,
  },
  {
    id: 'starter-lavender',
    name: 'Soft Lavender',
    colorA: '#6334A6',
    colorB: '#FAFAFA',
    ratioB: 60,
    result: '#B199CF',
    createdAt: 1710000000003,
  },
];

export const LIBRARY_CATEGORIES: LibraryCategory[] = [
  {
    id: 'primary',
    label: 'Primary',
    headline: 'Primary Colors',
    summary: 'The three foundation pigments you cannot create by mixing other colors. Nearly every hue in your palette starts here.',
    ruleOfThumb: 'Begin with just red, yellow, and blue to train your eye before expanding to tube shortcuts.',
    swatches: [
      {
        name: 'Cadmium Red',
        hex: '#D92B2B',
        role: 'Warm foundation',
        tip: 'High visual energy; dominates mixes quickly, so add it gradually.',
      },
      {
        name: 'Cadmium Yellow',
        hex: '#F6CE1B',
        role: 'Brightest primary',
        tip: 'The lightest value on the wheel; easily darkened by small drops of blue or red.',
      },
      {
        name: 'Ultramarine Blue',
        hex: '#1E4DB7',
        role: 'Deep cool anchor',
        tip: 'Creates rich violets with red and velvety shadows when paired with burnt sienna.',
      },
    ],
  },
  {
    id: 'secondary',
    label: 'Secondary',
    headline: 'Secondary Colors',
    summary: 'Created by mixing two primary pigments in roughly equal amounts. They sit halfway between the primaries on the color wheel.',
    ruleOfThumb: 'Red + Yellow = Orange, Yellow + Blue = Green, Blue + Red = Purple.',
    swatches: [
      {
        name: 'Tangerine Orange',
        hex: '#EB6D1E',
        role: 'Red + Yellow',
        tip: 'Use with blue shadows for glowing sunsets, citrus fruit, and warm terracotta.',
      },
      {
        name: 'Leaf Green',
        hex: '#228B4E',
        role: 'Yellow + Blue',
        tip: 'Warm it up with extra yellow ochre or ochre-red to avoid artificial neon foliage.',
      },
      {
        name: 'Royal Violet',
        hex: '#6B36A8',
        role: 'Blue + Red',
        tip: 'Great for deepening shadows on yellow objects without relying on flat black.',
      },
    ],
  },
  {
    id: 'tertiary',
    label: 'Tertiary',
    headline: 'Tertiary Colors',
    summary: 'The six nuanced bridge colors made by mixing a primary with its neighboring secondary. Always named primary-first.',
    ruleOfThumb: 'Use tertiary colors to make artwork feel natural, painterly, and less like flat primary blocks.',
    swatches: [
      { name: 'Red-Orange', hex: '#E34B26', role: 'Primary + Secondary', tip: 'Vibrant autumn leaves and warm brick.' },
      { name: 'Yellow-Orange', hex: '#F2A01C', role: 'Primary + Secondary', tip: 'Honey, candlelight, and sunlit highlights.' },
      { name: 'Yellow-Green', hex: '#7DB82C', role: 'Primary + Secondary', tip: 'New spring buds and backlit grass.' },
      { name: 'Blue-Green', hex: '#14848F', role: 'Primary + Secondary', tip: 'Deep sea glass, cypress trees, and cool shadows.' },
      { name: 'Blue-Violet', hex: '#3D3B9E', role: 'Primary + Secondary', tip: 'Twilight skies and crisp winter snow shadows.' },
      { name: 'Red-Violet', hex: '#A52B6E', role: 'Primary + Secondary', tip: 'Plum skins, roses, and rich dusk clouds.' },
    ],
  },
  {
    id: 'warm-cool',
    label: 'Warm & Cool',
    headline: 'Warm & Cool Temperatures',
    summary: 'Warm colors evoke sunlight and appear to step forward toward the viewer. Cool colors evoke water and sky, gently receding into space.',
    ruleOfThumb: 'Pair warm highlights with slightly cooler shadows (or vice versa) to make flat drawings feel three-dimensional.',
    groups: [
      {
        title: 'Warm Colors',
        subtitle: 'Advance forward · Energetic, sunlit, inviting',
        swatches: [
          { name: 'Crimson', hex: '#C92C2C', role: 'Warm', tip: 'Strong focal point color.' },
          { name: 'Vermilion', hex: '#E85D2A', role: 'Warm', tip: 'Fiery sunlit edge tones.' },
          { name: 'Amber Gold', hex: '#EE9E23', role: 'Warm', tip: 'Soft glowing afternoon light.' },
          { name: 'Sun Yellow', hex: '#F4CE2A', role: 'Warm', tip: 'Brightest warm accent.' },
        ],
      },
      {
        title: 'Cool Colors',
        subtitle: 'Recede backward · Calm, atmospheric, shaded',
        swatches: [
          { name: 'Seafoam', hex: '#289B8B', role: 'Cool', tip: 'Fresh mid-distance foliage.' },
          { name: 'Cerulean', hex: '#217EC6', role: 'Cool', tip: 'Open daylight sky.' },
          { name: 'Cobalt', hex: '#274FA6', role: 'Cool', tip: 'Reliable shadow cooler.' },
          { name: 'Indigo', hex: '#48388F', role: 'Cool', tip: 'Deep night and dusk tones.' },
        ],
      },
    ],
  },
  {
    id: 'complementary',
    label: 'Complementary',
    headline: 'Complementary Pairs',
    summary: 'Colors directly opposite each other on the color wheel. Side by side they create maximum contrast; mixed together they neutralize into rich grays and browns.',
    ruleOfThumb: 'Let one color cover 70–80% of your piece and save its opposite as a sharp accent.',
    harmonies: [
      {
        title: 'Red & Green',
        description: 'Classic botanical tension. A tiny spark of red draws immediate focus against leafy greens.',
        colors: [
          { name: 'Tomato Red', hex: '#D13630' },
          { name: 'Muted Sage', hex: '#7DA282' },
          { name: 'Forest Green', hex: '#247348' },
          { name: 'Earth Shadow', hex: '#5D5242' },
        ],
        bestFor: 'Apples, florals, and landscape focal points',
      },
      {
        title: 'Blue & Orange',
        description: 'The most popular lighting pair in illustration and film: warm golden light against cool twilight shadow.',
        colors: [
          { name: 'Cobalt Blue', hex: '#2352A8' },
          { name: 'Sky Mist', hex: '#88AED6' },
          { name: 'Burnt Orange', hex: '#E07229' },
          { name: 'Warm Clay', hex: '#826455' },
        ],
        bestFor: 'Golden hour scenes, coastal studies, portraits',
      },
      {
        title: 'Yellow & Purple',
        description: 'High value contrast as well as hue contrast. Soft yellow highlights glow beside velvety violet shadows.',
        colors: [
          { name: 'Lemon Yellow', hex: '#F3D232' },
          { name: 'Cream Glow', hex: '#F7EBA6' },
          { name: 'Deep Violet', hex: '#5E3899' },
          { name: 'Dusty Plum', hex: '#7D6A7B' },
        ],
        bestFor: 'Lemons, still life fruit, sunlit interiors',
      },
    ],
  },
  {
    id: 'analogous',
    label: 'Analogous',
    headline: 'Analogous Harmonies',
    summary: 'Three or four neighboring hues sitting right next to each other on the wheel. Because they share a common pigment, they always look calm and cohesive.',
    ruleOfThumb: 'Vary the lightness (light, medium, dark) so neighboring hues never blur together.',
    harmonies: [
      {
        title: 'Meadow Walk',
        description: 'Sunlit yellow flowing smoothly into fresh chartreuse, grass green, and deep teal.',
        colors: [
          { name: 'Sun Yellow', hex: '#EFCF3A' },
          { name: 'Chartreuse', hex: '#94BE39' },
          { name: 'Leaf Green', hex: '#348C50' },
          { name: 'Deep Teal', hex: '#1B6B73' },
        ],
        bestFor: 'Botanical studies and rolling hills',
      },
      {
        title: 'Coastal Tide',
        description: 'Cool neighboring blues and greens that evoke calm water, mist, and sky.',
        colors: [
          { name: 'Mint Teal', hex: '#3BA39E' },
          { name: 'Cerulean', hex: '#2882BD' },
          { name: 'Ultramarine', hex: '#2A4F9E' },
          { name: 'Deep Indigo', hex: '#283066' },
        ],
        bestFor: 'Seascapes, rain scenes, serene portraits',
      },
      {
        title: 'Evening Ember',
        description: 'A glowing transition from rose red through fiery orange into golden amber.',
        colors: [
          { name: 'Rose Crimson', hex: '#B82D50' },
          { name: 'Scarlet', hex: '#D6452E' },
          { name: 'Marigold', hex: '#EA8623' },
          { name: 'Warm Gold', hex: '#F3C13B' },
        ],
        bestFor: 'Sunsets, autumn forests, cozy interiors',
      },
    ],
  },
  {
    id: 'pastel',
    label: 'Pastel',
    headline: 'Pastel Tints',
    summary: 'Soft, airy colors created by mixing generous amounts of white into pure pigments. Raising the value lowers visual tension and adds gentle atmosphere.',
    ruleOfThumb: 'Mix a tiny bit of gray or complementary hue into a pastel if it starts to look chalky.',
    swatches: [
      { name: 'Blush Rose', hex: '#F3C6CF', role: 'Red + White', tip: 'Delicate flower petals and warm skin glow.' },
      { name: 'Peach Cream', hex: '#F7D2B6', role: 'Orange + White', tip: 'Early sunrise sky and soft stone.' },
      { name: 'Buttercream', hex: '#F7EAB2', role: 'Yellow + White', tip: 'Gentle ambient sunlight on pale walls.' },
      { name: 'Soft Sage', hex: '#C7E0C9', role: 'Green + White', tip: 'Distant misty trees and eucalyptus.' },
      { name: 'Powder Blue', hex: '#C3DCF2', role: 'Blue + White', tip: 'Airy horizon light and reflection.' },
      { name: 'Mist Lavender', hex: '#D8CBEB', role: 'Violet + White', tip: 'Soft cool shadow tint on bright paper.' },
    ],
  },
  {
    id: 'neutral',
    label: 'Neutral',
    headline: 'Neutrals & Earth Tones',
    summary: 'Low-saturation colors that give the viewer’s eye a place to rest and make your bright focal colors sing.',
    ruleOfThumb: 'Instead of relying only on flat gray from black + white, mix subtle warm or cool chromatic grays from complements.',
    swatches: [
      { name: 'Paper White', hex: '#F6F4EF', role: 'Lightest neutral', tip: 'Leave unpainted paper for crispest highlights.' },
      { name: 'Warm Stone', hex: '#D1CCC2', role: 'Light warm gray', tip: 'Ideal background wash for bright objects.' },
      { name: 'Slate Mist', hex: '#8F97A3', role: 'Mid cool gray', tip: 'Soft metallic sheen and overcast sky.' },
      { name: 'Raw Umber', hex: '#7D6A54', role: 'Earthy neutral', tip: 'Tree bark, ceramic pottery, and wood grain.' },
      { name: 'Burnt Sienna', hex: '#9A5536', role: 'Warm earth', tip: 'Pairs with ultramarine for classic chromatic darks.' },
      { name: 'Charcoal Ink', hex: '#282B31', role: 'Deep anchor', tip: 'Use sparingly for crispest core crevices.' },
    ],
  },
];

export const SHADING_TUTORIALS: ShadingTutorial[] = [
  {
    id: 'light-dark',
    number: '01',
    title: 'Light vs Dark (Value Scale)',
    difficulty: 'Beginner',
    shortSummary: 'Value is how light or dark a shade looks—it creates far more realism than hue alone.',
    keyTakeaway: 'Aim for at least 5 clear steps from pure paper white to deep graphite shadow.',
    steps: [
      'Draw a strip of 5 to 9 equal boxes on your paper.',
      'Leave box 1 completely untouched white paper to serve as your brightest highlight.',
      'Fill the final box with your darkest confident layer without tearing the paper.',
      'Step gently across the middle boxes, checking by squinting to ensure even visual jumps.',
    ],
    mistakesToAvoid: 'Stopping too early in the light-to-mid grays—fear of going dark makes drawings look flat and washed out.',
    practiceUnderlay: 'value-strip',
  },
  {
    id: 'pressure',
    number: '02',
    title: 'Pencil Pressure Control',
    difficulty: 'Beginner',
    shortSummary: 'Let the weight of your hand—not wrist strain—transition seamlessly from whisper-light haze to dark core shadow.',
    keyTakeaway: 'Hold the pencil farther back for light, airy strokes; choke down near the tip for sharp dark accents.',
    steps: [
      'Hold the pencil lightly in the middle with relaxed fingers.',
      'Lay down wide overlapping strokes using only the pencil’s own weight.',
      'Move your grip slightly forward and make a second gentle pass to build depth.',
      'Reserve heavy pressure strictly for crisp cast-shadow edges and deep crevices.',
    ],
    mistakesToAvoid: 'Pressing hard on the very first layer, which crushes the paper tooth and prevents smooth layering later.',
    practiceUnderlay: 'value-strip',
  },
  {
    id: 'blending',
    number: '03',
    title: 'Smooth Blending',
    difficulty: 'Beginner',
    shortSummary: 'Create seamless tonal transitions with gentle layering, soft circular motions, or a paper blending stump.',
    keyTakeaway: 'Good blending starts with even pencil shading first; rubbing uneven scribbles just spreads blotches.',
    steps: [
      'Shade with small, tight, overlapping ovals to fill in white speckles evenly.',
      'Keep your transitions slow and wide—overlap each lighter pass slightly into the darker zone.',
      'Lightly soften the boundary with a tissue, fingertip, or blending tool (or the Soft Blend brush in Studio).',
      'Lift back crisp highlights with an eraser so edges stay clean and sculptural.',
    ],
    mistakesToAvoid: 'Over-blending the entire drawing until every highlight disappears into a muddy, uniform gray.',
    practiceUnderlay: 'sphere',
  },
  {
    id: 'hatching',
    number: '04',
    title: 'Hatching',
    difficulty: 'Beginner',
    shortSummary: 'Parallel lines drawn in one direction. Tighter spacing and thicker lines instantly make shadows feel darker.',
    keyTakeaway: 'Follow the curve of the object (contour hatching) to wrap tone naturally around three-dimensional forms.',
    steps: [
      'Use confident, even wrist or forearm strokes pointing in the same direction.',
      'Keep lines farther apart where light hits the form directly.',
      'Draw strokes closer together and slightly heavier as the surface turns away from the light.',
      'Gently curve your lines around rounded forms like apples, cylinders, or sleeves.',
    ],
    mistakesToAvoid: 'Chicken-scratching short hesitant dashes with mismatched angles.',
    practiceUnderlay: 'cylinder',
  },
  {
    id: 'cross-hatching',
    number: '05',
    title: 'Cross-Hatching',
    difficulty: 'Intermediate',
    shortSummary: 'Layer a second (and third) set of angled parallel lines over your first pass to build rich, luminous depth.',
    keyTakeaway: 'Angle intersecting lines at 30°–60° rather than stiff 90° plaid grids for a fluid, organic drawing feel.',
    steps: [
      'Start with an even layer of parallel hatching across the entire shadow side.',
      'Add a second set angled slightly across the first, concentrating in the midtone and core shadow.',
      'Layer a third darker pass strictly inside the core shadow and underneath the object.',
      'Keep the lightest highlight zone totally untouched or lightly ticked.',
    ],
    mistakesToAvoid: 'Crossing lines at harsh 90° right angles, which flattens curved surfaces into a wire screen.',
    practiceUnderlay: 'cube',
  },
  {
    id: 'highlights-shadows',
    number: '06',
    title: 'Highlights & Shadows',
    difficulty: 'Intermediate',
    shortSummary: 'Every believable 3D form shares the same five lighting zones: Highlight, Midtone, Core Shadow, Reflected Light, and Cast Shadow.',
    keyTakeaway: 'The dark core shadow is never quite at the very edge—a soft sliver of bounce light separates the object from the table.',
    steps: [
      'Pick one clear light direction before drawing your very first line.',
      'Locate the brightest specular highlight facing straight toward the light source.',
      'Wrap the core shadow band along the terminator where the form turns away from light.',
      'Leave a subtle lighter strip (reflected light) along the bottom shadow rim, then anchor the form with a soft-edged cast shadow.',
    ],
    mistakesToAvoid: 'Drawing a dark outline around the light side or making the reflected light as bright as the main highlight.',
    practiceUnderlay: 'sphere',
  },
];

export const DRAWING_LESSONS: DrawingLesson[] = [
  {
    id: 'lesson-sphere',
    level: 'Beginner',
    number: '01',
    title: 'Shade Your First 3D Sphere',
    duration: '15 min',
    medium: 'Graphite Pencil',
    image: '/src/assets/images/lesson_sphere_shading_1798560707616.jpg',
    imageAlt: 'Pencil drawing of a shaded sphere demonstrating highlight, core shadow, reflected light, and cast shadow',
    summary: 'Learn the five essential lighting zones on the simplest 3D form—once you master a sphere, you can shade apples, faces, and planets.',
    materials: ['HB & 2B pencil (or Digital Graphite)', 'Soft eraser', 'Blending tool'],
    palette: [
      { name: 'Highlight', hex: '#F9FAFB' },
      { name: 'Halftone', hex: '#C4C8CE' },
      { name: 'Core Shadow', hex: '#4B5058' },
      { name: 'Reflected Light', hex: '#9499A2' },
    ],
    practiceUnderlay: 'sphere',
    steps: [
      {
        title: 'Mark the circle & horizon line',
        instruction: 'Lightly sketch your circle and a faint horizontal table line slightly behind the middle.',
        tip: 'Keep outline pressure whisper-light so it disappears cleanly into your shading.',
      },
      {
        title: 'Map the shadow crescent',
        instruction: 'Draw a soft curved band opposite your light source and sketch the stretched oval cast shadow on the table.',
        tip: 'Notice the cast shadow is crispest right where the sphere touches the surface.',
      },
      {
        title: 'Layer core shadow & midtones',
        instruction: 'Build the darkest arc along the core shadow band, feathering gradually outward into soft midtones.',
        tip: 'Leave the highlight spot pure bright paper rather than erasing it later.',
      },
      {
        title: 'Preserve subtle reflected light',
        instruction: 'Keep a faint glow along the lower-right rim inside the shadow side so the sphere feels round and luminous.',
        tip: 'If the reflected light looks too bright, lightly tap it back with mid-gray.',
      },
    ],
  },
  {
    id: 'lesson-cube',
    level: 'Beginner',
    number: '02',
    title: 'Value Planes on a Simple Cube',
    duration: '12 min',
    medium: 'Pencil & Hatching',
    svgTheme: 'cube',
    summary: 'Train your eye to separate light, medium, and dark values into three unmistakable flat planes with crisp directional hatching.',
    materials: ['Pencil or Hatching Pen', 'Clean eraser', 'Practice grid paper'],
    palette: [
      { name: 'Top Lit Plane', hex: '#EEF0F4' },
      { name: 'Side Mid Plane', hex: '#9BA3AF' },
      { name: 'Shadow Plane', hex: '#3E4552' },
      { name: 'Cast Shadow', hex: '#282E3A' },
    ],
    practiceUnderlay: 'cube',
    steps: [
      {
        title: 'Assign three clear values',
        instruction: 'Choose the top plane for light (10%), left plane for midtone (45%), and right plane for shadow (80%).',
        tip: 'Never let two adjacent faces share the exact same shade of gray.',
      },
      {
        title: 'Hatch along the angle of each face',
        instruction: 'Run parallel diagonal strokes across the midtone face with steady spacing.',
        tip: 'Consistent stroke direction immediately makes planes feel flat and solid.',
      },
      {
        title: 'Cross-hatch the shadow side',
        instruction: 'Add a second angled pass on the shaded plane to push it cleanly away from the light.',
        tip: 'Let edges do the talking—skip thick black cartoon outlines.',
      },
    ],
  },
  {
    id: 'lesson-still-life',
    level: 'Intermediate',
    number: '03',
    title: 'Warm Light, Cool Shadows Still Life',
    duration: '25 min',
    medium: 'Colored Pencil',
    image: '/src/assets/images/lesson_still_life_fruit_1798560708433.jpg',
    imageAlt: 'Colored pencil still life drawing of a red apple and yellow pear with soft purple shadows',
    summary: 'Move beyond grayscale shading! Discover why layering cool purple-blue into a red apple’s shadow looks far richer than adding black.',
    materials: ['Red, Yellow, Orange, Purple & Blue', 'White highlight tool', 'Soft blending brush'],
    palette: [
      { name: 'Apple Red', hex: '#D93B32' },
      { name: 'Warm Bounce', hex: '#ED8B2E' },
      { name: 'Pear Yellow', hex: '#EFCF2F' },
      { name: 'Cool Shadow', hex: '#6F638E' },
    ],
    practiceUnderlay: 'apple',
    steps: [
      {
        title: 'Block the local base color',
        instruction: 'Fill the fruit gently with its true daylight color, leaving bright specular highlights open.',
        tip: 'Mix warm yellow into your red transitions near the sunlit upper cheek.',
      },
      {
        title: 'Warm the transition edge',
        instruction: 'Dust a band of orange-gold between the bright highlight and the deeper shadow turn.',
        tip: 'Skin and fruit glow brightest right at the border where light bends around the curve.',
      },
      {
        title: 'Cool the cast shadows',
        instruction: 'Use muted violet-gray underneath the apple and pear instead of dull pure black.',
        tip: 'Warm fruit plus cool shadow creates immediate depth and atmosphere.',
      },
      {
        title: 'Add reflected bounce color',
        instruction: 'Tuck a whisper of yellow-orange along the shadow side where the neighboring fruit reflects light.',
        tip: 'Close neighbors always exchange a tiny bit of their color.',
      },
    ],
  },
  {
    id: 'lesson-botanical',
    level: 'Intermediate',
    number: '04',
    title: 'Analogous Botanical Layering',
    duration: '22 min',
    medium: 'Watercolor / Wash',
    image: '/src/assets/images/lesson_botanical_color_1798560708245.jpg',
    imageAlt: 'Watercolor study of three overlapping leaves painted with analogous yellow-green, emerald, and cool teal hues',
    summary: 'Mix harmonious greens naturally from yellow, blue, and subtle teal—avoiding harsh straight-from-the-tube foliage.',
    materials: ['Yellow, Emerald Green, Teal & Blue', 'Round soft brush', 'Fine hatching pen'],
    palette: [
      { name: 'Chartreuse Tip', hex: '#A9C248' },
      { name: 'Mid Leaf', hex: '#3B9474' },
      { name: 'Cool Teal Fold', hex: '#1B6E75' },
      { name: 'Deep Vein', hex: '#1B4347' },
    ],
    practiceUnderlay: 'blank',
    steps: [
      {
        title: 'Lay down sunlit yellow-green first',
        instruction: 'Use a diluted wash across the leaf facing the window light.',
        tip: 'Lightest layers always come first in transparent mediums.',
      },
      {
        title: 'Drop deeper teal where leaves overlap',
        instruction: 'Introduce cool blue-green along the cast shadow edge beneath the foreground leaf.',
        tip: 'Push shadows cooler so overlapping leaves separate clearly.',
      },
      {
        title: 'Trace delicate veins last',
        instruction: 'Wait until the broad washes settle, then add crisp tapering lines curving outward toward each tip.',
        tip: 'Keep pressure feather-light so veins integrate naturally with the color.',
      },
    ],
  },
  {
    id: 'lesson-sky',
    level: 'Advanced',
    number: '05',
    title: 'Atmospheric Depth & Dusk Gradient',
    duration: '28 min',
    medium: 'Mixed Color Wash',
    svgTheme: 'sky',
    summary: 'Master smooth horizontal pigment blends from warm horizon amber to cool twilight cobalt while controlling saturation across distance.',
    materials: ['Ultramarine, Violet, Rose & Amber', 'Wide blending brush', 'Practice Studio canvas'],
    palette: [
      { name: 'Zenith Cobalt', hex: '#284A8F' },
      { name: 'Twilight Violet', hex: '#7A5993' },
      { name: 'Horizon Rose', hex: '#D97B7C' },
      { name: 'Afterglow Amber', hex: '#F3C776' },
    ],
    practiceUnderlay: 'blank',
    steps: [
      {
        title: 'Understand the muddy-middle trap',
        instruction: 'Direct blue + yellow makes green—to transition cleanly from blue sky to warm amber, bridge through soft rose or lavender.',
        tip: 'Try testing this pair in the Color Mixer before painting!',
      },
      {
        title: 'Soften horizon contrast',
        instruction: 'Fade distant ridge silhouettes lighter and cooler as they sit farther away.',
        tip: 'Reserve your darkest, sharpest values strictly for the closest foreground.',
      },
      {
        title: 'Balance warm and cool areas',
        instruction: 'Let cool twilight fill the upper 60% so the glowing amber sliver commands effortless focus.',
        tip: 'Less warm glow always feels brighter than flooding the whole sky.',
      },
    ],
  },
  {
    id: 'lesson-portrait',
    level: 'Advanced',
    number: '06',
    title: 'Sculpting Form with Light Planes',
    duration: '35 min',
    medium: 'Charcoal & Graphite',
    image: '/src/assets/images/lesson_portrait_lighting_1798560708762.jpg',
    imageAlt: 'Classical charcoal and graphite study of a faceted plaster head illuminated by soft side window light',
    summary: 'Break complex portraits into crisp geometric value planes so lighting feels architectural, believable, and effortless to shade.',
    materials: ['Soft Charcoal / Graphite', 'Blending tool', 'Kneaded eraser'],
    palette: [
      { name: 'Brow Light', hex: '#F3F2EE' },
      { name: 'Mid Plane', hex: '#A5A5A2' },
      { name: 'Core Shadow', hex: '#3B3C3A' },
      { name: 'Background Dark', hex: '#1E201E' },
    ],
    practiceUnderlay: 'sphere',
    steps: [
      {
        title: 'Squint to group lights and darks',
        instruction: 'Simplify the whole subject into just two families first: everything touched by direct light, and everything turned away.',
        tip: 'This single habit separates confident artists from hesitant beginners.',
      },
      {
        title: 'Carve major planes cleanly',
        instruction: 'Shade the side of the nose, underside of the brow, and cheek plane as crisp shapes before softening transitions.',
        tip: 'Sharp planar changes act like structural scaffolding for realistic portraits.',
      },
      {
        title: 'Balance hard vs. soft edges',
        instruction: 'Keep cast shadow borders crisp and roll rounded cheek halftones softly with your blending brush.',
        tip: 'Edge variety creates instant drama and photographic realism.',
      },
      {
        title: 'Deepen the background behind the light side',
        instruction: 'Anchor bright light planes against a darker backdrop so light seems to radiate directly off the paper.',
        tip: 'Contrast is relative—surrounding darks make highlights shine brighter.',
      },
    ],
  },
];
