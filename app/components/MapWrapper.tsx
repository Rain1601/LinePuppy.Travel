"use client";

import dynamic from "next/dynamic";

const TravelMap = dynamic(() => import("./TravelMap"), {
  ssr: false,
  loading: () => (
    <div className="sketch-border rounded-3xl flex items-center justify-center bg-mint/30" style={{ height: 520 }}>
      <div className="text-ink-soft animate-pulse">🐾 地图装载中…</div>
    </div>
  ),
});

export default function MapWrapper() {
  return <TravelMap />;
}
