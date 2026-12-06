export const sceneWidth = 2146;
export const sceneHeight = 1198;
export const center = { x: 1100, y: 600 };

type Point = typeof center;
type Orbit = { center: Point; radius: number };
type Planet = Orbit & {
  id: string;
  angle: number;
  speed: number;
  parent?: string;
};

const clusters = [
  { id: "finnova", center: { x: 300, y: 600 }, radius: 246, speed: 4,
    members: ["fmart", "uniti", "bugdasht", "vandar", "otaghak", "qesta", "novaran", "chooket", "petcard"] },
  { id: "bahin", center: { x: 1850, y: 215 }, radius: 170, speed: 6,
    members: ["irancard"], start: -35 },
  { id: "peyda", center: { x: 1900, y: 590 }, radius: 170, speed: -6,
    members: ["hamrah"], start: 0 },
  { id: "nedaye", center: { x: 1830, y: 950 }, radius: 170, speed: 6,
    members: ["block"], start: 35 },
] as const;

function mainPlanets(ids: string[], radius: number, start: number, speed: number): Planet[] {
  return ids.map((id, index) => ({
    center, id, radius, angle: start + index * 360 / ids.length, speed, parent: "parent",
  }));
}

export const planets: Planet[] = [
  { center, id: "parent", radius: 0, angle: 0, speed: 0 },
  ...mainPlanets(["cards", "atm", "pos", "gateway", "paydar"], 230, -90, -3),
  ...mainPlanets(["wealth", "neobank", "finotech", "bamdad", "damavand", "sagal", "lendo", "infon", "razi", "timcheh"], 400, -72, 2),
  ...clusters.flatMap((cluster): Planet[] => [
    { id: cluster.id, center: cluster.center, radius: 0, angle: 0, speed: 0 },
    ...cluster.members.map((id, index) => ({
      id, center: cluster.center, speed: cluster.speed, parent: cluster.id,
      radius: cluster.radius * (cluster.members.length > 1 ? .8 : .92),
      angle: "start" in cluster ? cluster.start : 20 + index * 360 / cluster.members.length,
    })),
  ]),
];

type Ring = Orbit & { opacity: number; width?: number; drift?: number; offset?: number };
export const rings: Ring[] = [
  ...[120, 175, 230, 315, 400, 409].map((radius, index) => ({
    center, radius, opacity: [.5, .35, .6, .3, .9, .3][index], width: radius === 400 ? 1.7 : 1,
  })),
  ...clusters.flatMap(({ center, radius }, index) => [
    { center, radius, opacity: .9, width: 1.7 },
    { center, radius: radius + 8, opacity: .3 },
    { center, radius: radius * .8, opacity: .5 },
    { center, radius: radius * .62, drift: index * 1.7, offset: radius * .3, opacity: .3 },
    { center, radius: radius * .36, drift: index * 1.7 + 1, offset: -radius * .22, opacity: .3 },
  ]),
];

export const axes: [Point, Point][] = [
  [{ x: center.x, y: 70 }, { x: center.x, y: sceneHeight }],
  [{ x: 0, y: center.y }, { x: sceneWidth, y: center.y }],
  ...clusters.map(({ center: hub }): [Point, Point] => {
    const length = Math.hypot(hub.x - center.x, hub.y - center.y);
    const x = (hub.x - center.x) / length;
    const y = (hub.y - center.y) / length;
    return [
      { x: center.x - x * 500, y: center.y - y * 500 },
      { x: center.x + x * 3200, y: center.y + y * 3200 },
    ];
  }),
];

export const sparks = Array.from({ length: 7 }, (_, index) => ({
  center, radius: [175, 315, 400][index % 3], angle: index * 51,
  speed: (index % 2 ? 1 : -1) * (3 + index % 3),
}));

export function orbitPosition({ center, radius }: Orbit, angle: number): Point {
  const radians = angle * Math.PI / 180;
  return { x: center.x + radius * Math.cos(radians), y: center.y + radius * Math.sin(radians) };
}

export const logoSizes: Record<string, [number, number]> = {
  cards: [83.2, 64],
  atm: [47.8, 64],
  pos: [34.9, 64],
  gateway: [65.4, 64],
  paydar: [104, 27.5],
  wealth: [104, 29.3],
  neobank: [65.5, 64],
  bahin: [104, 27.5],
  irancard: [104, 55.7],
  finotech: [104, 31.1],
  peyda: [104, 41.2],
  hamrah: [65.3, 64],
  bamdad: [104, 27.5],
  nedaye: [104, 55.2],
  block: [104, 45.9],
  damavand: [104, 47.2],
  sagal: [104, 43.6],
  lendo: [98.1, 64],
  infon: [104, 29.5],
  razi: [42.7, 64],
  timcheh: [104, 33.2],
  finnova: [104, 25.3],
  fmart: [104, 55.8],
  uniti: [104, 40.8],
  bugdasht: [104, 33.5],
  vandar: [104, 21.8],
  otaghak: [104, 39.1],
  qesta: [104, 34.4],
  novaran: [104, 62.1],
  chooket: [44.8, 64],
  petcard: [104, 50.9],
  parent: [270, 73.2],
};

export const desktopDiagram = {
  width: sceneWidth, height: sceneHeight, origin: { x: 0, y: 0 }, planets, rings, axes, showPulses: true,
};

export const mobileDiagrams = [
  { id: "parent", center, extent: 510 },
  ...clusters.map((cluster) => ({ ...cluster, extent: cluster.radius * .92 + 105 })),
].map(({ id, center, extent }) => ({
  id,
  width: extent * 2,
  height: extent * 2,
  origin: { x: center.x - extent, y: center.y - extent },
  planets: planets.filter((planet) => planet.id === id || planet.parent === id),
  rings: rings.filter((ring) => ring.center === center),
  axes: [] as typeof axes,
  showPulses: id === "parent",
}));
