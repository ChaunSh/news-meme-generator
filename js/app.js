import { BUILTIN_AVATARS, PRESETS } from './presets.js?v=2';
import { renderNewsCard } from './renderer.js?v=2';

const STORAGE_KEY = 'news_meme_studio_state_v2';

const avatarMap = new Map(BUILTIN_AVATARS.map((a) => [a.id, a]));

function getAvatarUrl(id) {
  return avatarMap.get(id)?.url || BUILTIN_AVATARS[0].url;
}

function getDefaultState() {
  const first = PRESETS[0];
  return {
    activePresetId: first.id,
    category: first.category,
    headline: first.headline,
    quote: first.quote,
    showQuote: true,
    date: first.date,
    theme: first.theme,
    titleSize: 40,
    layout: first.layout,
    showBreaking: first.showBreaking !== false,
    showParodyBadge: false,
    pasteTarget: 0,
    slots: [
      { src: getAvatarUrl(first.leftAvatar), avatarId: first.leftAvatar, zoom: 1, panX: 0, panY: 0 },
      { src: getAvatarUrl(first.rightAvatar), avatarId: first.rightAvatar, zoom: 1, panX: 0, panY: 0 }
    ]
  };
}

let state = getDefaultState();
const loadedImages = [null, null];

// DOM elements
const els = {
  renderCanvas: document.getElementById('renderCanvas'),
  previewImage: document.getElementById('previewImage'),
  canvasStage: document.getElementById('canvasStage'),
  presetList: document.getElementById('presetList'),
  inputCategory: document.getElementById('inputCategory'),
  categoryChips: document.getElementById('categoryChips'),
  inputHeadline: document.getElementById('inputHeadline'),
  headlineCount: document.getElementById('headlineCount'),
  inputQuote: document.getElementById('inputQuote'),
  toggleQuote: document.getElementById('toggleQuote'),
  inputDate: document.getElementById('inputDate'),
  btnDateEn: document.getElementById('btnDateEn'),
  btnDateZh: document.getElementById('btnDateZh'),
  selectTheme: document.getElementById('selectTheme'),
  rangeTitleSize: document.getElementById('rangeTitleSize'),
  titleSizeVal: document.getElementById('titleSizeVal'),
  selectLayout: document.getElementById('selectLayout'),
  toggleBreaking: document.getElementById('toggleBreaking'),
  toggleParodyBadge: document.getElementById('toggleParodyBadge'),
  imageSlotsGrid: document.getElementById('imageSlotsGrid'),
  slotTitle0: document.getElementById('slotTitle0'),
  btnDownload: document.getElementById('btnDownload'),
  btnCopyImage: document.getElementById('btnCopyImage'),
  btnSwapImages: document.getElementById('btnSwapImages'),
  btnRandomPreset: document.getElementById('btnRandomPreset'),
  btnShareLink: document.getElementById('btnShareLink'),
  btnReset: document.getElementById('btnReset'),
  toast: document.getElementById('toast')
};

const slotEls = [0, 1].map((idx) => ({
  card: document.getElementById(`slotCard${idx}`),
  dropzone: document.getElementById(`dropzone${idx}`),
  thumb: document.getElementById(`thumb${idx}`),
  fileInput: document.getElementById(`fileInput${idx}`),
  zoom: document.getElementById(`zoom${idx}`),
  panX: document.getElementById(`panX${idx}`),
  panY: document.getElementById(`panY${idx}`),
  avatarPicker: document.getElementById(`avatarPicker${idx}`)
}));

let toastTimer = null;
function showToast(msg) {
  els.toast.textContent = msg;
  els.toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    els.toast.classList.remove('show');
  }, 2400);
}

// Load an image into slot 0 or 1
function loadImageIntoSlot(idx, src, avatarId = null, resetTransform = false) {
  state.slots[idx].src = src;
  state.slots[idx].avatarId = avatarId;
  if (resetTransform) {
    state.slots[idx].zoom = 1;
    state.slots[idx].panX = 0;
    state.slots[idx].panY = 0;
  }

  slotEls[idx].thumb.src = src;
  syncSlotControls(idx);
  updateAvatarSelectionUI();

  const img = new Image();
  img.crossOrigin = 'anonymous';
  img.onload = () => {
    loadedImages[idx] = img;
    scheduleRender();
  };
  img.onerror = () => {
    showToast('图片加载失败，请换一张本地图片试试');
  };
  img.src = src;
}

function handleImageFile(idx, file) {
  if (!file || !file.type.startsWith('image/')) {
    showToast('请上传图片格式的文件（PNG / JPG / WebP / GIF）');
    return;
  }
  const reader = new FileReader();
  reader.onload = (e) => {
    loadImageIntoSlot(idx, e.target.result, null, true);
    showToast(idx === 0 ? '已更新左图' : '已更新右图');
  };
  reader.readAsDataURL(file);
}

// Debounced Canvas -> Preview Img sync
let renderRaf = null;
function scheduleRender() {
  if (renderRaf) cancelAnimationFrame(renderRaf);
  renderRaf = requestAnimationFrame(() => {
    renderNewsCard(els.renderCanvas, state, loadedImages);
    try {
      els.previewImage.src = els.renderCanvas.toDataURL('image/png');
    } catch {
      // Fallback ignored
    }
    saveDraftToStorage();
  });
}

function saveDraftToStorage() {
  try {
    // Only persist text/config + built-in avatar IDs (avoid blowing localStorage quota with huge custom photos)
    const payload = {
      activePresetId: state.activePresetId,
      category: state.category,
      headline: state.headline,
      quote: state.quote,
      showQuote: state.showQuote,
      date: state.date,
      theme: state.theme,
      titleSize: state.titleSize,
      layout: state.layout,
      showBreaking: state.showBreaking,
      showParodyBadge: state.showParodyBadge,
      leftAvatarId: state.slots[0].avatarId,
      rightAvatarId: state.slots[1].avatarId
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch {
    // Ignore storage quota errors
  }
}

function encodeSharePayload(obj) {
  const bytes = new TextEncoder().encode(JSON.stringify(obj));
  let binary = '';
  for (const b of bytes) binary += String.fromCharCode(b);
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function decodeSharePayload(str) {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
  return JSON.parse(new TextDecoder().decode(bytes));
}

function tryRestoreState() {
  // 1. Check URL hash share payload first
  if (window.location.hash && window.location.hash.startsWith('#s=')) {
    try {
      const encoded = window.location.hash.slice(3);
      const shared = decodeSharePayload(encoded);
      applyPartialState(shared);
      return;
    } catch {
      // Malformed hash, fall through
    }
  }

  // 2. Restore from localStorage
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const saved = JSON.parse(raw);
      applyPartialState(saved);
    }
  } catch {
    // Ignore parse error
  }
}

function applyPartialState(saved) {
  if (typeof saved.category === 'string') state.category = saved.category;
  if (typeof saved.headline === 'string') state.headline = saved.headline;
  if (typeof saved.quote === 'string') state.quote = saved.quote;
  if (typeof saved.showQuote === 'boolean') state.showQuote = saved.showQuote;
  if (typeof saved.date === 'string') state.date = saved.date;
  if (typeof saved.theme === 'string') state.theme = saved.theme;
  if (typeof saved.titleSize === 'number') state.titleSize = saved.titleSize;
  if (typeof saved.layout === 'string') state.layout = saved.layout;
  if (typeof saved.showBreaking === 'boolean') state.showBreaking = saved.showBreaking;
  if (typeof saved.showParodyBadge === 'boolean') state.showParodyBadge = saved.showParodyBadge;
  if (typeof saved.activePresetId === 'string') state.activePresetId = saved.activePresetId;

  if (saved.leftAvatarId && avatarMap.has(saved.leftAvatarId)) {
    state.slots[0].avatarId = saved.leftAvatarId;
    state.slots[0].src = getAvatarUrl(saved.leftAvatarId);
  }
  if (saved.rightAvatarId && avatarMap.has(saved.rightAvatarId)) {
    state.slots[1].avatarId = saved.rightAvatarId;
    state.slots[1].src = getAvatarUrl(saved.rightAvatarId);
  }
}

function syncFormFromState() {
  els.inputCategory.value = state.category;
  els.inputHeadline.value = state.headline;
  els.headlineCount.textContent = `${state.headline.length} 字`;
  els.inputQuote.value = state.quote;
  els.toggleQuote.checked = state.showQuote;
  els.inputQuote.disabled = !state.showQuote;
  els.inputDate.value = state.date;
  els.selectTheme.value = state.theme;
  els.rangeTitleSize.value = String(state.titleSize);
  els.titleSizeVal.textContent = `${state.titleSize}px`;
  els.selectLayout.value = state.layout;
  els.toggleBreaking.checked = state.showBreaking;
  els.toggleParodyBadge.checked = state.showParodyBadge;

  const isSingle = state.layout === 'single';
  els.imageSlotsGrid.classList.toggle('single-mode', isSingle);
  els.slotTitle0.textContent = isSingle ? '头条主图' : '左图（主角）';
  els.btnSwapImages.disabled = isSingle;
  els.btnSwapImages.style.opacity = isSingle ? '0.45' : '1';

  syncSlotControls(0);
  syncSlotControls(1);
  updatePresetActiveUI();
  updatePasteTargetUI();
  updateAvatarSelectionUI();
}

function syncSlotControls(idx) {
  slotEls[idx].zoom.value = String(state.slots[idx].zoom);
  slotEls[idx].panX.value = String(state.slots[idx].panX);
  slotEls[idx].panY.value = String(state.slots[idx].panY);
}

function updatePresetActiveUI() {
  els.presetList.querySelectorAll('.preset-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.presetId === state.activePresetId);
  });
}

function updatePasteTargetUI() {
  document.querySelectorAll('[data-paste-target]').forEach((btn) => {
    btn.classList.toggle('active', Number(btn.dataset.pasteTarget) === state.pasteTarget);
  });
  slotEls.forEach((s, idx) => {
    s.card.classList.toggle('active-target', idx === state.pasteTarget);
  });
}

function updateAvatarSelectionUI() {
  slotEls.forEach((s, idx) => {
    const activeId = state.slots[idx].avatarId;
    s.avatarPicker.querySelectorAll('.avatar-btn').forEach((btn) => {
      btn.classList.toggle('selected', btn.dataset.avatarId === activeId);
    });
  });
}

function applyPreset(preset) {
  state.activePresetId = preset.id;
  state.category = preset.category;
  state.headline = preset.headline;
  state.quote = preset.quote;
  state.showQuote = true;
  state.date = preset.date;
  state.theme = preset.theme;
  state.layout = preset.layout;
  state.showBreaking = preset.showBreaking !== false;

  syncFormFromState();
  loadImageIntoSlot(0, getAvatarUrl(preset.leftAvatar), preset.leftAvatar, true);
  loadImageIntoSlot(1, getAvatarUrl(preset.rightAvatar), preset.rightAvatar, true);
  scheduleRender();
}

function renderPresetButtons() {
  els.presetList.innerHTML = '';
  for (const preset of PRESETS) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'preset-btn';
    btn.dataset.presetId = preset.id;
    btn.innerHTML = `
      <span class="preset-title">${preset.label}</span>
      <span class="preset-desc">${preset.desc}</span>
    `;
    btn.addEventListener('click', () => {
      applyPreset(preset);
      showToast(`已切换模板：${preset.label}`);
    });
    els.presetList.appendChild(btn);
  }
}

function renderAvatarPickers() {
  [0, 1].forEach((slotIdx) => {
    const container = slotEls[slotIdx].avatarPicker;
    container.innerHTML = '';
    for (const av of BUILTIN_AVATARS) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'avatar-btn';
      btn.dataset.avatarId = av.id;
      btn.title = av.name;
      btn.innerHTML = `<img src="${av.url}" alt="${av.name}" />`;
      btn.addEventListener('click', () => {
        state.pasteTarget = slotIdx;
        updatePasteTargetUI();
        loadImageIntoSlot(slotIdx, av.url, av.id, true);
      });
      container.appendChild(btn);
    }
  });
}

function formatTodayEn() {
  return new Date().toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function formatTodayZh() {
  const d = new Date();
  return `${d.getFullYear()}年${d.getMonth() + 1}月${d.getDate()}日`;
}

function bindEvents() {
  // Text inputs
  els.inputCategory.addEventListener('input', (e) => {
    state.category = e.target.value;
    state.activePresetId = '';
    updatePresetActiveUI();
    scheduleRender();
  });

  els.categoryChips.addEventListener('click', (e) => {
    const chip = e.target.closest('.chip');
    if (!chip) return;
    state.category = chip.dataset.value;
    els.inputCategory.value = state.category;
    scheduleRender();
  });

  els.inputHeadline.addEventListener('input', (e) => {
    state.headline = e.target.value;
    els.headlineCount.textContent = `${state.headline.length} 字`;
    state.activePresetId = '';
    updatePresetActiveUI();
    scheduleRender();
  });

  els.inputQuote.addEventListener('input', (e) => {
    state.quote = e.target.value;
    state.activePresetId = '';
    updatePresetActiveUI();
    scheduleRender();
  });

  els.toggleQuote.addEventListener('change', (e) => {
    state.showQuote = e.target.checked;
    els.inputQuote.disabled = !state.showQuote;
    scheduleRender();
  });

  els.inputDate.addEventListener('input', (e) => {
    state.date = e.target.value;
    scheduleRender();
  });

  els.btnDateEn.addEventListener('click', () => {
    state.date = formatTodayEn();
    els.inputDate.value = state.date;
    scheduleRender();
  });

  els.btnDateZh.addEventListener('click', () => {
    state.date = formatTodayZh();
    els.inputDate.value = state.date;
    scheduleRender();
  });

  els.selectTheme.addEventListener('change', (e) => {
    state.theme = e.target.value;
    scheduleRender();
  });

  els.rangeTitleSize.addEventListener('input', (e) => {
    state.titleSize = Number(e.target.value);
    els.titleSizeVal.textContent = `${state.titleSize}px`;
    scheduleRender();
  });

  els.selectLayout.addEventListener('change', (e) => {
    state.layout = e.target.value;
    if (state.layout === 'single') {
      state.pasteTarget = 0;
    }
    syncFormFromState();
    scheduleRender();
  });

  els.toggleBreaking.addEventListener('change', (e) => {
    state.showBreaking = e.target.checked;
    scheduleRender();
  });

  els.toggleParodyBadge.addEventListener('change', (e) => {
    state.showParodyBadge = e.target.checked;
    scheduleRender();
  });

  // Paste target selector
  document.querySelectorAll('[data-paste-target]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.pasteTarget = Number(btn.dataset.pasteTarget);
      updatePasteTargetUI();
    });
  });

  // Image slot events
  slotEls.forEach((s, idx) => {
    s.card.addEventListener('click', () => {
      state.pasteTarget = idx;
      updatePasteTargetUI();
    });

    s.dropzone.addEventListener('click', () => {
      s.fileInput.click();
    });

    s.fileInput.addEventListener('change', (e) => {
      const file = e.target.files?.[0];
      if (file) handleImageFile(idx, file);
      s.fileInput.value = '';
    });

    // Drag and drop on dropzone
    ['dragenter', 'dragover'].forEach((evt) => {
      s.dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        e.stopPropagation();
        s.dropzone.classList.add('drag-over');
      });
    });

    ['dragleave', 'drop'].forEach((evt) => {
      s.dropzone.addEventListener(evt, (e) => {
        e.preventDefault();
        e.stopPropagation();
        s.dropzone.classList.remove('drag-over');
      });
    });

    s.dropzone.addEventListener('drop', (e) => {
      const file = e.dataTransfer?.files?.[0];
      if (file) handleImageFile(idx, file);
    });

    // Transform sliders
    s.zoom.addEventListener('input', (e) => {
      state.slots[idx].zoom = Number(e.target.value);
      scheduleRender();
    });
    s.panX.addEventListener('input', (e) => {
      state.slots[idx].panX = Number(e.target.value);
      scheduleRender();
    });
    s.panY.addEventListener('input', (e) => {
      state.slots[idx].panY = Number(e.target.value);
      scheduleRender();
    });
  });

  // Reset transform buttons
  document.querySelectorAll('[data-action="reset-transform"]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const idx = Number(btn.dataset.slot);
      state.slots[idx].zoom = 1;
      state.slots[idx].panX = 0;
      state.slots[idx].panY = 0;
      syncSlotControls(idx);
      scheduleRender();
    });
  });

  // Drag & drop directly onto preview stage -> drops into active pasteTarget
  ['dragenter', 'dragover'].forEach((evt) => {
    els.canvasStage.addEventListener(evt, (e) => {
      e.preventDefault();
      els.canvasStage.classList.add('drag-over');
    });
  });

  ['dragleave', 'drop'].forEach((evt) => {
    els.canvasStage.addEventListener(evt, (e) => {
      e.preventDefault();
      els.canvasStage.classList.remove('drag-over');
    });
  });

  els.canvasStage.addEventListener('drop', (e) => {
    const file = e.dataTransfer?.files?.[0];
    if (file) {
      const target = state.layout === 'single' ? 0 : state.pasteTarget;
      handleImageFile(target, file);
    }
  });

  // Global Ctrl+V clipboard image paste
  window.addEventListener('paste', (e) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith('image/')) {
        const file = item.getAsFile();
        if (file) {
          e.preventDefault();
          const target = state.layout === 'single' ? 0 : state.pasteTarget;
          handleImageFile(target, file);
          break;
        }
      }
    }
  });

  // Swap left & right images
  els.btnSwapImages.addEventListener('click', () => {
    if (state.layout === 'single') return;
    const tmpSlot = { ...state.slots[0] };
    state.slots[0] = { ...state.slots[1] };
    state.slots[1] = tmpSlot;

    const tmpImg = loadedImages[0];
    loadedImages[0] = loadedImages[1];
    loadedImages[1] = tmpImg;

    slotEls[0].thumb.src = state.slots[0].src;
    slotEls[1].thumb.src = state.slots[1].src;
    syncSlotControls(0);
    syncSlotControls(1);
    updateAvatarSelectionUI();
    scheduleRender();
    showToast('已互换左右两张配图');
  });

  // Download PNG
  els.btnDownload.addEventListener('click', () => {
    renderNewsCard(els.renderCanvas, state, loadedImages);
    const link = document.createElement('a');
    const stamp = new Date().toISOString().slice(0, 10);
    link.download = `breaking-news-${stamp}.png`;
    link.href = els.renderCanvas.toDataURL('image/png');
    link.click();
    showToast('高清 PNG 已开始下载');
  });

  // Copy PNG to clipboard
  els.btnCopyImage.addEventListener('click', async () => {
    if (!navigator.clipboard || !window.ClipboardItem) {
      showToast('当前浏览器不支持直接复制图片，请点击「下载高清 PNG」或长按图片保存');
      return;
    }
    try {
      renderNewsCard(els.renderCanvas, state, loadedImages);
      const blob = await new Promise((resolve) => els.renderCanvas.toBlob(resolve, 'image/png'));
      if (!blob) throw new Error('toBlob failed');
      await navigator.clipboard.write([new ClipboardItem({ 'image/png': blob })]);
      showToast('已复制到剪贴板！直接 Ctrl+V 发到群里吧');
    } catch {
      showToast('复制失败（需 HTTPS 或本地环境），请直接下载或长按图片保存');
    }
  });

  // Random preset
  els.btnRandomPreset.addEventListener('click', () => {
    const others = PRESETS.filter((p) => p.id !== state.activePresetId);
    const picked = others[Math.floor(Math.random() * others.length)] || PRESETS[0];
    applyPreset(picked);
    showToast(`随机整活：${picked.label}`);
  });

  // Share URL with encoded text settings
  els.btnShareLink.addEventListener('click', async () => {
    const payload = {
      category: state.category,
      headline: state.headline,
      quote: state.quote,
      showQuote: state.showQuote,
      date: state.date,
      theme: state.theme,
      titleSize: state.titleSize,
      layout: state.layout,
      showBreaking: state.showBreaking,
      showParodyBadge: state.showParodyBadge,
      leftAvatarId: state.slots[0].avatarId,
      rightAvatarId: state.slots[1].avatarId
    };
    try {
      const encoded = encodeSharePayload(payload);
      const shareUrl = `${window.location.origin}${window.location.pathname}#s=${encoded}`;
      window.history.replaceState(null, '', `#s=${encoded}`);
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(shareUrl);
        showToast('分享链接已复制！对方打开就能看到你的文案');
      } else {
        showToast('地址栏已更新为分享链接，直接复制即可');
      }
    } catch {
      showToast('生成分享链接失败');
    }
  });

  // Reset
  els.btnReset.addEventListener('click', () => {
    localStorage.removeItem(STORAGE_KEY);
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname);
    }
    state = getDefaultState();
    syncFormFromState();
    loadImageIntoSlot(0, state.slots[0].src, state.slots[0].avatarId, true);
    loadImageIntoSlot(1, state.slots[1].src, state.slots[1].avatarId, true);
    showToast('已重置为默认模板');
  });
}

// Init
async function init() {
  renderPresetButtons();
  renderAvatarPickers();
  tryRestoreState();
  syncFormFromState();
  bindEvents();

  loadImageIntoSlot(0, state.slots[0].src, state.slots[0].avatarId, false);
  loadImageIntoSlot(1, state.slots[1].src, state.slots[1].avatarId, false);

  // Re-render once Google Fonts finish loading so exported typography is razor-sharp
  if (document.fonts?.ready) {
    await document.fonts.ready;
    scheduleRender();
  }
}

init();
