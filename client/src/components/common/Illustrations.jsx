import React, { useId, useState } from 'react';

/* Siger Lampung (mahkota) — dipakai halus sebagai ornamen */
export function SigerIcon({ className = 'w-6 h-6', fill = 'currentColor' }) {
  return (
    <svg className={className} viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M50 10L58 28H42L50 10Z" fill={fill} />
      <path d="M50 20L63 36H37L50 20Z" fill={fill} opacity="0.9" />
      <path d="M28 26L37 42H19L28 26Z" fill={fill} opacity="0.85" />
      <path d="M72 26L81 42H63L72 26Z" fill={fill} opacity="0.85" />
      <path d="M14 38L24 52H10L14 38Z" fill={fill} opacity="0.75" />
      <path d="M86 38L96 52H82L86 38Z" fill={fill} opacity="0.75" />
      <path d="M8 56C22 52 36 50 50 50C64 50 78 52 92 56C94 60 90 68 82 70C68 65 50 64 50 64C50 64 32 65 18 70C10 68 6 60 8 56Z" fill={fill} />
      <path d="M18 68C30 71 40 72 50 72C60 72 70 71 82 68L80 78C68 81 50 82 50 82C50 82 32 81 20 78L18 68Z" fill={fill} opacity="0.8" />
      <circle cx="50" cy="30" r="2.5" fill="#E0A93A" />
      <circle cx="28" cy="38" r="2" fill="#E0A93A" />
      <circle cx="72" cy="38" r="2" fill="#E0A93A" />
      <circle cx="50" cy="58" r="3" fill="#F7FAF9" stroke="#E0A93A" strokeWidth="1.5" />
    </svg>
  );
}

export function CulturalDivider({ className = 'my-6' }) {
  return (
    <div className={`flex items-center justify-center gap-3 ${className}`} aria-hidden="true">
      <div className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-gold" />
      <SigerIcon className="w-4 h-4 text-gold flex-shrink-0" />
      <div className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-gold" />
    </div>
  );
}

/* Logo KataNusa: buku terbuka hijau + percikan emas di atasnya */
export function BookMark({ className = 'w-9 h-9' }) {
  return (
    <svg className={className} viewBox="0 0 48 48" fill="none" aria-hidden="true">
      <path d="M4 14c7-3 14-2 20 3v25c-6-5-13-6-20-3V14Z" fill="#05613F" />
      <path d="M44 14c-7-3-14-2-20 3v25c6-5 13-6 20-3V14Z" fill="#0A7A55" />
      <path d="M8 19c5-1.4 10-.6 14 2.4M8 25c5-1.4 10-.6 14 2.4M8 31c5-1.4 10-.6 14 2.4" stroke="#E3F1EC" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M26 21.4c4-3 9-3.8 14-2.4M26 27.4c4-3 9-3.8 14-2.4M26 33.4c4-3 9-3.8 14-2.4" stroke="#E3F1EC" strokeWidth="1.6" strokeLinecap="round" />
      <g stroke="#E0A93A" strokeWidth="2" strokeLinecap="round">
        <path d="M24 3v5M16 6l2.6 3.6M32 6l-2.6 3.6" />
      </g>
    </svg>
  );
}

/* stacked=true dipakai di halaman masuk: logo besar di tengah */
export function Logo({ light = false, subtitle = true, stacked = false, className = '' }) {
  if (stacked) {
    return (
      <span className={`inline-flex flex-col items-center text-center ${className}`}>
        <BookMark className="w-20 h-20" />
        <span className={`font-serif text-5xl font-bold tracking-tight mt-2 ${light ? 'text-white' : 'text-primary'}`}>KataNusa</span>
        {subtitle && <span className={`text-sm mt-1.5 ${light ? 'text-white/80' : 'text-charcoal'}`}>Kamus Digital Bahasa Daerah Indonesia</span>}
      </span>
    );
  }
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <BookMark className="w-10 h-10 flex-shrink-0" />
      <span className="leading-none text-left">
        <span className={`block font-serif text-[1.6rem] font-bold tracking-tight ${light ? 'text-white' : 'text-charcoal'}`}>KataNusa</span>
        {subtitle && (
          <span className={`block text-[10px] font-medium mt-1 ${light ? 'text-white/75' : 'text-charcoal-muted'}`}>
            {typeof subtitle === 'string' ? subtitle : 'Kamus Digital Bahasa Daerah Indonesia'}
          </span>
        )}
      </span>
    </span>
  );
}

/* Dulu: ornamen sulur di sudut halaman. Dikosongkan; dipertahankan agar impor lama tetap bekerja. */
export function OrnamentCorner() {
  return null;
}

/* Pita tumpal (segitiga berderet) khas tenun */
export function TumpalBand({ className = '', color = '#E0A93A', opacity = 0.5, hole = '#FBFAF4' }) {
  const pid = `tumpal-${useId().replace(/:/g, '')}`;
  return (
    <svg className={`w-full ${className}`} height="18" aria-hidden="true" preserveAspectRatio="none">
      <defs>
        <pattern id={pid} width="28" height="18" patternUnits="userSpaceOnUse">
          <path d="M0 18L14 2L28 18Z" fill={color} opacity={opacity} />
          <path d="M8 18L14 9L20 18Z" fill={hole} />
        </pattern>
      </defs>
      <rect width="100%" height="18" fill={`url(#${pid})`} />
    </svg>
  );
}

/* ---------------------------------------------------------------
   ArtImage: memakai berkas /art/<nama>.png bila ada (ilustrasi asli),
   dan jatuh ke ilustrasi SVG bawaan bila berkasnya belum dipasang.
   --------------------------------------------------------------- */
export function ArtImage({ name, alt = '', className = '', exts = ['png'], children }) {
  const [ok, setOk] = useState(false);
  const [i, setI] = useState(0);
  const failed = i >= exts.length;
  return (
    <>
      {!ok && children}
      {!failed && (
        <img
          key={exts[i]}
          src={`/art/${name}.${exts[i]}`}
          alt={ok ? alt : ''}
          hidden={!ok}
          onLoad={() => setOk(true)}
          onError={() => setI((n) => n + 1)}
          className={className}
        />
      )}
    </>
  );
}

/* Gelombang bukit hijau di dasar hero beranda */
export function HillsWave({ className = '' }) {
  const leaf = 'M0 0C14-10 30-12 44-6C34 6 16 8 0 0Z';
  return (
    <svg className={`w-full ${className}`} viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 70C180 20 360 20 560 58C760 96 980 40 1180 30C1300 24 1380 40 1440 56V120H0Z" fill="#9DC4B0" opacity=".55" />
      <path d="M0 92C200 50 420 60 640 86C860 110 1080 70 1260 62C1350 58 1410 70 1440 78V120H0Z" fill="#2F7458" />
      <path d="M0 104C240 84 480 96 720 108C960 120 1200 96 1440 100V120H0Z" fill="#175C43" />
      <g fill="#3E8A68" opacity=".9">
        <path d={leaf} transform="translate(20 96) rotate(-20)" /><path d={leaf} transform="translate(40 104) rotate(-60) scale(.9)" />
        <path d={leaf} transform="translate(1400 94) rotate(200) scale(1.1)" /><path d={leaf} transform="translate(1380 106) rotate(240)" />
      </g>
    </svg>
  );
}

/* ---------- Ilustrasi bawaan (pengganti sementara ilustrasi asli) ---------- */

const Tree = ({ x, y, s = 1, c1 = '#4F9168', c2 = '#2F7458' }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M-5 0C-4-30-8-60-4-90H6C4-60 8-30 5 0Z" fill="#7A5236" />
    <g className="tree-sway" style={{ animationDelay: `${-((x % 5) * 0.8)}s` }}>
      <ellipse cx="0" cy="-110" rx="46" ry="38" fill={c2} />
      <ellipse cx="-26" cy="-92" rx="30" ry="24" fill={c1} />
      <ellipse cx="28" cy="-96" rx="32" ry="26" fill={c1} />
      <ellipse cx="2" cy="-126" rx="30" ry="22" fill={c1} />
    </g>
  </g>
);

/* Beranda: gunung, awan, pohon, dan rumah adat */
export function HeroScene({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 700 500" fill="none" role="img" aria-label="Ilustrasi rumah adat di kaki gunung">
      <path d="M120 400L330 120C345 98 365 98 378 118L560 330L700 250V420H120Z" fill="#B7D5C3" />
      <path d="M300 400L470 190C485 170 505 172 518 192L700 380V420H300Z" fill="#8DBBA3" />
      <path d="M0 420L180 260C195 248 210 250 225 262L420 420Z" fill="#CFE3D6" />
      <g fill="#fff" opacity=".9">
        <g className="cloud-drift"><ellipse cx="190" cy="120" rx="52" ry="16" /><ellipse cx="225" cy="106" rx="34" ry="16" /></g>
        <g className="cloud-drift-slow"><ellipse cx="560" cy="70" rx="46" ry="14" /><ellipse cx="590" cy="58" rx="28" ry="13" /></g>
      </g>
      <Tree x="120" y="420" s="1.15" />
      <Tree x="660" y="430" s="1.3" c1="#5BA073" c2="#2F7458" />
      <Tree x="45" y="450" s=".6" />
      <HouseIllustration x="60" y="90" width="580" height="446" />
    </svg>
  );
}

/* Banner kamus: motif tenun/wayang samar berwarna mint */
export function BatikMotif({ className = '' }) {
  const kite = (x, y, s) => (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="none" stroke="#8FBFA9" strokeWidth="2">
      <path d="M0-120C40-70 70-20 70 40C70 90 40 130 0 150C-40 130-70 90-70 40C-70-20-40-70 0-120Z" fill="#CFE5D9" fillOpacity=".55" />
      <path d="M0-80C24-44 44-10 44 32C44 66 24 92 0 108C-24 92-44 66-44 32C-44-10-24-44 0-80Z" />
      <path d="M0-40C12-20 22 0 22 22C22 40 12 54 0 62C-12 54-22 40-22 22C-22 0-12-20 0-40Z" />
      <circle cx="0" cy="22" r="6" fill="#8FBFA9" fillOpacity=".5" />
    </g>
  );
  return (
    <svg className={className} viewBox="0 0 520 260" fill="none" aria-hidden="true">
      {kite(330, 120, 1)}{kite(450, 150, .85)}
      <path d="M250 30C300 50 350 40 400 60" stroke="#9CC6B2" strokeWidth="3" strokeLinecap="round" opacity=".6" />
    </svg>
  );
}

/* Banner kuis: bohlam menyala di atas tumpukan buku */
export function LampBooks({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 320 300" fill="none" role="img" aria-label="Ilustrasi bohlam di atas tumpukan buku">
      <circle cx="170" cy="100" r="86" fill="#FFE9A3" opacity=".45" />
      <g stroke="#F2C230" strokeWidth="5" strokeLinecap="round">
        <path d="M170 4v22M104 26l14 16M236 26l-14 16M70 90h22M248 90h22" />
      </g>
      <path d="M170 38c-32 0-54 24-54 54 0 20 10 34 22 46 6 6 8 12 8 20h48c0-8 2-14 8-20 12-12 22-26 22-46 0-30-22-54-54-54Z" fill="#FFD84D" />
      <path d="M150 92c6 8 14 8 20 0 6 8 14 8 20 0" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".85" />
      <rect x="148" y="158" width="44" height="12" rx="5" fill="#6B7C84" />
      <rect x="154" y="170" width="32" height="10" rx="5" fill="#55656D" />
      <rect x="70" y="218" width="190" height="34" rx="6" fill="#B9B64A" />
      <rect x="78" y="226" width="174" height="12" rx="3" fill="#F3EFD8" />
      <rect x="56" y="196" width="190" height="30" rx="6" fill="#6E8B3D" />
      <rect x="64" y="204" width="174" height="10" rx="3" fill="#EEF0D4" />
      <rect x="86" y="252" width="190" height="30" rx="6" fill="#2F6E9E" />
    </svg>
  );
}

/* Banner favorit: buku terbuka, sampul hijau, dan hati merah */
export function HeartBook({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 340 260" fill="none" role="img" aria-label="Ilustrasi buku terbuka dengan hati">
      <path d="M30 120L170 70L172 190L40 236Z" fill="#F6E9D2" />
      <path d="M172 70L310 112L296 226L172 190Z" fill="#FBF1DE" />
      <path d="M52 134L160 96M54 152L160 114M56 170L160 132" stroke="#E4D2B0" strokeWidth="3" strokeLinecap="round" />
      <rect x="150" y="70" width="104" height="132" rx="10" transform="rotate(8 150 70)" fill="#2F7D4F" />
      <rect x="160" y="82" width="86" height="108" rx="6" transform="rotate(8 160 82)" fill="none" stroke="#6FB487" strokeWidth="3" />
      <path d="M204 110l12 24-8 24-20-14Z" fill="#E8B73F" />
      <path d="M96 40c-14-16-40-4-30 18 6 14 30 30 30 30s24-16 30-30c10-22-16-34-30-18Z" fill="#D94646" />
      <path d="M80 44c6-4 14-2 16 4" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".6" />
    </svg>
  );
}

/* Panel kiri halaman masuk: lembah hijau berkabut */
export function LoginLandscape({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 600 700" preserveAspectRatio="xMidYMax slice" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="loginSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#A9D3BF" /><stop offset=".55" stopColor="#E4EFDF" /><stop offset="1" stopColor="#F7F1DC" />
        </linearGradient>
      </defs>
      <rect width="600" height="700" fill="url(#loginSky)" />
      <g fill="#fff" opacity=".85"><ellipse cx="80" cy="190" rx="60" ry="16" /><ellipse cx="520" cy="260" rx="70" ry="16" /></g>
      <path d="M0 470C100 410 200 430 300 450C400 430 500 400 600 440V700H0Z" fill="#B5D6C2" />
      <path d="M0 520C120 470 240 500 330 520C440 500 520 480 600 510V700H0Z" fill="#8DBFA3" />
      <g fill="#7FB394" opacity=".8"><path d="M430 380h22v110h-22z" /><ellipse cx="441" cy="372" rx="24" ry="40" /></g>
      <Tree x="80" y="560" s="1.1" c1="#6FAE86" c2="#3F8460" />
      <Tree x="260" y="590" s=".8" c1="#7DB894" c2="#4A8F69" />
      <Tree x="520" y="580" s="1" c1="#5FA37A" c2="#357B58" />
      <path d="M0 600C140 570 260 610 360 600C460 590 540 610 600 600V700H0Z" fill="#2F7458" />
      <path d="M0 650C160 620 300 660 420 646C500 636 560 650 600 646V700H0Z" fill="#175C43" />
      <g><rect x="250" y="548" width="90" height="8" rx="2" fill="#5A4030" /><path d="M244 548l50-26 50 26Z" fill="#7A5236" /><path d="M262 556v26M326 556v26" stroke="#5A4030" strokeWidth="4" /></g>
    </svg>
  );
}

/* Ilustrasi rumah panggung adat (stilasi dekoratif, bukan rekonstruksi arsitektural) */
export function HouseIllustration({ className = '', ...rest }) {
  const posts = [140, 190, 240, 290, 340, 385];
  const planks = Array.from({ length: 13 }, (_, i) => 130 + i * 21.5);
  const tumpal = Array.from({ length: 14 }, (_, i) => 84 + i * 24);
  return (
    <svg className={className} viewBox="0 0 520 400" fill="none" role="img" aria-label="Ilustrasi rumah adat panggung dengan atap bertingkat" {...rest}>
      <defs>
        <radialGradient id="hillFade" cx="50%" cy="62%" r="62%">
          <stop offset="55%" stopColor="#fff" stopOpacity="1" />
          <stop offset="100%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id="hillMask"><rect width="520" height="400" fill="url(#hillFade)" /></mask>
      </defs>
      {/* langit & perbukitan (tepi memudar) */}
      <circle cx="430" cy="70" r="46" fill="#E0A93A" opacity=".16" />
      <g mask="url(#hillMask)">
        <path d="M0 320Q110 225 230 292T520 262V400H0Z" fill="#DCEBE4" opacity=".85" />
        <path d="M0 340Q120 280 250 322T520 300V400H0Z" fill="#E3F1EC" />
        <ellipse cx="262" cy="346" rx="240" ry="20" fill="#C9D8C4" opacity=".8" />
      </g>

      {/* pohon kiri */}
      <g transform="translate(58 300)">
        <path d="M0 0C-2-40 4-80 2-120" stroke="#6B4423" strokeWidth="7" strokeLinecap="round" />
        {[-70, -35, 0, 35, 70].map((r, i) => (
          <path key={i} d="M2-120C30-150 62-142 78-118C52-130 28-128 2-120Z" fill={i % 2 ? '#2D5A46' : '#3B6B50'} transform={`rotate(${r} 2 -120)`} />
        ))}
      </g>
      {/* semak kanan */}
      <g transform="translate(470 330)">
        {[-50, -20, 10, 40].map((r, i) => (
          <path key={i} d="M0 0C6-40 22-62 40-70C34-40 22-18 0 0Z" fill={i % 2 ? '#2D5A46' : '#4C7E62'} transform={`rotate(${r})`} />
        ))}
      </g>

      {/* tiang & tangga */}
      {posts.map((x) => <rect key={x} x={x} y="262" width="11" height="74" rx="2" fill="#6B4423" />)}
      <path d="M128 262L84 338H98L140 262Z" fill="#7A4D2A" />
      {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M${123 - i * 9} ${272 + i * 14}h26`} stroke="#5A361B" strokeWidth="3" strokeLinecap="round" />)}

      {/* lantai & dinding */}
      <rect x="108" y="254" width="306" height="13" rx="3" fill="#7A4D2A" />
      <rect x="122" y="186" width="278" height="70" fill="#B98350" />
      {planks.map((x) => <line key={x} x1={x} y1="188" x2={x} y2="254" stroke="#A06F3E" strokeWidth="1.5" />)}
      <rect x="241" y="200" width="40" height="56" rx="3" fill="#4F2F17" />
      <path d="M241 206a20 20 0 0 1 40 0" fill="#4F2F17" />
      {[150, 340].map((x) => (
        <g key={x}>
          <rect x={x} y="204" width="36" height="30" rx="2" fill="#F3E3C0" stroke="#7A4D2A" strokeWidth="3" />
          <path d={`M${x + 18} 204v30M${x} 219h36`} stroke="#7A4D2A" strokeWidth="2" />
        </g>
      ))}
      <rect x="110" y="180" width="302" height="9" rx="2" fill="#7A4D2A" />

      {/* atap bawah */}
      <path d="M62 184L128 124H394L460 184Z" fill="#D58A4A" stroke="#985322" strokeWidth="3" strokeLinejoin="round" />
      {[140, 156, 172].map((y, i) => <path key={y} d={`M${100 - i * 8} ${y}H${424 + i * 8}`} stroke="#A9603C" strokeWidth="2" opacity=".7" />)}
      {tumpal.map((x) => <path key={x} d={`M${x} 184l9-14l9 14Z`} fill="#E0A93A" />)}

      {/* atap atas */}
      <path d="M112 124L170 72H352L410 124Z" fill="#B5683F" stroke="#985322" strokeWidth="3" strokeLinejoin="round" />
      <path d="M150 104H372M132 114H390" stroke="#9A5733" strokeWidth="2" opacity=".7" />
      <rect x="164" y="66" width="194" height="9" rx="4.5" fill="#985322" />
      {/* puncak ornamen */}
      <g stroke="#E0A93A" strokeWidth="4.5" strokeLinecap="round" fill="none">
        <path d="M168 68L154 40M168 68L182 42" />
        <path d="M354 68L340 42M354 68L368 40" />
      </g>
      <path d="M261 80l14 22h-28Z" fill="#E0A93A" />
      <circle cx="261" cy="92" r="3.5" fill="#985322" />
    </svg>
  );
}
