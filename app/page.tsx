import Image from "next/image";
import PawTrail from "./components/PawTrail";
import MapWrapper from "./components/MapWrapper";
import Polaroid from "./components/Polaroid";
import { trips } from "./data/trips";

const colorMap: Record<string, string> = {
  peach: "bg-[#ffd9c7]",
  pink: "bg-[#ffb5c2]",
  sky: "bg-[#b8dff0]",
  mint: "bg-[#c8e8d8]",
  lilac: "bg-[#d9c7ef]",
  butter: "bg-[#ffe8a8]",
};

export default function Home() {
  return (
    <main className="relative flex-1 overflow-hidden">
      <div className="pointer-events-none absolute top-10 right-[6%] float-y opacity-80">
        <Image src="/puppies/radio.png" alt="" width={120} height={90} className="-rotate-6" />
      </div>
      <div className="pointer-events-none absolute top-48 left-[4%] wiggle opacity-80 hidden md:block">
        <Image src="/puppies/flower.png" alt="" width={90} height={90} />
      </div>

      <section className="max-w-5xl mx-auto px-6 pt-14 pb-10 relative">
        <div className="flex items-center gap-4 flex-wrap md:flex-nowrap">
          <div className="float-y shrink-0">
            <Image
              src="/puppies/couple-hug.png"
              alt="两只小狗拥抱"
              width={200}
              height={220}
              priority
            />
          </div>
          <div>
            <p className="text-ink-soft text-sm tracking-wider uppercase">our growing diary · since 2025</p>
            <h1
              className="text-5xl md:text-7xl text-ink leading-tight mt-1"
              style={{ fontFamily: "var(--font-caveat)" }}
            >
              我和你的<span className="text-[#ff8fa6]">成长日记</span>
              <span className="inline-block align-middle ml-2">
                <Image src="/puppies/sketch-small.png" alt="" width={60} height={60} className="inline wiggle" />
              </span>
            </h1>
            <p className="mt-3 text-ink-soft max-w-lg leading-relaxed">
              去过的每个地方、一起度过的每个普通下午，<br />
              都画进这本小本子里。线条小狗陪着我们，一起慢慢长大。
            </p>
          </div>
        </div>
        <PawTrail className="w-full max-w-md mt-6" />
      </section>

      <section className="max-w-5xl mx-auto px-6">
        <div className="relative">
          <div className="tape left-1/2 -translate-x-1/2 -top-3 rotate-[-3deg]" />
          <div
            className="absolute -top-8 right-4 rotate-6 bg-[#ffe8a8] px-3 py-1 sketch-border z-[500] flex items-center gap-2"
            style={{ fontFamily: "var(--font-caveat)", fontSize: 22 }}
          >
            <Image src="/puppies/running-sketch.png" alt="" width={32} height={32} />
            我们的足迹 ♡
          </div>
          <MapWrapper />
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 py-16">
        <div className="flex items-center gap-3 mb-8">
          <Image src="/puppies/couple-lollipop.png" alt="" width={90} height={70} className="float-y" />
          <div>
            <h2 className="text-4xl text-ink leading-none" style={{ fontFamily: "var(--font-caveat)" }}>
              一页一页的日记
            </h2>
            <p className="text-ink-soft text-sm mt-1">旅行 · 日常 · 一切值得记住的瞬间</p>
          </div>
        </div>

        <div className="flex flex-col gap-12">
          {trips.map((t, i) => (
            <article
              key={t.id}
              className={`paper sketch-border relative p-6 md:p-8 pt-10 ${i % 2 === 0 ? "-rotate-[0.6deg]" : "rotate-[0.6deg]"} hover:rotate-0 transition-transform duration-300`}
            >
              <div className="tape left-8 -top-3 rotate-[-6deg]" />
              <div className="tape right-8 -top-3 rotate-[5deg]" />

              <div className="flex items-start justify-between gap-3">
                <div className="flex-1">
                  <div className="flex items-center gap-2 text-xs text-ink-soft tracking-wider">
                    <span>{t.date}</span>
                    <span
                      className={`px-2 py-0.5 rounded-full border border-[#4a3b36] text-[11px] ${
                        t.kind === "travel" ? "bg-[#ffd9c7]" : "bg-[#c8e8d8]"
                      }`}
                    >
                      {t.kind === "travel" ? "✈ 旅行" : "☕ 日常"}
                    </span>
                  </div>
                  <h3 className="text-4xl mt-1 text-ink leading-tight" style={{ fontFamily: "var(--font-caveat)" }}>
                    {t.title}
                  </h3>
                  <div className="text-sm text-ink-soft mt-1">
                    {t.kind === "travel" ? "📍" : "·"} {t.location}
                  </div>
                </div>
                <div
                  className={`${colorMap[t.color]} w-16 h-16 rounded-full flex items-center justify-center text-2xl sketch-border shrink-0`}
                >
                  {t.emoji}
                </div>
              </div>

              <div className="mt-6 grid md:grid-cols-[1.15fr_1fr] gap-6 md:gap-10 items-start">
                {/* photos collage */}
                <div className="flex flex-wrap justify-center gap-3 md:gap-5">
                  {t.photos.map((p, idx) => (
                    <Polaroid
                      key={p}
                      src={p}
                      rotate={idx % 2 === 0 ? -3 : 3}
                      className={idx === 0 ? "w-full md:w-[70%]" : "w-[46%] md:w-[46%]"}
                      priority={i === 0 && idx === 0}
                    />
                  ))}
                </div>

                {/* note & puppy */}
                <div className="relative">
                  <Image
                    src={t.puppy}
                    alt=""
                    width={90}
                    height={90}
                    className="absolute -right-2 -top-6 wiggle"
                  />
                  <p className="text-ink leading-relaxed text-[16px]" style={{ lineHeight: 1.85 }}>
                    {t.note}
                  </p>
                  <div className="mt-5 flex items-center justify-between">
                    <PawTrail className="w-32 h-6" />
                    <span
                      className="text-[#ff8fa6]"
                      style={{ fontFamily: "var(--font-caveat)", fontSize: 22 }}
                    >
                      #{String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="max-w-5xl mx-auto px-6 pb-20">
        <div className="paper sketch-border p-8 text-center relative">
          <div className="tape left-1/2 -translate-x-1/2 -top-3 rotate-[2deg]" />
          <Image
            src="/puppies/standing.png"
            alt=""
            width={110}
            height={110}
            className="mx-auto wiggle"
          />
          <p className="text-3xl mt-3 text-ink" style={{ fontFamily: "var(--font-caveat)" }}>
            下一站，想和你去哪里呢？
          </p>
          <p className="text-ink-soft mt-2 text-sm">这本小本子会一直一直，写下去的 ♡</p>
        </div>
      </section>
    </main>
  );
}
