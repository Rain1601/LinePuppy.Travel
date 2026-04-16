import Image from "next/image";

type Props = {
  src: string;
  caption?: string;
  rotate?: number;
  className?: string;
  priority?: boolean;
};

export default function Polaroid({ src, caption, rotate = 0, className = "", priority }: Props) {
  return (
    <div
      className={`inline-block bg-[#fffdf8] p-2 pb-6 shadow-[3px_4px_0_#4a3b36] border-2 border-[#4a3b36] ${className}`}
      style={{ transform: `rotate(${rotate}deg)`, borderRadius: "4px" }}
    >
      <div className="relative overflow-hidden bg-[#eee]" style={{ aspectRatio: "4/3", width: "100%" }}>
        <Image
          src={src}
          alt={caption ?? ""}
          fill
          sizes="(max-width: 768px) 90vw, 400px"
          className="object-cover"
          priority={priority}
        />
      </div>
      {caption && (
        <div
          className="text-center mt-2 text-ink-soft"
          style={{ fontFamily: "var(--font-caveat)", fontSize: 20 }}
        >
          {caption}
        </div>
      )}
    </div>
  );
}
