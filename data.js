// ============================================================================
// 学校・単価・サイズ候補の設定ファイル
// ※ 学校を追加したり、各商品の単価・サイズ候補を変更する場合はこのファイルを編集してください。
// ============================================================================

// 共通サイズ候補テンプレート
const SIZE_PRESETS = {
  blazer: ['JS', 'JM', 'SS', 'S', 'M', 'L', 'EL', 'BM', 'BL', 'BLL'],
  skirt: ['W60', 'W63', 'W66', 'W69', 'W72', 'W75', 'W78', 'W80', 'W85', 'W90'],
  skirtLength: ['51', '54', '57', '60'],
  pants: ['W64', 'W67', 'W70', 'W73', 'W76', 'W79', 'W82', 'W85', 'W88', 'W92', 'W96', 'W100'],
  shirt: ['JS', 'JM', 'SS', 'S', 'M', 'L', 'EL', 'BM', 'BL', 'BLL'],
  gymWear: ['SS', 'S', 'M', 'L', 'LL', '3L', '4L', 'BL'],
  shoes: ['21.0', '21.5', '22.0', '22.5', '23.0', '23.5', '24.0', '24.5', '25.0', '25.5', '26.0', '26.5', '27.0', '27.5', '28.0', '29.0', '30.0'],
  accessory: ['S', 'M', 'L', 'LL']
};

// 商品定義（伝票上の並びと一致）
const ITEM_DEFINITIONS = [
  // 左列：冬服（全校共通）
  { id: 'blazer', section: 'left-winter', name: 'ブレザー', defaultPrice: 24000, sizes: SIZE_PRESETS.blazer, hemMode: 'sleeve' },
  { id: 'skirt', section: 'left-winter', name: 'スカート', defaultPrice: 17500, sizes: SIZE_PRESETS.skirt, hemMode: 'select' },
  { id: 'winterPants', section: 'left-winter', name: '冬ズボン', defaultPrice: 14500, sizes: SIZE_PRESETS.pants, hemMode: 'number' },
  { id: 'longShirt', section: 'left-winter', name: '長袖シャツ', defaultPrice: 3600, sizes: SIZE_PRESETS.shirt },
  { id: 'neckwear', section: 'left-winter', name: 'ネクタイ・リボン', defaultPrice: 2500, ribbonPrice: 2000, sizes: ['F'], isNeckwear: true },

  // 左列：夏服（全校共通）
  { id: 'summerShirt', section: 'left-summer', name: '半袖シャツ', defaultPrice: 3300, sizes: SIZE_PRESETS.shirt },
  { id: 'summerSkirt', section: 'left-summer', name: '夏スカート', defaultPrice: 17000, sizes: SIZE_PRESETS.skirt, hemMode: 'select' },
  { id: 'summerPants', section: 'left-summer', name: '夏ズボン', defaultPrice: 14000, sizes: SIZE_PRESETS.pants },

  // 中央列：体操服（学校別）
  { id: 'toreShirt', section: 'center', name: 'トレシャツ', defaultPrice: 0, sizes: SIZE_PRESETS.gymWear },
  { id: 'torePants', section: 'center', name: 'トレパン', defaultPrice: 0, sizes: SIZE_PRESETS.gymWear },
  { id: 'gymHalfShirt', section: 'center', name: '半袖シャツ', defaultPrice: 0, sizes: SIZE_PRESETS.gymWear },
  { id: 'shortPants', section: 'center', name: 'ショートパンツ', defaultPrice: 0, sizes: SIZE_PRESETS.gymWear },
  { id: 'gymShoes', section: 'center', name: '体育館シューズ', defaultPrice: 0, sizes: SIZE_PRESETS.shoes, smallText: true },
  { id: 'uwabaki', section: 'center', name: '上　履', defaultPrice: 0, sizes: SIZE_PRESETS.shoes },
  { id: 'slippers', section: 'center', name: 'スリッパ', defaultPrice: 0, sizes: ['S', 'M', 'L', 'LL'] },

  // 右列：小物
  { id: 'hat', section: 'right', name: '帽　子', defaultPrice: 0, sizes: SIZE_PRESETS.accessory, freeAmount: true },
  { id: 'bag', section: 'right', name: 'バッグ', defaultPrice: 0, sizes: ['F'], freeAmount: true },
  { id: 'belt', section: 'right', name: '布ベルト革ベルト', defaultPrice: 1000, sizes: ['F', 'L'], isBelt: true },
  { id: 'badge', section: 'right', name: 'バッジ', defaultPrice: 1100, sizes: ['F'] },
  { id: 'helmet', section: 'right', name: 'ヘルメット', defaultPrice: 0, sizes: ['M', 'L'], freeAmount: true }
];

// 学校別マスタデータ
const SCHOOL_MASTER_DATA = [
  {
    id: 'yukuhashi',
    name: '行橋',
    prices: {
      toreShirt: { price: 7800 },
      torePants: { price: 4400 },
      gymHalfShirt: { price: 4300 },
      shortPants: { price: 2980 },
      gymShoes: { price: 3670 },
      uwabaki: { price: 1100 },
      slippers: { price: 1780 },
      belt: { price: 630, leatherPrice: 1550 }
    }
  },
  {
    id: 'izumi',
    name: '泉',
    prices: {
      toreShirt: { price: 5950 },
      torePants: { price: 5750 },
      gymHalfShirt: { price: 3100 },
      shortPants: { price: 2500 },
      gymShoes: { price: 3870 },
      uwabaki: { price: 1100 },
      slippers: { price: 1780 },
      belt: { price: 630, leatherPrice: 1550 }
    }
  },
  {
    id: 'imamoto',
    name: '今元',
    prices: {
      toreShirt: { price: 5800 },
      torePants: { price: 5100 },
      gymHalfShirt: { price: 3950 },
      shortPants: { price: 3670 },
      gymShoes: { price: 3870 },
      uwabaki: { price: 1100 },
      slippers: { price: 1780 },
      belt: { price: 630, leatherPrice: 1550 }
    }
  },
  {
    id: 'nagao',
    name: '長峡',
    prices: {
      toreShirt: { price: 5750 },
      torePants: { price: 4550 },
      gymHalfShirt: { price: 3250 },
      shortPants: { price: 3250 },
      gymShoes: { price: 3880 },
      uwabaki: { price: 1100 },
      slippers: { price: 1780 },
      belt: { price: 630, leatherPrice: 1550 }
    }
  },
  {
    id: 'chukyo',
    name: '中京',
    prices: {
      toreShirt: { price: 6700 },
      torePants: { price: 5700 },
      gymHalfShirt: { price: 3600 },
      shortPants: { price: 3200 },
      gymShoes: { price: 3670 },
      uwabaki: { price: 1100 },
      slippers: { price: 1780 },
      belt: { price: 630, leatherPrice: 1550 }
    }
  },
  {
    id: 'katsuyama',
    name: '勝山',
    prices: {
      toreShirt: { price: 6700 },
      torePants: { price: 5290 },
      gymHalfShirt: { price: 3630 },
      shortPants: { price: 3780 },
      gymShoes: { price: 3670 },
      uwabaki: { price: 1100 },
      slippers: { price: 1780 },
      belt: { price: 630, leatherPrice: 1550 }
    }
  },
  {
    id: 'nakatsu',
    name: '仲津',
    prices: {
      toreShirt: { price: 5580 },
      torePants: { price: 3760 },
      gymHalfShirt: { price: 2540 },
      shortPants: { price: 2630 },
      gymShoes: { price: 3670 },
      uwabaki: { price: 1100 },
      slippers: { price: 1780 },
      belt: { price: 630, leatherPrice: 1550 }
    }
  }
];
