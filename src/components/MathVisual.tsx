import React from 'react';
import { VisualDiagram } from '../types/game';

interface MathVisualProps {
  visual: VisualDiagram;
}

export const MathVisual: React.FC<MathVisualProps> = ({ visual }) => {
  if (visual.type === 'clock') {
    const hourAngle = ((visual.hour % 12) + visual.minute / 60) * 30 - 90;
    const minuteAngle = visual.minute * 6 - 90;
    const hourRad = (hourAngle * Math.PI) / 180;
    const minRad = (minuteAngle * Math.PI) / 180;

    return (
      <div className="flex justify-center my-4">
        <svg
          width="176"
          height="176"
          viewBox="0 0 180 180"
          className="bg-white rounded-full border-4 border-sky-300 shadow-sm"
          aria-label={`Đồng hồ chỉ ${visual.hour} giờ ${visual.minute} phút`}
        >
          <circle cx="90" cy="90" r="82" fill="#F8FAFC" stroke="#0EA5E9" strokeWidth="3" />
          {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((num) => {
            const angle = ((num * 30 - 90) * Math.PI) / 180;
            const x = 90 + Math.cos(angle) * 62;
            const y = 90 + Math.sin(angle) * 62;
            return (
              <text
                key={num}
                x={x}
                y={y}
                textAnchor="middle"
                dominantBaseline="central"
                className="fill-slate-800 font-bold text-[14px]"
                style={{ fontFamily: 'var(--font-display)' }}
              >
                {num}
              </text>
            );
          })}
          {/* Hour hand */}
          <line
            x1="90"
            y1="90"
            x2={90 + Math.cos(hourRad) * 38}
            y2={90 + Math.sin(hourRad) * 38}
            stroke="#0F172A"
            strokeWidth="6"
            strokeLinecap="round"
          />
          {/* Minute hand */}
          <line
            x1="90"
            y1="90"
            x2={90 + Math.cos(minRad) * 54}
            y2={90 + Math.sin(minRad) * 54}
            stroke="#0284C7"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="90" cy="90" r="5" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
        </svg>
      </div>
    );
  }

  if (visual.type === 'polyline') {
    const segs = visual.segments;
    const points =
      segs.length === 2
        ? [
            { x: 40, y: 95, label: 'A' },
            { x: 160, y: 35, label: 'B' },
            { x: 280, y: 95, label: 'C' },
          ]
        : [
            { x: 35, y: 95, label: 'A' },
            { x: 115, y: 35, label: 'B' },
            { x: 205, y: 95, label: 'C' },
            { x: 285, y: 40, label: 'D' },
          ];

    const polyStr = points.map((p) => `${p.x},${p.y}`).join(' ');

    return (
      <div className="flex justify-center my-4">
        <svg
          width="320"
          height="130"
          viewBox="0 0 320 130"
          className="bg-sky-50/60 rounded-2xl border border-sky-200 max-w-full"
          aria-label="Hình minh họa đường gấp khúc"
        >
          <polyline
            fill="none"
            stroke="#0284C7"
            strokeWidth="5"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={polyStr}
          />
          {segs.map((val, idx) => {
            const p1 = points[idx];
            const p2 = points[idx + 1];
            const mx = (p1.x + p2.x) / 2;
            const my = (p1.y + p2.y) / 2 - 12;
            return (
              <text
                key={idx}
                x={mx}
                y={my}
                textAnchor="middle"
                className="fill-rose-600 font-bold text-[14px]"
              >
                {val} {visual.unit}
              </text>
            );
          })}
          {points.map((p) => (
            <g key={p.label}>
              <circle cx={p.x} cy={p.y} r="6" fill="#F59E0B" stroke="#0F172A" strokeWidth="2" />
              <text x={p.x} y={p.y + 20} textAnchor="middle" className="fill-slate-800 font-bold text-[14px]">
                {p.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    );
  }

  if (visual.type === 'triangle') {
    const [a, b, c] = visual.sides;
    return (
      <div className="flex justify-center my-4">
        <svg
          width="280"
          height="155"
          viewBox="0 0 280 155"
          className="bg-teal-50/50 rounded-2xl border border-teal-200 max-w-full"
          aria-label="Hình tam giác minh họa"
        >
          <polygon
            points="140,24 55,126 225,126"
            fill="#CCFBF1"
            stroke="#0D9488"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <text x="82" y="72" textAnchor="middle" className="fill-slate-800 font-bold text-[14px]">
            {a} {visual.unit}
          </text>
          <text x="198" y="72" textAnchor="middle" className="fill-slate-800 font-bold text-[14px]">
            {b} {visual.unit}
          </text>
          <text x="140" y="146" textAnchor="middle" className="fill-slate-800 font-bold text-[14px]">
            {c} {visual.unit}
          </text>
        </svg>
      </div>
    );
  }

  if (visual.type === 'rectangle') {
    return (
      <div className="flex justify-center my-4">
        <svg
          width="280"
          height="150"
          viewBox="0 0 280 150"
          className="bg-sky-50/60 rounded-2xl border border-sky-200 max-w-full"
          aria-label="Hình chữ nhật minh họa"
        >
          <rect
            x="55"
            y="28"
            width="170"
            height="92"
            rx="4"
            fill="#E0F2FE"
            stroke="#0284C7"
            strokeWidth="4"
          />
          <text x="140" y="20" textAnchor="middle" className="fill-slate-800 font-bold text-[14px]">
            {visual.width} {visual.unit}
          </text>
          <text x="252" y="78" textAnchor="middle" className="fill-slate-800 font-bold text-[14px]">
            {visual.height} {visual.unit}
          </text>
        </svg>
      </div>
    );
  }

  if (visual.type === 'number-line') {
    const items = Array.from({ length: visual.count }, (_, idx) => visual.start + idx * visual.step);
    const width = 340;
    const startX = 34;
    const gap = (width - startX * 2) / (visual.count - 1);

    return (
      <div className="flex justify-center my-4">
        <svg
          width={width}
          height="92"
          viewBox={`0 0 ${width} 92`}
          className="bg-amber-50/50 rounded-2xl border border-amber-200 max-w-full"
          aria-label="Tia số minh họa"
        >
          <line x1="20" y1="42" x2={width - 16} y2="42" stroke="#334155" strokeWidth="3" />
          <polygon points={`${width - 10},42 ${width - 22},35 ${width - 22},49`} fill="#334155" />
          {items.map((num, idx) => {
            const cx = startX + idx * gap;
            const isTarget = idx === visual.highlightIndex;
            return (
              <g key={idx}>
                <line x1={cx} y1="33" x2={cx} y2="51" stroke="#334155" strokeWidth="3" />
                {isTarget ? (
                  <>
                    <rect x={cx - 17} y="56" width="34" height="26" rx="8" fill="#F59E0B" />
                    <text x={cx} y="73" textAnchor="middle" className="fill-slate-950 font-extrabold text-[15px]">
                      ?
                    </text>
                  </>
                ) : (
                  <text x={cx} y="74" textAnchor="middle" className="fill-slate-800 font-bold text-[15px]">
                    {num}
                  </text>
                )}
              </g>
            );
          })}
        </svg>
      </div>
    );
  }

  // blocks (tens and ones)
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 my-4 p-4 bg-sky-50/70 rounded-2xl border border-sky-200">
      <div className="flex items-end gap-1.5" aria-label={`${visual.tens} thanh chục`}>
        {Array.from({ length: visual.tens }).map((_, i) => (
          <div key={i} className="flex flex-col gap-0.5 bg-sky-500 p-0.5 rounded">
            {Array.from({ length: 5 }).map((__, j) => (
              <div key={j} className="w-3 h-2.5 bg-sky-100 rounded-[2px]" />
            ))}
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-1.5 max-w-[90px]" aria-label={`${visual.ones} khối đơn vị`}>
        {Array.from({ length: visual.ones }).map((_, i) => (
          <div key={i} className="w-4 h-4 bg-amber-400 border border-amber-600 rounded-sm" />
        ))}
      </div>
    </div>
  );
};
