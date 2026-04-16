"use client";

export default function PawTrail({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 80" className={className} fill="#ff8fa6" opacity="0.55">
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <g key={i} transform={`translate(${i * 65} ${i % 2 === 0 ? 10 : 36}) rotate(${i % 2 === 0 ? -12 : 12})`}>
          <ellipse cx="10" cy="18" rx="5" ry="7" />
          <ellipse cx="0" cy="8" rx="3" ry="4" />
          <ellipse cx="7" cy="3" rx="3" ry="4" />
          <ellipse cx="14" cy="3" rx="3" ry="4" />
          <ellipse cx="21" cy="8" rx="3" ry="4" />
        </g>
      ))}
    </svg>
  );
}
