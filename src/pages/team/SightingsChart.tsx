import { useEffect, useRef, useState } from 'react';
import { useSightings } from '../../data/hooks';
import { formatWeekRange, linearScale, yTicks, visibleLabelIndices } from '../../data/chart';

const HEIGHT = 280;
const M = { top: 28, right: 16, bottom: 36, left: 40 };

function useWidth() {
  const ref = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ro = new ResizeObserver(([entry]) => setWidth(entry.contentRect.width));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return [ref, width] as const;
}

export default function SightingsChart() {
  const { data, loading, error } = useSightings(); // oldest week first
  const [ref, width] = useWidth();

  let body: React.ReactNode;

  if (loading) {
    body = <p role="status">Loading sightings…</p>;
  } else if (error) {
    body = <p role="alert">Couldn’t load sightings right now.</p>;
  } else if (data.length === 0) {
    body = <p>No sightings to show yet.</p>;
  } else if (width > 0) {
    const ticks = yTicks(Math.max(...data.map(d => d.count)));
    const yMax = ticks[ticks.length - 1];
    const x = linearScale([0, data.length - 1], [M.left, width - M.right]);
    const y = linearScale([0, yMax], [HEIGHT - M.bottom, M.top]);
    const points = data.map((d, i) => ({ ...d, cx: x(i), cy: y(d.count), label: formatWeekRange(d.weekStart) }));
    const latest = points[points.length - 1];
    const labelIdx = visibleLabelIndices(data.length, width < 480 ? 3 : 6);
    const counts = data.map(d => d.count);
    const summary =
      `Line chart of weekly sightings. Latest week, ${latest.label}: ${latest.count} sightings. ` +
      `Range over ${data.length} weeks: ${Math.min(...counts)} to ${Math.max(...counts)}.`;

    body = (
      <>
        <svg width={width} height={HEIGHT} viewBox={`0 0 ${width} ${HEIGHT}`} role="img" aria-label={summary}>
          {ticks.map(t => (
            <g key={t}>
              <line x1={M.left} x2={width - M.right} y1={y(t)} y2={y(t)} className="grid-line" stroke="currentColor" strokeOpacity={0.15} />
              <text x={M.left - 8} y={y(t)} textAnchor="end" dominantBaseline="middle" fontSize={12}>{t}</text>
            </g>
          ))}
          <polyline points={points.map(p => `${p.cx},${p.cy}`).join(' ')} fill="none" stroke="currentColor" strokeWidth={2} />
          {points.map((p, i) => (
            <circle key={p.weekStart} cx={p.cx} cy={p.cy} r={i === points.length - 1 ? 6 : 3}
              className={i === points.length - 1 ? 'latest-point' : undefined} fill="currentColor" />
          ))}
          {labelIdx.map(i => (
            <text
                key={points[i].weekStart}
                x={points[i].cx}
                y={HEIGHT - 12}
                textAnchor={i === points.length - 1 ? 'end' : i === 0 ? 'start' : 'middle'}
                fontSize={11}
            >
                {points[i].label}
            </text>
          ))}
          <text x={width - M.right} y={14} textAnchor="end" fontSize={11}>Tracked with eBird</text>
        </svg>

        <table className="sr-only">
          <caption>Weekly sightings</caption>
          <thead><tr><th>Week</th><th>Sightings</th></tr></thead>
          <tbody>
            {points.map(p => <tr key={p.weekStart}><td>{p.label}</td><td>{p.count}</td></tr>)}
          </tbody>
        </table>
      </>
    );
  }

  return (
    <section>
      <h2>Our Recent Sightings</h2>
      <div ref={ref}>{body}</div>
    </section>
  );
}