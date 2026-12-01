import React from 'react';

/* Ilustrasi tema untuk kepala kartu artikel budaya.
   Dipilih dari kata kunci pada judul/slug; bila ada foto asli di
   /art/artikel/<slug>.(png|jpg|webp), foto itulah yang dipakai (lihat CulturePage). */
const pick = (text) => {
  const t = text.toLowerCase();
  if (t.includes('piil')) return 'piil';
  if (t.includes('sesikun') || t.includes('pepatah') || t.includes('peribahasa')) return 'sesikun';
  if (t.includes('sunda')) return 'sunda';
  if (t.includes('undha') || t.includes('usuk') || t.includes('jawa')) return 'jawa';
  if (t.includes('ulos') || t.includes('dalihan') || t.includes('batak')) return 'ulos';
  if (t.includes('basandi') || t.includes('minang') || t.includes('merantau')) return 'minang';
  if (t.includes('aksara') || t.includes('had ')) return 'aksara';
  if (t.includes('bahasa') || t.includes('dialek')) return 'bahasa';
  return 'buku';
};

const glyph = { stroke: '#6B3F1D', strokeWidth: 5, strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' };

const SCENES = {
  bahasa: (
    <>
      <rect width="400" height="160" fill="#DCEBE3" />
      <circle cx="340" cy="26" r="62" fill="#fff" opacity=".35" />
      <path d="M70 36h150a16 16 0 0 1 16 16v38a16 16 0 0 1-16 16h-78l-28 22v-22H70a16 16 0 0 1-16-16V52a16 16 0 0 1 16-16Z" fill="#05613F" />
      <g fill="#fff"><circle cx="100" cy="71" r="6" /><circle cx="128" cy="71" r="6" /><circle cx="156" cy="71" r="6" /></g>
      <path d="M200 68h124a16 16 0 0 1 16 16v30a16 16 0 0 1-16 16h-18v20l-26-20h-80a16 16 0 0 1-16-16V84a16 16 0 0 1 16-16Z" fill="#E0A93A" />
      <g stroke="#fff" strokeWidth="5" strokeLinecap="round"><path d="M226 90h88M226 108h58" /></g>
    </>
  ),
  aksara: (
    <>
      <rect width="400" height="160" fill="#F5E5C4" />
      <rect x="50" y="26" width="300" height="108" rx="10" fill="#FBF3DD" stroke="#C9A25A" strokeWidth="3" />
      <g {...glyph}>
        <path d="M84 62q10-16 20 0t20 0" /><path d="M156 50v34M144 66h24" /><circle cx="204" cy="66" r="13" /><path d="M244 50q22 16 0 36" /><path d="M284 52l22 30M306 52l-22 30" />
        <path d="M84 108q10-14 20 0" /><path d="M134 96v24" /><circle cx="176" cy="108" r="11" /><path d="M214 96q18 12 0 24" /><path d="M254 98l18 20M272 98l-18 20" /><path d="M296 108h20" />
      </g>
      <g fill="#6B3F1D"><circle cx="100" cy="46" r="3.5" /><circle cx="204" cy="42" r="3.5" /><circle cx="264" cy="126" r="3.5" /></g>
    </>
  ),
  piil: (
    <>
      <rect width="400" height="160" fill="#D9EBE0" />
      <circle cx="200" cy="80" r="72" fill="#fff" opacity=".4" />
      <path d="M112 118L130 58l28 36 22-52 20 52 20-52 22 52 28-36 18 60Z" fill="#E0A93A" stroke="#9A6F17" strokeWidth="3" strokeLinejoin="round" />
      <rect x="108" y="118" width="184" height="16" rx="5" fill="#9A6F17" />
      <g fill="#FBF3DD"><circle cx="150" cy="108" r="6" /><circle cx="175" cy="108" r="6" /><circle cx="200" cy="108" r="6" /><circle cx="225" cy="108" r="6" /><circle cx="250" cy="108" r="6" /></g>
    </>
  ),
  sesikun: (
    <>
      <rect width="400" height="160" fill="#F5E5C4" />
      <rect x="70" y="24" width="260" height="112" rx="12" fill="#FFFDF5" stroke="#E6D2A2" strokeWidth="3" />
      <text x="92" y="108" fontSize="92" fontFamily="Georgia, serif" fontWeight="700" fill="#E0A93A">{'\u201C'}</text>
      <g stroke="#B9C9BF" strokeWidth="6" strokeLinecap="round"><path d="M196 62h100M196 84h82M196 106h94" /></g>
    </>
  ),
  sunda: (
    <>
      <rect width="400" height="160" fill="#DCEBE3" />
      <g fill="#4F9168">
        {[70, 112, 154].map((x) => <rect key={x} x={x} y="0" width="16" height="160" rx="4" />)}
      </g>
      <g fill="#2F7458">
        {[70, 112, 154].flatMap((x) => [36, 84, 130].map((y) => <rect key={`${x}-${y}`} x={x - 2} y={y} width="20" height="5" rx="2" />))}
      </g>
      <path d="M86 50q40-30 70-8q-30 24-70 8Z" fill="#6FAE86" /><path d="M128 100q36-26 66-4q-30 22-66 4Z" fill="#6FAE86" />
      <g stroke="#05613F" strokeWidth="5" strokeLinecap="round" fill="none">
        <circle cx="250" cy="56" r="14" /><path d="M284 40q22 16 0 32" /><path d="M318 40v34" /><path d="M232 108q16-14 32 0t32 0" /><circle cx="332" cy="108" r="11" />
      </g>
    </>
  ),
  jawa: (
    <>
      <rect width="400" height="160" fill="#F5E5C4" />
      <g stroke="#E6D2A2" strokeWidth="7">
        {[-160, -110, -60, -10, 40, 90, 140, 190, 240, 290, 340].map((x) => <path key={x} d={`M${x} 160L${x + 160} 0`} />)}
      </g>
      <rect x="150" y="18" width="100" height="36" rx="8" fill="#E0A93A" />
      <rect x="120" y="60" width="160" height="36" rx="8" fill="#0A7A55" />
      <rect x="90" y="102" width="220" height="36" rx="8" fill="#05613F" />
      <g fill="#fff" fontSize="14" fontWeight="700" textAnchor="middle" fontFamily="system-ui, sans-serif">
        <text x="200" y="41" fill="#4A3510">Krama</text><text x="200" y="83">Madya</text><text x="200" y="125">Ngoko</text>
      </g>
    </>
  ),
  ulos: (
    <>
      <rect width="400" height="160" fill="#8F2A2A" />
      <rect y="18" width="400" height="8" fill="#1B1B1B" /><rect y="30" width="400" height="4" fill="#F5E5C4" />
      <rect y="126" width="400" height="8" fill="#1B1B1B" /><rect y="138" width="400" height="4" fill="#F5E5C4" />
      <path d="M0 8l20 8 20-8 20 8 20-8 20 8 20-8 20 8 20-8 20 8 20-8 20 8 20-8 20 8 20-8 20 8 20-8 20 8 20-8 20 8" stroke="#E0A93A" strokeWidth="3" fill="none" />
      <path d="M0 152l20 8 20-8 20 8 20-8 20 8 20-8 20 8 20-8 20 8 20-8 20 8 20-8 20 8 20-8 20 8 20-8 20 8 20-8 20 8" stroke="#E0A93A" strokeWidth="3" fill="none" />
      <circle cx="200" cy="80" r="50" fill="#FBF3DD" />
      <g fill="#6B6B6B"><circle cx="178" cy="104" r="13" /><circle cx="222" cy="104" r="13" /><circle cx="200" cy="78" r="13" /></g>
      <path d="M200 40c10 14 14 22 0 34-14-12-10-20 0-34Z" fill="#E0A93A" /><path d="M200 52c5 7 6 11 0 17-6-6-5-10 0-17Z" fill="#D64545" />
    </>
  ),
  minang: (
    <>
      <rect width="400" height="160" fill="#DCEBE3" />
      <path d="M0 118Q80 82 160 112T320 100 400 112V160H0Z" fill="#9DC4B0" />
      <rect x="124" y="100" width="152" height="40" fill="#7A5236" />
      <path d="M100 102Q126 96 146 66Q164 42 174 14Q184 44 200 58Q216 44 226 14Q236 42 254 66Q274 96 300 102Z" fill="#5A3A24" />
      <g fill="#E0A93A"><rect x="150" y="112" width="18" height="28" rx="2" /><rect x="190" y="112" width="20" height="28" rx="2" /><rect x="232" y="112" width="18" height="28" rx="2" /></g>
      <path d="M170 18v-8M230 18v-8" stroke="#5A3A24" strokeWidth="4" strokeLinecap="round" />
    </>
  ),
  buku: (
    <>
      <rect width="400" height="160" fill="#DCEBE3" />
      <circle cx="200" cy="80" r="46" fill="#fff" />
      <path d="M160 64c14-6 28-4 40 4v44c-12-8-26-10-40-4Z" fill="#05613F" /><path d="M240 64c-14-6-28-4-40 4v44c12-8 26-10 40-4Z" fill="#0A7A55" />
    </>
  )
};

export default function ArticleArt({ title = '', slug = '', className = '' }) {
  const key = pick(`${title} ${slug}`);
  return (
    <svg className={className} viewBox="0 0 400 160" preserveAspectRatio="xMidYMid slice" role="img" aria-label={`Ilustrasi tema ${title}`}>
      {SCENES[key]}
    </svg>
  );
}
