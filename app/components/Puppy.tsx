"use client";

type Props = {
  size?: number;
  className?: string;
  mood?: "happy" | "sleepy" | "walk" | "love";
};

export default function Puppy({ size = 80, className = "", mood = "happy" }: Props) {
  const eyes =
    mood === "sleepy" ? (
      <>
        <path d="M38 44 Q42 46 46 44" stroke="#4a3b36" strokeWidth="2.2" fill="none" strokeLinecap="round" />
        <path d="M54 44 Q58 46 62 44" stroke="#4a3b36" strokeWidth="2.2" fill="none" strokeLinecap="round" />
      </>
    ) : mood === "love" ? (
      <>
        <path d="M40 44 q-3 -4 0 -6 q3 -2 3 2 q0 -4 3 -2 q3 2 0 6 q-3 3 -6 0" fill="#ff4d6d" />
        <path d="M56 44 q-3 -4 0 -6 q3 -2 3 2 q0 -4 3 -2 q3 2 0 6 q-3 3 -6 0" fill="#ff4d6d" />
      </>
    ) : (
      <>
        <circle cx="42" cy="44" r="2.6" fill="#4a3b36" />
        <circle cx="58" cy="44" r="2.6" fill="#4a3b36" />
        <circle cx="43" cy="43" r="0.9" fill="#fff" />
        <circle cx="59" cy="43" r="0.9" fill="#fff" />
      </>
    );

  return (
    <svg
      viewBox="0 0 100 100"
      width={size}
      height={size}
      className={className}
      fill="none"
      stroke="#4a3b36"
      strokeWidth="2.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {/* ear left */}
      <path d="M28 28 Q22 40 30 50" fill="#fffdf8" />
      {/* ear right */}
      <path d="M72 28 Q78 40 70 50" fill="#fffdf8" />
      {/* head */}
      <path d="M30 46 Q28 32 42 28 Q50 24 58 28 Q72 32 70 46 Q72 60 58 64 Q50 66 42 64 Q28 60 30 46 Z" fill="#fffdf8" />
      {/* cheek */}
      <ellipse cx="36" cy="54" rx="3.5" ry="2.2" fill="#ffb5c2" stroke="none" />
      <ellipse cx="64" cy="54" rx="3.5" ry="2.2" fill="#ffb5c2" stroke="none" />
      {eyes}
      {/* nose */}
      <path d="M47 52 Q50 50 53 52 Q52 56 50 56 Q48 56 47 52 Z" fill="#4a3b36" />
      {/* mouth */}
      <path d="M50 56 Q48 60 45 60 M50 56 Q52 60 55 60" />
      {mood === "walk" && (
        <>
          <path d="M35 72 Q38 78 42 74" className="bounce-soft" />
          <path d="M58 74 Q62 78 65 72" />
        </>
      )}
      {/* body hint */}
      <path d="M34 64 Q32 78 44 82 Q50 84 56 82 Q68 78 66 64" fill="#fffdf8" />
      {/* tail */}
      <g className="tail-wag">
        <path d="M68 68 Q78 64 80 72" />
      </g>
    </svg>
  );
}
