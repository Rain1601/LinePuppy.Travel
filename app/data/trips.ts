export type Entry = {
  id: string;
  kind: "travel" | "daily";
  title: string;
  date: string;
  location: string;
  coords?: [number, number];
  emoji: string;
  color: string;
  note: string;
  puppy: string;
  photos: string[];
};

export const trips: Entry[] = [
  {
    id: "disney",
    kind: "travel",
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
    id: "xian",
    kind: "travel",
    title: "西安的小狗和你",
    date: "2025-09-27",
    location: "西安",
    coords: [34.3416, 108.9398],
    emoji: "🥟",
    color: "peach",
    note: "白裙子的你蹲下来和一只棕色泰迪打招呼，像电影里的一格。那天的西安有温柔的光。",
    puppy: "/puppies/running-sketch.png",
    photos: ["/photos/xian-2025-09-27.jpg"],
  },
  {
    id: "uniqlo",
    kind: "daily",
    title: "一起逛优衣库的下午",
    date: "2025-09-29",
    location: "日常 · 优衣库",
    emoji: "🧺",
    color: "mint",
    note: "你在镜子前挑毛衣，光打在你脸上刚刚好。很多周末我们就这样，哪都不去，也很幸福。",
    puppy: "/puppies/hearts.png",
    photos: ["/photos/uniqlo-2025-09-29.jpg"],
  },
  {
    id: "hongshan",
    kind: "travel",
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
  {
    id: "portrait-1124",
    kind: "daily",
    title: "那天你托着下巴看我",
    date: "2025-11-24",
    location: "日常 · 晚餐后的咖啡馆",
    emoji: "☕",
    color: "lilac",
    note: "你把下巴轻轻放在手臂上，眼睛弯弯地看过来。我偷偷按下快门的时候心跳得很响。",
    puppy: "/puppies/flower.png",
    photos: ["/photos/portrait-2025-11-24.jpg"],
  },
];
