import React from 'react';
import { DiagramSpec } from '../types/assessment';

interface MathDiagramProps {
  spec: DiagramSpec;
}

function mapCoord(
  x: number,
  y: number,
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
  padLeft: number,
  padTop: number,
  plotW: number,
  plotH: number,
): [number, number] {
  const sx = padLeft + ((x - xMin) / (xMax - xMin)) * plotW;
  const sy = padTop + ((yMax - y) / (yMax - yMin)) * plotH;
  return [sx, sy];
}

function clipLineToBox(
  p1: [number, number],
  p2: [number, number],
  xMin: number,
  xMax: number,
  yMin: number,
  yMax: number,
): [[number, number], [number, number]] {
  const dx = p2[0] - p1[0];
  const dy = p2[1] - p1[1];
  if (Math.abs(dx) < 1e-9) {
    return [
      [p1[0], yMin],
      [p1[0], yMax],
    ];
  }
  const m = dy / dx;
  const b = p1[1] - m * p1[0];
  const candidates: Array<[number, number]> = [];

  const yAtXMin = m * xMin + b;
  if (yAtXMin >= yMin - 1e-6 && yAtXMin <= yMax + 1e-6) candidates.push([xMin, yAtXMin]);
  const yAtXMax = m * xMax + b;
  if (yAtXMax >= yMin - 1e-6 && yAtXMax <= yMax + 1e-6) candidates.push([xMax, yAtXMax]);

  if (Math.abs(m) > 1e-9) {
    const xAtYMin = (yMin - b) / m;
    if (xAtYMin > xMin + 1e-6 && xAtYMin < xMax - 1e-6) candidates.push([xAtYMin, yMin]);
    const xAtYMax = (yMax - b) / m;
    if (xAtYMax > xMin + 1e-6 && xAtYMax < xMax - 1e-6) candidates.push([xAtYMax, yMax]);
  }

  if (candidates.length >= 2) {
    return [candidates[0], candidates[1]];
  }
  return [p1, p2];
}

export const MathDiagram: React.FC<MathDiagramProps> = ({ spec }) => {
  if (spec.kind === 'transaction-cards') {
    return (
      <figure className="my-4 rounded-xl border border-slate-200 bg-slate-50/70 p-4">
        <figcaption className="text-xs font-semibold tracking-wide text-slate-600 mb-3">
          {spec.title}
        </figcaption>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {spec.cards.map((card, i) => (
            <div
              key={i}
              className="rounded-lg border border-slate-200 bg-white p-3.5 flex flex-col justify-between"
            >
              <div>
                <div className="text-sm font-semibold text-[#0F2933] mb-2">{card.heading}</div>
                <ul className="space-y-1 text-sm text-slate-700">
                  {card.items.map((item, j) => (
                    <li key={j} className="flex justify-between items-center">
                      <span>{item.label}</span>
                      <span className="font-mono-tabular font-semibold text-teal-800">
                        {item.qty} unit
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="mt-3 pt-2 border-t border-slate-100 flex justify-between items-center text-sm">
                <span className="text-slate-500">Total</span>
                <span className="font-mono-tabular font-bold text-[#0F2933]">{card.totalLabel}</span>
              </div>
            </div>
          ))}
        </div>
      </figure>
    );
  }

  return (
    <figure className="my-4 rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
      <figcaption className="text-xs font-semibold tracking-wide text-slate-600 mb-2">
        {spec.title}
      </figcaption>
      <div className="w-full flex justify-center">
        {renderSvgDiagram(spec)}
      </div>
    </figure>
  );
};

function renderSvgDiagram(spec: DiagramSpec): React.ReactNode {
  if (spec.kind === 'cartesian-lines' || spec.kind === 'cartesian-transform') {
    const W = 460;
    const H = 310;
    const padL = 36;
    const padR = 24;
    const padT = 22;
    const padB = 30;
    const plotW = W - padL - padR;
    const plotH = H - padT - padB;
    const { xMin, xMax, yMin, yMax } = spec;

    const toPt = (x: number, y: number) =>
      mapCoord(x, y, xMin, xMax, yMin, yMax, padL, padT, plotW, plotH);

    const xTicks: number[] = [];
    const xStep = xMax - xMin > 12 ? 2 : 1;
    for (let x = Math.ceil(xMin); x <= Math.floor(xMax); x += 1) {
      if (x % xStep === 0) xTicks.push(x);
    }

    const yTicks: number[] = [];
    const yStep = yMax - yMin > 12 ? 2 : 1;
    for (let y = Math.ceil(yMin); y <= Math.floor(yMax); y += 1) {
      if (y % yStep === 0) yTicks.push(y);
    }

    const [originX, originY] = toPt(0, 0);
    const axisXInView = originY >= padT && originY <= padT + plotH;
    const axisYInView = originX >= padL && originX <= padL + plotW;

    return (
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="w-full max-w-[480px] h-auto select-none"
        role="img"
        aria-label={spec.title}
      >
        <defs>
          <marker
            id="arrow-teal"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0F766E" />
          </marker>
          <marker
            id="arrow-blue"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284C7" />
          </marker>
        </defs>

        {/* Grid lines */}
        {Array.from({ length: Math.floor(xMax) - Math.ceil(xMin) + 1 }, (_, i) => Math.ceil(xMin) + i).map(
          (gx) => {
            const [px] = toPt(gx, 0);
            return (
              <line
                key={`gx-${gx}`}
                x1={px}
                y1={padT}
                x2={px}
                y2={padT + plotH}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
            );
          },
        )}
        {Array.from({ length: Math.floor(yMax) - Math.ceil(yMin) + 1 }, (_, i) => Math.ceil(yMin) + i).map(
          (gy) => {
            const [, py] = toPt(0, gy);
            return (
              <line
                key={`gy-${gy}`}
                x1={padL}
                y1={py}
                x2={padL + plotW}
                y2={py}
                stroke="#E2E8F0"
                strokeWidth="1"
              />
            );
          },
        )}

        {/* Axes */}
        {axisXInView && (
          <line
            x1={padL}
            y1={originY}
            x2={padL + plotW}
            y2={originY}
            stroke="#334155"
            strokeWidth="1.6"
          />
        )}
        {axisYInView && (
          <line
            x1={originX}
            y1={padT}
            x2={originX}
            y2={padT + plotH}
            stroke="#334155"
            strokeWidth="1.6"
          />
        )}

        {/* Axis labels */}
        {axisXInView && (
          <text
            x={padL + plotW + 6}
            y={originY + 4}
            fontSize="11"
            fontWeight="700"
            fill="#0F2933"
          >
            X
          </text>
        )}
        {axisYInView && (
          <text
            x={originX - 4}
            y={padT - 7}
            fontSize="11"
            fontWeight="700"
            fill="#0F2933"
          >
            Y
          </text>
        )}

        {/* Tick labels */}
        {xTicks.map((tx) => {
          if (tx === 0) return null;
          const [px] = toPt(tx, 0);
          const labelY = axisXInView ? Math.min(originY + 13, padT + plotH + 14) : padT + plotH + 14;
          return (
            <text
              key={`tx-${tx}`}
              x={px}
              y={labelY}
              fontSize="9.5"
              textAnchor="middle"
              fill="#64748B"
              fontFamily="IBM Plex Mono, monospace"
            >
              {tx}
            </text>
          );
        })}
        {yTicks.map((ty) => {
          if (ty === 0) return null;
          const [, py] = toPt(0, ty);
          const labelX = axisYInView ? Math.max(originX - 7, padL - 6) : padL - 6;
          return (
            <text
              key={`ty-${ty}`}
              x={labelX}
              y={py + 3}
              fontSize="9.5"
              textAnchor="end"
              fill="#64748B"
              fontFamily="IBM Plex Mono, monospace"
            >
              {ty}
            </text>
          );
        })}

        {/* Lines for cartesian-lines */}
        {spec.kind === 'cartesian-lines' &&
          spec.lines.map((ln, idx) => {
            const [c1, c2] = clipLineToBox(ln.p1, ln.p2, xMin, xMax, yMin, yMax);
            const [x1, y1] = toPt(c1[0], c1[1]);
            const [x2, y2] = toPt(c2[0], c2[1]);
            const candidateTs = [0.2, 0.32, 0.68, 0.82];
            const plottedPts = (spec.points || []).map((pt) => toPt(pt.x, pt.y));
            let bestX = (x1 + x2) / 2;
            let bestY = (y1 + y2) / 2;
            let bestScore = -1;
            for (const t of candidateTs) {
              const cx = x1 + t * (x2 - x1);
              const cy = y1 + t * (y2 - y1);
              const minDist =
                plottedPts.length > 0
                  ? Math.min(...plottedPts.map(([px, py]) => Math.hypot(cx - px, cy - py)))
                  : 999;
              if (minDist > bestScore) {
                bestScore = minDist;
                bestX = cx;
                bestY = cy;
              }
            }
            return (
              <g key={`ln-${idx}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={ln.color}
                  strokeWidth="2.4"
                  strokeDasharray={ln.dashed ? '6 4' : undefined}
                />
                <rect
                  x={bestX - 11}
                  y={bestY - 19}
                  width="22"
                  height="16"
                  rx="4"
                  fill="#FFFFFF"
                  stroke={ln.color}
                  strokeWidth="1"
                />
                <text
                  x={bestX}
                  y={bestY - 8}
                  fontSize="10"
                  fontWeight="700"
                  textAnchor="middle"
                  fill={ln.color}
                >
                  {ln.label}
                </text>
              </g>
            );
          })}

        {/* Guides */}
        {spec.kind === 'cartesian-lines' &&
          spec.guides?.map((g, idx) => {
            const [x1, y1] = toPt(g.x1, g.y1);
            const [x2, y2] = toPt(g.x2, g.y2);
            return (
              <g key={`guide-${idx}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#DC2626"
                  strokeWidth="1.6"
                  strokeDasharray="4 3"
                />
                {g.label && (
                  <text
                    x={x1 + 5}
                    y={(y1 + y2) / 2}
                    fontSize="10"
                    fontWeight="600"
                    fill="#DC2626"
                  >
                    {g.label}
                  </text>
                )}
              </g>
            );
          })}

        {/* Mirror lines for cartesian-transform */}
        {spec.kind === 'cartesian-transform' &&
          spec.mirrorLines?.map((ml, idx) => {
            const [c1, c2] = clipLineToBox(ml.p1, ml.p2, xMin, xMax, yMin, yMax);
            const [x1, y1] = toPt(c1[0], c1[1]);
            const [x2, y2] = toPt(c2[0], c2[1]);
            return (
              <g key={`ml-${idx}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#DC2626"
                  strokeWidth="2"
                  strokeDasharray="6 4"
                />
                <text
                  x={x2 - 4}
                  y={Math.max(padT + 14, y2 + 14)}
                  fontSize="10.5"
                  fontWeight="700"
                  textAnchor="end"
                  fill="#DC2626"
                >
                  {ml.label}
                </text>
              </g>
            );
          })}

        {/* Polygons */}
        {spec.kind === 'cartesian-transform' &&
          spec.polygons?.map((poly, idx) => {
            const pts = poly.vertices.map((v) => toPt(v.x, v.y));
            const pointsAttr = pts.map(([px, py]) => `${px},${py}`).join(' ');
            return (
              <g key={`poly-${idx}`}>
                <polygon
                  points={pointsAttr}
                  fill={poly.color}
                  fillOpacity="0.14"
                  stroke={poly.color}
                  strokeWidth="2.2"
                  strokeDasharray={poly.dashed ? '5 3' : undefined}
                />
                {poly.vertices.map((v, vi) => {
                  const [vx, vy] = pts[vi];
                  return (
                    <g key={`v-${vi}`}>
                      <circle cx={vx} cy={vy} r="3.5" fill={poly.color} />
                      <text
                        x={vx + 6}
                        y={vy - 5}
                        fontSize="10.5"
                        fontWeight="700"
                        fill="#0F2933"
                      >
                        {v.name}({v.x},{v.y})
                      </text>
                    </g>
                  );
                })}
              </g>
            );
          })}

        {/* Vectors */}
        {spec.kind === 'cartesian-transform' &&
          spec.vectors?.map((vec, idx) => {
            const [x1, y1] = toPt(vec.from[0], vec.from[1]);
            const [x2, y2] = toPt(vec.to[0], vec.to[1]);
            const color = vec.color || '#0F766E';
            const markerId = color === '#0284C7' ? 'url(#arrow-blue)' : 'url(#arrow-teal)';
            return (
              <g key={`vec-${idx}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke={color}
                  strokeWidth="2.2"
                  markerEnd={markerId}
                />
                {vec.label && (
                  <text
                    x={(x1 + x2) / 2 + 6}
                    y={(y1 + y2) / 2 - 6}
                    fontSize="10"
                    fontWeight="600"
                    fill={color}
                  >
                    {vec.label}
                  </text>
                )}
              </g>
            );
          })}

        {/* Points */}
        {spec.points?.map((pt, idx) => {
          const [px, py] = toPt(pt.x, pt.y);
          const color = pt.color || '#0F766E';
          const dx = 'dx' in pt && typeof pt.dx === 'number' ? pt.dx : 7;
          const dy = 'dy' in pt && typeof pt.dy === 'number' ? pt.dy : -6;
          return (
            <g key={`pt-${idx}`}>
              <circle cx={px} cy={py} r="4.5" fill={color} stroke="#FFFFFF" strokeWidth="1.5" />
              <text
                x={px + dx}
                y={py + dy}
                fontSize="10.5"
                fontWeight="700"
                fill="#0F2933"
              >
                {pt.label}
                {pt.showCoords ? `(${pt.x}, ${pt.y})` : ''}
              </text>
            </g>
          );
        })}

        {/* Compass rose if requested */}
        {spec.kind === 'cartesian-transform' && spec.compassMode && (
          <g transform={`translate(${W - 44}, 42)`}>
            <circle cx="0" cy="0" r="20" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1" />
            <line x1="0" y1="-13" x2="0" y2="13" stroke="#0F766E" strokeWidth="1.5" />
            <line x1="-13" y1="0" x2="13" y2="0" stroke="#0F766E" strokeWidth="1.5" />
            <text x="0" y="-14" fontSize="8" fontWeight="700" textAnchor="middle" fill="#0F2933">
              U
            </text>
            <text x="0" y="19" fontSize="8" fontWeight="700" textAnchor="middle" fill="#0F2933">
              S
            </text>
            <text x="15" y="3" fontSize="8" fontWeight="700" textAnchor="start" fill="#0F2933">
              T
            </text>
            <text x="-15" y="3" fontSize="8" fontWeight="700" textAnchor="end" fill="#0F2933">
              B
            </text>
          </g>
        )}
      </svg>
    );
  }

  if (spec.kind === 'reflection-audit') {
    return (
      <svg viewBox="0 0 460 280" className="w-full max-w-[480px] h-auto" role="img" aria-label={spec.title}>
        {/* Panel I: Valid Vertical Reflection */}
        <g transform="translate(10, 10)">
          <rect width="210" height="122" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="10" y="18" fontSize="11" fontWeight="700" fill="#0F2933">Gambar I</text>
          <line x1="105" y1="22" x2="105" y2="112" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="5 3" />
          {/* Left L pointing right */}
          <path d="M 55 40 L 70 40 L 70 82 L 90 82 L 90 96 L 55 96 Z" fill="#0F766E" fillOpacity="0.22" stroke="#0F766E" strokeWidth="2" />
          {/* Right L pointing left (true mirror) */}
          <path d="M 155 40 L 140 40 L 140 82 L 120 82 L 120 96 L 155 96 Z" fill="#0284C7" fillOpacity="0.22" stroke="#0284C7" strokeWidth="2" />
        </g>

        {/* Panel II: Valid Horizontal Reflection */}
        <g transform="translate(240, 10)">
          <rect width="210" height="122" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="10" y="18" fontSize="11" fontWeight="700" fill="#0F2933">Gambar II</text>
          <line x1="25" y1="68" x2="195" y2="68" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="5 3" />
          {/* Top right triangle */}
          <polygon points="75,54 145,54 145,28" fill="#0F766E" fillOpacity="0.22" stroke="#0F766E" strokeWidth="2" />
          {/* Bottom mirrored triangle */}
          <polygon points="75,82 145,82 145,108" fill="#0284C7" fillOpacity="0.22" stroke="#0284C7" strokeWidth="2" />
        </g>

        {/* Panel III: NOT reflection (translated L, same orientation!) */}
        <g transform="translate(10, 146)">
          <rect width="210" height="122" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="10" y="18" fontSize="11" fontWeight="700" fill="#0F2933">Gambar III</text>
          <line x1="105" y1="22" x2="105" y2="112" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="5 3" />
          {/* Left L pointing right */}
          <path d="M 48 40 L 63 40 L 63 82 L 83 82 L 83 96 L 48 96 Z" fill="#0F766E" fillOpacity="0.22" stroke="#0F766E" strokeWidth="2" />
          {/* Right L ALSO pointing right (shifted, NOT mirrored!) */}
          <path d="M 127 40 L 142 40 L 142 82 L 162 82 L 162 96 L 127 96 Z" fill="#0284C7" fillOpacity="0.22" stroke="#0284C7" strokeWidth="2" />
        </g>

        {/* Panel IV: Valid Diagonal Reflection */}
        <g transform="translate(240, 146)">
          <rect width="210" height="122" rx="8" fill="#F8FAFC" stroke="#CBD5E1" />
          <text x="10" y="18" fontSize="11" fontWeight="700" fill="#0F2933">Gambar IV</text>
          {/* Mirror line y = -x in panel coords: through (105,66) slope -1 -> (65,106) to (155,16) */}
          <line x1="65" y1="106" x2="155" y2="16" stroke="#DC2626" strokeWidth="1.8" strokeDasharray="5 3" />
          {/* Triangle above-left of line */}
          <polygon points="75,38 100,32 82,62" fill="#0F766E" fillOpacity="0.22" stroke="#0F766E" strokeWidth="2" />
          {/* Exact reflection across x + y = 171: (x,y)->(171-y, 171-x) */}
          <polygon points="133,96 139,71 109,89" fill="#0284C7" fillOpacity="0.22" stroke="#0284C7" strokeWidth="2" />
        </g>
      </svg>
    );
  }

  if (spec.kind === 'cube-net') {
    const size = 58;
    const padX = 50;
    const padY = 24;
    return (
      <svg viewBox="0 0 340 225" className="w-full max-w-[360px] h-auto" role="img" aria-label={spec.title}>
        {spec.cells.map((cell) => {
          const x = padX + cell.col * size;
          const y = padY + cell.row * size;
          const isBase = cell.label === 'M';
          return (
            <g key={cell.label}>
              <rect
                x={x}
                y={y}
                width={size}
                height={size}
                fill={isBase ? '#CCFBF1' : '#F8FAFC'}
                stroke="#0F766E"
                strokeWidth="2"
              />
              <text
                x={x + size / 2}
                y={y + size / 2 + 6}
                textAnchor="middle"
                fontSize="18"
                fontWeight="700"
                fill="#0F2933"
              >
                {cell.label}
              </text>
              {isBase && (
                <text
                  x={x + size / 2}
                  y={y + size - 7}
                  textAnchor="middle"
                  fontSize="9"
                  fontWeight="600"
                  fill="#0F766E"
                >
                  Alas
                </text>
              )}
            </g>
          );
        })}
      </svg>
    );
  }

  if (spec.kind === 'cube-diagonal') {
    // Vertices: A(90,210), B(210,210), C(265,165), D(145,165), E(90,90), F(210,90), G(265,45), H(145,45)
    return (
      <svg viewBox="0 0 360 250" className="w-full max-w-[360px] h-auto" role="img" aria-label={spec.title}>
        {/* Diagonal plane ABGH */}
        <polygon
          points="90,210 210,210 265,45 145,45"
          fill="#0D9488"
          fillOpacity="0.22"
          stroke="#0F766E"
          strokeWidth="2"
        />
        {/* Hidden edges */}
        <line x1="90" y1="210" x2="145" y2="165" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
        <line x1="145" y1="165" x2="265" y2="165" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
        <line x1="145" y1="165" x2="145" y2="45" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
        {/* Visible edges */}
        <polygon points="90,90 210,90 210,210 90,210" fill="none" stroke="#0F2933" strokeWidth="2" />
        <polyline points="90,90 145,45 265,45 265,165 210,210" fill="none" stroke="#0F2933" strokeWidth="2" />
        <line x1="210" y1="90" x2="265" y2="45" stroke="#0F2933" strokeWidth="2" />
        {/* Labels */}
        <text x="77" y="222" fontSize="12" fontWeight="700" fill="#0F2933">A</text>
        <text x="214" y="222" fontSize="12" fontWeight="700" fill="#0F2933">B</text>
        <text x="272" y="170" fontSize="12" fontWeight="700" fill="#0F2933">C</text>
        <text x="132" y="164" fontSize="12" fontWeight="700" fill="#64748B">D</text>
        <text x="77" y="88" fontSize="12" fontWeight="700" fill="#0F2933">E</text>
        <text x="205" y="83" fontSize="12" fontWeight="700" fill="#0F2933">F</text>
        <text x="272" y="45" fontSize="12" fontWeight="700" fill="#0F2933">G</text>
        <text x="137" y="38" fontSize="12" fontWeight="700" fill="#0F2933">H</text>
        <text x="150" y="232" fontSize="12" fontWeight="600" textAnchor="middle" fill="#0F766E">
          {spec.edgeLabel}
        </text>
      </svg>
    );
  }

  if (spec.kind === 'composite-cuboid-pyramid') {
    // Cuboid bottom + pyramid top
    return (
      <svg viewBox="0 0 380 280" className="w-full max-w-[380px] h-auto" role="img" aria-label={spec.title}>
        {/* Hidden back edges of cuboid */}
        <line x1="70" y1="230" x2="120" y2="195" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
        <line x1="120" y1="195" x2="260" y2="195" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
        <line x1="120" y1="195" x2="120" y2="115" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
        {/* Top of cuboid / base of pyramid */}
        <polygon points="70,150 210,150 260,115 120,115" fill="#CCFBF1" fillOpacity="0.45" stroke="#0F766E" strokeWidth="1.6" strokeDasharray="4 3" />
        {/* Cuboid front & side */}
        <polygon points="70,150 210,150 210,230 70,230" fill="#0F766E" fillOpacity="0.08" stroke="#0F2933" strokeWidth="2" />
        <polygon points="210,150 260,115 260,195 210,230" fill="#0F766E" fillOpacity="0.14" stroke="#0F2933" strokeWidth="2" />
        {/* Pyramid apex (165, 28) */}
        <line x1="165" y1="28" x2="120" y2="115" stroke="#64748B" strokeWidth="1.5" strokeDasharray="5 4" />
        <polygon points="70,150 210,150 165,28" fill="#0284C7" fillOpacity="0.12" stroke="#0F2933" strokeWidth="2" />
        <polygon points="210,150 260,115 165,28" fill="#0284C7" fillOpacity="0.2" stroke="#0F2933" strokeWidth="2" />
        {/* Total height dimension line */}
        <line x1="295" y1="28" x2="295" y2="230" stroke="#DC2626" strokeWidth="1.5" />
        <line x1="288" y1="28" x2="302" y2="28" stroke="#DC2626" strokeWidth="1.5" />
        <line x1="288" y1="230" x2="302" y2="230" stroke="#DC2626" strokeWidth="1.5" />
        <text x="308" y="133" fontSize="11.5" fontWeight="700" fill="#DC2626">{spec.totalHeightLabel}</text>
        {/* Labels */}
        <text x="140" y="250" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#0F2933">{spec.lengthLabel}</text>
        <text x="245" y="223" fontSize="11.5" fontWeight="700" fill="#0F2933">{spec.widthLabel}</text>
        <text x="46" y="195" fontSize="11.5" fontWeight="700" textAnchor="end" fill="#0F766E">{spec.cuboidHeightLabel}</text>
      </svg>
    );
  }

  if (spec.kind === 'pentagonal-prism') {
    return (
      <svg viewBox="0 0 380 260" className="w-full max-w-[380px] h-auto" role="img" aria-label={spec.title}>
        {/* Back dashed edges */}
        <line x1="65" y1="215" x2="145" y2="170" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
        <line x1="145" y1="170" x2="285" y2="170" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
        <line x1="145" y1="170" x2="145" y2="90" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
        {/* Front pentagon face */}
        <polygon points="65,215 205,215 205,135 135,85 65,135" fill="#0F766E" fillOpacity="0.14" stroke="#0F2933" strokeWidth="2" />
        {/* Side & roof */}
        <polygon points="205,215 285,170 285,90 205,135" fill="#0F766E" fillOpacity="0.22" stroke="#0F2933" strokeWidth="2" />
        <polygon points="135,85 215,40 285,90 205,135" fill="#0284C7" fillOpacity="0.18" stroke="#0F2933" strokeWidth="2" />
        {/* Ridge height guide */}
        <line x1="135" y1="85" x2="135" y2="215" stroke="#DC2626" strokeWidth="1.4" strokeDasharray="4 3" />
        <text x="135" y="235" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#0F2933">{spec.widthLabel}</text>
        <text x="48" y="180" fontSize="11.5" fontWeight="700" textAnchor="end" fill="#0F766E">{spec.wallHeightLabel}</text>
        <text x="140" y="160" fontSize="11.5" fontWeight="700" fill="#DC2626">{spec.totalHeightLabel}</text>
        <text x="262" y="206" fontSize="11.5" fontWeight="700" fill="#0F2933">{spec.depthLabel}</text>
      </svg>
    );
  }

  if (spec.kind === 'inscribed-pyramid-cube') {
    // Cube vertices: A(85,205), B(205,205), C(260,160), D(140,160), E(85,85), F(205,85), G(260,40), H(140,40)
    // Center P of EFGH = (172.5, 62.5)
    return (
      <svg viewBox="0 0 360 250" className="w-full max-w-[360px] h-auto" role="img" aria-label={spec.title}>
        {/* Top face diagonals */}
        <line x1="85" y1="85" x2="260" y2="40" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
        <line x1="205" y1="85" x2="140" y2="40" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="4 3" />
        {/* Pyramid faces */}
        <polygon points="85,205 205,205 172.5,62.5" fill="#0F766E" fillOpacity="0.22" stroke="#0F766E" strokeWidth="2" />
        <polygon points="205,205 260,160 172.5,62.5" fill="#0284C7" fillOpacity="0.22" stroke="#0F766E" strokeWidth="2" />
        <line x1="172.5" y1="62.5" x2="140" y2="160" stroke="#0F766E" strokeWidth="1.6" strokeDasharray="5 4" />
        {/* Hidden cube edges */}
        <line x1="85" y1="205" x2="140" y2="160" stroke="#64748B" strokeWidth="1.4" strokeDasharray="5 4" />
        <line x1="140" y1="160" x2="260" y2="160" stroke="#64748B" strokeWidth="1.4" strokeDasharray="5 4" />
        <line x1="140" y1="160" x2="140" y2="40" stroke="#64748B" strokeWidth="1.4" strokeDasharray="5 4" />
        {/* Visible cube edges */}
        <polygon points="85,85 205,85 205,205 85,205" fill="none" stroke="#0F2933" strokeWidth="1.8" />
        <polyline points="85,85 140,40 260,40 260,160 205,205" fill="none" stroke="#0F2933" strokeWidth="1.8" />
        <line x1="205" y1="85" x2="260" y2="40" stroke="#0F2933" strokeWidth="1.8" />
        {/* Apex dot */}
        <circle cx="172.5" cy="62.5" r="4" fill="#DC2626" />
        <text x="172.5" y="53" fontSize="12" fontWeight="700" textAnchor="middle" fill="#DC2626">P</text>
        {/* Vertex labels */}
        <text x="72" y="216" fontSize="11.5" fontWeight="700" fill="#0F2933">A</text>
        <text x="208" y="218" fontSize="11.5" fontWeight="700" fill="#0F2933">B</text>
        <text x="267" y="165" fontSize="11.5" fontWeight="700" fill="#0F2933">C</text>
        <text x="128" y="158" fontSize="11.5" fontWeight="700" fill="#64748B">D</text>
        <text x="72" y="84" fontSize="11.5" fontWeight="700" fill="#0F2933">E</text>
        <text x="202" y="78" fontSize="11.5" fontWeight="700" fill="#0F2933">F</text>
        <text x="267" y="42" fontSize="11.5" fontWeight="700" fill="#0F2933">G</text>
        <text x="132" y="34" fontSize="11.5" fontWeight="700" fill="#0F2933">H</text>
        <text x="145" y="228" fontSize="12" fontWeight="700" textAnchor="middle" fill="#0F766E">{spec.edgeLabel}</text>
      </svg>
    );
  }

  if (spec.kind === 'cone-measure') {
    return (
      <svg viewBox="0 0 340 245" className="w-full max-w-[340px] h-auto" role="img" aria-label={spec.title}>
        {/* Cone body */}
        <path d="M 80 185 L 170 30 L 260 185" fill="#0F766E" fillOpacity="0.12" stroke="#0F2933" strokeWidth="2" />
        {/* Base ellipse */}
        <ellipse cx="170" cy="185" rx="90" ry="24" fill="#CCFBF1" fillOpacity="0.45" stroke="#0F2933" strokeWidth="2" />
        {/* Diameter line */}
        <line x1="80" y1="185" x2="260" y2="185" stroke="#0F766E" strokeWidth="1.6" strokeDasharray="5 3" />
        {/* Height line */}
        <line x1="170" y1="30" x2="170" y2="185" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="5 3" />
        {/* Right-angle marker */}
        <polyline points="170,173 182,173 182,185" fill="none" stroke="#DC2626" strokeWidth="1.4" />
        <text x="170" y="226" fontSize="12" fontWeight="700" textAnchor="middle" fill="#0F766E">{spec.diameterLabel}</text>
        {spec.heightLabel && (
          <text x="178" y="120" fontSize="12" fontWeight="700" fill="#DC2626">{spec.heightLabel}</text>
        )}
        {spec.slantLabel && (
          <text x="230" y="102" fontSize="12" fontWeight="700" fill="#0F2933">{spec.slantLabel}</text>
        )}
      </svg>
    );
  }

  if (spec.kind === 'sphere-in-cylinder') {
    return (
      <svg viewBox="0 0 340 245" className="w-full max-w-[340px] h-auto" role="img" aria-label={spec.title}>
        {/* Cylinder walls */}
        <rect x="100" y="45" width="140" height="140" fill="#F8FAFC" stroke="none" />
        <line x1="100" y1="45" x2="100" y2="185" stroke="#0F2933" strokeWidth="2" />
        <line x1="240" y1="45" x2="240" y2="185" stroke="#0F2933" strokeWidth="2" />
        {/* Bottom ellipse */}
        <ellipse cx="170" cy="185" rx="70" ry="18" fill="#E2E8F0" fillOpacity="0.5" stroke="#0F2933" strokeWidth="2" />
        {/* Inscribed sphere */}
        <circle cx="170" cy="115" r="70" fill="#0F766E" fillOpacity="0.18" stroke="#0F766E" strokeWidth="2.2" />
        <ellipse cx="170" cy="115" rx="70" ry="16" fill="none" stroke="#0F766E" strokeWidth="1.4" strokeDasharray="5 4" />
        {/* Top ellipse */}
        <ellipse cx="170" cy="45" rx="70" ry="18" fill="#FFFFFF" fillOpacity="0.4" stroke="#0F2933" strokeWidth="2" />
        {/* Tangent markers */}
        <circle cx="170" cy="45" r="3" fill="#DC2626" />
        <circle cx="170" cy="185" r="3" fill="#DC2626" />
        <circle cx="100" cy="115" r="3" fill="#DC2626" />
        <circle cx="240" cy="115" r="3" fill="#DC2626" />
        <text x="170" y="225" fontSize="12" fontWeight="700" textAnchor="middle" fill="#0F766E">{spec.noteLabel}</text>
      </svg>
    );
  }

  if (spec.kind === 'capsule-tank') {
    return (
      <svg viewBox="0 0 400 220" className="w-full max-w-[400px] h-auto" role="img" aria-label={spec.title}>
        {/* Capsule outline: left semicircle cx=115 cy=95 r=50; cylinder x=115..285; right semicircle cx=285 cy=95 r=50 */}
        <path
          d="M 115 45 L 285 45 A 50 50 0 0 1 285 145 L 115 145 A 50 50 0 0 1 115 45 Z"
          fill="#0F766E"
          fillOpacity="0.14"
          stroke="#0F2933"
          strokeWidth="2.2"
        />
        {/* Seam ellipses */}
        <ellipse cx="115" cy="95" rx="14" ry="50" fill="none" stroke="#0F766E" strokeWidth="1.5" strokeDasharray="4 3" />
        <ellipse cx="285" cy="95" rx="14" ry="50" fill="none" stroke="#0F766E" strokeWidth="1.5" strokeDasharray="4 3" />
        {/* Diameter arrow */}
        <line x1="200" y1="45" x2="200" y2="145" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="208" y="99" fontSize="11.5" fontWeight="700" fill="#DC2626">{spec.diameterLabel}</text>
        {/* Total length dimension */}
        <line x1="65" y1="175" x2="335" y2="175" stroke="#0F2933" strokeWidth="1.6" />
        <line x1="65" y1="168" x2="65" y2="182" stroke="#0F2933" strokeWidth="1.6" />
        <line x1="335" y1="168" x2="335" y2="182" stroke="#0F2933" strokeWidth="1.6" />
        <text x="200" y="196" fontSize="12" fontWeight="700" textAnchor="middle" fill="#0F2933">{spec.totalLengthLabel}</text>
      </svg>
    );
  }

  if (spec.kind === 'square-pyramid') {
    return (
      <svg viewBox="0 0 360 250" className="w-full max-w-[360px] h-auto" role="img" aria-label={spec.title}>
        {/* Base ABCD */}
        <line x1="80" y1="200" x2="140" y2="155" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
        <line x1="140" y1="155" x2="275" y2="155" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
        <line x1="178" y1="40" x2="140" y2="155" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
        {/* Visible faces */}
        <polygon points="80,200 215,200 178,40" fill="#0F766E" fillOpacity="0.14" stroke="#0F2933" strokeWidth="2" />
        <polygon points="215,200 275,155 178,40" fill="#0284C7" fillOpacity="0.18" stroke="#0F2933" strokeWidth="2" />
        {/* Altitude TO to center O=(177.5, 177.5) */}
        <line x1="178" y1="40" x2="178" y2="178" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="4 3" />
        <polyline points="178,166 190,166 190,178" fill="none" stroke="#DC2626" strokeWidth="1.4" />
        <text x="178" y="29" fontSize="12" fontWeight="700" textAnchor="middle" fill="#0F2933">T</text>
        <text x="68" y="212" fontSize="11.5" fontWeight="700" fill="#0F2933">A</text>
        <text x="218" y="214" fontSize="11.5" fontWeight="700" fill="#0F2933">B</text>
        <text x="282" y="160" fontSize="11.5" fontWeight="700" fill="#0F2933">C</text>
        <text x="128" y="152" fontSize="11.5" fontWeight="700" fill="#64748B">D</text>
        <text x="148" y="222" fontSize="12" fontWeight="700" textAnchor="middle" fill="#0F766E">{spec.baseSideLabel}</text>
        <text x="186" y="122" fontSize="12" fontWeight="700" fill="#DC2626">{spec.heightLabel}</text>
      </svg>
    );
  }

  if (spec.kind === 'trapezoid-prism') {
    return (
      <svg viewBox="0 0 380 250" className="w-full max-w-[380px] h-auto" role="img" aria-label={spec.title}>
        {/* Back dashed trapezoid */}
        <line x1="60" y1="195" x2="135" y2="145" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
        <line x1="135" y1="145" x2="295" y2="145" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
        <line x1="135" y1="145" x2="170" y2="75" stroke="#94A3B8" strokeWidth="1.5" strokeDasharray="5 4" />
        {/* Front trapezoid */}
        <polygon points="60,195 220,195 185,125 95,125" fill="#0F766E" fillOpacity="0.14" stroke="#0F2933" strokeWidth="2" />
        {/* Top & right faces */}
        <polygon points="95,125 170,75 260,75 185,125" fill="#0284C7" fillOpacity="0.16" stroke="#0F2933" strokeWidth="2" />
        <polygon points="185,125 260,75 295,145 220,195" fill="#0F766E" fillOpacity="0.22" stroke="#0F2933" strokeWidth="2" />
        {/* Labels */}
        <text x="140" y="216" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#0F2933">{spec.bottomBaseLabel}</text>
        <text x="140" y="118" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#0F766E">{spec.topBaseLabel}</text>
        <text x="64" y="155" fontSize="11.5" fontWeight="700" textAnchor="end" fill="#DC2626">{spec.legLabel}</text>
        <text x="275" y="182" fontSize="11.5" fontWeight="700" fill="#0F2933">t = {spec.prismHeightLabel}</text>
      </svg>
    );
  }

  if (spec.kind === 'cylinder-closed') {
    return (
      <svg viewBox="0 0 340 240" className="w-full max-w-[340px] h-auto" role="img" aria-label={spec.title}>
        {/* Cylinder body */}
        <path
          d="M 100 55 L 100 180 A 70 18 0 0 0 240 180 L 240 55"
          fill="#0F766E"
          fillOpacity="0.14"
          stroke="#0F2933"
          strokeWidth="2"
        />
        <ellipse cx="170" cy="180" rx="70" ry="18" fill="none" stroke="#94A3B8" strokeWidth="1.4" strokeDasharray="4 3" />
        <ellipse cx="170" cy="55" rx="70" ry="18" fill="#CCFBF1" fillOpacity="0.55" stroke="#0F2933" strokeWidth="2" />
        <line x1="100" y1="55" x2="240" y2="55" stroke="#DC2626" strokeWidth="1.6" strokeDasharray="4 3" />
        <text x="170" y="28" fontSize="12" fontWeight="700" textAnchor="middle" fill="#DC2626">{spec.diameterLabel}</text>
        <text x="255" y="122" fontSize="12" fontWeight="700" fill="#0F2933">{spec.heightLabel}</text>
      </svg>
    );
  }

  if (spec.kind === 'packing-cuboid') {
    return (
      <svg viewBox="0 0 400 220" className="w-full max-w-[400px] h-auto" role="img" aria-label={spec.title}>
        {/* Big cuboid */}
        <polygon points="40,85 200,85 200,180 40,180" fill="#0F766E" fillOpacity="0.12" stroke="#0F2933" strokeWidth="2" />
        <polygon points="40,85 85,50 245,50 200,85" fill="#CCFBF1" fillOpacity="0.5" stroke="#0F2933" strokeWidth="2" />
        <polygon points="200,85 245,50 245,145 200,180" fill="#0F766E" fillOpacity="0.22" stroke="#0F2933" strokeWidth="2" />
        <text x="142" y="200" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#0F2933">
          Kotak: {spec.boxDimensions}
        </text>
        {/* Small unit cube */}
        <polygon points="295,125 335,125 335,165 295,165" fill="#0284C7" fillOpacity="0.18" stroke="#0284C7" strokeWidth="2" />
        <polygon points="295,125 315,108 355,108 335,125" fill="#0284C7" fillOpacity="0.3" stroke="#0284C7" strokeWidth="2" />
        <polygon points="335,125 355,108 355,148 335,165" fill="#0284C7" fillOpacity="0.25" stroke="#0284C7" strokeWidth="2" />
        <text x="325" y="188" fontSize="11.5" fontWeight="700" textAnchor="middle" fill="#0284C7">
          Kubus: {spec.cubeEdge}
        </text>
      </svg>
    );
  }

  return null;
}
