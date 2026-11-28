const STORAGE_KEYS = {
  COMMON_ITEMS: 'nakamura_uniform_common_items_v1',
  MASTERS: 'nakamura_uniform_masters_v1',
  ORDERS: 'nakamura_uniform_orders_v1',
  DRAFT: 'nakamura_uniform_draft_v1'
};

// 共通サイズ候補テンプレート
const SIZE_PRESETS = {
  blazer: ['150A', '155A', '160A', '165A', '170A', '175A', '180A', '185A', '160B', '170B', '175B'],
  skirt: ['W60', 'W63', 'W66', 'W69', 'W72', 'W75', 'W78', 'W81', 'W85'],
  skirtLength: ['48', '51', '54', '57', '60', '63', '66'],
  pants: ['W64', 'W67', 'W70', 'W73', 'W76', 'W79', 'W82', 'W85', 'W88', 'W92'],
  shirt: ['150', '155', '160', '165', '170', '175', '180', '185', 'S', 'M', 'L', 'LL'],
  gymWear: ['SS', 'S', 'M', 'L', 'LL', '3L', '4L', '150', '160'],
  shoes: ['22.0', '22.5', '23.0', '23.5', '24.0', '24.5', '25.0', '25.5', '26.0', '26.5', '27.0', '27.5', '28.0'],
  accessory: ['S', 'M', 'L', 'LL', 'F']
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
  { id: 'hat', section: 'right', name: '帽　子', defaultPrice: 0, hint: '', sizes: SIZE_PRESETS.accessory },
  { id: 'bag', section: 'right', name: 'バッグ', defaultPrice: 0, hint: '', sizes: ['F'] },
  { id: 'belt', section: 'right', name: 'ベルト', defaultPrice: 0, hint: '', sizes: ['F', 'L'] },
  { id: 'badge', section: 'right', name: 'バッジ', defaultPrice: 1100, hint: '1100', sizes: ['F'] },
  { id: 'helmet', section: 'right', name: 'ヘルメット', defaultPrice: 0, hint: '', sizes: ['M', 'L'] }
];

function isCommonItem(def) {
  return def.section === 'left-winter' || def.section === 'left-summer';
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
  ITEM_DEFINITIONS.filter((d) => !isCommonItem(d)).forEach((def) => {
    map[def.id] = {
      price: overrides[def.id]?.price ?? def.defaultPrice,
      sizes: overrides[def.id]?.sizes ?? [...def.sizes]
    };
  });
  return map;
}

const DEFAULT_MASTERS = [
  {
    id: 'yukuhashi',
    name: '行橋',
    items: buildDefaultSchoolItems({
      toreShirt: { price: 4800 },
      torePants: { price: 4200 },
      gymHalfShirt: { price: 2400 },
      shortPants: { price: 2300 },
      gymShoes: { price: 3200 },
      uwabaki: { price: 1800 },
      slippers: { price: 1200 },
      hat: { price: 2500 },
      bag: { price: 5500 },
      belt: { price: 1500 },
      helmet: { price: 3800 }
    })
  },
  {
    id: 'izumi',
    name: '泉',
    items: buildDefaultSchoolItems({
      toreShirt: { price: 4900 },
      torePants: { price: 4300 },
      gymHalfShirt: { price: 2500 },
      shortPants: { price: 2400 },
      gymShoes: { price: 3300 },
      uwabaki: { price: 1800 },
      slippers: { price: 1200 },
      hat: { price: 2600 },
      bag: { price: 5800 },
      belt: { price: 1500 },
      helmet: { price: 3900 }
    })
  },
  {
    id: 'nakatsu',
    name: '仲津',
    items: buildDefaultSchoolItems({
      toreShirt: { price: 4700 },
      torePants: { price: 4100 },
      gymHalfShirt: { price: 2300 },
      shortPants: { price: 2200 },
      gymShoes: { price: 3100 },
      uwabaki: { price: 1700 },
      slippers: { price: 1100 },
      hat: { price: 2400 },
      bag: { price: 5400 },
      belt: { price: 1500 },
      helmet: { price: 3800 }
    })
  }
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
    rightCustomName: '',
    rightCustomAmount: '',
    rows,
    updatedAt: new Date().toISOString()
  };
}

let commonItems = loadCommonItems();
let masters = loadMasters();
let orders = loadOrders();
let currentOrder = loadDraft() || createEmptyOrder(masters[0]?.id || 'yukuhashi');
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
  masterModal: document.getElementById('masterModal'),
  masterSchoolBar: document.getElementById('masterSchoolBar'),
  masterHint: document.getElementById('masterHint'),
  tabMasterCommon: document.getElementById('tabMasterCommon'),
  tabMasterSchool: document.getElementById('tabMasterSchool'),
  masterSchoolSelect: document.getElementById('masterSchoolSelect'),
  masterTableBody: document.getElementById('masterTableBody'),
  toast: document.getElementById('toast')
};

function loadCommonItems() {
  const defaults = buildDefaultCommonItems();
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.COMMON_ITEMS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (parsed && typeof parsed === 'object') {
        ITEM_DEFINITIONS.filter(isCommonItem).forEach((def) => {
          const item = parsed[def.id];
          if (item && typeof item === 'object') {
            defaults[def.id] = {
              price: Number(item.price ?? def.defaultPrice) || 0,
              sizes: Array.isArray(item.sizes) ? item.sizes : [...def.sizes],
              ...(def.isNeckwear ? { ribbonPrice: Number(item.ribbonPrice ?? 2000) || 0 } : {})
            };
          }
        });
        return defaults;
      }
    }
    // 初回マイグレーション: 既存の学校マスタ先頭から共通項目を引き継ぐ
    const rawMasters = localStorage.getItem(STORAGE_KEYS.MASTERS);
    if (rawMasters) {
      const parsedMasters = JSON.parse(rawMasters);
      const firstSchoolItems = Array.isArray(parsedMasters) ? parsedMasters[0]?.items : null;
      if (firstSchoolItems && typeof firstSchoolItems === 'object') {
        ITEM_DEFINITIONS.filter(isCommonItem).forEach((def) => {
          const item = firstSchoolItems[def.id];
          if (item && typeof item === 'object') {
            defaults[def.id] = {
              price: Number(item.price ?? def.defaultPrice) || 0,
              sizes: Array.isArray(item.sizes) ? item.sizes : [...def.sizes],
              ...(def.isNeckwear ? { ribbonPrice: 2000 } : {})
            };
          }
        });
      }
    }
  } catch (e) {
    console.warn('共通項目マスタ読み込みエラー', e);
  }
  return defaults;
}

function saveCommonItems() {
  localStorage.setItem(STORAGE_KEYS.COMMON_ITEMS, JSON.stringify(commonItems));
}

function loadMasters() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.MASTERS);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        parsed.forEach((school) => {
          if (!school.items || typeof school.items !== 'object') {
            school.items = buildDefaultSchoolItems();
          } else {
            ITEM_DEFINITIONS.filter((d) => !isCommonItem(d)).forEach((def) => {
              if (!school.items[def.id]) {
                school.items[def.id] = { price: def.defaultPrice, sizes: [...def.sizes] };
              }
            });
          }
        });
        return parsed;
      }
    }
  } catch (e) {
    console.warn('マスタ読み込みエラー', e);
  }
  return structuredClone(DEFAULT_MASTERS);
}

function saveMasters() {
  localStorage.setItem(STORAGE_KEYS.MASTERS, JSON.stringify(masters));
}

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
  return school?.items?.[itemId];
}

function getUnitPrice(itemId) {
  const row = currentOrder.rows[itemId] || {};
  if (row.unitPrice !== null && row.unitPrice !== undefined && row.unitPrice !== '') {
    return Number(row.unitPrice) || 0;
  }
  if (itemId === 'neckwear') {
    return currentOrder.neckType === 'リボン'
      ? Number(commonItems.neckwear?.ribbonPrice ?? 2000)
      : Number(commonItems.neckwear?.price ?? 2500);
  }
  return Number(getItemMaster(itemId)?.price ?? 0);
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

  els.schoolSelect.value = currentOrder.schoolId || masters[0]?.id || '__custom__';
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
  const hintText = def.isNeckwear
    ? `${commonItems.neckwear?.price ?? 2500}・${commonItems.neckwear?.ribbonPrice ?? 2000}`
    : unitPrice > 0
      ? String(unitPrice)
      : '';

  const tr = document.createElement('tr');

  // 品名セル
  const tdName = document.createElement('td');
  tdName.className = 'item-name-cell' + (def.smallText ? ' small-text' : '');
  if (def.isNeckwear) {
    tdName.innerHTML = `
      <div class="neck-toggle-wrap">
        <button type="button" class="neck-btn ${currentOrder.neckType === 'ネクタイ' ? 'active' : ''}" data-neck="ネクタイ">ネクタイ</button>
        <span>・</span>
        <button type="button" class="neck-btn ${currentOrder.neckType === 'リボン' ? 'active' : ''}" data-neck="リボン">リボン</button>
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
    const qtyBadge = Number(row.qty) > 1 ? ` ×${row.qty}` : '';
    tr.innerHTML = `
      <td class="item-name-cell tap-cell" data-action="pick-qty" data-item-id="${def.id}">${def.name}${qtyBadge}</td>
      <td class="tap-cell price-cell ${total > 0 ? 'has-total' : ''}" data-action="edit-right-item" data-item-id="${def.id}">
        <span class="price-main">${formatYen(total)}</span>
        <span class="price-hint">${def.hint || (unitPrice > 0 ? String(unitPrice) : '')}</span>
      </td>
    `;
    els.rightTableBody.appendChild(tr);
  });

  // 予備空欄行
  const customAmt = Number(currentOrder.rightCustomAmount) || 0;
  const customTr = document.createElement('tr');
  customTr.innerHTML = `
    <td class="item-name-cell">
      <input type="text" id="rightCustomNameInput" class="custom-item-input" value="${escapeHtml(currentOrder.rightCustomName)}" placeholder="">
    </td>
    <td class="tap-cell price-cell ${customAmt > 0 ? 'has-total' : ''}" data-action="edit-custom-amount">
      <span class="price-main">${formatYen(customAmt)}</span>
    </td>
  `;
  els.rightTableBody.appendChild(customTr);

  const grandTotal = winterTotal + summerTotal + gymTotal + accessoriesTotal + customAmt;
  els.rightTableBody.appendChild(renderTotalRow('総　合　計', grandTotal, 1));
  if (els.stubTotal) {
    els.stubTotal.textContent = grandTotal > 0 ? `${formatYen(grandTotal)}円` : '';
  }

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
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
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
  const schoolName =
    currentOrder.schoolId === '__custom__'
      ? currentOrder.customSchoolName
      : getCurrentSchool()?.name || '';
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
  onChange = () => {}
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
    currentOrder.rows[itemId].unitPrice = val === '' ? null : Number(val.replaceAll(',', ''));
  } else if (mode === 'right-qty-or-price') {
    // 右列は金額タップ時に数量1を自動セットしつつ単価変更もできる
    if (val === '') {
      currentOrder.rows[itemId].qty = '';
    } else {
      currentOrder.rows[itemId].qty = val;
    }
  } else if (mode === 'custom-amount') {
    currentOrder.rightCustomAmount = val === '' ? '' : String(Number(val.replaceAll(',', '')) || 0);
  }

  saveDraft();
  renderTablesAndTotals();
  closePicker();
}

// テーブル内のタップイベント委譲
document.getElementById('orderSheet').addEventListener('click', (e) => {
  // ネクタイ・リボン切替（選択中を再タップで無選択に解除）
  const neckBtn = e.target.closest('.neck-btn');
  if (neckBtn) {
    const selected = neckBtn.dataset.neck;
    if (currentOrder.neckType === selected) {
      currentOrder.neckType = '';
      currentOrder.rows.neckwear.qty = '';
    } else {
      currentOrder.neckType = selected;
      if (!currentOrder.rows.neckwear.qty) {
        currentOrder.rows.neckwear.qty = '1';
      }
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
    const itemSizes = getItemMaster(itemId)?.sizes || def.sizes;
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
  if (activePickerContext?.mode === 'waist-hem-size') {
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
  const snapshot = structuredClone(currentOrder);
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
    const school = masters.find((m) => m.id === ord.schoolId)?.name || ord.customSchoolName || '未設定';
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
      currentOrder = structuredClone(found);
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
    const school = masters.find((m) => m.id === ord.schoolId)?.name || ord.customSchoolName || '';
    let total = Number(ord.rightCustomAmount) || 0;
    ITEM_DEFINITIONS.forEach((def) => {
      const r = ord.rows?.[def.id];
      const qty = Number(r?.qty) || 0;
      if (qty > 0) {
        let defaultUp;
        if (def.id === 'neckwear') {
          defaultUp = ord.neckType === 'リボン'
            ? (commonItems.neckwear?.ribbonPrice ?? 2000)
            : (commonItems.neckwear?.price ?? 2500);
        } else {
          defaultUp = getItemMaster(def.id, ord.schoolId)?.price ?? def.defaultPrice;
        }
        const up = r.unitPrice ?? defaultUp;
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
    ].map((v) => `"${String(v).replaceAll('"', '""')}"`);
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

// 学校・価格マスタ設定モーダル
let activeMasterTab = 'common';
let editingSchoolId = masters[0]?.id;

document.getElementById('btnMasterSettings').addEventListener('click', () => {
  commonItems = loadCommonItems();
  masters = loadMasters();
  editingSchoolId = currentOrder.schoolId !== '__custom__' ? currentOrder.schoolId : masters[0]?.id;
  renderMasterModal();
  els.masterModal.classList.remove('hidden');
});

function renderMasterModal() {
  const isCommon = activeMasterTab === 'common';
  els.tabMasterCommon.classList.toggle('active', isCommon);
  els.tabMasterCommon.setAttribute('aria-selected', String(isCommon));
  els.tabMasterSchool.classList.toggle('active', !isCommon);
  els.tabMasterSchool.setAttribute('aria-selected', String(!isCommon));

  els.masterSchoolBar.classList.toggle('hidden', isCommon);
  els.masterHint.textContent = isCommon
    ? '※ 左列（冬服・夏服）の単価とサイズ候補は、すべての学校に共通で適用されます。'
    : '※ 中央列（体操服）と右列（小物）の単価とサイズ候補が、選択した学校に反映されます。';

  const sectionLabels = {
    'left-winter': '冬服',
    'left-summer': '夏服',
    center: '体操服',
    right: '小物'
  };

  els.masterTableBody.innerHTML = '';

  if (isCommon) {
    ITEM_DEFINITIONS.filter(isCommonItem).forEach((def) => {
      const conf = commonItems[def.id] || { price: def.defaultPrice, sizes: def.sizes };
      const priceCellHtml = def.isNeckwear
        ? `<div class="neck-price-inputs">
            <label>ネクタイ <input type="number" class="master-price-input" data-item-id="${def.id}" value="${conf.price ?? 2500}" min="0" step="10"></label>
            <label>リボン <input type="number" class="master-ribbon-price-input" data-item-id="${def.id}" value="${conf.ribbonPrice ?? 2000}" min="0" step="10"></label>
          </div>`
        : `<input type="number" class="master-price-input" data-item-id="${def.id}" value="${conf.price ?? 0}" min="0" step="10">`;

      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${sectionLabels[def.section]}</td>
        <td>${def.name}</td>
        <td>${priceCellHtml}</td>
        <td><input type="text" class="master-sizes-input" data-item-id="${def.id}" value="${(conf.sizes || []).join(', ')}"></td>
      `;
      els.masterTableBody.appendChild(tr);
    });
    return;
  }

  els.masterSchoolSelect.innerHTML = '';
  masters.forEach((m) => {
    const opt = document.createElement('option');
    opt.value = m.id;
    opt.textContent = m.name + '中学校';
    els.masterSchoolSelect.appendChild(opt);
  });
  els.masterSchoolSelect.value = editingSchoolId;

  const school = masters.find((m) => m.id === editingSchoolId) || masters[0];
  ITEM_DEFINITIONS.filter((d) => !isCommonItem(d)).forEach((def) => {
    const conf = school.items[def.id] || { price: def.defaultPrice, sizes: def.sizes };
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${sectionLabels[def.section]}</td>
      <td>${def.name}</td>
      <td><input type="number" class="master-price-input" data-item-id="${def.id}" value="${conf.price ?? 0}" min="0" step="10"></td>
      <td><input type="text" class="master-sizes-input" data-item-id="${def.id}" value="${(conf.sizes || []).join(', ')}"></td>
    `;
    els.masterTableBody.appendChild(tr);
  });
}

function collectMasterInputs() {
  if (activeMasterTab === 'common') {
    els.masterTableBody.querySelectorAll('.master-price-input').forEach((inp) => {
      const id = inp.dataset.itemId;
      if (!commonItems[id]) commonItems[id] = { price: 0, sizes: [] };
      commonItems[id].price = Number(inp.value) || 0;
    });

    const ribbonInp = els.masterTableBody.querySelector('.master-ribbon-price-input');
    if (ribbonInp) {
      const id = ribbonInp.dataset.itemId;
      if (!commonItems[id]) commonItems[id] = { price: 2500, sizes: ['F'] };
      commonItems[id].ribbonPrice = Number(ribbonInp.value) || 0;
    }

    els.masterTableBody.querySelectorAll('.master-sizes-input').forEach((inp) => {
      const id = inp.dataset.itemId;
      if (!commonItems[id]) commonItems[id] = { price: 0, sizes: [] };
      commonItems[id].sizes = inp.value
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    });
    return;
  }

  const school = masters.find((m) => m.id === editingSchoolId);
  if (!school) return;

  els.masterTableBody.querySelectorAll('.master-price-input').forEach((inp) => {
    const id = inp.dataset.itemId;
    if (!school.items[id]) school.items[id] = { price: 0, sizes: [] };
    school.items[id].price = Number(inp.value) || 0;
  });

  els.masterTableBody.querySelectorAll('.master-sizes-input').forEach((inp) => {
    const id = inp.dataset.itemId;
    if (!school.items[id]) school.items[id] = { price: 0, sizes: [] };
    school.items[id].sizes = inp.value
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
  });
}

document.querySelectorAll('[data-master-tab]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const nextTab = btn.dataset.masterTab;
    if (nextTab === activeMasterTab) return;
    collectMasterInputs();
    activeMasterTab = nextTab;
    renderMasterModal();
  });
});

els.masterSchoolSelect.addEventListener('change', (e) => {
  collectMasterInputs();
  editingSchoolId = e.target.value;
  renderMasterModal();
});

document.getElementById('btnAddSchool').addEventListener('click', () => {
  const name = prompt('追加する中学校名を入力してください（「中学校」は不要）');
  if (!name || !name.trim()) return;
  collectMasterInputs();
  const newSchool = {
    id: 'sch_' + Date.now(),
    name: name.trim(),
    items: buildDefaultSchoolItems()
  };
  masters.push(newSchool);
  editingSchoolId = newSchool.id;
  renderMasterModal();
});

document.getElementById('btnRenameSchool').addEventListener('click', () => {
  const school = masters.find((m) => m.id === editingSchoolId);
  if (!school) return;
  const name = prompt('新しい学校名を入力してください（「中学校」は不要）', school.name);
  if (name && name.trim()) {
    school.name = name.trim();
    renderMasterModal();
  }
});

document.getElementById('btnDeleteSchool').addEventListener('click', () => {
  if (masters.length <= 1) {
    alert('最後の1校は削除できません。');
    return;
  }
  const school = masters.find((m) => m.id === editingSchoolId);
  if (!school || !confirm(`${school.name}中学校 を削除しますか？`)) return;
  masters = masters.filter((m) => m.id !== editingSchoolId);
  editingSchoolId = masters[0].id;
  if (currentOrder.schoolId === school.id) {
    currentOrder.schoolId = masters[0].id;
  }
  renderMasterModal();
});

document.getElementById('btnResetMasters').addEventListener('click', () => {
  if (activeMasterTab === 'common') {
    if (!confirm('全校共通項目（左列：冬服・夏服）の設定を初期状態に戻しますか？')) return;
    commonItems = buildDefaultCommonItems();
    renderMasterModal();
    return;
  }
  if (!confirm('学校別設定（中央列：体操服・右列：小物）をすべて初期状態に戻しますか？')) return;
  masters = structuredClone(DEFAULT_MASTERS);
  editingSchoolId = masters[0].id;
  renderMasterModal();
});

document.getElementById('btnSaveMasters').addEventListener('click', () => {
  collectMasterInputs();
  saveCommonItems();
  saveMasters();
  renderAll();
  els.masterModal.classList.add('hidden');
  showToast('設定を保存しました');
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
