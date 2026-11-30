// Shared pieces for the write-up diagrams. Colors come from the .diagram rules in styles.css.

type BoxProps = { x: number; y: number; w?: number; title: string; sub?: string; worker?: boolean }

export function Box({ x, y, w = 140, title, sub, worker }: BoxProps) {
  const cx = x + w / 2
  return (
    <g>
      <rect className={worker ? 'box worker' : 'box'} x={x} y={y} width={w} height={56} />
      <text x={cx} y={sub ? y + 25 : y + 34}>
        {title}
      </text>
      {sub && (
        <text className="sub" x={cx} y={y + 44}>
          {sub}
        </text>
      )}
    </g>
  )
}

export function ArrowHead({ id }: { id: string }) {
  return (
    <defs>
      <marker id={id} viewBox="0 0 10 10" refX="10" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto">
        <path className="head" d="M0 0 L10 5 L0 10 Z" />
      </marker>
    </defs>
  )
}

export type Line = [x1: number, y1: number, x2: number, y2: number]

export function Arrows({ lines, head, dashed }: { lines: Line[]; head: string; dashed?: boolean }) {
  return (
    <>
      {lines.map(([x1, y1, x2, y2]) => (
        <line key={`${x1},${y1},${x2},${y2}`} className={dashed ? 'arrow dashed' : 'arrow'} x1={x1} y1={y1} x2={x2} y2={y2} markerEnd={`url(#${head})`} />
      ))}
    </>
  )
}

export function Legend({ neutral, worker }: { neutral: string; worker: string }) {
  return (
    <g className="legend">
      <rect className="box" x={150} y={440} width={14} height={14} />
      <text x={172} y={453}>
        {neutral}
      </text>
      <rect className="box worker" x={420} y={440} width={14} height={14} />
      <text x={442} y={453}>
        {worker}
      </text>
    </g>
  )
}
