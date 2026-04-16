export type Trip = {
  id: string;
  title: string;
  date: string;
  location: string;
  coords: [number, number];
  emoji: string;
  color: string;
  note: string;
  puppy: string;
  photos: string[];
};

export const trips: Trip[] = [
  {
    id: "disney",
    title: "一起走进童话里 × 2",
    date: "2025.08 · 2026.02",
    location: "上海迪士尼乐园",
    coords: [31.1433, 121.6575],
    emoji: "🏰",
    color: "pink",
    note: "第一次去的时候你戴猫耳、我戴草帽，脸贴着脸在太阳下笑到眯眼；第二次再来，你又比了最可爱的 V。童话里我们去了两次，下次还要再来。",
    puppy: "/puppies/couple-lollipop.png",
    photos: [
      "/photos/disney-2025-08-29.jpg",
      "/photos/disney-2025-08-29-hat.jpg",
      "/photos/trip-2026-02-18.jpg",
    ],
  },
  {
    id: "hongshan",
    title: "去看你最爱的小动物",
    date: "2025-10-26",
    location: "南京 · 红山森林动物园",
    coords: [32.0862, 118.7707],
    emoji: "🦁",
    color: "butter",
    note: "你穿着小狗 T 恤的时候像刚从插画里跑出来的。动物园走了一整天，我们都累瘫了但很开心。",
    puppy: "/puppies/standing.png",
    photos: ["/photos/nanjing-zoo-2025-10-26.jpg"],
  },
];
