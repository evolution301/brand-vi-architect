/**
 * Brand VI Architect v8.0 — Chinese Traditional Color Atlas & 6-Slot Oriental Palettes
 *
 * Inspired by traditional Song aesthetics (宋韵极简), *A Thousand Li of Rivers and Mountains* (千里江山图),
 * *Dwelling in the Fuchun Mountains* (富春山居图), Ru-ware celadon (汝窑天青), and 6-slot Oriental roles:
 *   场 (Canvas/Paper) · 面 (Surface/Silk) · 墨 (Ink) · 界 (Hairline Rule) · 骨 (Brand Primary) · 眼 (Seal Eye Accent)
 */

import { oklabDeltaE, hexToOklch } from './color-math.mjs';

export const TRADITIONAL_COLORS = [
  // 宣纸与绢帛 (Paper & Silk — 场/面)
  { nameZh: '宣纸白', pinyin: 'Xuanzhi Bai', nameEn: 'Xuan Paper White', hex: '#FAF7F0', lineage: 'paper', role: '场' },
  { nameZh: '鱼肚白', pinyin: 'Yudu Bai', nameEn: 'Dawn Belly White', hex: '#F7F4ED', lineage: 'paper', role: '场' },
  { nameZh: '素绢白', pinyin: 'Sujuan Bai', nameEn: 'Raw Silk Ivory', hex: '#F1ECE2', lineage: 'paper', role: '面' },
  { nameZh: '缟白', pinyin: 'Gao Bai', nameEn: 'Unbleached Silk', hex: '#F1EFEA', lineage: 'paper', role: '面' },
  { nameZh: '轻岚灰', pinyin: 'Qinglan Hui', nameEn: 'Morning Mist Grey', hex: '#EEF1EC', lineage: 'paper', role: '面' },
  { nameZh: '月白', pinyin: 'Yue Bai', nameEn: 'Moonlight Pale', hex: '#EFF3F7', lineage: 'paper', role: '面' },
  { nameZh: '古宣暖', pinyin: 'Guxuan Nuan', nameEn: 'Aged Xuan Buff', hex: '#F0E8DC', lineage: 'paper', role: '面' },

  // 墨分五色 (Five Shades of Ink — 焦/浓/重/淡/清)
  { nameZh: '焦墨', pinyin: 'Jiao Mo', nameEn: 'Charred Pine Ink', hex: '#141615', lineage: 'ink', role: '墨' },
  { nameZh: '松烟墨', pinyin: 'Songyan Mo', nameEn: 'Pine Soot Ink', hex: '#1C1F1D', lineage: 'ink', role: '墨' },
  { nameZh: '浓墨', pinyin: 'Nong Mo', nameEn: 'Dense Calligraphic Ink', hex: '#232524', lineage: 'ink', role: '墨' },
  { nameZh: '重墨', pinyin: 'Zhong Mo', nameEn: 'Deep Wash Ink', hex: '#3B3F3D', lineage: 'ink', role: '墨' },
  { nameZh: '淡墨', pinyin: 'Dan Mo', nameEn: 'Diluted Wash Ink', hex: '#5A5F5C', lineage: 'ink', role: '界' },
  { nameZh: '清墨', pinyin: 'Qing Mo', nameEn: 'Clear Water Ink', hex: '#8E948F', lineage: 'ink', role: '界' },
  { nameZh: '远山黛', pinyin: 'Yuanshan Dai', nameEn: 'Distant Mountain Ink', hex: '#3F4B56', lineage: 'ink', role: '骨' },

  // 青绿山水 (Blue-Green Shanshui Mineral — 骨)
  { nameZh: '石绿', pinyin: 'Shi Lv', nameEn: 'Malachite Mineral Green', hex: '#1F544A', lineage: 'shanshui', role: '骨' },
  { nameZh: '石青', pinyin: 'Shi Qing', nameEn: 'Azurite Mineral Blue', hex: '#1D495C', lineage: 'shanshui', role: '骨' },
  { nameZh: '竹青', pinyin: 'Zhu Qing', nameEn: 'Bamboo Stalk Green', hex: '#365846', lineage: 'shanshui', role: '骨' },
  { nameZh: '苍筤', pinyin: 'Cang Lang', nameEn: 'Verdant Bamboo Cyan', hex: '#295750', lineage: 'shanshui', role: '骨' },
  { nameZh: '墨玉', pinyin: 'Mo Yu', nameEn: 'Ink Jade Deep', hex: '#1C3630', lineage: 'shanshui', role: '骨' },
  { nameZh: '松柏绿', pinyin: 'Songbai Lv', nameEn: 'Cypress Pine Green', hex: '#264739', lineage: 'shanshui', role: '骨' },
  { nameZh: '青碧', pinyin: 'Qing Bi', nameEn: 'Deep River Teal', hex: '#205B58', lineage: 'shanshui', role: '骨' },
  { nameZh: '翠微', pinyin: 'Cui Wei', nameEn: 'Misty Hilltop Green', hex: '#3C6658', lineage: 'shanshui', role: '骨' },

  // 天青宋瓷 (Song Celadon & Porcelain — 骨)
  { nameZh: '天青', pinyin: 'Tian Qing', nameEn: 'Ru-Ware Sky Celadon', hex: '#2F5861', lineage: 'celadon', role: '骨' },
  { nameZh: '官窑青', pinyin: 'Guanyao Qing', nameEn: 'Imperial Kiln Celadon', hex: '#3A5E63', lineage: 'celadon', role: '骨' },
  { nameZh: '影青', pinyin: 'Ying Qing', nameEn: 'Shadow Blue Glaze', hex: '#3E6272', lineage: 'celadon', role: '骨' },
  { nameZh: '豆青', pinyin: 'Dou Qing', nameEn: 'Celadon Pea Green', hex: '#466154', lineage: 'celadon', role: '骨' },
  { nameZh: '秘色', pinyin: 'Mi Se', nameEn: 'Secret Yue Celadon', hex: '#475D57', lineage: 'celadon', role: '骨' },

  // 黛蓝青花 (Blue-and-White Indigo — 骨)
  { nameZh: '苏麻离青', pinyin: 'Sumali Qing', nameEn: 'Ming Cobalt Indigo', hex: '#1D3E63', lineage: 'indigo', role: '骨' },
  { nameZh: '花青', pinyin: 'Hua Qing', nameEn: 'Botanical Indigo Ink', hex: '#244A6E', lineage: 'indigo', role: '骨' },
  { nameZh: '靛蓝', pinyin: 'Dian Lan', nameEn: 'Deep Woad Indigo', hex: '#1A3654', lineage: 'indigo', role: '骨' },
  { nameZh: '黛蓝', pinyin: 'Dai Lan', nameEn: 'Inkstone Indigo', hex: '#25394F', lineage: 'indigo', role: '骨' },
  { nameZh: '绀青', pinyin: 'Gan Qing', nameEn: 'Midnight Purple-Blue', hex: '#262F54', lineage: 'indigo', role: '骨' },

  // 浅绛赭石与古茶 (Shallow-Ochre, Tea & Lacquer — 骨)
  { nameZh: '赭石', pinyin: 'Zhe Shi', nameEn: 'Burnt Ochre Earth', hex: '#8A452C', lineage: 'ochre', role: '骨' },
  { nameZh: '沉香褐', pinyin: 'Chenxiang He', nameEn: 'Aged Agarwood Brown', hex: '#5E3E2A', lineage: 'ochre', role: '骨' },
  { nameZh: '古茶', pinyin: 'Gu Cha', nameEn: 'Roasted Oolong Tea', hex: '#664B36', lineage: 'ochre', role: '骨' },
  { nameZh: '檀褐', pinyin: 'Tan He', nameEn: 'Sandalwood Umber', hex: '#5A3A2E', lineage: 'ochre', role: '骨' },
  { nameZh: '紫檀', pinyin: 'Zi Tan', nameEn: 'Imperial Rosewood', hex: '#4E242B', lineage: 'ochre', role: '骨' },
  { nameZh: '秋香', pinyin: 'Qiu Xiang', nameEn: 'Autumn Olive Ochre', hex: '#675B2B', lineage: 'ochre', role: '骨' },
  { nameZh: '琥珀褐', pinyin: 'Hupo He', nameEn: 'Deep Amber Resin', hex: '#7C4B1F', lineage: 'ochre', role: '骨' },

  // 朱砂印章与点睛 (Vermilion Seal & Eye Accents — 眼, 2%–5% max!)
  { nameZh: '朱砂', pinyin: 'Zhu Sha', nameEn: 'Cinnabar Vermilion Seal', hex: '#B83227', lineage: 'seal', role: '眼' },
  { nameZh: '印泥红', pinyin: 'Yinni Hong', nameEn: 'Seal Paste Crimson', hex: '#A62C22', lineage: 'seal', role: '眼' },
  { nameZh: '丹砂', pinyin: 'Dan Sha', nameEn: 'Mineral Cinnabar', hex: '#B63E2E', lineage: 'seal', role: '眼' },
  { nameZh: '银朱', pinyin: 'Yin Zhu', nameEn: 'Vermilion Mercury Red', hex: '#C23B2B', lineage: 'seal', role: '眼' },
  { nameZh: '宫墙红', pinyin: 'Gongqiang Hong', nameEn: 'Palace Wall Vermilion', hex: '#9E2A22', lineage: 'seal', role: '眼' },
  { nameZh: '胭脂', pinyin: 'Yan Zhi', nameEn: 'Classical Rouge', hex: '#8F293B', lineage: 'seal', role: '眼' },
  { nameZh: '赤金赭', pinyin: 'Chijin Zhe', nameEn: 'Antique Mineral Gold', hex: '#8A5E1B', lineage: 'seal', role: '眼' }
];

/**
 * Finds the nearest named Chinese Traditional Color in perceptual OKLab space.
 */
export function findNearestTraditionalColor(hex) {
  let best = TRADITIONAL_COLORS[0];
  let bestDist = Infinity;
  for (const c of TRADITIONAL_COLORS) {
    const d = oklabDeltaE(hex, c.hex);
    if (d < bestDist) {
      bestDist = d;
      best = c;
    }
  }
  return {
    ...best,
    deltaE: Number(bestDist.toFixed(3)),
    oklch: hexToOklch(best.hex)
  };
}

/**
 * 6 Museum-Grade Oriental Ink-Wash & Shanshui Presets (p7–p12).
 * Every Light (Xuan Paper) and Dark (Songyan Night-Ink) token pair is verified WCAG 2.2 AA/AAA.
 */
export const ORIENTAL_PALETTES = {
  p7: {
    id: 'p7',
    short: 'V7',
    track: 'oriental',
    nameZh: '宋韵水墨·宣纸朱砂 (82/14/4)',
    nameEn: 'Song Ink-Wash & Vermilion Seal (82/14/4)',
    ratio: '82 / 14 / 4',
    paperDefault: true,
    mood: 'Song Dynasty architectural restraint: warm Xuan paper negative space (计白当黑), five gradations of pine-soot ink, and a single crisp vermilion seal accent (朱砂印眼).',
    sixSlots: {
      field: '宣纸白 #FAF7F0', surface: '素绢 #F1ECE2', ink: '浓墨 #232524',
      rule: '淡墨界 #D9D2C5', bone: '松烟墨 #232524', eye: '朱砂印 #B83227'
    },
    swatches: [
      { name: '宣纸白 · 场', role: 'Primary Canvas', hex: '#FAF7F0' },
      { name: '素绢 · 面', role: 'Secondary Surface', hex: '#F1ECE2' },
      { name: '松烟墨 · 骨', role: 'Brand Primary', hex: '#232524' },
      { name: '朱砂印 · 眼', role: 'Seal Accent', hex: '#B83227' }
    ],
    light: {
      bg: '#FAF7F0', surface: '#F1ECE2', surface2: '#E6DFD2',
      dark: '#191B1A', floor: '#111312',
      brand: '#232524', brandHover: '#B83227', brandSoft: '#DDD5C7', brandFg: '#FAF7F0', brandText: '#232524',
      eye: '#B83227',
      ink: '#171918', inkBody: '#3C3F3D', inkMuted: '#5C5E5A',
      line: '#DDD6C9', lineStrong: '#9E9689', lineDark: 'rgba(250,247,240,0.16)'
    },
    dark: {
      bg: '#121413', surface: '#1B1E1C', surface2: '#262A27',
      dark: '#0B0D0C', floor: '#070808',
      brand: '#E2D8C8', brandHover: '#F0E8DA', brandSoft: '#DDD5C7', brandFg: '#121413', brandText: '#E2D8C8',
      eye: '#EB8B80',
      ink: '#F4F0E6', inkBody: '#D4CEC2', inkMuted: '#9E988D',
      line: 'rgba(244,240,230,0.13)', lineStrong: 'rgba(244,240,230,0.30)', lineDark: 'rgba(244,240,230,0.18)'
    }
  },
  p8: {
    id: 'p8',
    short: 'V8',
    track: 'oriental',
    nameZh: '千里江山·青绿山水 (78/16/6)',
    nameEn: 'Blue-Green Shanshui Mineral (78/16/6)',
    ratio: '78 / 16 / 6',
    paperDefault: true,
    mood: 'Inspired by Wang Ximeng’s blue-green landscape scroll: silk-ivory canvas, mineral malachite green anchors, misty horizon layers, and cinnabar seal punctuation.',
    sixSlots: {
      field: '绢本白 #F9F8F3', surface: '轻岚 #EEF1EC', ink: '墨玉 #182320',
      rule: '青岚界 #D6DDD8', bone: '石绿 #1F544A', eye: '丹砂 #B63E2E'
    },
    swatches: [
      { name: '绢本白 · 场', role: 'Primary Canvas', hex: '#F9F8F3' },
      { name: '轻岚 · 面', role: 'Secondary Surface', hex: '#EEF1EC' },
      { name: '石绿 · 骨', role: 'Brand Primary', hex: '#1F544A' },
      { name: '丹砂 · 眼', role: 'Seal Accent', hex: '#B63E2E' }
    ],
    light: {
      bg: '#F9F8F3', surface: '#EEF1EC', surface2: '#E0E6DF',
      dark: '#142420', floor: '#0D1815',
      brand: '#1F544A', brandHover: '#163E36', brandSoft: '#B9DDD4', brandFg: '#FFFFFF', brandText: '#1F544A',
      eye: '#B63E2E',
      ink: '#16221F', inkBody: '#354540', inkMuted: '#53635E',
      line: '#D6DDD8', lineStrong: '#8FA09A', lineDark: 'rgba(249,248,243,0.16)'
    },
    dark: {
      bg: '#0E1715', surface: '#162320', surface2: '#20312D',
      dark: '#090F0E', floor: '#050908',
      brand: '#87CEBC', brandHover: '#A9DFD1', brandSoft: '#B9DDD4', brandFg: '#0E1715', brandText: '#87CEBC',
      eye: '#EC9385',
      ink: '#F2F5F2', inkBody: '#CCD6D2', inkMuted: '#92A39D',
      line: 'rgba(242,245,242,0.13)', lineStrong: 'rgba(242,245,242,0.30)', lineDark: 'rgba(242,245,242,0.18)'
    }
  },
  p9: {
    id: 'p9',
    short: 'V9',
    track: 'oriental',
    nameZh: '富春山居·浅绛赭石 (80/14/6)',
    nameEn: 'Fuchun Shallow-Ochre & Ink (80/14/6)',
    ratio: '80 / 14 / 6',
    paperDefault: true,
    mood: 'Literati shallow-ochre scroll aesthetic: aged hemp paper warmth, roasted burnt-ochre mountain slopes, deep inkstone typography, and pine-needle serenity.',
    sixSlots: {
      field: '古纸白 #FAF6EE', surface: '暖绢 #F1E9DC', ink: '焦墨褐 #211B17',
      rule: '枯枝界 #DFD5C5', bone: '赭石 #8A452C', eye: '石青点 #244C54'
    },
    swatches: [
      { name: '古纸白 · 场', role: 'Primary Canvas', hex: '#FAF6EE' },
      { name: '暖绢 · 面', role: 'Secondary Surface', hex: '#F1E9DC' },
      { name: '赭石 · 骨', role: 'Brand Primary', hex: '#8A452C' },
      { name: '焦墨 · 镇', role: 'Deep Anchor', hex: '#211B17' }
    ],
    light: {
      bg: '#FAF6EE', surface: '#F1E9DC', surface2: '#E5DAC8',
      dark: '#211B17', floor: '#15110E',
      brand: '#8A452C', brandHover: '#6E3420', brandSoft: '#E6C5B6', brandFg: '#FFFFFF', brandText: '#8A452C',
      eye: '#244C54',
      ink: '#211B17', inkBody: '#473D36', inkMuted: '#685C53',
      line: '#DFD5C5', lineStrong: '#9E8F7D', lineDark: 'rgba(250,246,238,0.16)'
    },
    dark: {
      bg: '#161210', surface: '#211B17', surface2: '#2E2520',
      dark: '#0E0B0A', floor: '#080605',
      brand: '#E6A38A', brandHover: '#F2BCAA', brandSoft: '#E6C5B6', brandFg: '#161210', brandText: '#E6A38A',
      eye: '#8DC3CE',
      ink: '#F8F3EB', inkBody: '#D7CEC4', inkMuted: '#A79B8F',
      line: 'rgba(248,243,235,0.13)', lineStrong: 'rgba(248,243,235,0.30)', lineDark: 'rgba(248,243,235,0.18)'
    }
  },
  p10: {
    id: 'p10',
    short: 'V10',
    track: 'oriental',
    nameZh: '汝窑天青·江南烟雨 (82/14/4)',
    nameEn: 'Song Ru-Ware Celadon Mist (82/14/4)',
    ratio: '82 / 14 / 4',
    paperDefault: true,
    mood: 'Rain-cleared sky after Song kiln firing: crisp porcelain mist surfaces, serene celadon blue-grey accents, and restrained vermilion seal highlights.',
    sixSlots: {
      field: '素瓷白 #F7FAFA', surface: '烟雨灰 #EBF0F0', ink: '墨青 #182326',
      rule: '冰裂界 #D4DFDF', bone: '天青 #2F5861', eye: '印泥红 #A62C22'
    },
    swatches: [
      { name: '素瓷白 · 场', role: 'Primary Canvas', hex: '#F7FAFA' },
      { name: '烟雨灰 · 面', role: 'Secondary Surface', hex: '#EBF0F0' },
      { name: '天青釉 · 骨', role: 'Brand Primary', hex: '#2F5861' },
      { name: '印泥红 · 眼', role: 'Seal Accent', hex: '#A62C22' }
    ],
    light: {
      bg: '#F7FAFA', surface: '#EBF0F0', surface2: '#DDE5E6',
      dark: '#162327', floor: '#0E171A',
      brand: '#2F5861', brandHover: '#224249', brandSoft: '#BADAE0', brandFg: '#FFFFFF', brandText: '#2F5861',
      eye: '#A62C22',
      ink: '#172225', inkBody: '#36464A', inkMuted: '#536569',
      line: '#D4DFDF', lineStrong: '#8B9FA3', lineDark: 'rgba(247,250,250,0.16)'
    },
    dark: {
      bg: '#0F1619', surface: '#172226', surface2: '#223137',
      dark: '#0A0F11', floor: '#06090A',
      brand: '#92C7D2', brandHover: '#B2DCE5', brandSoft: '#BADAE0', brandFg: '#0F1619', brandText: '#92C7D2',
      eye: '#EA8D84',
      ink: '#F1F6F6', inkBody: '#CAD6D8', inkMuted: '#92A5A8',
      line: 'rgba(241,246,246,0.13)', lineStrong: 'rgba(241,246,246,0.30)', lineDark: 'rgba(241,246,246,0.18)'
    }
  },
  p11: {
    id: 'p11',
    short: 'V11',
    track: 'oriental',
    nameZh: '青花瓷韵·景德黛蓝 (84/12/4)',
    nameEn: 'Blue-and-White Porcelain Indigo (84/12/4)',
    ratio: '84 / 12 / 4',
    paperDefault: false,
    mood: 'Jingdezhen underglaze cobalt poise: luminous porcelain white ground, Ming Sumali cobalt blue authority, and disciplined scholarly margins.',
    sixSlots: {
      field: '白瓷 #FCFDFD', surface: '月白釉 #EFF3F7', ink: '苍黛 #121F30',
      rule: '青丝界 #D8E1EC', bone: '苏麻离青 #1D3E63', eye: '朱印 #A83026'
    },
    swatches: [
      { name: '白瓷 · 场', role: 'Primary Canvas', hex: '#FCFDFD' },
      { name: '月白釉 · 面', role: 'Secondary Surface', hex: '#EFF3F7' },
      { name: '青花蓝 · 骨', role: 'Brand Primary', hex: '#1D3E63' },
      { name: '苍黛 · 镇', role: 'Deep Anchor', hex: '#121F30' }
    ],
    light: {
      bg: '#FCFDFD', surface: '#EFF3F7', surface2: '#E1E8F0',
      dark: '#121F30', floor: '#0B1420',
      brand: '#1D3E63', brandHover: '#142C48', brandSoft: '#BBD1EA', brandFg: '#FFFFFF', brandText: '#1D3E63',
      eye: '#A83026',
      ink: '#121F30', inkBody: '#32455C', inkMuted: '#536780',
      line: '#D8E1EC', lineStrong: '#8499B2', lineDark: 'rgba(252,253,253,0.16)'
    },
    dark: {
      bg: '#0C1420', surface: '#142133', surface2: '#1E3049',
      dark: '#070D16', floor: '#04080E',
      brand: '#96BFE8', brandHover: '#B5D4F4', brandSoft: '#BBD1EA', brandFg: '#0C1420', brandText: '#96BFE8',
      eye: '#EB8F87',
      ink: '#F2F6FA', inkBody: '#CBD5E3', inkMuted: '#92A4BC',
      line: 'rgba(242,246,250,0.13)', lineStrong: 'rgba(242,246,250,0.30)', lineDark: 'rgba(242,246,250,0.18)'
    }
  },
  p12: {
    id: 'p12',
    short: 'V12',
    track: 'oriental',
    nameZh: '徽墨古茶·漆器沉香 (78/16/6)',
    nameEn: 'Anhui Ink & Aged Tea Lacquer (78/16/6)',
    ratio: '78 / 16 / 6',
    paperDefault: true,
    mood: 'Tea house & antique lacquerware intimacy: ripe Xuan paper, deep agarwood tea anchor, vermilion seal dot, and calm museum lighting.',
    sixSlots: {
      field: '熟宣 #FAF6F0', surface: '宣黄 #F0E8DC', ink: '漆墨 #1D1713',
      rule: '茶线界 #E0D5C5', bone: '沉香茶 #5E3E2A', eye: '朱漆印 #A62C22'
    },
    swatches: [
      { name: '熟宣 · 场', role: 'Primary Canvas', hex: '#FAF6F0' },
      { name: '宣黄 · 面', role: 'Secondary Surface', hex: '#F0E8DC' },
      { name: '沉香茶 · 骨', role: 'Brand Primary', hex: '#5E3E2A' },
      { name: '朱漆印 · 眼', role: 'Seal Accent', hex: '#A62C22' }
    ],
    light: {
      bg: '#FAF6F0', surface: '#F0E8DC', surface2: '#E4D8C6',
      dark: '#1D1713', floor: '#120E0B',
      brand: '#5E3E2A', brandHover: '#472D1D', brandSoft: '#DEC9B6', brandFg: '#FFFFFF', brandText: '#5E3E2A',
      eye: '#A62C22',
      ink: '#1D1713', inkBody: '#463A31', inkMuted: '#685B50',
      line: '#E0D5C5', lineStrong: '#9E8D7B', lineDark: 'rgba(250,246,240,0.16)'
    },
    dark: {
      bg: '#15110E', surface: '#201A15', surface2: '#2C241E',
      dark: '#0D0A08', floor: '#070504',
      brand: '#DEB48F', brandHover: '#ECCAAF', brandSoft: '#DEC9B6', brandFg: '#15110E', brandText: '#DEB48F',
      eye: '#EC8E85',
      ink: '#F7F2EA', inkBody: '#D7CEC2', inkMuted: '#A69A8D',
      line: 'rgba(247,242,234,0.13)', lineStrong: 'rgba(247,242,234,0.30)', lineDark: 'rgba(247,242,234,0.18)'
    }
  }
};
