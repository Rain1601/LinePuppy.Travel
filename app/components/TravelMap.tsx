"use client";

import { MapContainer, TileLayer, Marker, Popup, Polyline } from "react-leaflet";
import L from "leaflet";
import { trips } from "@/app/data/trips";
import { useMemo } from "react";

const puppyIcon = (src: string) =>
  L.divIcon({
    className: "puppy-marker",
    html: `<div style="
      width:56px;height:56px;border-radius:50%;
      background:#fffdf8;border:2.5px solid #4a3b36;
      box-shadow:2px 3px 0 #4a3b36;
      display:flex;align-items:center;justify-content:center;
      overflow:hidden;transform:translate(-28px,-56px);
    "><img src="${src}" style="width:100%;height:100%;object-fit:cover" alt=""/></div>`,
    iconSize: [56, 56],
    iconAnchor: [28, 56],
  });

export default function TravelMap() {
  const travelTrips = useMemo(
    () => trips.filter((t): t is typeof t & { coords: [number, number] } => t.kind === "travel" && !!t.coords),
    []
  );
  const path = useMemo(() => travelTrips.map((t) => t.coords), [travelTrips]);
  return (
    <div className="relative rounded-3xl overflow-hidden sketch-border" style={{ height: 520 }}>
      <MapContainer
        center={[33, 115]}
        zoom={4}
        scrollWheelZoom={false}
        style={{ height: "100%", width: "100%" }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/">OSM</a> · <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
        />
        <Polyline
          positions={path}
          pathOptions={{
            color: "#ff8fa6",
            weight: 3.5,
            dashArray: "6 8",
            opacity: 0.85,
          }}
        />
        {travelTrips.map((t) => (
          <Marker key={t.id} position={t.coords} icon={puppyIcon(t.puppy)}>
            <Popup>
              <div className="text-ink" style={{ minWidth: 200 }}>
                <div className="text-xl font-semibold" style={{ fontFamily: "var(--font-caveat)" }}>
                  {t.title}
                </div>
                <div className="text-xs text-ink-soft mt-0.5">{t.date} · {t.location}</div>
                <p className="text-sm mt-2 leading-relaxed">{t.note}</p>
              </div>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
}
