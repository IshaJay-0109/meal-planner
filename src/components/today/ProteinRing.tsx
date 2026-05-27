interface Props {
  consumed: number;
  goal: number;
}

export function ProteinRing({ consumed, goal }: Props) {
  const pct = Math.min(consumed / Math.max(goal, 1), 1);
  const r = 36;
  const circ = 2 * Math.PI * r;
  const offset = circ * (1 - pct);

  return (
    <div className="flex items-center gap-4">
      <svg width={88} height={88} viewBox="0 0 88 88">
        <circle cx={44} cy={44} r={r} fill="none" stroke="currentColor" strokeWidth={8} className="text-gray-100 dark:text-gray-800" />
        <circle
          cx={44} cy={44} r={r} fill="none"
          stroke="currentColor" strokeWidth={8}
          strokeDasharray={circ} strokeDashoffset={offset}
          strokeLinecap="round"
          className="text-accent transition-all duration-700"
          transform="rotate(-90 44 44)"
        />
        <text x={44} y={44} textAnchor="middle" dominantBaseline="middle" className="fill-gray-800 dark:fill-gray-100" fontSize={14} fontWeight={700}>
          {consumed}g
        </text>
      </svg>
      <div>
        <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">Protein today</p>
        <p className="text-xs text-gray-500">Goal: {goal}g</p>
        <p className="text-xs text-gray-400">{Math.round(pct * 100)}% reached</p>
      </div>
    </div>
  );
}
