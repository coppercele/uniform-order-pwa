const STORAGE_KEYS = {
  ORDERS: 'nakamura_uniform_orders_v1',
  DRAFT: 'nakamura_uniform_draft_v1'
};

function deepClone(obj) {
  return JSON.parse(JSON.stringify(obj));
}

function coalesce(val, fallback) {
  return val !== null && val !== undefined ? val : fallback;
}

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
  // 左列：冬服
  { id: 'blazer', section: 'left-winter', name: 'ブレザー', defaultPrice: 24000, hint: '24000', sizes: SIZE_PRESETS.blazer },
  { id: 'skirt', section: 'left-winter', name: 'スカート', defaultPrice: 17500, hint: '17500', sizes: SIZE_PRESETS.skirt, hemMode: 'select' },
  { id: 'winterPants', section: 'left-winter', name: '冬ズボン', defaultPrice: 14500, hint: '14500', sizes: SIZE_PRESETS.pants, hemMode: 'number' },
  { id: 'longShirt', section: 'left-winter', name: '長袖シャツ', defaultPrice: 3600, hint: '3600', sizes: SIZE_PRESETS.shirt },
  { id: 'neckwear', section: 'left-winter', name: 'ネクタイ・リボン', defaultPrice: 2500, hint: '2500・2000', sizes: ['F'], isNeckwear: true },

  // 左列：夏服
  { id: 'summerShirt', section: 'left-summer', name: '半袖シャツ', defaultPrice: 3300, hint: '3300', sizes: SIZE_PRESETS.shirt },
  { id: 'summerSkirt', section: 'left-summer', name: '夏スカート', defaultPrice: 17000, hint: '17000', sizes: SIZE_PRESETS.skirt, hemMode: 'select' },
  { id: 'summerPants', section: 'left-summer', name: '夏ズボン', defaultPrice: 14000, hint: '14000', sizes: SIZE_PRESETS.pants },

  // 中央列：体操服
  { id: 'toreShirt', section: 'center', name: 'トレシャツ', defaultPrice: 0, hint: '', sizes: SIZE_PRESETS.gymWear },
  { id: 'torePants', section: 'center', name: 'トレパン', defaultPrice: 0, hint: '', sizes: SIZE_PRESETS.gymWear },
  { id: 'gymHalfShirt', section: 'center', name: '半袖シャツ', defaultPrice: 0, hint: '', sizes: SIZE_PRESETS.gymWear },
  { id: 'shortPants', section: 'center', name: 'ショートパンツ', defaultPrice: 0, hint: '', sizes: SIZE_PRESETS.gymWear },
  { id: 'gymShoes', section: 'center', name: '体育館シューズ', defaultPrice: 0, hint: '', sizes: SIZE_PRESETS.shoes, smallText: true },
  { id: 'uwabaki', section: 'center', name: '上　履', defaultPrice: 0, hint: '', sizes: SIZE_PRESETS.shoes },
  { id: 'slippers', section: 'center', name: 'スリッパ', defaultPrice: 0, hint: '', sizes: ['S', 'M', 'L', 'LL'] },

  // 右列：小物
  { id: 'hat', section: 'right', name: '帽　子', defaultPrice: 0, hint: '', sizes: SIZE_PRESETS.accessory, freeAmount: true },
  { id: 'bag', section: 'right', name: 'バッグ', defaultPrice: 0, hint: '', sizes: ['F'], freeAmount: true },
  { id: 'belt', section: 'right', name: '布ベルト革ベルト', defaultPrice: 1000, hint: '630・1550', sizes: ['F', 'L'], isBelt: true },
  { id: 'badge', section: 'right', name: 'バッジ', defaultPrice: 1100, hint: '1100', sizes: ['F'] },
  { id: 'helmet', section: 'right', name: 'ヘルメット', defaultPrice: 0, hint: '', sizes: ['M', 'L'], freeAmount: true }
];

function isCommonItem(def) {
  return def.section === 'left-winter' || def.section === 'left-summer';
}

function isSchoolMasterItem(def) {
  return !isCommonItem(def) && !def.freeAmount;
}

function buildDefaultCommonItems() {
  const map = {};
  ITEM_DEFINITIONS.filter(isCommonItem).forEach((def) => {
    map[def.id] = {
      price: def.defaultPrice,
      sizes: [...def.sizes],
      ...(def.isNeckwear ? { ribbonPrice: 2000 } : {})
    };
  });
  return map;
}

function buildDefaultSchoolItems(overrides = {}) {
  const map = {};
  ITEM_DEFINITIONS.filter(isSchoolMasterItem).forEach((def) => {
    const ov = overrides[def.id] || {};
    map[def.id] = {
      price: coalesce(ov.price, def.defaultPrice),
      sizes: coalesce(ov.sizes, [...def.sizes]),
      ...(def.isBelt ? { leatherPrice: coalesce(ov.leatherPrice, 1500) } : {})
    };
  });
  return map;
}

const DEFAULT_MASTERS = [
  {
    id: 'yukuhashi',
    name: '行橋',
    items: buildDefaultSchoolItems({
      toreShirt: { price: 7800 },
      torePants: { price: 4400 },
      gymHalfShirt: { price: 4300 },
      shortPants: { price: 2980 },
      gymShoes: { price: 3670 },
      uwabaki: { price: 1100 },
      slippers: { price: 1780 },
      belt: { price: 630, leatherPrice: 1550 }
    })
  },
  {
    id: 'izumi',
    name: '泉',
    items: buildDefaultSchoolItems({
      toreShirt: { price: 5950 },
      torePants: { price: 5750 },
      gymHalfShirt: { price: 3100 },
      shortPants: { price: 2500 },
      gymShoes: { price: 3870 },
      uwabaki: { price: 1100 },
      slippers: { price: 1780 },
      belt: { price: 630, leatherPrice: 1550 }
    })
  },
  {
    id: 'imamoto',
    name: '今元',
    items: buildDefaultSchoolItems({
      toreShirt: { price: 5800 },
      torePants: { price: 5100 },
      gymHalfShirt: { price: 3950 },
      shortPants: { price: 3670 },
      gymShoes: { price: 3870 },
      uwabaki: { price: 1100 },
      slippers: { price: 1780 },
      belt: { price: 630, leatherPrice: 1550 }
    })
  },
  {
    id: 'nagao',
    name: '長峡',
    items: buildDefaultSchoolItems({
      toreShirt: { price: 5750 },
      torePants: { price: 4550 },
      gymHalfShirt: { price: 3250 },
      shortPants: { price: 3250 },
      gymShoes: { price: 3880 },
      uwabaki: { price: 1100 },
      slippers: { price: 1780 },
      belt: { price: 630, leatherPrice: 1550 }
    })
  },
  {
    id: 'chukyo',
    name: '中京',
    items: buildDefaultSchoolItems({
      toreShirt: { price: 6700 },
      torePants: { price: 5700 },
      gymHalfShirt: { price: 3600 },
      shortPants: { price: 3200 },
      gymShoes: { price: 3670 },
      uwabaki: { price: 1100 },
      slippers: { price: 1780 },
      belt: { price: 630, leatherPrice: 1550 }
    })
  },
  {
    id: 'katsuyama',
    name: '勝山',
    items: buildDefaultSchoolItems({
      toreShirt: { price: 6700 },
      torePants: { price: 5290 },
      gymHalfShirt: { price: 3630 },
      shortPants: { price: 3780 },
      gymShoes: { price: 3670 },
      uwabaki: { price: 1100 },
      slippers: { price: 1780 },
      belt: { price: 630, leatherPrice: 1550 }
    })
  },
  {
    id: 'nakatsu',
    name: '仲津',
    items: buildDefaultSchoolItems({
      toreShirt: { price: 5580 },
      torePants: { price: 3760 },
      gymHalfShirt: { price: 2540 },
      shortPants: { price: 2630 },
      gymShoes: { price: 3670 },
      uwabaki: { price: 1100 },
      slippers: { price: 1780 },
      belt: { price: 630, leatherPrice: 1550 }
    })
  },
];

function createEmptyOrder(schoolId = 'yukuhashi') {
  const now = new Date();
  const rows = {};
  ITEM_DEFINITIONS.forEach((def) => {
    rows[def.id] = {
      size: '',
      qty: '',
      unitPrice: null, // null のときは学校マスタ単価を使用
      neckType: ''
    };
  });

  return {
    id: 'ord_' + Date.now(),
    schoolId,
    customSchoolName: '',
    customerName: '',
    customerTel: '',
    kata: '',
    orderNo: '',
    month: String(now.getMonth() + 1),
    day: String(now.getDate()),
    graduation: '',
    payment: '',
    neckType: '',
    neckTypes: [],
    beltType: '',
    beltTypes: [],
    rightCustomName: '',
    rightCustomAmount: '',
    rows,
    updatedAt: new Date().toISOString()
  };
}

const commonItems = buildDefaultCommonItems();
const masters = DEFAULT_MASTERS;
let orders = loadOrders();
let currentOrder = loadDraft() || createEmptyOrder((masters[0] && masters[0].id) || 'yukuhashi');
let activePickerContext = null;

// DOM 参照
const els = {
  schoolSelect: document.getElementById('schoolSelect'),
  schoolCustomInput: document.getElementById('schoolCustomInput'),
  customerName: document.getElementById('customerName'),
  customerTel: document.getElementById('customerTel'),
  orderNo: document.getElementById('orderNo'),
  orderMonth: document.getElementById('orderMonth'),
  orderDay: document.getElementById('orderDay'),
  leftTableBody: document.getElementById('leftTableBody'),
  centerTableBody: document.getElementById('centerTableBody'),
  rightTableBody: document.getElementById('rightTableBody'),
  stubGradReq: document.getElementById('stubGradReq'),
  stubGradNo: document.getElementById('stubGradNo'),
  stubPayUnpaid: document.getElementById('stubPayUnpaid'),
  stubPayPaid: document.getElementById('stubPayPaid'),
  stubSchool: document.getElementById('stubSchool'),
  stubName: document.getElementById('stubName'),
  stubTotal: document.getElementById('stubTotal'),
  stubNo: document.getElementById('stubNo'),
  historyCount: document.getElementById('historyCount'),
  pickerOverlay: document.getElementById('pickerOverlay'),
  pickerTitle: document.getElementById('pickerTitle'),
  pickerBody: document.getElementById('pickerBody'),
  pickerCustomInput: document.getElementById('pickerCustomInput'),
  historyModal: document.getElementById('historyModal'),
  historyList: document.getElementById('historyList'),
  qrModal: document.getElementById('qrModal'),
  toast: document.getElementById('toast')
};

function loadOrders() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.ORDERS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) return parsed;
    }
  } catch (e) {
    console.warn('受注履歴読み込みエラー', e);
  }
  return [];
}

function saveOrders() {
  localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  els.historyCount.textContent = String(orders.length);
}

function loadDraft() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.DRAFT);
    if (raw) return JSON.parse(raw);
  } catch (e) {
    console.warn('下書き読み込みエラー', e);
  }
  return null;
}

function saveDraft() {
  currentOrder.updatedAt = new Date().toISOString();
  localStorage.setItem(STORAGE_KEYS.DRAFT, JSON.stringify(currentOrder));
}

function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.remove('hidden');
  clearTimeout(showToast._timer);
  showToast._timer = setTimeout(() => {
    els.toast.classList.add('hidden');
  }, 2200);
}

function getCurrentSchool() {
  return masters.find((m) => m.id === currentOrder.schoolId) || masters[0];
}

function getItemMaster(itemId, schoolId = currentOrder.schoolId) {
  const def = ITEM_DEFINITIONS.find((d) => d.id === itemId);
  if (def && isCommonItem(def)) {
    return commonItems[itemId];
  }
  const school = masters.find((m) => m.id === schoolId) || getCurrentSchool();
  return school && school.items ? school.items[itemId] : undefined;
}

function getSelectedNeckTypes(order = currentOrder) {
  if (order && Array.isArray(order.neckTypes)) {
    return order.neckTypes.filter((v) => v === 'ネクタイ' || v === 'リボン');
  }
  if (order && (order.neckType === 'ネクタイ' || order.neckType === 'リボン')) {
    return [order.neckType];
  }
  return [];
}

function getNeckwearUnitPrice(order = currentOrder) {
  const selected = getSelectedNeckTypes(order);
  const nw = commonItems.neckwear || {};
  const tiePrice = Number(coalesce(nw.price, 2500));
  const ribbonPrice = Number(coalesce(nw.ribbonPrice, 2000));
  const hasTie = selected.includes('ネクタイ');
  const hasRibbon = selected.includes('リボン');
  if (hasTie && hasRibbon) {
    return tiePrice + ribbonPrice;
  }
  if (hasRibbon) {
    return ribbonPrice;
  }
  return tiePrice;
}

function getSelectedBeltTypes(order = currentOrder) {
  if (order && Array.isArray(order.beltTypes)) {
    return order.beltTypes.filter((v) => v === '布ベルト' || v === '革ベルト');
  }
  if (order && (order.beltType === '布ベルト' || order.beltType === '革ベルト')) {
    return [order.beltType];
  }
  return [];
}

function getBeltUnitPrice(order = currentOrder) {
  const selected = getSelectedBeltTypes(order);
  const bm = getItemMaster('belt', order.schoolId) || {};
  const clothPrice = Number(coalesce(bm.price, 1000));
  const leatherPrice = Number(coalesce(bm.leatherPrice, 1500));
  const hasCloth = selected.includes('布ベルト');
  const hasLeather = selected.includes('革ベルト');
  if (hasCloth && hasLeather) {
    return clothPrice + leatherPrice;
  }
  if (hasLeather) {
    return leatherPrice;
  }
  return clothPrice;
}

function getUnitPrice(itemId, order = currentOrder) {
  const row = (order && order.rows && order.rows[itemId]) || {};
  if (row.unitPrice !== null && row.unitPrice !== undefined && row.unitPrice !== '') {
    return Number(row.unitPrice) || 0;
  }
  if (itemId === 'neckwear') {
    return getNeckwearUnitPrice(order);
  }
  if (itemId === 'belt') {
    return getBeltUnitPrice(order);
  }
  const masterItem = getItemMaster(itemId, order.schoolId);
  return Number(coalesce(masterItem && masterItem.price, 0));
}

function getRowTotal(itemId) {
  const row = currentOrder.rows[itemId] || {};
  const qty = Number(row.qty) || 0;
  if (qty <= 0) return 0;
  return qty * getUnitPrice(itemId);
}

function formatYen(num) {
  if (!num || num <= 0) return '';
  return Number(num).toLocaleString('ja-JP');
}

function populateSchoolSelect() {
  els.schoolSelect.innerHTML = '';
  masters.forEach((m) => {
    const opt = document.createElement('option');
    opt.value = m.id;
    opt.textContent = m.name;
    els.schoolSelect.appendChild(opt);
  });
  const customOpt = document.createElement('option');
  customOpt.value = '__custom__';
  customOpt.textContent = 'その他（手入力）';
  els.schoolSelect.appendChild(customOpt);

  if (
    currentOrder.schoolId !== '__custom__' &&
    !masters.some((m) => m.id === currentOrder.schoolId)
  ) {
    currentOrder.schoolId = (masters[0] && masters[0].id) || '__custom__';
  }
  els.schoolSelect.value = currentOrder.schoolId || (masters[0] && masters[0].id) || '__custom__';
  if (currentOrder.schoolId === '__custom__') {
    els.schoolCustomInput.classList.remove('hidden');
    els.schoolCustomInput.value = currentOrder.customSchoolName || '';
  } else {
    els.schoolCustomInput.classList.add('hidden');
  }
}

function renderStandardRow(def) {
  const row = currentOrder.rows[def.id] || { size: '', qty: '' };
  const total = getRowTotal(def.id);
  const unitPrice = getUnitPrice(def.id);
  const nw = commonItems.neckwear || {};
  const hintText = def.isNeckwear
    ? `${coalesce(nw.price, 2500)}・${coalesce(nw.ribbonPrice, 2000)}`
    : unitPrice > 0
      ? String(unitPrice)
      : '';

  const tr = document.createElement('tr');

  // 品名セル
  const tdName = document.createElement('td');
  tdName.className = 'item-name-cell' + (def.smallText ? ' small-text' : '');
  if (def.isNeckwear) {
    const selectedNeckTypes = getSelectedNeckTypes(currentOrder);
    tdName.innerHTML = `
      <div class="neck-toggle-wrap">
        <button type="button" class="neck-btn ${selectedNeckTypes.includes('ネクタイ') ? 'active' : ''}" data-neck="ネクタイ">ネクタイ</button>
        <span>・</span>
        <button type="button" class="neck-btn ${selectedNeckTypes.includes('リボン') ? 'active' : ''}" data-neck="リボン">リボン</button>
      </div>
    `;
  } else {
    tdName.textContent = def.name;
  }

  // サイズセル
  const tdSize = document.createElement('td');
  tdSize.className = 'tap-cell';
  tdSize.dataset.action = 'pick-size';
  tdSize.dataset.itemId = def.id;
  tdSize.textContent = row.size || '';

  // 数量セル
  const tdQty = document.createElement('td');
  tdQty.className = 'tap-cell';
  tdQty.dataset.action = 'pick-qty';
  tdQty.dataset.itemId = def.id;
  tdQty.textContent = row.qty || '';

  // 価格セル（自動計算の表示専用）
  const tdPrice = document.createElement('td');
  tdPrice.className = 'price-cell' + (total > 0 ? ' has-total' : '');
  tdPrice.innerHTML = `
    <span class="price-main">${formatYen(total)}</span>
    <span class="price-hint">${hintText}</span>
  `;

  tr.append(tdName, tdSize, tdQty, tdPrice);
  return tr;
}

function renderTotalRow(label, amount, colspan = 3) {
  const tr = document.createElement('tr');
  tr.className = 'total-row';
  tr.innerHTML = `
    <td colspan="${colspan}" class="total-label">${label}</td>
    <td class="total-amount">${formatYen(amount)}</td>
  `;
  return tr;
}

function updateGrandTotalDisplay() {
  let grandTotal = Number(currentOrder.rightCustomAmount) || 0;
  ITEM_DEFINITIONS.forEach((def) => {
    grandTotal += getRowTotal(def.id);
  });
  const grandTotalEl = document.getElementById('grandTotalAmount');
  if (grandTotalEl) {
    grandTotalEl.textContent = formatYen(grandTotal);
  }
  if (els.stubTotal) {
    els.stubTotal.textContent = grandTotal > 0 ? `${formatYen(grandTotal)}円` : '';
  }
}

function renderTablesAndTotals() {
  // 左列
  els.leftTableBody.innerHTML = '';
  let winterTotal = 0;
  let summerTotal = 0;

  ITEM_DEFINITIONS.filter((d) => d.section === 'left-winter').forEach((def) => {
    winterTotal += getRowTotal(def.id);
    els.leftTableBody.appendChild(renderStandardRow(def));
  });
  els.leftTableBody.appendChild(renderTotalRow('冬 合計 ( 1 )', winterTotal));

  ITEM_DEFINITIONS.filter((d) => d.section === 'left-summer').forEach((def) => {
    summerTotal += getRowTotal(def.id);
    els.leftTableBody.appendChild(renderStandardRow(def));
  });
  els.leftTableBody.appendChild(renderTotalRow('夏 合計 ( 2 )', summerTotal));

  // 中央列
  els.centerTableBody.innerHTML = '';
  let gymTotal = 0;
  ITEM_DEFINITIONS.filter((d) => d.section === 'center').forEach((def) => {
    gymTotal += getRowTotal(def.id);
    els.centerTableBody.appendChild(renderStandardRow(def));
  });
  els.centerTableBody.appendChild(renderTotalRow('体操服合計 ( 3 )', gymTotal));

  // 右列
  els.rightTableBody.innerHTML = '';
  const summaryRows = [
    { label: '冬制服 ( 1 )', amount: winterTotal },
    { label: '夏制服 ( 2 )', amount: summerTotal },
    { label: '体操服 ( 3 )', amount: gymTotal }
  ];

  summaryRows.forEach((s) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td class="item-name-cell">${s.label}</td>
      <td class="price-cell has-total"><span class="price-main">${formatYen(s.amount)}</span></td>
    `;
    els.rightTableBody.appendChild(tr);
  });

  let accessoriesTotal = 0;
  ITEM_DEFINITIONS.filter((d) => d.section === 'right').forEach((def) => {
    const row = currentOrder.rows[def.id] || { qty: '' };
    const unitPrice = getUnitPrice(def.id);
    const total = getRowTotal(def.id);
    accessoriesTotal += total;

    const tr = document.createElement('tr');
    if (def.freeAmount) {
      tr.innerHTML = `
        <td class="item-name-cell">${def.name}</td>
        <td class="price-cell free-amount-cell">
          <input type="text" inputmode="numeric" class="right-amount-input" data-free-amount-id="${def.id}" value="${formatYen(total)}" placeholder="金額入力" autocomplete="off">
        </td>
      `;
    } else if (def.isBelt) {
      const selectedBeltTypes = getSelectedBeltTypes(currentOrder);
      const bm = getItemMaster('belt') || {};
      const beltHint = `${coalesce(bm.price, 1000)}・${coalesce(bm.leatherPrice, 1500)}`;
      const qtyBadge = Number(row.qty) > 1 ? `<span class="belt-qty-badge">×${row.qty}</span>` : '';
      tr.innerHTML = `
        <td class="item-name-cell">
          <div class="neck-toggle-wrap">
            <button type="button" class="neck-btn belt-btn ${selectedBeltTypes.includes('布ベルト') ? 'active' : ''}" data-belt="布ベルト">布ベルト</button>
            <span>・</span>
            <button type="button" class="neck-btn belt-btn ${selectedBeltTypes.includes('革ベルト') ? 'active' : ''}" data-belt="革ベルト">革ベルト</button>
            ${qtyBadge}
          </div>
        </td>
        <td class="tap-cell price-cell ${total > 0 ? 'has-total' : ''}" data-action="edit-right-item" data-item-id="${def.id}">
          <span class="price-main">${formatYen(total)}</span>
          <span class="price-hint">${beltHint}</span>
        </td>
      `;
    } else {
      const qtyBadge = Number(row.qty) > 1 ? ` ×${row.qty}` : '';
      tr.innerHTML = `
        <td class="item-name-cell tap-cell" data-action="pick-qty" data-item-id="${def.id}">${def.name}${qtyBadge}</td>
        <td class="tap-cell price-cell ${total > 0 ? 'has-total' : ''}" data-action="edit-right-item" data-item-id="${def.id}">
          <span class="price-main">${formatYen(total)}</span>
          <span class="price-hint">${def.hint || (unitPrice > 0 ? String(unitPrice) : '')}</span>
        </td>
      `;
    }
    els.rightTableBody.appendChild(tr);
  });

  // 予備空欄行
  const customAmt = Number(currentOrder.rightCustomAmount) || 0;
  const customTr = document.createElement('tr');
  customTr.innerHTML = `
    <td class="item-name-cell">
      <input type="text" id="rightCustomNameInput" class="custom-item-input" value="${escapeHtml(currentOrder.rightCustomName)}" placeholder="">
    </td>
    <td class="price-cell free-amount-cell">
      <input type="text" inputmode="numeric" id="rightCustomAmountInput" class="right-amount-input" data-free-amount-id="__custom__" value="${formatYen(customAmt)}" placeholder="金額入力" autocomplete="off">
    </td>
  `;
  els.rightTableBody.appendChild(customTr);

  const grandTotal = winterTotal + summerTotal + gymTotal + accessoriesTotal + customAmt;
  const grandTotalRow = renderTotalRow('総　合　計', grandTotal, 1);
  const grandTotalCell = grandTotalRow.querySelector('.total-amount');
  if (grandTotalCell) {
    grandTotalCell.id = 'grandTotalAmount';
  }
  els.rightTableBody.appendChild(grandTotalRow);
  if (els.stubTotal) {
    els.stubTotal.textContent = grandTotal > 0 ? `${formatYen(grandTotal)}円` : '';
  }

  // 右列の自由金額入力リスナー（帽子・バッグ・ヘルメット・予備空欄）
  els.rightTableBody.querySelectorAll('.right-amount-input').forEach((inp) => {
    const itemId = inp.dataset.freeAmountId;
    inp.addEventListener('focus', (e) => {
      e.target.value = e.target.value.replace(/,/g, '');
    });
    inp.addEventListener('input', (e) => {
      const normalized = e.target.value
        .replace(/[０-９]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xFEE0))
        .replace(/[^0-9]/g, '');
      const amount = Number(normalized) || 0;
      if (itemId === '__custom__') {
        currentOrder.rightCustomAmount = amount > 0 ? String(amount) : '';
      } else if (amount > 0) {
        currentOrder.rows[itemId].unitPrice = amount;
        currentOrder.rows[itemId].qty = '1';
      } else {
        currentOrder.rows[itemId].unitPrice = null;
        currentOrder.rows[itemId].qty = '';
      }
      saveDraft();
      updateGrandTotalDisplay();
    });
    inp.addEventListener('blur', (e) => {
      const val = itemId === '__custom__' ? (Number(currentOrder.rightCustomAmount) || 0) : getRowTotal(itemId);
      e.target.value = formatYen(val);
    });
  });

  // 右列の予備品名入力リスナー
  const customNameInput = document.getElementById('rightCustomNameInput');
  if (customNameInput) {
    customNameInput.addEventListener('input', (e) => {
      currentOrder.rightCustomName = e.target.value;
      saveDraft();
    });
  }
}

function escapeHtml(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function syncHeaderAndStub() {
  els.customerName.value = currentOrder.customerName || '';
  els.customerTel.value = currentOrder.customerTel || '';
  els.orderNo.value = currentOrder.orderNo || '';
  els.orderMonth.value = currentOrder.month || '';
  els.orderDay.value = currentOrder.day || '';

  // 丸囲みトグル
  document.querySelectorAll('.circle-toggle').forEach((btn) => {
    const group = btn.dataset.group;
    const val = btn.dataset.value;
    btn.classList.toggle('active', currentOrder[group] === val);
  });

  // 控え欄同期
  const curSchool = getCurrentSchool();
  const schoolName =
    currentOrder.schoolId === '__custom__'
      ? currentOrder.customSchoolName
      : (curSchool && curSchool.name) || '';
  els.stubSchool.textContent = schoolName;
  els.stubName.textContent = currentOrder.customerName || '';
  els.stubNo.textContent = currentOrder.orderNo || '';

  els.orderNo.classList.toggle('kata-blue', currentOrder.kata === '1');
  els.orderNo.classList.toggle('kata-red', currentOrder.kata === '2');
  els.stubNo.classList.toggle('kata-blue', currentOrder.kata === '1');
  els.stubNo.classList.toggle('kata-red', currentOrder.kata === '2');

  els.stubGradReq.classList.toggle('active', currentOrder.graduation === '要');
  els.stubGradNo.classList.toggle('active', currentOrder.graduation === '不要');
  els.stubPayUnpaid.classList.toggle('active', currentOrder.payment === '未');
  els.stubPayPaid.classList.toggle('active', currentOrder.payment === '済');
}

function renderAll() {
  populateSchoolSelect();
  renderTablesAndTotals();
  syncHeaderAndStub();
  els.historyCount.textContent = String(orders.length);
}

// ポップオーバーピッカーを開く
function openPicker({ title, options, currentValue, itemId, mode }) {
  activePickerContext = { itemId, mode };
  els.pickerTitle.textContent = title;
  els.pickerCustomInput.classList.remove('hidden');
  els.pickerCustomInput.value = currentValue || '';
  els.pickerBody.classList.remove('picker-body-split');
  els.pickerBody.innerHTML = '';

  options.forEach((opt) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'picker-option-btn' + (String(opt) === String(currentValue) ? ' selected' : '');
    btn.textContent = opt;
    btn.addEventListener('click', () => {
      applyPickerValue(String(opt));
    });
    els.pickerBody.appendChild(btn);
  });

  els.pickerOverlay.classList.remove('hidden');
}

function buildSplitSection({
  label,
  placeholder = '',
  options = [],
  initialValue = '',
  inputId = '',
  inputType = 'text',
  inputMode = '',
  showInput = false,
  onChange = () => { }
}) {
  const section = document.createElement('div');
  section.className = 'picker-split-section';

  const header = document.createElement('div');
  header.className = 'picker-split-header';

  const labelEl = document.createElement('span');
  labelEl.className = 'picker-split-label';
  labelEl.textContent = label;
  header.appendChild(labelEl);

  if (showInput) {
    const input = document.createElement('input');
    input.type = inputType;
    if (inputMode) input.inputMode = inputMode;
    if (inputType === 'number') {
      input.step = 'any';
      input.min = '0';
    }
    if (inputId) input.id = inputId;
    input.className = 'picker-split-input';
    input.placeholder = placeholder;
    input.value = initialValue;
    input.addEventListener('input', () => {
      onChange(input.value.trim());
    });
    header.appendChild(input);
    section.appendChild(header);
  } else {
    const valueEl = document.createElement('span');
    valueEl.className = 'picker-split-value';
    valueEl.textContent = initialValue || '未選択';
    header.appendChild(valueEl);
    section.appendChild(header);

    if (options.length > 0) {
      const grid = document.createElement('div');
      grid.className = 'picker-split-grid';

      options.forEach((opt) => {
        const valStr = String(opt);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'picker-option-btn' + (valStr === initialValue ? ' selected' : '');
        btn.textContent = valStr;
        btn.addEventListener('click', () => {
          grid.querySelectorAll('.picker-option-btn').forEach((b) => {
            b.classList.toggle('selected', b === btn);
          });
          valueEl.textContent = valStr;
          onChange(valStr);
        });
        grid.appendChild(btn);
      });

      section.appendChild(grid);
    }
  }

  return section;
}

function openWaistHemPicker({
  title,
  waistOptions,
  hemOptions = [],
  hemNumericOnly = false,
  currentValue,
  itemId
}) {
  const raw = String(currentValue || '');
  const sepIdx = raw.indexOf('-');
  const initialWaist = sepIdx >= 0 ? raw.slice(0, sepIdx).trim() : raw.trim();
  const initialHem = sepIdx >= 0 ? raw.slice(sepIdx + 1).trim() : '';

  activePickerContext = {
    itemId,
    mode: 'waist-hem-size',
    waist: initialWaist,
    hem: initialHem
  };

  els.pickerTitle.textContent = title;
  els.pickerCustomInput.classList.add('hidden');
  els.pickerBody.classList.add('picker-body-split');
  els.pickerBody.innerHTML = '';

  const waistSection = buildSplitSection({
    label: 'ウエスト',
    options: waistOptions,
    initialValue: initialWaist,
    showInput: false,
    onChange: (val) => {
      if (activePickerContext) activePickerContext.waist = val;
    }
  });

  const hemSection = hemNumericOnly
    ? buildSplitSection({
      label: '裾',
      placeholder: '数値を入力（例: 72）',
      options: [],
      initialValue: initialHem,
      inputId: 'pickerHemInput',
      inputType: 'number',
      inputMode: 'decimal',
      showInput: true,
      onChange: (val) => {
        if (activePickerContext) activePickerContext.hem = val;
      }
    })
    : buildSplitSection({
      label: '裾',
      options: hemOptions,
      initialValue: initialHem,
      showInput: false,
      onChange: (val) => {
        if (activePickerContext) activePickerContext.hem = val;
      }
    });

  els.pickerBody.append(waistSection, hemSection);
  els.pickerOverlay.classList.remove('hidden');
}

function closePicker() {
  els.pickerOverlay.classList.add('hidden');
  activePickerContext = null;
}

function applyPickerValue(val) {
  if (!activePickerContext) return;
  const { itemId, mode } = activePickerContext;

  if (mode === 'size' || mode === 'waist-hem-size') {
    currentOrder.rows[itemId].size = val;
    if (val) {
      if (!currentOrder.rows[itemId].qty) {
        currentOrder.rows[itemId].qty = '1';
      }
    } else {
      currentOrder.rows[itemId].qty = '';
    }
  } else if (mode === 'qty') {
    currentOrder.rows[itemId].qty = val;
  } else if (mode === 'price') {
    currentOrder.rows[itemId].unitPrice = val === '' ? null : Number(val.replace(/,/g, ''));
  } else if (mode === 'right-qty-or-price') {
    // 右列は金額タップ時に数量1を自動セットしつつ単価変更もできる
    if (val === '') {
      currentOrder.rows[itemId].qty = '';
    } else {
      currentOrder.rows[itemId].qty = val;
    }
  } else if (mode === 'custom-amount') {
    currentOrder.rightCustomAmount = val === '' ? '' : String(Number(val.replace(/,/g, '')) || 0);
  }

  saveDraft();
  renderTablesAndTotals();
  closePicker();
}

// テーブル内のタップイベント委譲
document.getElementById('orderSheet').addEventListener('click', (e) => {
  // 布ベルト・革ベルト複数選択切替（選択中を再タップで個別解除）
  const beltBtn = e.target.closest('.belt-btn');
  if (beltBtn) {
    const selected = beltBtn.dataset.belt;
    const current = getSelectedBeltTypes(currentOrder);
    const next = current.includes(selected)
      ? current.filter((v) => v !== selected)
      : [...current, selected];
    currentOrder.beltTypes = next;
    currentOrder.beltType = next.join('・');
    if (next.length === 0) {
      currentOrder.rows.belt.qty = '';
    } else if (!currentOrder.rows.belt.qty) {
      currentOrder.rows.belt.qty = '1';
    }
    saveDraft();
    renderTablesAndTotals();
    return;
  }

  // ネクタイ・リボン複数選択切替（選択中を再タップで個別解除）
  const neckBtn = e.target.closest('.neck-btn');
  if (neckBtn) {
    const selected = neckBtn.dataset.neck;
    const current = getSelectedNeckTypes(currentOrder);
    const next = current.includes(selected)
      ? current.filter((v) => v !== selected)
      : [...current, selected];
    currentOrder.neckTypes = next;
    currentOrder.neckType = next.join('・');
    if (next.length === 0) {
      currentOrder.rows.neckwear.qty = '';
    } else if (!currentOrder.rows.neckwear.qty) {
      currentOrder.rows.neckwear.qty = '1';
    }
    saveDraft();
    renderTablesAndTotals();
    return;
  }

  // 丸囲みトグル（型・卒業式・代金）
  const toggleBtn = e.target.closest('.circle-toggle');
  if (toggleBtn) {
    const group = toggleBtn.dataset.group;
    const val = toggleBtn.dataset.value;
    currentOrder[group] = currentOrder[group] === val ? '' : val;
    saveDraft();
    syncHeaderAndStub();
    return;
  }

  // テーブルセルタップ
  const cell = e.target.closest('[data-action]');
  if (!cell) return;

  const action = cell.dataset.action;
  const itemId = cell.dataset.itemId;
  const def = ITEM_DEFINITIONS.find((d) => d.id === itemId);

  if (action === 'pick-size' && def) {
    const itemMaster = getItemMaster(itemId);
    const itemSizes = (itemMaster && itemMaster.sizes) || def.sizes;
    if (def.hemMode === 'select') {
      openWaistHemPicker({
        title: `${def.name} のウエスト・裾を選択`,
        waistOptions: itemSizes,
        hemOptions: SIZE_PRESETS.skirtLength,
        hemNumericOnly: false,
        currentValue: currentOrder.rows[itemId].size,
        itemId
      });
    } else if (def.hemMode === 'number') {
      openWaistHemPicker({
        title: `${def.name} のウエスト・裾を入力`,
        waistOptions: itemSizes,
        hemOptions: [],
        hemNumericOnly: true,
        currentValue: currentOrder.rows[itemId].size,
        itemId
      });
    } else {
      openPicker({
        title: `${def.name} のサイズを選択`,
        options: itemSizes,
        currentValue: currentOrder.rows[itemId].size,
        itemId,
        mode: 'size'
      });
    }
  } else if (action === 'pick-qty' && def) {
    openPicker({
      title: `${def.name} の数量を選択`,
      options: ['1', '2', '3', '4', '5', '6'],
      currentValue: currentOrder.rows[itemId].qty,
      itemId,
      mode: 'qty'
    });
  } else if (action === 'edit-right-item' && def) {
    const row = currentOrder.rows[itemId];
    // 単価が設定されているなら、未注文の初回タップで数量1にトグルして即反映も便利だが、数量パッドを開いて0/1/2を選べるようにする
    openPicker({
      title: `${def.name}（単価 ${getUnitPrice(itemId).toLocaleString()}円）数量`,
      options: ['1', '2', '3', '4'],
      currentValue: row.qty,
      itemId,
      mode: 'right-qty-or-price'
    });
  } else if (action === 'edit-custom-amount') {
    openPicker({
      title: `${currentOrder.rightCustomName || 'その他'} の金額（円）`,
      options: ['500', '1000', '1500', '2000', '3000', '5000'],
      currentValue: currentOrder.rightCustomAmount,
      itemId: null,
      mode: 'custom-amount'
    });
  }
});

// ヘッダー入力イベント
els.schoolSelect.addEventListener('change', (e) => {
  currentOrder.schoolId = e.target.value;
  if (currentOrder.schoolId === '__custom__') {
    els.schoolCustomInput.classList.remove('hidden');
  } else {
    els.schoolCustomInput.classList.add('hidden');
  }
  saveDraft();
  renderTablesAndTotals();
  syncHeaderAndStub();
});

els.schoolCustomInput.addEventListener('input', (e) => {
  currentOrder.customSchoolName = e.target.value;
  saveDraft();
  syncHeaderAndStub();
});

els.customerName.addEventListener('input', (e) => {
  currentOrder.customerName = e.target.value;
  saveDraft();
  syncHeaderAndStub();
});

els.customerTel.addEventListener('input', (e) => {
  currentOrder.customerTel = e.target.value;
  saveDraft();
});

els.orderNo.addEventListener('input', (e) => {
  currentOrder.orderNo = e.target.value;
  saveDraft();
  syncHeaderAndStub();
});

els.orderMonth.addEventListener('input', (e) => {
  currentOrder.month = e.target.value;
  saveDraft();
});

els.orderDay.addEventListener('input', (e) => {
  currentOrder.day = e.target.value;
  saveDraft();
});

// ピッカー操作
document.getElementById('pickerClose').addEventListener('click', closePicker);
document.getElementById('pickerApplyCustom').addEventListener('click', () => {
  if (activePickerContext && activePickerContext.mode === 'waist-hem-size') {
    const waist = String(activePickerContext.waist || '').trim();
    const hemInput = document.getElementById('pickerHemInput');
    const hem = String(hemInput ? hemInput.value : (activePickerContext.hem || '')).trim();
    const combined = waist && hem ? `${waist}-${hem}` : (waist || hem);
    applyPickerValue(combined);
    return;
  }
  applyPickerValue(els.pickerCustomInput.value.trim());
});
document.getElementById('pickerClear').addEventListener('click', () => {
  applyPickerValue('');
});
els.pickerOverlay.addEventListener('click', (e) => {
  if (e.target === els.pickerOverlay) closePicker();
});

// ツールバーボタン
document.getElementById('btnNewOrder').addEventListener('click', () => {
  if (currentOrder.customerName && !confirm('現在の入力内容をクリアして新規伝票を作成しますか？')) {
    return;
  }
  currentOrder = createEmptyOrder(currentOrder.schoolId);
  saveDraft();
  renderAll();
  showToast('新しい伝票を作成しました');
});

document.getElementById('btnSaveOrder').addEventListener('click', () => {
  const idx = orders.findIndex((o) => o.id === currentOrder.id);
  const snapshot = deepClone(currentOrder);
  snapshot.updatedAt = new Date().toISOString();
  if (idx >= 0) {
    orders[idx] = snapshot;
  } else {
    orders.unshift(snapshot);
  }
  saveOrders();
  saveDraft();
  showToast('受注データを保存しました');
});

document.getElementById('btnPrint').addEventListener('click', () => {
  window.print();
});

// 履歴モーダル
document.getElementById('btnHistory').addEventListener('click', () => {
  renderHistoryList();
  els.historyModal.classList.remove('hidden');
});

function renderHistoryList() {
  els.historyList.innerHTML = '';
  if (orders.length === 0) {
    els.historyList.innerHTML = '<p>保存された受注はまだありません。</p>';
    return;
  }

  orders.forEach((ord) => {
    const foundSchool = masters.find((m) => m.id === ord.schoolId);
    const school = (foundSchool && foundSchool.name) || ord.customSchoolName || '未設定';
    const div = document.createElement('div');
    div.className = 'history-item';
    div.innerHTML = `
      <div class="history-info">
        <div class="history-main">型:${escapeHtml(ord.kata || '-')} / No.${escapeHtml(ord.orderNo || '-')} / ${escapeHtml(school)}中学校 / ${escapeHtml(ord.customerName || '氏名未入力')} 様</div>
        <div class="history-sub">${ord.month}/${ord.day} ・ 代金:${ord.payment || '-'} ・ 更新:${new Date(ord.updatedAt).toLocaleString('ja-JP')}</div>
      </div>
      <div class="history-actions">
        <button type="button" class="tool-btn tool-btn-primary" data-load-id="${ord.id}">開く</button>
        <button type="button" class="tool-btn tool-btn-danger" data-del-id="${ord.id}">削除</button>
      </div>
    `;
    els.historyList.appendChild(div);
  });
}

els.historyList.addEventListener('click', (e) => {
  const loadBtn = e.target.closest('[data-load-id]');
  if (loadBtn) {
    const found = orders.find((o) => o.id === loadBtn.dataset.loadId);
    if (found) {
      currentOrder = deepClone(found);
      saveDraft();
      renderAll();
      els.historyModal.classList.add('hidden');
      showToast('伝票を読み込みました');
    }
    return;
  }

  const delBtn = e.target.closest('[data-del-id]');
  if (delBtn) {
    if (!confirm('この受注履歴を削除しますか？')) return;
    orders = orders.filter((o) => o.id !== delBtn.dataset.delId);
    saveOrders();
    renderHistoryList();
  }
});

// CSV出力
document.getElementById('btnExportCsv').addEventListener('click', () => {
  if (orders.length === 0) {
    showToast('出力する受注データがありません');
    return;
  }
  const headers = ['型', 'No', '日付', '学校名', '氏名', 'TEL', '卒業式', '代金', '総合計'];
  const lines = [headers.join(',')];

  orders.forEach((ord) => {
    const foundSchool = masters.find((m) => m.id === ord.schoolId);
    const school = (foundSchool && foundSchool.name) || ord.customSchoolName || '';
    let total = Number(ord.rightCustomAmount) || 0;
    ITEM_DEFINITIONS.forEach((def) => {
      const r = ord.rows ? ord.rows[def.id] : null;
      const qty = Number(r && r.qty) || 0;
      if (qty > 0) {
        const mItem = getItemMaster(def.id, ord.schoolId);
        const defaultUp = def.id === 'neckwear'
          ? getNeckwearUnitPrice(ord)
          : def.id === 'belt'
            ? getBeltUnitPrice(ord)
            : coalesce(mItem && mItem.price, def.defaultPrice);
        const up = coalesce(r.unitPrice, defaultUp);
        total += qty * Number(up || 0);
      }
    });
    const row = [
      ord.kata || '',
      ord.orderNo || '',
      `${ord.month}/${ord.day}`,
      school,
      ord.customerName || '',
      ord.customerTel || '',
      ord.graduation || '',
      ord.payment || '',
      total
    ].map((v) => `"${String(v).replace(/"/g, '""')}"`);
    lines.push(row.join(','));
  });

  const blob = new Blob(['\uFEFF' + lines.join('\n')], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `student_orders_${new Date().toISOString().slice(0, 10)}.csv`;
  a.click();
  URL.revokeObjectURL(url);
});

// QRコード表示モーダル
document.getElementById('btnShowQr').addEventListener('click', () => {
  els.qrModal.classList.remove('hidden');
});

els.qrModal.addEventListener('click', (e) => {
  if (e.target === els.qrModal) {
    els.qrModal.classList.add('hidden');
  }
});

// モーダル閉じる共通処理
document.querySelectorAll('[data-close]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.getElementById(btn.dataset.close).classList.add('hidden');
  });
});

// Service Worker 登録
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch((err) => {
      console.warn('SW registration failed:', err);
    });
  });
}

// 初期描画
renderAll();
