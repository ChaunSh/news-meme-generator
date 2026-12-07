import { THEMES } from './presets.js?v=2';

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
  const panX = Number(transform.panX) || 0;
  const panY = Number(transform.panY) || 0;

  ctx.save();
  ctx.beginPath();
  ctx.rect(dx, dy, dw, dh);
  ctx.clip();

  if (!img || !img.complete || img.naturalWidth === 0) {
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

  const offsetX = (panX / 100) * maxOffsetX;
  const offsetY = (panY / 100) * maxOffsetY;

  const drawX = dx + (dw - renderW) / 2 + offsetX;
  const drawY = dy + (dh - renderH) / 2 + offsetY;

  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';
  ctx.drawImage(img, drawX, drawY, renderW, renderH);
  ctx.restore();
}

// Draw crisp iconic CNN red square/rect badge
function drawCnnBadge(ctx, x, y, w, h, fontSize = 24) {
  ctx.save();
  ctx.fillStyle = '#cc0000';
  ctx.fillRect(x, y, w, h);

  // Subtle double-outline CNN wordmark feel
  ctx.fillStyle = '#ffffff';
  ctx.font = `900 ${fontSize}px "Inter", "Arial Black", "Helvetica Neue", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('CNN', x + w / 2, y + h / 2 + 1);
  ctx.restore();
}

function drawParodyWatermark(ctx, theme, xRight, yBottom) {
  const label = '纯属虚构 · 娱乐整活';
  ctx.save();
  ctx.font = `600 13px ${theme.fontBody}`;
  const textW = ctx.measureText(label).width;
  const badgeW = textW + 18;
  const badgeH = 26;
  const bx = xRight - badgeW;
  const by = yBottom - badgeH;

  ctx.fillStyle = theme.watermarkBg;
  drawRoundedRect(ctx, bx, by, badgeW, badgeH, 6);
  ctx.fill();

  ctx.fillStyle = theme.watermarkText;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, bx + 9, by + badgeH / 2 + 0.5);
  ctx.restore();
}

// Mode 1: CNN.com Editorial Web Article Style
function renderCnnWeb(canvas, state, loadedImages, theme) {
  const ctx = canvas.getContext('2d');
  const contentWidth = LOGICAL_WIDTH - PADDING_X * 2;
  const headerHeight = 56;
  const showBreaking = state.showBreaking !== false;

  // Measure vertical layout
  let cursorY = headerHeight + 24;

  // Breaking News pill
  if (showBreaking) {
    cursorY += 28 + 14;
  }

  // Headline
  const headlineText = (state.headline || '').trim() || '在这里输入你的重磅 CNN 头条新闻...';
  const headlineSize = Number(state.titleSize) || 40;
  const headlineLineHeight = Math.round(headlineSize * 1.26);
  ctx.font = `800 ${headlineSize}px ${theme.fontHeadline}`;
  const headlineLines = wrapText(ctx, headlineText, contentWidth);
  cursorY += headlineLines.length * headlineLineHeight;

  // Quote / Deck
  const showQuote = Boolean(state.showQuote) && Boolean((state.quote || '').trim());
  const quoteSize = 18;
  const quoteLineHeight = 28;
  let quoteLines = [];
  if (showQuote) {
    ctx.font = `500 ${quoteSize}px ${theme.fontBody}`;
    quoteLines = wrapText(ctx, state.quote.trim(), contentWidth);
    cursorY += 14 + quoteLines.length * quoteLineHeight;
  }

  // Byline & timestamp strip
  cursorY += 18;
  const bylineTop = cursorY;
  cursorY += 34 + 18;

  // Media dimensions
  const mediaTop = cursorY;
  let mediaHeight = Math.round((contentWidth - 6) / 2);
  if (state.layout === 'dual-tall') {
    mediaHeight = 400;
  } else if (state.layout === 'single') {
    mediaHeight = Math.round(contentWidth * 0.625);
  }

  const captionHeight = 30;
  const totalLogicalHeight = mediaTop + mediaHeight + captionHeight + 22;

  // Resize canvas
  canvas.width = LOGICAL_WIDTH * EXPORT_SCALE;
  canvas.height = totalLogicalHeight * EXPORT_SCALE;

  ctx.save();
  ctx.scale(EXPORT_SCALE, EXPORT_SCALE);
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';

  // White editorial canvas
  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, LOGICAL_WIDTH, totalLogicalHeight);

  // Top CNN Navigation Header Bar
  ctx.fillStyle = theme.headerBg;
  ctx.fillRect(0, 0, LOGICAL_WIDTH, headerHeight);
  // Crisp thin CNN red bottom accent under navbar
  ctx.fillStyle = theme.cnnRed;
  ctx.fillRect(0, headerHeight - 3, LOGICAL_WIDTH, 3);

  // CNN Logo badge inside header
  drawCnnBadge(ctx, PADDING_X, 10, 72, 34, 24);

  // Vertical divider + Category label in header
  ctx.fillStyle = '#3f3f46';
  ctx.fillRect(PADDING_X + 86, 15, 1.5, 24);

  const navCategory = (state.category || 'CNN Tech · AI').trim();
  ctx.fillStyle = '#ffffff';
  ctx.font = `700 16px ${theme.fontBody}`;
  ctx.textBaseline = 'middle';
  ctx.fillText(navCategory, PADDING_X + 100, headerHeight / 2 - 1);

  // Right LIVE indicator inside header
  const liveText = 'LIVE';
  ctx.font = `800 13px "Inter", sans-serif`;
  const liveW = ctx.measureText(liveText).width;
  const liveRightX = LOGICAL_WIDTH - PADDING_X;
  ctx.fillStyle = '#ffffff';
  ctx.textAlign = 'right';
  ctx.fillText(liveText, liveRightX, headerHeight / 2 - 1);

  // Pulsing-style red dot next to LIVE
  ctx.beginPath();
  ctx.arc(liveRightX - liveW - 11, headerHeight / 2 - 1, 4.5, 0, Math.PI * 2);
  ctx.fillStyle = '#ef4444';
  ctx.fill();

  // Reset alignment
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';

  let y = headerHeight + 24;

  // Optional BREAKING NEWS red tag
  if (showBreaking) {
    const tagLabel = 'BREAKING NEWS';
    ctx.font = `800 13px "Inter", sans-serif`;
    const tagW = ctx.measureText(tagLabel).width + 20;
    ctx.fillStyle = theme.cnnRed;
    drawRoundedRect(ctx, PADDING_X, y, tagW, 26, 3);
    ctx.fill();

    ctx.fillStyle = '#ffffff';
    ctx.textBaseline = 'middle';
    ctx.fillText(tagLabel, PADDING_X + 10, y + 13.5);
    ctx.textBaseline = 'top';
    y += 28 + 14;
  }

  // Headline
  ctx.font = `800 ${headlineSize}px ${theme.fontHeadline}`;
  ctx.fillStyle = theme.headlineColor;
  for (const line of headlineLines) {
    ctx.fillText(line, PADDING_X, y);
    y += headlineLineHeight;
  }

  // Quote
  if (showQuote && quoteLines.length > 0) {
    y += 14;
    ctx.font = `500 ${quoteSize}px ${theme.fontBody}`;
    ctx.fillStyle = theme.quoteColor;
    for (const line of quoteLines) {
      ctx.fillText(line, PADDING_X, y);
      y += quoteLineHeight;
    }
  }

  // CNN Byline / Timestamp bar
  ctx.fillStyle = '#e5e7eb';
  ctx.fillRect(PADDING_X, bylineTop, contentWidth, 1);

  ctx.textBaseline = 'middle';
  const bylineCenterY = bylineTop + 18;
  // Red mini bar before byline
  ctx.fillStyle = theme.cnnRed;
  ctx.fillRect(PADDING_X, bylineCenterY - 6, 3.5, 12);

  const dateText = (state.date || 'November 19, 2026').trim();
  ctx.font = `700 14px ${theme.fontBody}`;
  ctx.fillStyle = '#18181b';
  const byText = 'By CNN Staff';
  ctx.fillText(byText, PADDING_X + 10, bylineCenterY);
  const byW = ctx.measureText(byText).width;

  ctx.font = `500 14px ${theme.fontBody}`;
  ctx.fillStyle = theme.dateColor;
  ctx.fillText(`  ·  Updated ${dateText}`, PADDING_X + 10 + byW, bylineCenterY);

  ctx.fillStyle = '#e5e7eb';
  ctx.fillRect(PADDING_X, bylineTop + 35, contentWidth, 1);
  ctx.textBaseline = 'top';

  // Media Block
  if (state.layout === 'single') {
    drawCoverImage(ctx, loadedImages[0], PADDING_X, mediaTop, contentWidth, mediaHeight, state.slots[0]);
  } else {
    const gap = 6;
    const slotW = (contentWidth - gap) / 2;
    drawCoverImage(ctx, loadedImages[0], PADDING_X, mediaTop, slotW, mediaHeight, state.slots[0]);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(PADDING_X + slotW, mediaTop, gap, mediaHeight);
    drawCoverImage(ctx, loadedImages[1], PADDING_X + slotW + gap, mediaTop, slotW, mediaHeight, state.slots[1]);
  }

  // CNN-style photo credit caption below media
  ctx.font = `500 12px ${theme.fontBody}`;
  ctx.fillStyle = '#71717a';
  ctx.fillText('Photo illustration / CNN Digital', PADDING_X, mediaTop + mediaHeight + 10);

  if (state.showParodyBadge) {
    drawParodyWatermark(ctx, theme, PADDING_X + contentWidth - 10, mediaTop + mediaHeight - 10);
  }

  ctx.restore();
}

// Mode 2: CNN TV Broadcast Breaking News Chyron (Lower-Third)
function renderCnnTv(canvas, state, loadedImages, theme) {
  const ctx = canvas.getContext('2d');
  const showBreaking = state.showBreaking !== false;

  // Video stage height
  let videoHeight = 380;
  if (state.layout === 'dual-tall') {
    videoHeight = 440;
  } else if (state.layout === 'single') {
    videoHeight = 400;
  }

  // Lower-third layout geometry
  const marginX = 24;
  const logoColW = 112;
  const rightColW = LOGICAL_WIDTH - marginX * 2 - logoColW;
  const headlinePadX = 18;
  const headlinePadY = 14;
  const redBarH = 32;
  const tickerH = 34;

  // Measure headline inside white chyron
  const headlineText = (state.headline || '').trim() || '在这里输入你的 CNN 突发直播字幕...';
  const headlineSize = Math.min(44, Math.max(26, Math.round((Number(state.titleSize) || 40) * 0.84)));
  const headlineLineHeight = Math.round(headlineSize * 1.24);
  ctx.font = `900 ${headlineSize}px ${theme.fontHeadline}`;
  const headlineLines = wrapText(ctx, headlineText, rightColW - headlinePadX * 2);
  const whiteBannerH = Math.max(76, headlineLines.length * headlineLineHeight + headlinePadY * 2);

  const chyronTotalH = redBarH + whiteBannerH;
  const chyronOverlap = 32; // Lower third slightly overlaps bottom of broadcast video
  const totalLogicalHeight = videoHeight + (chyronTotalH - chyronOverlap) + tickerH + 16;

  canvas.width = LOGICAL_WIDTH * EXPORT_SCALE;
  canvas.height = totalLogicalHeight * EXPORT_SCALE;

  ctx.save();
  ctx.scale(EXPORT_SCALE, EXPORT_SCALE);
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';

  // Dark broadcast backdrop
  ctx.fillStyle = '#0a0a0c';
  ctx.fillRect(0, 0, LOGICAL_WIDTH, totalLogicalHeight);

  // Full-bleed live video frame
  if (state.layout === 'single') {
    drawCoverImage(ctx, loadedImages[0], 0, 0, LOGICAL_WIDTH, videoHeight, state.slots[0]);
  } else {
    const gap = 4;
    const slotW = (LOGICAL_WIDTH - gap) / 2;
    drawCoverImage(ctx, loadedImages[0], 0, 0, slotW, videoHeight, state.slots[0]);
    ctx.fillStyle = '#111111';
    ctx.fillRect(slotW, 0, gap, videoHeight);
    drawCoverImage(ctx, loadedImages[1], slotW + gap, 0, slotW, videoHeight, state.slots[1]);
  }

  // Subtle bottom broadcast gradient scrim
  const scrim = ctx.createLinearGradient(0, videoHeight - 100, 0, videoHeight);
  scrim.addColorStop(0, 'rgba(0, 0, 0, 0)');
  scrim.addColorStop(1, 'rgba(0, 0, 0, 0.78)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, videoHeight - 100, LOGICAL_WIDTH, 100);

  // Top-left LIVE + Location bug
  const bugX = marginX;
  const bugY = 20;
  const bugH = 28;
  ctx.fillStyle = '#cc0000';
  ctx.fillRect(bugX, bugY, 58, bugH);
  ctx.fillStyle = '#ffffff';
  ctx.font = `900 14px "Inter", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('LIVE', bugX + 29, bugY + bugH / 2 + 0.5);

  const locText = (state.category || 'CNN NEWSROOM').trim().toUpperCase();
  ctx.font = `700 13px ${theme.fontBody}`;
  const locW = Math.min(340, ctx.measureText(locText).width + 24);
  ctx.fillStyle = 'rgba(12, 12, 16, 0.82)';
  ctx.fillRect(bugX + 58, bugY, locW, bugH);
  ctx.fillStyle = '#f4f4f5';
  ctx.textAlign = 'left';
  ctx.fillText(locText, bugX + 70, bugY + bugH / 2 + 0.5, locW - 20);

  // Lower-third Chyron position
  const chyronY = videoHeight - chyronOverlap;

  // Drop shadow under chyron box
  ctx.save();
  ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = '#111111';
  ctx.fillRect(marginX, chyronY, LOGICAL_WIDTH - marginX * 2, chyronTotalH);
  ctx.restore();

  // Left CNN Logo Column
  const cnnBoxH = chyronTotalH - 26;
  drawCnnBadge(ctx, marginX, chyronY, logoColW, cnnBoxH, 38);

  // Clock / Date plate under CNN logo
  ctx.fillStyle = '#1c1c20';
  ctx.fillRect(marginX, chyronY + cnnBoxH, logoColW, 26);
  ctx.fillStyle = '#e4e4e7';
  ctx.font = `700 11px "Inter", ${theme.fontBody}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const shortDate = (state.date || 'LIVE').trim();
  ctx.fillText(shortDate, marginX + logoColW / 2, chyronY + cnnBoxH + 13.5, logoColW - 10);

  // Right Column: Top Red Breaking Header Bar
  const rightX = marginX + logoColW;
  const redGrad = ctx.createLinearGradient(rightX, chyronY, rightX + rightColW, chyronY);
  redGrad.addColorStop(0, '#cc0000');
  redGrad.addColorStop(1, '#990000');
  ctx.fillStyle = redGrad;
  ctx.fillRect(rightX, chyronY, rightColW, redBarH);

  ctx.fillStyle = '#ffffff';
  ctx.font = `900 16px "Inter", sans-serif`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(showBreaking ? 'BREAKING NEWS' : 'CNN LIVE REPORT', rightX + headlinePadX, chyronY + redBarH / 2 + 0.5);

  // Right Column: Crisp White Main Headline Banner
  const whiteY = chyronY + redBarH;
  const bannerGrad = ctx.createLinearGradient(0, whiteY, 0, whiteY + whiteBannerH);
  bannerGrad.addColorStop(0, '#ffffff');
  bannerGrad.addColorStop(1, '#e9ecef');
  ctx.fillStyle = bannerGrad;
  ctx.fillRect(rightX, whiteY, rightColW, whiteBannerH);

  // Thin crisp top border line
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(rightX, whiteY, rightColW, 2);

  ctx.fillStyle = theme.headlineColor;
  ctx.font = `900 ${headlineSize}px ${theme.fontHeadline}`;
  ctx.textBaseline = 'top';
  const blockH = headlineLines.length * headlineLineHeight;
  let hy = whiteY + Math.max(headlinePadY, (whiteBannerH - blockH) / 2);
  for (const line of headlineLines) {
    ctx.fillText(line, rightX + headlinePadX, hy);
    hy += headlineLineHeight;
  }

  // Bottom Full-Width Broadcast Ticker Strip
  const tickerY = chyronY + chyronTotalH + 8;
  ctx.fillStyle = theme.tickerBg;
  ctx.fillRect(0, tickerY, LOGICAL_WIDTH, tickerH);
  // Subtle top red hairline
  ctx.fillStyle = '#cc0000';
  ctx.fillRect(0, tickerY, LOGICAL_WIDTH, 2);

  // Yellow JUST IN badge on ticker
  const badgeW = 84;
  ctx.fillStyle = '#facc15';
  ctx.fillRect(marginX, tickerY + 6, badgeW, tickerH - 12);
  ctx.fillStyle = '#111111';
  ctx.font = `900 12px "Inter", sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('JUST IN', marginX + badgeW / 2, tickerY + tickerH / 2 + 0.5);

  // Ticker quote text
  const tickerText = (state.showQuote && state.quote?.trim())
    ? state.quote.trim()
    : `${navFallbackText(state.category)} · ${shortDate}`;
  ctx.fillStyle = '#f4f4f5';
  ctx.font = `500 14px ${theme.fontBody}`;
  ctx.textAlign = 'left';
  ctx.save();
  ctx.beginPath();
  ctx.rect(marginX + badgeW + 12, tickerY, LOGICAL_WIDTH - (marginX + badgeW + 24), tickerH);
  ctx.clip();
  ctx.fillText(tickerText, marginX + badgeW + 12, tickerY + tickerH / 2 + 0.5);
  ctx.restore();

  if (state.showParodyBadge) {
    drawParodyWatermark(ctx, theme, LOGICAL_WIDTH - marginX, bugY + bugH);
  }

  ctx.restore();
}

function navFallbackText(cat) {
  return (cat || 'CNN LIVE COVERAGE').trim();
}

// Mode 3: Classic / Dark / Journal Editorial Cards
function renderClassicCard(canvas, state, loadedImages, theme) {
  const contentWidth = LOGICAL_WIDTH - PADDING_X * 2;
  const ctx = canvas.getContext('2d');

  const hasAccentBar = Boolean(theme.accentBar);
  const topOffset = hasAccentBar ? PADDING_TOP + 8 : PADDING_TOP;
  let cursorY = topOffset;

  const categoryText = (state.category || '').trim();
  const categoryFontSize = 18;
  const categoryLineHeight = 24;
  if (categoryText) {
    cursorY += categoryLineHeight + 12;
  }

  const headlineText = (state.headline || '').trim() || '在这里输入你的重磅头条新闻...';
  const headlineSize = Number(state.titleSize) || 40;
  const headlineLineHeight = Math.round(headlineSize * 1.28);
  ctx.font = `800 ${headlineSize}px ${theme.fontHeadline}`;
  const headlineLines = wrapText(ctx, headlineText, contentWidth);
  cursorY += headlineLines.length * headlineLineHeight;

  const showQuote = Boolean(state.showQuote) && Boolean((state.quote || '').trim());
  const quoteSize = 18;
  const quoteLineHeight = 28;
  let quoteLines = [];
  if (showQuote) {
    ctx.font = `500 ${quoteSize}px ${theme.fontBody}`;
    quoteLines = wrapText(ctx, state.quote.trim(), contentWidth);
    cursorY += 14 + quoteLines.length * quoteLineHeight;
  }

  const dateText = (state.date || '').trim();
  const dateSize = 17;
  const dateLineHeight = 24;
  if (dateText) {
    cursorY += 20 + dateLineHeight;
  }

  cursorY += 22;
  const mediaTop = cursorY;

  let mediaHeight = Math.round((contentWidth - 6) / 2);
  if (state.layout === 'dual-tall') {
    mediaHeight = 400;
  } else if (state.layout === 'single') {
    mediaHeight = Math.round(contentWidth * 0.625);
  }

  const totalLogicalHeight = mediaTop + mediaHeight + PADDING_BOTTOM;

  canvas.width = LOGICAL_WIDTH * EXPORT_SCALE;
  canvas.height = totalLogicalHeight * EXPORT_SCALE;

  ctx.save();
  ctx.scale(EXPORT_SCALE, EXPORT_SCALE);
  ctx.textBaseline = 'top';
  ctx.textAlign = 'left';

  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, LOGICAL_WIDTH, totalLogicalHeight);

  if (hasAccentBar) {
    ctx.fillStyle = theme.accentBar;
    ctx.fillRect(0, 0, LOGICAL_WIDTH, 7);
  }

  let y = topOffset;

  if (categoryText) {
    ctx.font = `700 ${categoryFontSize}px ${theme.fontBody}`;
    ctx.fillStyle = theme.categoryColor;
    ctx.fillText(categoryText, PADDING_X, y);
    y += categoryLineHeight + 12;
  }

  ctx.font = `800 ${headlineSize}px ${theme.fontHeadline}`;
  ctx.fillStyle = theme.headlineColor;
  for (const line of headlineLines) {
    ctx.fillText(line, PADDING_X, y);
    y += headlineLineHeight;
  }

  if (showQuote && quoteLines.length > 0) {
    y += 14;
    ctx.font = `500 ${quoteSize}px ${theme.fontBody}`;
    ctx.fillStyle = theme.quoteColor;
    for (const line of quoteLines) {
      ctx.fillText(line, PADDING_X, y);
      y += quoteLineHeight;
    }
  }

  if (dateText) {
    y += 20;
    ctx.font = `700 ${dateSize}px ${theme.fontBody}`;
    ctx.fillStyle = theme.dateColor;
    ctx.fillText(dateText, PADDING_X, y);
  }

  if (state.layout === 'single') {
    drawCoverImage(ctx, loadedImages[0], PADDING_X, mediaTop, contentWidth, mediaHeight, state.slots[0]);
  } else {
    const gap = 6;
    const slotW = (contentWidth - gap) / 2;
    drawCoverImage(ctx, loadedImages[0], PADDING_X, mediaTop, slotW, mediaHeight, state.slots[0]);
    ctx.fillStyle = theme.dividerColor;
    ctx.fillRect(PADDING_X + slotW, mediaTop, gap, mediaHeight);
    drawCoverImage(ctx, loadedImages[1], PADDING_X + slotW + gap, mediaTop, slotW, mediaHeight, state.slots[1]);
  }

  if (state.showParodyBadge) {
    drawParodyWatermark(ctx, theme, PADDING_X + contentWidth - 10, mediaTop + mediaHeight - 10);
  }

  ctx.restore();
}

export function renderNewsCard(canvas, state, loadedImages) {
  const theme = THEMES[state.theme] || THEMES['cnn-web'];
  if (theme.mode === 'cnn-web') {
    renderCnnWeb(canvas, state, loadedImages, theme);
  } else if (theme.mode === 'cnn-tv') {
    renderCnnTv(canvas, state, loadedImages, theme);
  } else {
    renderClassicCard(canvas, state, loadedImages, theme);
  }
}
