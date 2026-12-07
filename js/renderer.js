import { THEMES } from './presets.js';

const LOGICAL_WIDTH = 720;
const EXPORT_SCALE = 2;
const PADDING_X = 36;
const PADDING_TOP = 32;
const PADDING_BOTTOM = 34;

// Smart tokenizer that preserves Latin/numeric words while splitting CJK characters
function tokenizeText(text) {
  const tokens = [];
  const regex = /[A-Za-z0-9_]+(?:['’-][A-Za-z0-9_]+)*|[\s]+|./gu;
  let match;
  while ((match = regex.exec(text)) !== null) {
    tokens.push(match[0]);
  }
  return tokens;
}

// Avoid starting a new line with closing punctuation
const NO_LINE_START = new Set(['，', '。', '、', '！', '？', '：', '；', '”', '’', '）', '】', '》', ',', '.', '!', '?', ':', ';', ')', ']', '%']);

function wrapText(ctx, text, maxWidth) {
  if (!text) return [];
  const paragraphs = text.replace(/\r\n/g, '\n').split('\n');
  const lines = [];

  for (const para of paragraphs) {
    if (!para) {
      lines.push('');
      continue;
    }
    const tokens = tokenizeText(para);
    let currentLine = '';

    for (let i = 0; i < tokens.length; i++) {
      const token = tokens[i];
      const testLine = currentLine + token;

      if (ctx.measureText(testLine).width <= maxWidth) {
        currentLine = testLine;
      } else {
        // If current line is empty (a single super-long Latin token), break by char
        if (!currentLine) {
          let chunk = '';
          for (const ch of token) {
            if (ctx.measureText(chunk + ch).width > maxWidth && chunk) {
              lines.push(chunk);
              chunk = ch;
            } else {
              chunk += ch;
            }
          }
          currentLine = chunk;
        } else if (token.length === 1 && NO_LINE_START.has(token) && ctx.measureText(testLine).width <= maxWidth + 24) {
          // Mild hanging punctuation allowance
          currentLine = testLine;
        } else {
          lines.push(currentLine.trimEnd());
          currentLine = token.trimStart();
        }
      }
    }

    if (currentLine) {
      lines.push(currentLine.trimEnd());
    }
  }

  return lines;
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

function drawCoverImage(ctx, img, dx, dy, dw, dh, transform = {}) {
  const zoom = Math.max(1, Number(transform.zoom) || 1);
  const panX = Number(transform.panX) || 0; // -100..100
  const panY = Number(transform.panY) || 0; // -100..100

  ctx.save();
  ctx.beginPath();
  ctx.rect(dx, dy, dw, dh);
  ctx.clip();

  if (!img || !img.complete || img.naturalWidth === 0) {
    // Graceful placeholder
    ctx.fillStyle = '#e5e7eb';
    ctx.fillRect(dx, dy, dw, dh);
    ctx.fillStyle = '#9ca3af';
    ctx.font = '600 18px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('点击或拖入图片', dx + dw / 2, dy + dh / 2);
    ctx.restore();
    return;
  }

  const iw = img.naturalWidth;
  const ih = img.naturalHeight;
  const baseScale = Math.max(dw / iw, dh / ih);
  const finalScale = baseScale * zoom;

  const renderW = iw * finalScale;
  const renderH = ih * finalScale;

  const maxOffsetX = Math.max(0, (renderW - dw) / 2);
  const maxOffsetY = Math.max(0, (renderH - dh) / 2);

  // Center + user pan offset (clamped so image always covers the frame)
  const offsetX = (panX / 100) * maxOffsetX;
  const offsetY = (panY / 100) * maxOffsetY;

  const drawX = dx + (dw - renderW) / 2 + offsetX;
  const drawY = dy + (dh - renderH) / 2 + offsetY;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, drawX, drawY, renderW, renderH);
  ctx.restore();
}

export function renderNewsCard(canvas, state, loadedImages) {
  const theme = THEMES[state.theme] || THEMES.classic;
  const contentWidth = LOGICAL_WIDTH - PADDING_X * 2;
  const ctx = canvas.getContext('2d');

  // Step 1: Measure layout height using logical coordinates
  const hasAccentBar = Boolean(theme.accentBar);
  const topOffset = hasAccentBar ? PADDING_TOP + 8 : PADDING_TOP;

  let cursorY = topOffset;

  // Category
  const categoryText = (state.category || '').trim();
  const categoryFontSize = 18;
  const categoryLineHeight = 24;
  if (categoryText) {
    cursorY += categoryLineHeight + 12;
  }

  // Headline
  const headlineText = (state.headline || '').trim() || '在这里输入你的重磅头条新闻...';
  const headlineSize = Number(state.titleSize) || 42;
  const headlineLineHeight = Math.round(headlineSize * 1.28);
  ctx.font = `800 ${headlineSize}px ${theme.fontHeadline}`;
  const headlineLines = wrapText(ctx, headlineText, contentWidth);
  cursorY += headlineLines.length * headlineLineHeight;

  // Quote
  const showQuote = Boolean(state.showQuote) && Boolean((state.quote || '').trim());
  const quoteSize = 18;
  const quoteLineHeight = 28;
  let quoteLines = [];
  if (showQuote) {
    ctx.font = `500 ${quoteSize}px ${theme.fontBody}`;
    quoteLines = wrapText(ctx, state.quote.trim(), contentWidth);
    cursorY += 14 + quoteLines.length * quoteLineHeight;
  }

  // Date
  const dateText = (state.date || '').trim();
  const dateSize = 17;
  const dateLineHeight = 24;
  if (dateText) {
    cursorY += 20 + dateLineHeight;
  }

  // Gap before images
  cursorY += 22;
  const mediaTop = cursorY;

  // Media dimensions
  let mediaHeight = 324;
  if (state.layout === 'dual-tall') {
    mediaHeight = 400;
  } else if (state.layout === 'single') {
    mediaHeight = Math.round(contentWidth * 0.625); // 16:10
  } else {
    // Classic dual square-ish matching the screenshot
    mediaHeight = Math.round((contentWidth - 6) / 2);
  }

  const totalLogicalHeight = mediaTop + mediaHeight + PADDING_BOTTOM;

  // Step 2: Resize canvas for 2x crisp Retina export
  canvas.width = LOGICAL_WIDTH * EXPORT_SCALE;
  canvas.height = totalLogicalHeight * EXPORT_SCALE;

  ctx.save();
  ctx.scale(EXPORT_SCALE, EXPORT_SCALE);
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';

  // Background
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, LOGICAL_WIDTH, totalLogicalHeight);

  // Optional top editorial accent stripe
  if (hasAccentBar) {
    ctx.fillStyle = theme.accentBar;
    ctx.fillRect(0, 0, LOGICAL_WIDTH, 7);
  }

  let y = topOffset;

  // Draw Category
  if (categoryText) {
    ctx.font = `700 ${categoryFontSize}px ${theme.fontBody}`;
    ctx.fillStyle = theme.categoryColor;
    ctx.fillText(categoryText, PADDING_X, y);
    y += categoryLineHeight + 12;
  }

  // Draw Headline
  ctx.font = `800 ${headlineSize}px ${theme.fontHeadline}`;
  ctx.fillStyle = theme.headlineColor;
  for (const line of headlineLines) {
    ctx.fillText(line, PADDING_X, y);
    y += headlineLineHeight;
  }

  // Draw Quote
  if (showQuote && quoteLines.length > 0) {
    y += 14;
    ctx.font = `500 ${quoteSize}px ${theme.fontBody}`;
    ctx.fillStyle = theme.quoteColor;
    for (const line of quoteLines) {
      ctx.fillText(line, PADDING_X, y);
      y += quoteLineHeight;
    }
  }

  // Draw Date
  if (dateText) {
    y += 20;
    ctx.font = `700 ${dateSize}px ${theme.fontBody}`;
    ctx.fillStyle = theme.dateColor;
    ctx.fillText(dateText, PADDING_X, y);
  }

  // Draw Media
  if (state.layout === 'single') {
    drawCoverImage(
      ctx,
      loadedImages[0],
      PADDING_X,
      mediaTop,
      contentWidth,
      mediaHeight,
      state.slots[0]
    );
  } else {
    const gap = 6;
    const slotW = (contentWidth - gap) / 2;
    drawCoverImage(
      ctx,
      loadedImages[0],
      PADDING_X,
      mediaTop,
      slotW,
      mediaHeight,
      state.slots[0]
    );
    // Clean divider
    ctx.fillStyle = theme.dividerColor;
    ctx.fillRect(PADDING_X + slotW, mediaTop, gap, mediaHeight);

    drawCoverImage(
      ctx,
      loadedImages[1],
      PADDING_X + slotW + gap,
      mediaTop,
      slotW,
      mediaHeight,
      state.slots[1]
    );
  }

  // Optional Parody Watermark Badge
  if (state.showParodyBadge) {
    const label = '纯属虚构 · 娱乐整活';
    ctx.font = `600 13px ${theme.fontBody}`;
    const textW = ctx.measureText(label).width;
    const badgeW = textW + 18;
    const badgeH = 26;
    const bx = PADDING_X + contentWidth - badgeW - 10;
    const by = mediaTop + mediaHeight - badgeH - 10;

    ctx.fillStyle = theme.watermarkBg;
    drawRoundedRect(ctx, bx, by, badgeW, badgeH, 6);
    ctx.fill();

    ctx.fillStyle = theme.watermarkText;
    ctx.textBaseline = 'middle';
    ctx.fillText(label, bx + 9, by + badgeH / 2 + 0.5);
  }

  ctx.restore();
}
