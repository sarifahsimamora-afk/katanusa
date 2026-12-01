import React from 'react';

/* Grafik garis sederhana (SVG, tanpa library). points: [{label, value}] */
export function LineChart({ points, height = 220 }) {
  const w = 520, h = height, pad = { l: 38, r: 14, t: 14, b: 28 };
  const max = Math.max(4, ...points.map((p) => p.value));
  const niceMax = Math.ceil(max / 4) * 4;
  const x = (i) => pad.l + (points.length === 1 ? (w - pad.l - pad.r) / 2 : (i * (w - pad.l - pad.r)) / (points.length - 1));
  const y = (v) => pad.t + (1 - v / niceMax) * (h - pad.t - pad.b);
  const path = points.map((p, i) => `${i ? 'L' : 'M'}${x(i).toFixed(1)} ${y(p.value).toFixed(1)}`).join(' ');
  const area = `${path} L${x(points.length - 1)} ${h - pad.b} L${x(0)} ${h - pad.b} Z`;
  const ticks = [0, 1, 2, 3, 4].map((t) => Math.round((niceMax / 4) * t));
  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-auto" role="img" aria-label="Grafik pertumbuhan kosakata">
      {ticks.map((t) => (
        <g key={t}>
          <line x1={pad.l} x2={w - pad.r} y1={y(t)} y2={y(t)} stroke="#E4EAE3" strokeDasharray="3 4" />
          <text x={pad.l - 8} y={y(t) + 4} textAnchor="end" fontSize="11" fill="#77877F">{t}</text>
        </g>
      ))}
      <path d={area} fill="#05613F" opacity=".08" />
      <path d={path} fill="none" stroke="#05613F" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      {points.map((p, i) => (
        <g key={i}>
          <circle cx={x(i)} cy={y(p.value)} r="4.5" fill="#fff" stroke="#D64545" strokeWidth="2.5" />
          <title>{`${p.label}: ${p.value} kosakata`}</title>
          <text x={x(i)} y={h - 8} textAnchor="middle" fontSize="11" fill="#52635B" style={{ textTransform: 'capitalize' }}>{p.label}</text>
        </g>
      ))}
    </svg>
  );
}

/* Donat: segments [{label, value, color}] */
export function DonutChart({ segments, size = 160, centerLabel }) {
  const total = segments.reduce((a, s) => a + s.value, 0);
  const r = 58, c = 2 * Math.PI * r;
  let offset = 0;
  return (
    <svg viewBox="0 0 160 160" width={size} height={size} role="img" aria-label="Status kosakata">
      <circle cx="80" cy="80" r={r} fill="none" stroke="#EFE9DB" strokeWidth="22" />
      {total > 0 && segments.map((s) => {
        const len = (s.value / total) * c;
        const el = (
          <circle key={s.label} cx="80" cy="80" r={r} fill="none" stroke={s.color} strokeWidth="22"
            strokeDasharray={`${len} ${c - len}`} strokeDashoffset={-offset} transform="rotate(-90 80 80)">
            <title>{`${s.label}: ${s.value}`}</title>
          </circle>
        );
        offset += len;
        return el;
      })}
      <text x="80" y="78" textAnchor="middle" fontSize="26" fontWeight="700" fill="#1B2D27">{total}</text>
      <text x="80" y="96" textAnchor="middle" fontSize="10" fill="#77877F">{centerLabel || 'kosakata'}</text>
    </svg>
  );
}

/* Batang horizontal sederhana */
export function BarList({ items, color = '#05613F' }) {
  const max = Math.max(1, ...items.map((i) => i.count));
  return (
    <ul className="space-y-2.5">
      {items.map((i) => (
        <li key={i.name}>
          <div className="flex justify-between text-xs mb-1"><span className="text-charcoal font-medium truncate pr-2">{i.name}</span><span className="text-charcoal-muted font-semibold">{i.count}</span></div>
          <div className="h-2 rounded-full bg-secondary/60 overflow-hidden"><div className="h-full rounded-full" style={{ width: `${(i.count / max) * 100}%`, background: color }} /></div>
        </li>
      ))}
    </ul>
  );
}
