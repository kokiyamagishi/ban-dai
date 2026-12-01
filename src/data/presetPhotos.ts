// Handcrafted Lao scenic illustrations as data URIs (always load instantly, zero broken links)
function svgToDataUri(svg: string): string {
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg.trim())}`;
}

export const LAOS_PRESET_PHOTOS = [
  {
    id: 'mekong-sunset',
    label: { ja: 'メコン川の夕日', lo: 'ຕາເວັນຕົກແຄມຂອງ', en: 'Mekong Sunset' },
    url: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480">
        <defs>
          <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#1e3a5f"/>
            <stop offset="45%" stop-color="#c95f3c"/>
            <stop offset="78%" stop-color="#f2a65a"/>
            <stop offset="100%" stop-color="#f9d89c"/>
          </linearGradient>
          <linearGradient id="river" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#e38d52"/>
            <stop offset="50%" stop-color="#6b4b54"/>
            <stop offset="100%" stop-color="#1e2d3b"/>
          </linearGradient>
        </defs>
        <rect width="800" height="300" fill="url(#sky)"/>
        <circle cx="430" cy="235" r="56" fill="#fff1c1" opacity="0.92"/>
        <path d="M0 290 Q120 210 240 265 Q360 210 490 260 Q630 205 800 260 L800 310 L0 310 Z" fill="#463547" opacity="0.72"/>
        <path d="M0 305 Q180 260 360 295 Q550 250 800 290 L800 320 L0 320 Z" fill="#23302a"/>
        <rect y="305" width="800" height="175" fill="url(#river)"/>
        <ellipse cx="430" cy="340" rx="68" ry="8" fill="#ffd98e" opacity="0.7"/>
        <ellipse cx="430" cy="368" rx="46" ry="5" fill="#ffd98e" opacity="0.5"/>
        <ellipse cx="430" cy="392" rx="28" ry="4" fill="#ffd98e" opacity="0.35"/>
        <path d="M210 385 Q280 398 360 382 L345 398 Q275 408 220 396 Z" fill="#182026"/>
        <rect x="255" y="368" width="52" height="16" rx="4" fill="#2a353d"/>
        <path d="M90 315 L90 235 M90 245 Q65 235 45 255 M90 245 Q115 230 135 248 M90 245 Q75 215 55 215 M90 245 Q110 212 128 218" stroke="#18241d" stroke-width="6" fill="none" stroke-linecap="round"/>
      </svg>
    `),
  },
  {
    id: 'golden-temple',
    label: { ja: '黄金の仏塔・お寺', lo: 'ພະທາດ ແລະ ວັດລາວ', en: 'Golden Stupa & Temple' },
    url: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480">
        <defs>
          <linearGradient id="tsky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#174a66"/>
            <stop offset="65%" stop-color="#4e8ea8"/>
            <stop offset="100%" stop-color="#f3d9a4"/>
          </linearGradient>
          <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="#ffe787"/>
            <stop offset="50%" stop-color="#e5a922"/>
            <stop offset="100%" stop-color="#a86d0b"/>
          </linearGradient>
        </defs>
        <rect width="800" height="480" fill="url(#tsky)"/>
        <circle cx="630" cy="110" r="42" fill="#fff6cf" opacity="0.85"/>
        <rect y="360" width="800" height="120" fill="#2c593b"/>
        <rect x="190" y="335" width="420" height="32" rx="4" fill="#d9c6a3"/>
        <rect x="240" y="295" width="320" height="42" fill="url(#gold)"/>
        <polygon points="400,72 340,295 460,295" fill="url(#gold)"/>
        <polygon points="400,48 392,82 408,82" fill="#fff3b0"/>
        <polygon points="275,235 258,295 292,295" fill="url(#gold)"/>
        <polygon points="320,235 303,295 337,295" fill="url(#gold)"/>
        <polygon points="480,235 463,295 497,295" fill="url(#gold)"/>
        <polygon points="525,235 508,295 542,295" fill="url(#gold)"/>
        <path d="M70 365 C90 300 130 295 160 365 Z" fill="#1b432b"/>
        <path d="M640 365 C670 295 720 300 745 365 Z" fill="#1b432b"/>
        <circle cx="110" cy="330" r="8" fill="#fffdf5"/>
        <circle cx="132" cy="342" r="7" fill="#fffdf5"/>
        <circle cx="690" cy="332" r="8" fill="#fffdf5"/>
      </svg>
    `),
  },
  {
    id: 'karst-valley',
    label: { ja: 'カルストの山と棚田', lo: 'ພູຫີນປູນ ແລະ ທົ່ງນາ', en: 'Karst Peaks & Rice Fields' },
    url: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480">
        <defs>
          <linearGradient id="ksky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#87bdd8"/>
            <stop offset="70%" stop-color="#dceef5"/>
            <stop offset="100%" stop-color="#f6f1e1"/>
          </linearGradient>
        </defs>
        <rect width="800" height="480" fill="url(#ksky)"/>
        <path d="M0 300 L70 165 L145 245 L215 120 L290 250 L375 155 L460 265 L560 115 L655 240 L735 165 L800 270 L800 340 L0 340 Z" fill="#3a6b5c" opacity="0.55"/>
        <path d="M0 325 L110 215 L195 280 L285 170 L390 285 L510 185 L625 275 L725 205 L800 295 L800 360 L0 360 Z" fill="#235443"/>
        <path d="M0 340 Q200 315 400 345 Q600 375 800 330 L800 480 L0 480 Z" fill="#6aa84f"/>
        <path d="M0 385 Q240 355 480 390 Q660 415 800 380 L800 480 L0 480 Z" fill="#4f8e3c"/>
        <path d="M0 430 Q300 405 560 435 Q700 450 800 425 L800 480 L0 480 Z" fill="#3b722f"/>
        <rect x="510" y="315" width="76" height="42" fill="#8b5a2b"/>
        <polygon points="498,318 548,284 598,318" fill="#5c3818"/>
        <line x1="522" y1="357" x2="522" y2="380" stroke="#5c3818" stroke-width="5"/>
        <line x1="574" y1="357" x2="574" y2="380" stroke="#5c3818" stroke-width="5"/>
      </svg>
    `),
  },
  {
    id: 'waterfall-forest',
    label: { ja: 'エメラルドの滝と森', lo: 'ນ້ຳຕົກຕາດ ແລະ ປ່າໄມ້', en: 'Emerald Waterfall' },
    url: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480">
        <defs>
          <linearGradient id="pool" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3cd0c4"/>
            <stop offset="100%" stop-color="#0f6c74"/>
          </linearGradient>
        </defs>
        <rect width="800" height="480" fill="#174736"/>
        <path d="M0 0 L800 0 L800 220 Q600 260 400 220 Q200 180 0 230 Z" fill="#236647"/>
        <rect x="260" y="130" width="280" height="190" rx="20" fill="#8a7b69"/>
        <path d="M310 130 L365 130 L375 320 L295 320 Z" fill="#dffaf8" opacity="0.92"/>
        <path d="M405 130 L470 130 L490 320 L395 320 Z" fill="#c7f5f2" opacity="0.88"/>
        <ellipse cx="400" cy="390" rx="360" ry="95" fill="url(#pool)"/>
        <ellipse cx="340" cy="325" rx="68" ry="18" fill="#ffffff" opacity="0.72"/>
        <ellipse cx="445" cy="328" rx="74" ry="18" fill="#ffffff" opacity="0.68"/>
        <circle cx="110" cy="140" r="85" fill="#1b543b"/>
        <circle cx="695" cy="150" r="95" fill="#1b543b"/>
        <circle cx="205" cy="95" r="70" fill="#2d7a53"/>
        <circle cx="595" cy="95" r="75" fill="#2d7a53"/>
      </svg>
    `),
  },
  {
    id: 'coffee-plateau',
    label: { ja: '高原のコーヒー農園', lo: 'ສວນກາເຟພູພຽງ', en: 'Highland Coffee & Tea' },
    url: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480">
        <defs>
          <linearGradient id="csky" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stop-color="#3a6b6e"/>
            <stop offset="55%" stop-color="#9ec5b5"/>
            <stop offset="100%" stop-color="#f2e4c9"/>
          </linearGradient>
        </defs>
        <rect width="800" height="480" fill="url(#csky)"/>
        <path d="M0 280 Q210 180 430 250 Q620 190 800 245 L800 480 L0 480 Z" fill="#2d5a3c"/>
        <path d="M0 335 Q260 270 520 330 Q680 365 800 320 L800 480 L0 480 Z" fill="#1e422b"/>
        <g fill="#c9362e">
          <circle cx="160" cy="360" r="9"/><circle cx="182" cy="372" r="8"/><circle cx="145" cy="382" r="8"/>
          <circle cx="290" cy="345" r="9"/><circle cx="310" cy="358" r="8"/>
          <circle cx="540" cy="375" r="9"/><circle cx="562" cy="365" r="8"/><circle cx="578" cy="385" r="9"/>
          <circle cx="670" cy="355" r="9"/><circle cx="692" cy="368" r="8"/>
        </g>
        <ellipse cx="400" cy="405" rx="95" ry="22" fill="#e6d7bf"/>
        <path d="M342 365 L458 365 L446 408 Q400 422 354 408 Z" fill="#fffdf8"/>
        <ellipse cx="400" cy="365" rx="58" ry="12" fill="#4b2a19"/>
        <path d="M385 338 Q376 318 390 302 M412 338 Q422 316 408 298" stroke="#ffffff" stroke-width="4" fill="none" opacity="0.7" stroke-linecap="round"/>
      </svg>
    `),
  },
  {
    id: 'lao-weaving',
    label: { ja: '伝統のシルク織物', lo: 'ແພໄໝ ແລະ ຕ່ຳຫູກລາວ', en: 'Traditional Lao Silk' },
    url: svgToDataUri(`
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 480">
        <rect width="800" height="480" fill="#6b1d28"/>
        <rect y="60" width="800" height="40" fill="#d99b26"/>
        <rect y="120" width="800" height="240" fill="#1a4739"/>
        <rect y="380" width="800" height="40" fill="#d99b26"/>
        <g fill="none" stroke="#f5d27a" stroke-width="6">
          <polygon points="100,240 160,180 220,240 160,300"/>
          <polygon points="240,240 300,180 360,240 300,300"/>
          <polygon points="380,240 440,180 500,240 440,300"/>
          <polygon points="520,240 580,180 640,240 580,300"/>
          <polygon points="660,240 720,180 780,240 720,300"/>
        </g>
        <g fill="#e66a45">
          <polygon points="160,210 190,240 160,270 130,240"/>
          <polygon points="300,210 330,240 300,270 270,240"/>
          <polygon points="440,210 470,240 440,270 410,240"/>
          <polygon points="580,210 610,240 580,270 550,240"/>
          <polygon points="720,210 750,240 720,270 690,240"/>
        </g>
        <g fill="#faf2d9">
          <circle cx="160" cy="240" r="10"/><circle cx="300" cy="240" r="10"/>
          <circle cx="440" cy="240" r="10"/><circle cx="580" cy="240" r="10"/>
          <circle cx="720" cy="240" r="10"/>
        </g>
      </svg>
    `),
  },
];

export function getPresetPhotoById(id: string): string {
  return (
    LAOS_PRESET_PHOTOS.find((p) => p.id === id)?.url ??
    LAOS_PRESET_PHOTOS[0].url
  );
}
