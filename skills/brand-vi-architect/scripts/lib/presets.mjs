/**
 * Brand VI Architect v8.0 — Canonical Design System Presets & Spec Resolver
 *
 * Unifies:
 *   - 12 Curated Palettes: 6 Oriental Ink-Wash & Shanshui (p7–p12) + 6 Modern Global (p1–p6)
 *   - Infinite Non-Colliding OKLCH Custom/Seed Engine (deriveBrandRamp + customPaletteData)
 *   - 8 Typography Voices (incl. Song Woodblock Serif f7 & Ink Calligraphy f8)
 *   - 9 Supergraphic Motifs (incl. Procedural Shanshui m6, Dry-Brush Ink m7, Seal Stamp m8, Song Lattice m9)
 *   - 7 Geometry & Material Systems (incl. Song Scroll Double-Rule b6 & Jade Chamfer b7 + Xuan Paper Grain)
 *   - 6 Brand Voices (incl. Oriental Poetic Restraint v6)
 *   - Full WCAG 2.2 + APCA (Lc) contrast verification
 */

import {
  contrastRatio,
  wcagGrade,
  apcaContrast,
  apcaGrade,
  deriveBrandRamp,
  deriveHarmonizedSemantics,
  normalizeHex,
  hexToOklch,
  formatOklch
} from './color-math.mjs';
import { ORIENTAL_PALETTES, findNearestTraditionalColor } from './traditional-colors.mjs';

export const SEMANTIC_COLORS = {
  light: {
    okText: '#1F5135', okBg: '#EFF6F1', okLine: '#A3CBB3',
    warnText: '#7A5416', warnBg: '#FAF6EC', warnLine: '#D8BE88',
    errText: '#9B2C2C', errBg: '#FDF2F2', errLine: '#E0A3A3',
    infoText: '#1F3B5C', infoBg: '#F2F6FA', infoLine: '#C2D3E6'
  },
  dark: {
    okText: '#8CE0B0', okBg: '#12261B', okLine: '#2B5B40',
    warnText: '#F0C87A', warnBg: '#271E0F', warnLine: '#63491E',
    errText: '#F7A8A8', errBg: '#2B1414', errLine: '#6B2B2B',
    infoText: '#9EC5F0', infoBg: '#122030', infoLine: '#2B4B6E'
  }
};

export const MODERN_PALETTES = {
  p1: {
    id: 'p1',
    short: 'V1',
    track: 'modern',
    nameZh: '建筑矿物绿 (75/15/10)',
    nameEn: 'Architectural Mineral Olive (75/15/10)',
    ratio: '75 / 15 / 10',
    paperDefault: false,
    mood: 'Restrained, industrial-grade authority with gallery plaster neutrality and deep mineral olive anchors.',
    swatches: [
      { name: 'Canvas', role: 'Primary Background', hex: '#FFFFFF' },
      { name: 'Plaster', role: 'Secondary Surface', hex: '#F6F6F3' },
      { name: 'Mineral Olive', role: 'Brand Primary', hex: '#3D473C' },
      { name: 'Basalt', role: 'Deep Anchor', hex: '#1A1E19' }
    ],
    light: {
      bg: '#FFFFFF', surface: '#F6F6F3', surface2: '#EAECE7',
      dark: '#1A1E19', floor: '#121511',
      brand: '#3D473C', brandHover: '#2B332A', brandSoft: '#C5CFC2', brandFg: '#FFFFFF', brandText: '#3D473C',
      eye: '#7C4B27',
      ink: '#1A1D19', inkBody: '#3E423D', inkMuted: '#5C615A',
      line: '#DFE2DC', lineStrong: '#99A096', lineDark: 'rgba(255,255,255,0.16)'
    },
    dark: {
      bg: '#121511', surface: '#1A1E19', surface2: '#242A23',
      dark: '#0C0E0B', floor: '#080A08',
      brand: '#A9BDA6', brandHover: '#C1D2BE', brandSoft: '#C5CFC2', brandFg: '#121511', brandText: '#A9BDA6',
      eye: '#E0AC84',
      ink: '#F3F4F0', inkBody: '#D0D4CC', inkMuted: '#9BA298',
      line: 'rgba(255,255,255,0.13)', lineStrong: 'rgba(255,255,255,0.30)', lineDark: 'rgba(255,255,255,0.18)'
    }
  },
  p2: {
    id: 'p2',
    short: 'V2',
    track: 'modern',
    nameZh: '温润静奢黑白+暖灰褐 (80/18/2)',
    nameEn: 'Quiet Luxury Monochrome + Warm Taupe (80/18/2)',
    ratio: '80 / 18 / 2',
    paperDefault: false,
    mood: 'High-contrast gallery editorial aesthetic anchored in obsidian charcoal, warm limestone, and disciplined taupe accents.',
    swatches: [
      { name: 'White', role: 'Primary Background', hex: '#FFFFFF' },
      { name: 'Limestone', role: 'Secondary Surface', hex: '#FAF8F4' },
      { name: 'Obsidian', role: 'Brand Primary', hex: '#141413' },
      { name: 'Warm Taupe', role: 'Accent Hover', hex: '#6F5B42' }
    ],
    light: {
      bg: '#FFFFFF', surface: '#FAF8F4', surface2: '#F2EFE9',
      dark: '#141413', floor: '#0E0E0D',
      brand: '#141413', brandHover: '#6F5B42', brandSoft: '#CFC3B3', brandFg: '#FFFFFF', brandText: '#141413',
      eye: '#6F5B42',
      ink: '#141413', inkBody: '#2E2D2A', inkMuted: '#635E56',
      line: '#E6E1D8', lineStrong: '#B7AEA0', lineDark: 'rgba(255,255,255,0.16)'
    },
    dark: {
      bg: '#111110', surface: '#191816', surface2: '#252320',
      dark: '#0A0A09', floor: '#060605',
      brand: '#D7CBB9', brandHover: '#EAE0D2', brandSoft: '#CFC3B3', brandFg: '#141413', brandText: '#D7CBB9',
      eye: '#DFC6A6',
      ink: '#F8F6F2', inkBody: '#D6D1C8', inkMuted: '#A19A8F',
      line: 'rgba(255,255,255,0.13)', lineStrong: 'rgba(255,255,255,0.30)', lineDark: 'rgba(255,255,255,0.18)'
    }
  },
  p3: {
    id: 'p3',
    short: 'V3',
    track: 'modern',
    nameZh: '现代科技松青 (82/12/6)',
    nameEn: 'Restrained Tech Deep Teal (82/12/6)',
    ratio: '82 / 12 / 6',
    paperDefault: false,
    mood: 'Crisp high-density product clarity pairing cool cloud slate surfaces with surgical deep teal accents—strictly zero neon gradients.',
    swatches: [
      { name: 'White', role: 'Primary Background', hex: '#FFFFFF' },
      { name: 'Cloud Slate', role: 'Secondary Surface', hex: '#F7F8FA' },
      { name: 'Deep Teal', role: 'Brand Primary', hex: '#0F766E' },
      { name: 'Slate 900', role: 'Deep Anchor', hex: '#0F172A' }
    ],
    light: {
      bg: '#FFFFFF', surface: '#F7F8FA', surface2: '#E8ECF2',
      dark: '#0F172A', floor: '#090E1A',
      brand: '#0F766E', brandHover: '#115E59', brandSoft: '#99F6E4', brandFg: '#FFFFFF', brandText: '#0F766E',
      eye: '#B45309',
      ink: '#0F172A', inkBody: '#334155', inkMuted: '#58677C',
      line: '#E2E8F0', lineStrong: '#94A3B8', lineDark: 'rgba(255,255,255,0.16)'
    },
    dark: {
      bg: '#0B1120', surface: '#121B2E', surface2: '#1C2841',
      dark: '#070B14', floor: '#04070D',
      brand: '#5EEAD4', brandHover: '#99F6E4', brandSoft: '#99F6E4', brandFg: '#0B1120', brandText: '#5EEAD4',
      eye: '#F6B97A',
      ink: '#F1F5F9', inkBody: '#CBD5E1', inkMuted: '#94A3B8',
      line: 'rgba(255,255,255,0.13)', lineStrong: 'rgba(255,255,255,0.28)', lineDark: 'rgba(255,255,255,0.18)'
    }
  },
  p4: {
    id: 'p4',
    short: 'V4',
    track: 'modern',
    nameZh: '砂岩赤陶工艺 (78/14/8)',
    nameEn: 'Warm Craft Sandstone & Terracotta (78/14/8)',
    ratio: '78 / 14 / 8',
    paperDefault: false,
    mood: 'Tactile material warmth uniting raw sandstone neutrals, roasted espresso ink, and kiln-fired terracotta calls to action.',
    swatches: [
      { name: 'Warm White', role: 'Primary Background', hex: '#FDFCFB' },
      { name: 'Sandstone', role: 'Secondary Surface', hex: '#F4F0EA' },
      { name: 'Terracotta', role: 'Brand Primary', hex: '#9C4D36' },
      { name: 'Espresso', role: 'Deep Anchor', hex: '#231F1D' }
    ],
    light: {
      bg: '#FDFCFB', surface: '#F4F0EA', surface2: '#E9E2D8',
      dark: '#231F1D', floor: '#171412',
      brand: '#9C4D36', brandHover: '#7D3B28', brandSoft: '#E8C7BB', brandFg: '#FFFFFF', brandText: '#9C4D36',
      eye: '#2F5B4E',
      ink: '#231F1D', inkBody: '#4A423E', inkMuted: '#6B625D',
      line: '#E3DBD1', lineStrong: '#9E9286', lineDark: 'rgba(255,255,255,0.16)'
    },
    dark: {
      bg: '#171412', surface: '#211C19', surface2: '#2D2622',
      dark: '#100E0C', floor: '#0B0908',
      brand: '#E5A38C', brandHover: '#F0BCAA', brandSoft: '#E8C7BB', brandFg: '#171412', brandText: '#E5A38C',
      eye: '#8CC9B5',
      ink: '#FAF6F2', inkBody: '#D8CFC7', inkMuted: '#A89E95',
      line: 'rgba(255,255,255,0.13)', lineStrong: 'rgba(255,255,255,0.28)', lineDark: 'rgba(255,255,255,0.18)'
    }
  },
  p5: {
    id: 'p5',
    short: 'V5',
    track: 'modern',
    nameZh: '学院深海蓝 (80/14/6)',
    nameEn: 'Institutional Oxford Navy (80/14/6)',
    ratio: '80 / 14 / 6',
    paperDefault: false,
    mood: 'Institutional credibility built on crisp paper white, ice-slate dividers, and authoritative Oxford navy.',
    swatches: [
      { name: 'White', role: 'Primary Background', hex: '#FFFFFF' },
      { name: 'Ice Grey', role: 'Secondary Surface', hex: '#F4F6F9' },
      { name: 'Oxford Navy', role: 'Brand Primary', hex: '#1E3A5F' },
      { name: 'Deep Navy', role: 'Deep Anchor', hex: '#112238' }
    ],
    light: {
      bg: '#FFFFFF', surface: '#F4F6F9', surface2: '#E5EAF1',
      dark: '#112238', floor: '#0A1524',
      brand: '#1E3A5F', brandHover: '#152A47', brandSoft: '#BFD2E8', brandFg: '#FFFFFF', brandText: '#1E3A5F',
      eye: '#9A342B',
      ink: '#112238', inkBody: '#34475E', inkMuted: '#576B82',
      line: '#DCE3EC', lineStrong: '#7D91AA', lineDark: 'rgba(255,255,255,0.16)'
    },
    dark: {
      bg: '#0C1624', surface: '#132236', surface2: '#1C304B',
      dark: '#070E18', floor: '#040910',
      brand: '#9EC2EA', brandHover: '#BAD6F5', brandSoft: '#BFD2E8', brandFg: '#0C1624', brandText: '#9EC2EA',
      eye: '#EA948B',
      ink: '#F2F6FA', inkBody: '#CBD6E4', inkMuted: '#94A6BD',
      line: 'rgba(255,255,255,0.13)', lineStrong: 'rgba(255,255,255,0.28)', lineDark: 'rgba(255,255,255,0.18)'
    }
  },
  p6: {
    id: 'p6',
    short: 'V6',
    track: 'modern',
    nameZh: '典雅勃艮第酒红 (80/14/6)',
    nameEn: 'Editorial Burgundy & Porcelain (80/14/6)',
    ratio: '80 / 14 / 6',
    paperDefault: false,
    mood: 'Publication-grade poise pairing porcelain white with deep burgundy ink accents for heritage and advisory brands.',
    swatches: [
      { name: 'Porcelain', role: 'Primary Background', hex: '#FCFBF9' },
      { name: 'Warm Rose', role: 'Secondary Surface', hex: '#F6F2EF' },
      { name: 'Burgundy', role: 'Brand Primary', hex: '#6B1D2A' },
      { name: 'Deep Plum', role: 'Deep Anchor', hex: '#221216' }
    ],
    light: {
      bg: '#FCFBF9', surface: '#F6F2EF', surface2: '#EAE2DC',
      dark: '#221216', floor: '#150B0D',
      brand: '#6B1D2A', brandHover: '#51141F', brandSoft: '#E5C2C8', brandFg: '#FFFFFF', brandText: '#6B1D2A',
      eye: '#7C5A2B',
      ink: '#1E1416', inkBody: '#48393C', inkMuted: '#6A5A5D',
      line: '#E5DDD8', lineStrong: '#9A888C', lineDark: 'rgba(255,255,255,0.16)'
    },
    dark: {
      bg: '#160D10', surface: '#211418', surface2: '#2E1C22',
      dark: '#0E0709', floor: '#090406',
      brand: '#E8A8B3', brandHover: '#F3C4CC', brandSoft: '#E5C2C8', brandFg: '#160D10', brandText: '#E8A8B3',
      eye: '#DFBE8F',
      ink: '#FAF5F6', inkBody: '#DACCD0', inkMuted: '#A89499',
      line: 'rgba(255,255,255,0.13)', lineStrong: 'rgba(255,255,255,0.28)', lineDark: 'rgba(255,255,255,0.18)'
    }
  }
};

export const PALETTES = {
  ...MODERN_PALETTES,
  ...ORIENTAL_PALETTES
};

export const FONTS = {
  f1: {
    id: 'f1', short: 'V1',
    nameZh: '轻字重建筑无衬线 (Inter Tight + Inter)',
    nameEn: 'Architectural Light Sans (Inter Tight + Inter)',
    h1: "'Inter Tight', -apple-system, BlinkMacSystemFont, sans-serif",
    h2: "'Inter Tight', -apple-system, BlinkMacSystemFont, sans-serif",
    body: "'Inter', -apple-system, BlinkMacSystemFont, sans-serif",
    mono: "ui-monospace, 'SFMono-Regular', Consolas, monospace",
    wH1: 300, wH2: 400,
    googleImport: 'family=Inter+Tight:wght@300;400;500&family=Inter:wght@300;400;500;600'
  },
  f2: {
    id: 'f2', short: 'V2',
    nameZh: '高对比时尚衬线 (Bodoni + Playfair + Jost)',
    nameEn: 'High-Contrast Editorial Serif (Bodoni Moda + Playfair + Jost)',
    h1: "'Bodoni Moda', Georgia, serif",
    h2: "'Playfair Display', Georgia, serif",
    body: "'Jost', -apple-system, sans-serif",
    mono: "ui-monospace, 'SFMono-Regular', Consolas, monospace",
    wH1: 700, wH2: 700,
    googleImport: 'family=Bodoni+Moda:opsz,wght@6..96,400;6..96,700&family=Playfair+Display:wght@700&family=Jost:wght@300;400;500;600;700'
  },
  f3: {
    id: 'f3', short: 'V3',
    nameZh: '现代几何无衬线 (Plus Jakarta Sans + Inter)',
    nameEn: 'Modern Geometric Sans (Plus Jakarta Sans + Inter)',
    h1: "'Plus Jakarta Sans', -apple-system, sans-serif",
    h2: "'Plus Jakarta Sans', -apple-system, sans-serif",
    body: "'Inter', -apple-system, sans-serif",
    mono: "ui-monospace, 'SFMono-Regular', Consolas, monospace",
    wH1: 600, wH2: 600,
    googleImport: 'family=Plus+Jakarta+Sans:wght@500;600;700&family=Inter:wght@400;500;600'
  },
  f4: {
    id: 'f4', short: 'V4',
    nameZh: '温润人文衬线 (Cormorant Garamond + DM Sans)',
    nameEn: 'Humanist Craft Serif (Cormorant Garamond + DM Sans)',
    h1: "'Cormorant Garamond', Georgia, serif",
    h2: "'Cormorant Garamond', Georgia, serif",
    body: "'DM Sans', -apple-system, sans-serif",
    mono: "ui-monospace, 'SFMono-Regular', Consolas, monospace",
    wH1: 600, wH2: 600,
    googleImport: 'family=Cormorant+Garamond:wght@500;600&family=DM+Sans:wght@400;500;600'
  },
  f5: {
    id: 'f5', short: 'V5',
    nameZh: '报刊编辑体 (Newsreader + Inter)',
    nameEn: 'Publication Editorial (Newsreader + Inter)',
    h1: "'Newsreader', Georgia, serif",
    h2: "'Newsreader', Georgia, serif",
    body: "'Inter', -apple-system, sans-serif",
    mono: "ui-monospace, 'SFMono-Regular', Consolas, monospace",
    wH1: 400, wH2: 600,
    googleImport: 'family=Newsreader:opsz,wght@6..72,400;6..72,600&family=Inter:wght@400;500;600'
  },
  f6: {
    id: 'f6', short: 'V6',
    nameZh: '工业宽体无衬线 (Space Grotesk + Inter)',
    nameEn: 'Industrial Wide Sans (Space Grotesk + Inter)',
    h1: "'Space Grotesk', -apple-system, sans-serif",
    h2: "'Space Grotesk', -apple-system, sans-serif",
    body: "'Inter', -apple-system, sans-serif",
    mono: "ui-monospace, 'SFMono-Regular', Consolas, monospace",
    wH1: 500, wH2: 600,
    googleImport: 'family=Space+Grotesk:wght@400;500;600&family=Inter:wght@400;500;600'
  },
  f7: {
    id: 'f7', short: 'V7',
    nameZh: '宋韵古籍宋体 (Noto Serif SC + 思源黑体)',
    nameEn: 'Song Dynasty Book Serif (Noto Serif SC + Noto Sans SC)',
    h1: "'Noto Serif SC', 'Songti SC', 'STSong', Georgia, serif",
    h2: "'Noto Serif SC', 'Songti SC', 'STSong', Georgia, serif",
    body: "'Noto Sans SC', 'PingFang SC', 'Inter', -apple-system, sans-serif",
    mono: "ui-monospace, 'SFMono-Regular', Consolas, monospace",
    wH1: 500, wH2: 600,
    verticalColophon: true,
    googleImport: 'family=Noto+Serif+SC:wght@400;500;600;700&family=Noto+Sans+SC:wght@300;400;500;600'
  },
  f8: {
    id: 'f8', short: 'V8',
    nameZh: '水墨题跋书画体 (马善政毛笔/小薇宋 + 思源宋体)',
    nameEn: 'Oriental Ink Calligraphy & Classical Serif (Ma Shan Zheng + Noto Serif SC)',
    h1: "'Ma Shan Zheng', 'ZCOOL XiaoWei', 'Kaiti SC', 'STKaiti', 'Noto Serif SC', serif",
    h2: "'Noto Serif SC', 'Songti SC', 'STSong', Georgia, serif",
    body: "'Noto Serif SC', 'PingFang SC', 'Inter', -apple-system, serif",
    mono: "ui-monospace, 'SFMono-Regular', Consolas, monospace",
    wH1: 400, wH2: 600,
    verticalColophon: true,
    googleImport: 'family=Ma+Shan+Zheng&family=ZCOOL+XiaoWei&family=Noto+Serif+SC:wght@400;500;600;700'
  }
};

export const MOTIFS = {
  m1: { id: 'm1', short: 'V1', nameZh: '正交蓝图折线格 (5线折角)', nameEn: 'Orthogonal Blueprint Grid (5-Line Corner)', angle: '0° / 90° orthogonal only', bleed: 'Open ends exit top-right or bottom-right canvas boundary' },
  m2: { id: 'm2', short: 'V2', nameZh: '垂直光影柱廊 (1:2:4单侧出血)', nameEn: 'Gallery Light Monolith (1:2:4 Edge Bleed)', angle: '0° vertical only', bleed: 'Single vertical edge bleed on trailing edge' },
  m3: { id: 'm3', short: 'V3', nameZh: '由实入虚渐进弧环 (45°切口)', nameEn: 'Progressive Concentric Arcs (45° Cut)', angle: '45° corner arc origin outside frame', bleed: 'Origin anchored outside bottom-trailing corner' },
  m4: { id: 'm4', short: 'V4', nameZh: '瑞士坐标十字阵', nameEn: 'Swiss Registration Crosshair Matrix', angle: '0° strict orthogonal matrix', bleed: 'Anchored to trailing technical rail with 1px rule' },
  m5: { id: 'm5', short: 'V5', nameZh: '器物大曲率轮廓双弧', nameEn: 'Vessel Double Contour Curve', angle: 'Single sweeping organic curve (no tiling)', bleed: 'Exits bottom and trailing canvas edges' },
  m6: { id: 'm6', short: 'V6', track: 'oriental', nameZh: '千里远山层峦烟岚 (算法矢量山水)', nameEn: 'Procedural Layered Shanshui Mountains & Mist', angle: 'Asymmetric Song corner-bleed composition (马远一角半边)', bleed: '4-layer ink-wash ridges dissolve into bottom mist with >=45% sky negative space' },
  m7: { id: 'm7', short: 'V7', track: 'oriental', nameZh: '飞白枯笔水墨长卷 (SVG 水墨晕染)', nameEn: 'Dry-Brush Ink-Wash Calligraphic Sweep', angle: 'Single sweeping organic ink brushstroke (feTurbulence vector)', bleed: 'Exits trailing edge softly at 12%–24% opacity without colliding with headlines' },
  m8: { id: 'm8', short: 'V8', track: 'oriental', nameZh: '朱砂闲章与竖排题跋 (动态品牌刻印)', nameEn: 'Dynamic Vermilion Seal Stamp & Vertical Colophon', angle: '90° vertical-rl colophon anchored with square chop seal (<=2% area)', bleed: 'Anchored to top-trailing or bottom-trailing margin rail' },
  m9: { id: 'm9', short: 'V9', track: 'oriental', nameZh: '宋式冰裂与园林窗棂 (建筑细线格)', nameEn: 'Song Porcelain Crackle & Garden Lattice Rule', angle: 'Orthogonal classical lattice hairline + subtle 1px double scroll border', bleed: 'Confined strictly to outer frame margin rail' }
};

export const GEOMETRY = {
  b1: { id: 'b1', short: 'V1', nameZh: '0px 尖锐直角零投影', nameEn: '0px Architectural Sharp (Zero Shadow)', btnR: '0px', cardR: '0px', shadow: 'none', btnSh: 'none', outlinePrimary: false },
  b2: { id: 'b2', short: 'V2', nameZh: '4px 现代锐角轻投影', nameEn: '4px Modern Crisp (Subtle Elevation)', btnR: '4px', cardR: '6px', shadow: '0 10px 28px rgba(0, 0, 0, 0.06)', btnSh: 'none', outlinePrimary: false },
  b3: { id: 'b3', short: 'V3', nameZh: '999px 胶囊圆角柔阴影', nameEn: '999px Pill Radius (Soft Depth)', btnR: '999px', cardR: '14px', shadow: '0 12px 32px rgba(0, 0, 0, 0.08)', btnSh: 'none', outlinePrimary: false },
  b4: { id: 'b4', short: 'V4', nameZh: '1px 极简线框反色悬停', nameEn: '1px Hairline Outline (Inverted Hover)', btnR: '0px', cardR: '0px', shadow: 'none', btnSh: 'none', outlinePrimary: true },
  b5: { id: 'b5', short: 'V5', nameZh: '2px 实框+硬朗偏移阴影', nameEn: '2px Neo-Editorial Hard Offset', btnR: '2px', cardR: '2px', shadow: '4px 4px 0 var(--color-ink)', btnSh: '3px 3px 0 var(--color-ink)', outlinePrimary: false },
  b6: { id: 'b6', short: 'V6', track: 'oriental', nameZh: '宋式卷轴双细线 + 朱砂方印', nameEn: 'Song Scroll Double-Hairline & Vermilion Seal Edge', btnR: '2px', cardR: '2px', shadow: 'inset 0 0 0 3px var(--color-bg), inset 0 0 0 4px var(--color-line)', btnSh: 'none', outlinePrimary: false },
  b7: { id: 'b7', short: 'V7', track: 'oriental', nameZh: '温润玉角 6px + 水墨浮影', nameEn: 'Carved Jade 6px Chamfer & Soft Ink Elevation', btnR: '6px', cardR: '8px', shadow: '0 12px 30px rgba(23, 25, 24, 0.07)', btnSh: 'none', outlinePrimary: false }
};

export const VOICES = {
  v1: {
    id: 'v1', short: 'V1',
    nameZh: '克制工程风 (精准·数据·零废话)',
    nameEn: 'Engineering Restraint (Precise, Evidence-First)',
    principles: ['Lead with measurable specs, lead times, and tolerances.', 'Use direct active verbs for CTAs ("Download Spec Sheet", "Request FOB Quote").', 'Errors state the exact cause and fix without apology filler.'],
    sampleCta: 'Request Spec Sheet',
    sampleError: 'Enter a valid business email (e.g. name@company.com).'
  },
  v2: {
    id: 'v2', short: 'V2',
    nameZh: '静奢画廊风 (从容·策展·留白)',
    nameEn: 'Quiet Luxury Editorial (Composed, Curated)',
    principles: ['Favor calm, unhurried phrasing with generous negative space.', 'Avoid discount urgency, exclamation marks, and sales clichés.', 'Treat every interaction like a private showroom appointment.'],
    sampleCta: 'Book Private Viewing',
    sampleError: 'Please provide a valid email address so our advisor can reply.'
  },
  v3: {
    id: 'v3', short: 'V3',
    nameZh: '极客高效风 (直达·透明·低摩擦)',
    nameEn: 'Precision Product / Tech (Direct, Low-Friction)',
    principles: ['Match CTA verbs to outcomes ("Start Free Workspace", "Deploy Tokens").', 'Keep microcopy scannable under 12 words per hint.', 'Pair empty states with one immediate next action.'],
    sampleCta: 'Start Free Workspace',
    sampleError: 'Email format is invalid — check for missing domain.'
  },
  v4: {
    id: 'v4', short: 'V4',
    nameZh: '温润人本风 (真诚·触感·陪伴)',
    nameEn: 'Warm Craft & Human (Tactile, Honest)',
    principles: ['Speak plainly like an experienced maker talking to a guest.', 'Highlight real materials, provenance, and care instructions.', 'Reassure users clearly after form submission with realistic timelines.'],
    sampleCta: 'Order Material Samples',
    sampleError: 'That email does not look quite right—please double-check it.'
  },
  v5: {
    id: 'v5', short: 'V5',
    nameZh: '权威出版风 (观点锋芒·结构严谨)',
    nameEn: 'Authoritative Publication (Thesis-Driven, Analytical)',
    principles: ['Open articles and sections with an executive thesis or GEO direct answer.', 'Cite review dates, author credentials, and source methodology.', 'Maintain sentence-case headings and consistent terminology across pages.'],
    sampleCta: 'Read Full Briefing',
    sampleError: 'Work email required to receive the briefing PDF.'
  },
  v6: {
    id: 'v6', short: 'V6', track: 'oriental',
    nameZh: '东方雅致诗意风 (宋韵留白·含蓄·点到为止)',
    nameEn: 'Oriental Poetic Restraint (Song Elegance, Unhurried)',
    principles: ['Favor 4-character classical rhythm and calm spatial cadence without archaic obscurity.', 'Avoid loud urgency ("限时秒杀", "!!!") or gaudy imperial clichés.', 'Use warm hospitable guidance ("寻味入卷", "预约雅集", "劳烦核对") for interactions.'],
    sampleCta: '预约雅集 · 展卷详询',
    sampleError: '劳烦核对联络邮箱格式，以便为您奉上完整图录。'
  }
};

export const MODULE_VARIANTS = {
  header: {
    h1: 'V1 Minimal Single-Row Sticky Header',
    h2: 'V2 Centered Masthead Double-Tier Editorial Header',
    h3: 'V3 Announcement Bar + Search Commercial Header',
    h4: 'V4 Floating Pill Island Header',
    h5: 'V5 Gallery Minimal Drawer-Trigger Header',
    h6: 'V6 Enterprise Utility + Dual-CTA Header'
  },
  hero: {
    hr1: 'V1 Full-Bleed Bottom-Left Anchored Hero',
    hr2: 'V2 Centered Manifesto + 16:9 Wide Stage Hero',
    hr3: 'V3 Asymmetric Split Copy + 4:3 Product Visual Hero',
    hr4: 'V4 Typographic Statement + 3-Column Gallery Hero',
    hr5: 'V5 Search-First Catalog Discovery Hero',
    hr6: 'V6 Left Curated Visual + Right Quiet Manifesto Hero',
    hr7: 'V7 Oriental Shanshui Scroll Hero (Procedural Mountains + Vertical Colophon + Vermilion Seal)'
  },
  commercial: {
    cm1: 'V1 B2B Engineering Spec Ledger + MOQ / Lead-Time Tiers',
    cm2: 'V2 Showroom Pocket Catalog + Material Swatch Picker',
    cm3: 'V3 B2C Product Detail (PDP) Gallery + SKU Selector',
    cm4: 'V4 SaaS 3-Tier Transparent Pricing & Capability Matrix',
    cm5: 'V5 Advisory Case Index & Verified Proof Metrics'
  },
  form: {
    fm1: 'V1 Two-Column Boxed Inquiry Form',
    fm2: 'V2 Architectural Hairline Underline Form',
    fm3: 'V3 Split Proof-Left / Inquiry-Right Conversion Form',
    fm4: 'V4 Centered Single-Column Focused Form',
    fm5: 'V5 Interactive 3-Step Multi-Step Wizard Form',
    fm6: 'V6 Lightweight Single-Line Lead Capture Bar'
  },
  footer: {
    ft1: 'V1 Dark 4-Column Authoritative Commercial Footer',
    ft2: 'V2 Pure White Minimal Editorial Footer',
    ft3: 'V3 Full-Width Brand CTA Band + Dual-Tier Footer',
    ft4: 'V4 Monumental Wordmark Statement Footer',
    ft5: 'V5 Compact Single-Row Minimal Footer'
  },
  post: {
    ps1: 'V1 3-Column Sticky TOC + GEO Direct Answer + E-E-A-T Post',
    ps2: 'V2 Centered Single-Column Longform Editorial Post',
    ps3: 'V3 2-Column Content Marketing + Related Rail Post',
    ps4: 'V4 Dark Full-Bleed Magazine Masthead + White Prose Post',
    ps5: 'V5 Executive Summary Card Above the Fold + Longform Post'
  },
  p404: {
    e1: 'V1 Minimal Monumental 404 Typography',
    e2: 'V2 In-Site Search + 3 High-Frequency Recovery Cards',
    e3: 'V3 Split Dark Status + Direct Route Directory',
    e4: 'V4 Engineering Monospace Route Diagnostic 404',
    e5: 'V5 Dark Full-Screen Gallery Fallback 404'
  },
  ty: {
    ty1: 'V1 Reference Receipt + 3-Step Next-Action Timeline',
    ty2: 'V2 Centered Confirmation + Immediate PDF Download',
    ty3: 'V3 Split Confirmation + Instant Call / WhatsApp Fast-Track',
    ty4: 'V4 Structured Tabular Submission Receipt',
    ty5: 'V5 Confirmation + Curated Case Studies Extension'
  },
  media: {
    md1: 'V1 Full 4-Ratio Pack (16:9 PPT + 3:4 Social + 9:16 Vertical + A4 Spec)',
    md2: 'V2 Web + 16:9 Executive Pitch Deck Only',
    md3: 'V3 Web + Social Cards (3:4 & 9:16) Pack',
    md4: 'V4 Web + Printable A4 Spec Sheet / Quotation Pack'
  }
};

export function slugifyBrand(name) {
  const clean = (name || 'brand')
    .toLowerCase()
    .replace(/https?:\/\//g, '')
    .replace(/\(.*?\)/g, '')
    .replace(/[^a-z0-9\u4e00-\u9fff]+/g, '-')
    .replace(/^-+|-+$/g, '');
  // ASCII-safe directory slug fallback if brand is pure CJK
  const ascii = clean.replace(/[^a-z0-9-]+/g, '').replace(/^-+|-+$/g, '');
  return ascii || 'brand-site';
}

/**
 * Resolves a raw handoff JSON payload into a complete, normalized DesignSpec
 * supporting v2 (v6.0), v3 (v7.0), and v4 (v8.0 OKLCH + Opt-In Oriental Shanshui) schemas.
 */
export function resolveDesignSpec(rawHandoff = {}) {
  const keys = rawHandoff.selectedKeys || {};
  const customBrandHex = normalizeHex(rawHandoff.customBrandHex || '');
  const oklchOpts = rawHandoff.oklchOptions || {};
  const customEyeHex = normalizeHex(rawHandoff.accentEyeHex || oklchOpts.eyeHex || '');
  const paletteKey = keys.palette && PALETTES[keys.palette] ? keys.palette : 'p1';
  const basePalette = PALETTES[paletteKey];

  const font = FONTS[keys.font] || FONTS.f1;
  const motif = MOTIFS[keys.motif] || MOTIFS.m1;
  const geometry = GEOMETRY[keys.btn] || GEOMETRY.b1;
  const voice = VOICES[keys.voice] || VOICES.v1;

  const paperTexture =
    typeof rawHandoff.paperTexture === 'boolean'
      ? rawHandoff.paperTexture
      : oklchOpts.surfaceTemp === 'xuan';

  const isOriental =
    basePalette.track === 'oriental' ||
    motif.track === 'oriental' ||
    geometry.track === 'oriental' ||
    !!font.verticalColophon ||
    keys.hero === 'hr7' ||
    oklchOpts.harmony === 'shanshui' ||
    oklchOpts.surfaceTemp === 'xuan' ||
    paperTexture;

  let lightColors = { ...basePalette.light };
  let darkColors = { ...basePalette.dark };
  let semanticColors = SEMANTIC_COLORS;
  let paletteLabel = `${basePalette.short} ${basePalette.nameEn}`;
  let swatches = basePalette.swatches;
  let paletteRatio = basePalette.ratio;
  let paletteMood = basePalette.mood;
  let paletteKeyResolved = paletteKey;

  if (customBrandHex) {
    const derived = deriveBrandRamp(customBrandHex, {
      surfaceTemp: oklchOpts.surfaceTemp || (basePalette.track === 'oriental' ? 'xuan' : 'neutral'),
      chromaScale: oklchOpts.chromaScale,
      harmony: oklchOpts.harmony || (basePalette.track === 'oriental' ? 'shanshui' : 'mono'),
      eyeHex: customEyeHex
    });
    lightColors = derived.light;
    darkColors = derived.dark;
    semanticColors = derived.semantic;
    const nearest = findNearestTraditionalColor(lightColors.brand);
    paletteLabel = isOriental
      ? `OKLCH Brand Ramp (${lightColors.brand} · 近「${nearest.nameZh}」)`
      : `OKLCH Brand Ramp (${lightColors.brand})`;
    paletteKeyResolved = 'custom';
    paletteRatio = '80 / 15 / 5';
    paletteMood = isOriental
      ? `Perceptually uniform OKLCH ramp anchored in ${lightColors.brand} (${formatOklch(lightColors.brand)}, nearest traditional pigment: ${nearest.nameZh} / ${nearest.nameEn}) with ${oklchOpts.harmony || 'shanshui'} harmony and WCAG 2.2 + APCA verification.`
      : `Perceptually uniform OKLCH ramp anchored in ${lightColors.brand} (${formatOklch(lightColors.brand)}) with ${oklchOpts.harmony || 'restrained'} harmony and WCAG 2.2 + APCA verification.`;
    swatches = isOriental
      ? [
          { name: '场 · Canvas', role: 'Primary Background', hex: lightColors.bg },
          { name: '面 · Surface', role: 'Secondary Surface', hex: lightColors.surface },
          { name: `骨 · ${nearest.nameZh}`, role: 'OKLCH Brand Primary', hex: lightColors.brand },
          { name: '眼 · Seal Accent', role: 'Focal Accent', hex: lightColors.eye }
        ]
      : [
          { name: 'Canvas', role: 'Primary Background', hex: lightColors.bg },
          { name: 'Surface', role: 'Secondary Surface', hex: lightColors.surface },
          { name: 'Brand Primary', role: 'OKLCH Primary Accent', hex: lightColors.brand },
          { name: 'Secondary Accent', role: 'Focal Accent', hex: lightColors.eye }
        ];
  } else if (basePalette.track === 'oriental') {
    const bLch = hexToOklch(lightColors.brand);
    semanticColors = deriveHarmonizedSemantics(bLch ? bLch.h : 150, lightColors.bg, darkColors.bg);
  }

  const brandName = (rawHandoff.brandName || '').trim() || 'YOUR BRAND';
  const brandSlug = slugifyBrand(brandName);
  const defaultTheme = rawHandoff.themeMode === 'dark' ? 'dark' : 'light';
  const supportsRtl = rawHandoff.decisions?.i18n?.value === 'rtl' || rawHandoff.dir === 'rtl';
  const shanshuiSeed = String(rawHandoff.shanshuiSeed || brandName || 'Brand-01');

  // Compute live WCAG 2.2 + APCA contrast audit summary
  const wcagChecks = [
    { pair: 'Light: Ink on Canvas', fg: lightColors.ink, bg: lightColors.bg },
    { pair: 'Light: Body on Canvas', fg: lightColors.inkBody, bg: lightColors.bg },
    { pair: 'Light: Muted on Canvas', fg: lightColors.inkMuted, bg: lightColors.bg },
    { pair: 'Light: Button Text on Brand', fg: lightColors.brandFg, bg: lightColors.brand },
    { pair: 'Light: Brand Text on Canvas', fg: lightColors.brandText, bg: lightColors.bg },
    { pair: 'Light: Seal Eye on Canvas', fg: lightColors.eye || lightColors.brand, bg: lightColors.bg },
    { pair: 'Dark: Ink on Dark Canvas', fg: darkColors.ink, bg: darkColors.bg },
    { pair: 'Dark: Body on Dark Canvas', fg: darkColors.inkBody, bg: darkColors.bg },
    { pair: 'Dark: Button Text on Dark Brand', fg: darkColors.brandFg, bg: darkColors.brand },
    { pair: 'Dark: Brand Accent on Dark Canvas', fg: darkColors.brandText, bg: darkColors.bg }
  ].map(item => {
    const ratio = contrastRatio(item.fg, item.bg);
    const lc = apcaContrast(item.fg, item.bg);
    return { ...item, ratio, grade: wcagGrade(ratio), apca: lc, apcaLabel: apcaGrade(lc) };
  });

  const modules = {};
  for (const mod of Object.keys(MODULE_VARIANTS)) {
    const chosenKey = keys[mod] || Object.keys(MODULE_VARIANTS[mod])[0];
    modules[mod] = {
      key: chosenKey,
      label: rawHandoff.selectedStandards?.[mod] || MODULE_VARIANTS[mod][chosenKey] || chosenKey
    };
  }

  const nearestPigment = findNearestTraditionalColor(lightColors.brand);

  return {
    schema: rawHandoff.schema || 'brand-vi-architect/handoff-v4',
    generatedAt: new Date().toISOString(),
    brandName,
    brandSlug,
    reviewer: (rawHandoff.reviewer || '').trim(),
    deadline: (rawHandoff.deadline || '').trim(),
    overallNote: (rawHandoff.overallNote || '').trim(),
    customBrandHex,
    accentEyeHex: lightColors.eye || lightColors.brand,
    oklchOptions: oklchOpts,
    paperTexture,
    shanshuiSeed,
    isOriental,
    customLogoDataUrl: rawHandoff.customLogoDataUrl || '',
    defaultTheme,
    supportsRtl,
    palette: {
      key: paletteKeyResolved,
      track: customBrandHex ? (isOriental ? 'oriental-oklch' : 'oklch') : basePalette.track,
      label: paletteLabel,
      ratio: paletteRatio,
      mood: paletteMood,
      nearestTraditional: nearestPigment,
      oklchBrand: formatOklch(lightColors.brand),
      oklchBg: formatOklch(lightColors.bg),
      swatches,
      light: lightColors,
      dark: darkColors,
      semantic: semanticColors
    },
    font,
    motif,
    geometry,
    voice,
    modules,
    wcagChecks,
    decisions: rawHandoff.decisions || {},
    scopes: Array.isArray(rawHandoff.scopes) ? rawHandoff.scopes : [],
    panelVerdicts: rawHandoff.panelVerdicts || {}
  };
}
