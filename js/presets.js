// Built-in SVG vector meme illustrations (zero external dependencies, CORS-safe for Canvas export)
function svgToDataUri(svg) {
  return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg.trim());
}

export const BUILTIN_AVATARS = [
  {
    id: 'leather-boss',
    name: '皮衣大佬',
    url: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
        <defs>
          <linearGradient id="bg1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f3f4f6"/>
            <stop offset="100%" stop-color="#d8dee9"/>
          </linearGradient>
          <linearGradient id="jacket" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#27272a"/>
            <stop offset="50%" stop-color="#111113"/>
            <stop offset="100%" stop-color="#09090b"/>
          </linearGradient>
          <linearGradient id="skin1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#f3c6a5"/>
            <stop offset="100%" stop-color="#e2a882"/>
          </linearGradient>
          <radialGradient id="glow1" cx="0.82" cy="0.18" r="0.35">
            <stop offset="0%" stop-color="#76b900" stop-opacity="0.32"/>
            <stop offset="100%" stop-color="#76b900" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="400" height="400" fill="url(#bg1)"/>
        <rect width="400" height="400" fill="url(#glow1)"/>
        <!-- Subtle studio spotlight circle -->
        <circle cx="200" cy="175" r="145" fill="#ffffff" fill-opacity="0.45"/>
        <!-- Shoulders & Leather Jacket -->
        <path d="M48 400 C56 308 106 270 154 260 L246 260 C294 270 344 308 352 400 Z" fill="url(#jacket)"/>
        <!-- Inner dark tee -->
        <path d="M164 264 L200 338 L236 264 Z" fill="#18181b"/>
        <!-- Jacket lapels with specular sheen -->
        <path d="M150 262 L190 345 L150 362 L120 296 Z" fill="#2f2f35" stroke="#52525b" stroke-width="2"/>
        <path d="M250 262 L210 345 L250 362 L280 296 Z" fill="#2f2f35" stroke="#52525b" stroke-width="2"/>
        <!-- Zipper detail -->
        <line x1="252" y1="312" x2="296" y2="328" stroke="#a1a1aa" stroke-width="3" stroke-linecap="round"/>
        <line x1="148" y1="312" x2="104" y2="328" stroke="#a1a1aa" stroke-width="3" stroke-linecap="round"/>
        <!-- Neck -->
        <rect x="174" y="232" width="52" height="42" rx="14" fill="#d99f7a"/>
        <!-- Ears -->
        <ellipse cx="122" cy="174" rx="14" ry="22" fill="#e5ad88"/>
        <ellipse cx="278" cy="174" rx="14" ry="22" fill="#e5ad88"/>
        <!-- Head -->
        <ellipse cx="200" cy="166" rx="78" ry="90" fill="url(#skin1)"/>
        <!-- Silver-grey sleek hair -->
        <path d="M120 158 C118 96 154 64 202 64 C252 64 282 96 280 158 C272 126 250 106 202 104 C156 104 134 124 120 158 Z" fill="#6b7280"/>
        <path d="M132 120 C156 88 212 80 262 110" fill="none" stroke="#d1d5db" stroke-width="8" stroke-linecap="round" opacity="0.7"/>
        <path d="M148 96 C178 78 224 78 250 96" fill="none" stroke="#e5e7eb" stroke-width="5" stroke-linecap="round" opacity="0.8"/>
        <!-- Eyebrows -->
        <path d="M150 144 Q168 137 186 144" fill="none" stroke="#4b5563" stroke-width="5" stroke-linecap="round"/>
        <path d="M214 144 Q232 137 250 144" fill="none" stroke="#4b5563" stroke-width="5" stroke-linecap="round"/>
        <!-- Glasses -->
        <rect x="142" y="152" width="50" height="32" rx="8" fill="#ffffff" fill-opacity="0.22" stroke="#27272a" stroke-width="3.5"/>
        <rect x="208" y="152" width="50" height="32" rx="8" fill="#ffffff" fill-opacity="0.22" stroke="#27272a" stroke-width="3.5"/>
        <line x1="192" y1="166" x2="208" y2="166" stroke="#27272a" stroke-width="3.5"/>
        <!-- Smiling eyes -->
        <path d="M157 168 Q167 160 177 168" fill="none" stroke="#1f2937" stroke-width="4" stroke-linecap="round"/>
        <path d="M223 168 Q233 160 243 168" fill="none" stroke="#1f2937" stroke-width="4" stroke-linecap="round"/>
        <!-- Nose -->
        <path d="M200 168 L195 194 Q200 198 206 194" fill="none" stroke="#c0845d" stroke-width="3.2" stroke-linecap="round"/>
        <!-- Big warm confident smile -->
        <path d="M168 208 Q200 232 232 208 Z" fill="#ffffff" stroke="#a6694a" stroke-width="2.5"/>
        <path d="M166 207 Q200 218 234 207" fill="none" stroke="#a6694a" stroke-width="2.5" stroke-linecap="round"/>
        <!-- Cheek laugh lines -->
        <path d="M156 198 Q162 212 168 218" fill="none" stroke="#c88d68" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
        <path d="M244 198 Q238 212 232 218" fill="none" stroke="#c88d68" stroke-width="2" stroke-linecap="round" opacity="0.6"/>
        <!-- Subtle green chip badge -->
        <g transform="translate(314, 36)">
          <rect width="54" height="26" rx="6" fill="#111827" fill-opacity="0.88"/>
          <circle cx="14" cy="13" r="4.5" fill="#76b900"/>
          <text x="24" y="17" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#ffffff">GPU</text>
        </g>
      </svg>
    `)
  },
  {
    id: 'anime-cry',
    name: '破防落泪',
    url: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
        <defs>
          <linearGradient id="bg2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#1e293b"/>
            <stop offset="55%" stop-color="#334155"/>
            <stop offset="100%" stop-color="#0f172a"/>
          </linearGradient>
          <linearGradient id="hair2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#60a5fa"/>
            <stop offset="55%" stop-color="#3b5b92"/>
            <stop offset="100%" stop-color="#1e3a5f"/>
          </linearGradient>
          <radialGradient id="dramaLight" cx="0.5" cy="0.38" r="0.6">
            <stop offset="0%" stop-color="#93c5fd" stop-opacity="0.38"/>
            <stop offset="100%" stop-color="#0f172a" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="400" height="400" fill="url(#bg2)"/>
        <rect width="400" height="400" fill="url(#dramaLight)"/>
        <!-- Dramatic rain / gloom lines -->
        <g stroke="#93c5fd" stroke-opacity="0.18" stroke-width="2">
          <line x1="45" y1="0" x2="25" y2="140"/>
          <line x1="92" y1="30" x2="72" y2="180"/>
          <line x1="335" y1="10" x2="315" y2="160"/>
          <line x1="370" y1="60" x2="350" y2="230"/>
        </g>
        <!-- Back twin-tail / long anime hair -->
        <path d="M88 150 C64 220 56 320 74 400 L326 400 C344 320 336 220 312 150 Z" fill="#1e3154"/>
        <!-- Uniform shoulders -->
        <path d="M98 400 C110 318 148 286 200 286 C252 286 290 318 302 400 Z" fill="#1f2937"/>
        <path d="M160 294 L200 342 L240 294 Z" fill="#f8fafc"/>
        <!-- Red ribbon -->
        <path d="M192 332 L176 356 L200 346 L224 356 L208 332 Z" fill="#e11d48"/>
        <!-- Neck & Face -->
        <rect x="182" y="250" width="36" height="44" rx="12" fill="#fde4d8"/>
        <path d="M126 172 C126 112 158 84 200 84 C242 84 274 112 274 172 C274 232 238 272 200 272 C162 272 126 232 126 172 Z" fill="#ffece2"/>
        <!-- Blush / distressed shadow -->
        <ellipse cx="154" cy="204" rx="18" ry="10" fill="#fda4af" opacity="0.45"/>
        <ellipse cx="246" cy="204" rx="18" ry="10" fill="#fda4af" opacity="0.45"/>
        <!-- Anime hair bangs -->
        <path d="M108 186 C106 94 148 54 200 54 C252 54 294 94 292 186 C280 144 268 122 254 148 C242 120 228 112 214 148 C200 118 186 120 174 150 C162 120 142 124 134 152 C122 132 114 154 108 186 Z" fill="url(#hair2)"/>
        <!-- Side hair drills -->
        <path d="M108 164 C94 218 98 286 118 338 C126 296 126 238 134 196 Z" fill="url(#hair2)"/>
        <path d="M292 164 C306 218 302 286 282 338 C274 296 274 238 266 196 Z" fill="url(#hair2)"/>
        <!-- Hands covering eyes dramatically -->
        <path d="M102 256 C108 202 132 162 164 162 C180 162 190 174 188 194 L178 242 C164 252 126 266 102 256 Z" fill="#ffe2d4" stroke="#e2b49e" stroke-width="3"/>
        <path d="M298 256 C292 202 268 162 236 162 C220 162 210 174 212 194 L222 242 C236 252 274 266 298 256 Z" fill="#ffe2d4" stroke="#e2b49e" stroke-width="3"/>
        <!-- Sparkling anime tears peeking out -->
        <path d="M174 198 C166 218 170 232 178 232 C186 232 186 216 174 198 Z" fill="#7dd3fc"/>
        <path d="M226 198 C234 218 230 232 222 232 C214 232 214 216 226 198 Z" fill="#7dd3fc"/>
        <circle cx="154" cy="242" r="5" fill="#bae6fd" opacity="0.85"/>
        <circle cx="248" cy="246" r="6" fill="#bae6fd" opacity="0.85"/>
        <!-- Crying open mouth -->
        <path d="M184 234 Q200 222 216 234 Q214 252 200 252 Q186 252 184 234 Z" fill="#7f1d1d"/>
        <path d="M189 235 Q200 230 211 235" fill="none" stroke="#ffffff" stroke-width="3" stroke-linecap="round"/>
        <!-- Subtle top vignette -->
        <rect width="400" height="400" fill="none" stroke="#0f172a" stroke-width="18" opacity="0.28"/>
      </svg>
    `)
  },
  {
    id: 'shocked-cat',
    name: '震惊猫猫',
    url: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
        <defs>
          <radialGradient id="catBg" cx="0.5" cy="0.5" r="0.65">
            <stop offset="0%" stop-color="#fef3c7"/>
            <stop offset="100%" stop-color="#f59e0b"/>
          </radialGradient>
        </defs>
        <rect width="400" height="400" fill="url(#catBg)"/>
        <!-- Dramatic anime shock rays -->
        <g stroke="#ffffff" stroke-opacity="0.45" stroke-width="6">
          <line x1="200" y1="200" x2="0" y2="20"/>
          <line x1="200" y1="200" x2="110" y2="0"/>
          <line x1="200" y1="200" x2="290" y2="0"/>
          <line x1="200" y1="200" x2="400" y2="40"/>
          <line x1="200" y1="200" x2="400" y2="220"/>
          <line x1="200" y1="200" x2="0" y2="230"/>
        </g>
        <!-- Cat body -->
        <ellipse cx="200" cy="360" rx="128" ry="92" fill="#d97706"/>
        <ellipse cx="200" cy="376" rx="76" ry="62" fill="#fffbeb"/>
        <!-- Ears -->
        <polygon points="94,160 112,62 180,122" fill="#d97706" stroke="#78350f" stroke-width="5" stroke-linejoin="round"/>
        <polygon points="110,148 120,86 164,124" fill="#fca5a5"/>
        <polygon points="306,160 288,62 220,122" fill="#d97706" stroke="#78350f" stroke-width="5" stroke-linejoin="round"/>
        <polygon points="290,148 280,86 236,124" fill="#fca5a5"/>
        <!-- Head -->
        <ellipse cx="200" cy="212" rx="116" ry="102" fill="#f59e0b" stroke="#78350f" stroke-width="5"/>
        <!-- Forehead stripes -->
        <path d="M180 120 L185 150 M200 114 L200 152 M220 120 L215 150" stroke="#92400e" stroke-width="7" stroke-linecap="round"/>
        <!-- Huge shocked eyes -->
        <circle cx="152" cy="204" r="34" fill="#ffffff" stroke="#78350f" stroke-width="4"/>
        <circle cx="248" cy="204" r="34" fill="#ffffff" stroke="#78350f" stroke-width="4"/>
        <circle cx="152" cy="204" r="10" fill="#111827"/>
        <circle cx="248" cy="204" r="10" fill="#111827"/>
        <circle cx="146" cy="197" r="4" fill="#ffffff"/>
        <circle cx="242" cy="197" r="4" fill="#ffffff"/>
        <!-- Muzzle & Open O Mouth -->
        <ellipse cx="200" cy="252" rx="44" ry="30" fill="#fffbeb"/>
        <polygon points="191,236 209,236 200,247" fill="#fb7185"/>
        <ellipse cx="200" cy="266" rx="14" ry="16" fill="#991b1b"/>
        <!-- Whiskers -->
        <g stroke="#78350f" stroke-width="3.5" stroke-linecap="round">
          <line x1="72" y1="232" x2="128" y2="242"/>
          <line x1="68" y1="256" x2="128" y2="256"/>
          <line x1="328" y1="232" x2="272" y2="242"/>
          <line x1="332" y1="256" x2="272" y2="256"/>
        </g>
      </svg>
    `)
  },
  {
    id: 'gpu-rocket',
    name: '旗舰显卡',
    url: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
        <defs>
          <linearGradient id="gpuBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#052e16"/>
            <stop offset="100%" stop-color="#09090b"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#gpuBg)"/>
        <!-- Grid lines -->
        <g stroke="#22c55e" stroke-opacity="0.16" stroke-width="1.5">
          <line x1="0" y1="80" x2="400" y2="80"/>
          <line x1="0" y1="160" x2="400" y2="160"/>
          <line x1="0" y1="240" x2="400" y2="240"/>
          <line x1="0" y1="320" x2="400" y2="320"/>
          <line x1="80" y1="0" x2="80" y2="400"/>
          <line x1="160" y1="0" x2="160" y2="400"/>
          <line x1="240" y1="0" x2="240" y2="400"/>
          <line x1="320" y1="0" x2="320" y2="400"/>
        </g>
        <!-- GPU Card Body -->
        <g transform="rotate(-10 200 205)">
          <rect x="44" y="130" width="312" height="148" rx="16" fill="#18181b" stroke="#4ade80" stroke-width="4"/>
          <rect x="60" y="146" width="280" height="116" rx="10" fill="#27272a"/>
          <!-- Dual Fans -->
          <circle cx="136" cy="204" r="46" fill="#09090b" stroke="#76b900" stroke-width="4"/>
          <circle cx="264" cy="204" r="46" fill="#09090b" stroke="#76b900" stroke-width="4"/>
          <circle cx="136" cy="204" r="14" fill="#76b900"/>
          <circle cx="264" cy="204" r="14" fill="#76b900"/>
          <!-- Fan blades -->
          <g stroke="#52525b" stroke-width="5" stroke-linecap="round">
            <line x1="136" y1="164" x2="136" y2="244"/>
            <line x1="96" y1="204" x2="176" y2="204"/>
            <line x1="264" y1="164" x2="264" y2="244"/>
            <line x1="224" y1="204" x2="304" y2="204"/>
          </g>
          <!-- Neon text -->
          <text x="200" y="142" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="900" fill="#4ade80">RTX 9090 Ti ULTRA</text>
        </g>
        <!-- Price tag -->
        <rect x="108" y="308" width="184" height="44" rx="22" fill="#ef4444"/>
        <text x="200" y="336" text-anchor="middle" font-family="Inter, sans-serif" font-size="20" font-weight="900" fill="#ffffff">MSRP $9,999+</text>
      </svg>
    `)
  },
  {
    id: 'server-fire',
    name: '删库告警',
    url: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
        <defs>
          <linearGradient id="errBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#450a0a"/>
            <stop offset="100%" stop-color="#18181b"/>
          </linearGradient>
        </defs>
        <rect width="400" height="400" fill="url(#errBg)"/>
        <!-- Terminal Window -->
        <rect x="34" y="62" width="332" height="248" rx="14" fill="#09090b" stroke="#ef4444" stroke-width="3"/>
        <rect x="34" y="62" width="332" height="34" rx="14" fill="#27272a"/>
        <circle cx="56" cy="79" r="6" fill="#ef4444"/>
        <circle cx="76" cy="79" r="6" fill="#f59e0b"/>
        <circle cx="96" cy="79" r="6" fill="#22c55e"/>
        <text x="200" y="84" text-anchor="middle" font-family="monospace" font-size="13" fill="#a1a1aa">prod-db-master — ssh</text>
        <text x="54" y="132" font-family="monospace" font-size="16" fill="#4ade80">$ psql -U root prod_db</text>
        <text x="54" y="166" font-family="monospace" font-size="17" font-weight="700" fill="#f87171">&gt; DROP DATABASE prod;</text>
        <text x="54" y="200" font-family="monospace" font-size="15" fill="#fbbf24">Query OK, 98,421,000 rows</text>
        <text x="54" y="226" font-family="monospace" font-size="15" fill="#fbbf24">affected (0.04 sec)</text>
        <text x="54" y="268" font-family="monospace" font-size="18" font-weight="900" fill="#ef4444">ALERT: FRIDAY 17:01</text>
        <!-- Badge -->
        <rect x="112" y="330" width="176" height="36" rx="8" fill="#ef4444"/>
        <text x="200" y="354" text-anchor="middle" font-family="Inter, sans-serif" font-size="16" font-weight="900" fill="#ffffff">P0 INCIDENT</text>
      </svg>
    `)
  },
  {
    id: 'chart-crash',
    name: '直线跌停',
    url: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400">
        <rect width="400" height="400" fill="#0f172a"/>
        <g stroke="#1e293b" stroke-width="2">
          <line x1="0" y1="100" x2="400" y2="100"/>
          <line x1="0" y1="200" x2="400" y2="200"/>
          <line x1="0" y1="300" x2="400" y2="300"/>
        </g>
        <!-- Crash Area -->
        <path d="M24 120 L92 108 L156 138 L216 94 L268 258 L338 354 L376 354 L376 400 L24 400 Z" fill="#ef4444" fill-opacity="0.18"/>
        <!-- Crash Line -->
        <polyline points="24,120 92,108 156,138 216,94 268,258 338,354" fill="none" stroke="#ef4444" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>
        <polygon points="348,366 312,356 340,326" fill="#ef4444"/>
        <text x="42" y="76" font-family="Inter, sans-serif" font-size="38" font-weight="900" fill="#f87171">-99.98%</text>
        <text x="42" y="102" font-family="Inter, sans-serif" font-size="14" font-weight="700" fill="#94a3b8">TOGAWA HOLDINGS · LIVE</text>
      </svg>
    `)
  }
];

export const PRESETS = [
  {
    id: 'togawa-168',
    label: '📺 CNN 官网头条（168亿）',
    desc: 'CNN 经典白底红标 · 双图对比',
    category: 'CNN Tech · AI',
    headline: '科技巨头董事会调查发现，某皮衣大佬通过神秘商业手段致丰川集团高管负债168亿日元，乐队支离破碎。',
    quote: '“他能使出那样的手段对别人，总有一天也会这么对我们” 一位明显受惊的内部高管说道。',
    date: 'November 19, 2026',
    theme: 'cnn-web',
    layout: 'dual',
    showBreaking: true,
    leftAvatar: 'leather-boss',
    rightAvatar: 'anime-cry'
  },
  {
    id: 'gpu-coffee',
    label: '🔴 CNN 直播突发（显卡）',
    desc: 'CNN 电视直播大字幕条 · LIVE',
    category: 'SILICON VALLEY · GPU',
    headline: '突发：全新旗舰显卡首发定价正式超过普通程序员全年咖啡预算',
    quote: '“我们只是想本地跑个 7B 模型，结果先要考虑卖掉一台代步车。” 一位炼丹师在现场表示。',
    date: 'December 7, 2026',
    theme: 'cnn-tv',
    layout: 'dual',
    showBreaking: true,
    leftAvatar: 'leather-boss',
    rightAvatar: 'gpu-rocket'
  },
  {
    id: 'friday-drop',
    label: '🔥 CNN 删库现场速报',
    desc: '周五下午五点直播连线机房',
    category: 'CNN Tech · DevOps',
    headline: '某大厂实习生周五下午五点误删核心生产库，CTO现场宣布全员开启周末冥想模式。',
    quote: '“那一刻机房特别安静，甚至能听见监控大屏逐渐变红的声音。” 现场值班运维回忆道。',
    date: 'December 4, 2026',
    theme: 'cnn-tv',
    layout: 'dual',
    showBreaking: true,
    leftAvatar: 'server-fire',
    rightAvatar: 'shocked-cat'
  },
  {
    id: 'cat-board',
    label: '🐱 CNN 财经（猫咪决议）',
    desc: '罐头迟到三分钟引发严重后果',
    category: 'CNN Business · Life',
    headline: '家庭董事会紧急决议：鉴于铲屎官昨晚迟到三分钟开罐头，本季度摸肚皮配额无限期冻结。',
    quote: '“这是一次蓄意拖延，我们保留凌晨三点在卧室跑酷抗议的权利。” 橘猫发言人严正声明。',
    date: 'December 7, 2026',
    theme: 'cnn-web',
    layout: 'dual',
    showBreaking: true,
    leftAvatar: 'shocked-cat',
    rightAvatar: 'chart-crash'
  }
];

export const THEMES = {
  'cnn-web': {
    name: 'CNN 官网头条',
    mode: 'cnn-web',
    bg: '#ffffff',
    headerBg: '#0c0c0c',
    cnnRed: '#cc0000',
    categoryColor: '#ffffff',
    headlineColor: '#0c0c0c',
    quoteColor: '#3f3f46',
    dateColor: '#52525b',
    dividerColor: '#ffffff',
    fontHeadline: '"Noto Sans SC", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif',
    fontBody: '"Noto Sans SC", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif',
    watermarkBg: 'rgba(12, 12, 12, 0.78)',
    watermarkText: '#ffffff'
  },
  'cnn-tv': {
    name: 'CNN 电视直播',
    mode: 'cnn-tv',
    bg: '#0c0c0c',
    cnnRed: '#cc0000',
    cnnRedDark: '#990000',
    chyronBg: '#f8f9fa',
    tickerBg: '#121212',
    headlineColor: '#0a0a0a',
    quoteColor: '#f4f4f5',
    dateColor: '#e4e4e7',
    dividerColor: '#111111',
    fontHeadline: '"Noto Sans SC", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif',
    fontBody: '"Noto Sans SC", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif',
    watermarkBg: 'rgba(12, 12, 12, 0.78)',
    watermarkText: '#ffffff'
  },
  classic: {
    name: '极简白底',
    mode: 'card',
    bg: '#ffffff',
    categoryColor: '#737373',
    headlineColor: '#111111',
    quoteColor: '#4b5563',
    dateColor: '#111111',
    dividerColor: '#ffffff',
    accentBar: null,
    fontHeadline: '"Noto Sans SC", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif',
    fontBody: '"Noto Sans SC", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif',
    watermarkBg: 'rgba(17, 24, 39, 0.72)',
    watermarkText: '#ffffff'
  },
  dark: {
    name: '深夜暗黑',
    mode: 'card',
    bg: '#111318',
    categoryColor: '#9ca3af',
    headlineColor: '#f9fafb',
    quoteColor: '#9ca3af',
    dateColor: '#e5e7eb',
    dividerColor: '#111318',
    accentBar: '#cc0000',
    fontHeadline: '"Noto Sans SC", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif',
    fontBody: '"Noto Sans SC", "Inter", -apple-system, BlinkMacSystemFont, "PingFang SC", "Microsoft YaHei", sans-serif',
    watermarkBg: 'rgba(255, 255, 255, 0.16)',
    watermarkText: '#f3f4f6'
  },
  journal: {
    name: '财经周刊',
    mode: 'card',
    bg: '#fdf8f0',
    categoryColor: '#9a3412',
    headlineColor: '#1c1917',
    quoteColor: '#57534e',
    dateColor: '#292524',
    dividerColor: '#fdf8f0',
    accentBar: '#9a3412',
    fontHeadline: '"Noto Serif SC", Georgia, "Songti SC", serif',
    fontBody: '"Noto Sans SC", "Inter", -apple-system, sans-serif',
    watermarkBg: 'rgba(28, 25, 23, 0.72)',
    watermarkText: '#fdf8f0'
  }
};
