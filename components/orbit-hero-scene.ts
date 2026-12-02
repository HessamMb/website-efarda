export const sceneWidth = 2146;
export const sceneHeight = 1198;

type Point = readonly [number, number, number];
type Orbit = {
  center: Point;
  tilt: number;
  radius: number;
};

const origin: Point = [0, 0, 0];
const main = { center: origin, tilt: -8 };
const degrees = Math.PI / 180;

const clusters = [
  { id: "finnova", center: [-820, 0, 0], tilt: -14, radius: 276, track: 255, speed: 4, hubSize: 128,
    members: ["fmart", "uniti", "bugdasht", "vandar", "otaghak", "qesta", "novaran", "chooket", "petcard"] },
  { id: "bahin", center: [700, -312, -150], tilt: 18, radius: 190, track: 158, speed: 6, hubSize: 100,
    members: ["irancard"], start: -35 },
  { id: "peyda", center: [880, 10, 0], tilt: -10, radius: 190, track: 158, speed: -6, hubSize: 100,
    members: ["hamrah"], start: 0 },
  { id: "nedaye", center: [690, 395, 100], tilt: 14, radius: 190, track: 158, speed: 6, hubSize: 100,
    members: ["block"], start: 35 },
] as const;

type Planet = Orbit & {
  id: string;
  angle: number;
  speed: number;
  parent?: string;
  size: number;
  nearSize?: number;
  focusSize?: number;
};

function mainPlanets(ids: string[], radius: number, start: number, speed: number): Planet[] {
  return ids.map((id, index) => ({
    ...main, id, radius, angle: start + index * 360 / ids.length, speed,
    parent: "parent", size: 50, nearSize: 104, focusSize: 136,
  }));
}

export const planets: Planet[] = [
  { ...main, id: "parent", radius: 0, angle: 0, speed: 0, size: 276 },
  ...mainPlanets(["cards", "atm", "pos", "gateway", "paydar"], 255, -90, -3),
  ...mainPlanets(["wealth", "neobank", "finotech", "bamdad", "damavand", "sagal", "lendo", "infon", "razi", "timcheh"], 420, -72, 2),
  ...clusters.flatMap((cluster): Planet[] => [
    { ...cluster, radius: 0, angle: 0, speed: 0, size: cluster.hubSize },
    ...cluster.members.map((id, index) => ({
      ...cluster, id, radius: cluster.track, angle: "start" in cluster ? cluster.start : 20 + index * 360 / cluster.members.length,
      parent: cluster.id, size: cluster.id === "finnova" ? 50 : 38,
      nearSize: cluster.id === "finnova" ? 96 : 54, focusSize: cluster.hubSize,
    })),
  ]),
];

export const rings: (Orbit & { strong: boolean; drift?: number; offset?: number })[] = [
  ...[130, 190, 255, 340, 420, 429].map((radius) => ({ ...main, radius, strong: radius === 255 || radius === 420 })),
  ...clusters.flatMap((cluster, index) => [
    { ...cluster, strong: true },
    { ...cluster, radius: cluster.radius + 8, strong: false },
    { ...cluster, radius: cluster.track, strong: false },
    { ...cluster, radius: cluster.radius * .62, drift: index * 1.7, offset: cluster.radius * .3, strong: false },
    { ...cluster, radius: cluster.radius * .36, drift: index * 1.7 + 1, offset: -cluster.radius * .22, strong: false },
  ]),
];

export const axes: [Point, Point][] = [
  [[-1300, 0, 0], [1300, 0, 0]],
  [[0, -700, 0], [0, 700, 0]],
  [[0, 0, -520], [0, 0, 520]],
  ...clusters.map(({ center: [x, y, z] }): [Point, Point] => [
    [-x * .45, -y * .45, -z * .45], [x * 3, y * 3, z * 3],
  ]),
];

export const sparks = Array.from({ length: 7 }, (_, index) => ({
  ...main, radius: [190, 340, 420][index % 3], angle: index * 51,
  speed: (index % 2 ? 1 : -1) * (3 + index % 3),
}));

export function createCamera(yaw: number, pitch: number) {
  const cosYaw = Math.cos(yaw * degrees);
  const sinYaw = Math.sin(yaw * degrees);
  const cosPitch = Math.cos(pitch * degrees);
  const sinPitch = Math.sin(pitch * degrees);

  function project([x, y, z]: Point) {
    const horizontal = x * cosYaw + z * sinYaw;
    const rotatedZ = -x * sinYaw + z * cosYaw;
    const vertical = y * cosPitch + rotatedZ * sinPitch;
    const depth = (-y * sinPitch + rotatedZ * cosPitch) * .92;
    const scale = 1500 / (1500 - depth);

    return { x: 1073 + horizontal * .92 * scale, y: 548 + vertical * .92 * scale, depth, scale };
  }

  function position({ center, radius, tilt }: Orbit, angle: number, offsetX = 0, offsetZ = 0) {
    const x = offsetX + radius * Math.cos(angle * degrees);
    const z = offsetZ + radius * Math.sin(angle * degrees);
    const y = z * Math.sin(28 * degrees);
    const rotation = tilt * degrees;

    return project([
      center[0] + x * Math.cos(rotation) - y * Math.sin(rotation),
      center[1] + x * Math.sin(rotation) + y * Math.cos(rotation),
      center[2] + z * Math.cos(28 * degrees),
    ]);
  }

  function path(orbit: Orbit, offsetX = 0, offsetZ = 0) {
    const points = [];
    for (let angle = 0; angle < 360; angle += 5) {
      const { x, y } = position(orbit, angle, offsetX, offsetZ);
      points.push(`${x.toFixed(1)} ${y.toFixed(1)}`);
    }
    return `M${points.join("L")}Z`;
  }

  return { project, position, path };
}
