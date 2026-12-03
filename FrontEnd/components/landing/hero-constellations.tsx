type Point = [number, number];

type Constellation = {
  viewBox: string;
  points: Point[];
  edges: [number, number][];
};

const SAGITTARIUS: Constellation = {
  viewBox: "0 0 200 180",
  points: [
    [70, 88],
    [112, 72],
    [148, 92],
    [140, 128],
    [98, 140],
    [66, 118],
    [98, 42],
    [172, 82],
    [182, 56],
    [158, 42],
    [42, 104],
    [22, 118],
    [84, 168],
    [126, 170],
  ],
  edges: [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 0],
    [0, 6],
    [6, 1],
    [2, 7],
    [7, 8],
    [8, 9],
    [9, 1],
    [5, 10],
    [10, 11],
    [4, 12],
    [3, 13],
  ],
};

const PISCES: Constellation = {
  viewBox: "0 0 140 190",
  points: [
    [40, 38],
    [68, 26],
    [94, 42],
    [82, 68],
    [50, 64],
    [72, 100],
    [86, 128],
    [120, 156],
    [36, 160],
  ],
  edges: [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 0],
    [3, 5],
    [5, 6],
    [6, 7],
    [7, 8],
    [8, 5],
  ],
};

function ConstellationSvg({ data }: { data: Constellation }) {
  return (
    <svg
      aria-hidden="true"
      viewBox={data.viewBox}
      fill="none"
      className="h-auto w-full"
    >
      {data.edges.map(([a, b], index) => {
        const [x1, y1] = data.points[a];
        const [x2, y2] = data.points[b];

        return (
          <line
            key={`edge-${index}`}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke="rgba(255, 255, 255, 0.22)"
            strokeWidth={1}
            vectorEffect="non-scaling-stroke"
          />
        );
      })}
      {data.points.map(([x, y], index) => (
        <circle
          key={`node-${index}`}
          cx={x}
          cy={y}
          r={2}
          fill={index % 3 === 0 ? "#d1fae5" : "#ffffff"}
          fillOpacity={0.9}
        />
      ))}
    </svg>
  );
}

export function HeroConstellations() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="landing-constellation absolute left-[3%] top-[54%] hidden w-[250px] lg:block">
        <ConstellationSvg data={SAGITTARIUS} />
      </div>
      <div className="landing-constellation absolute right-[12%] top-[7%] hidden w-[170px] lg:block">
        <ConstellationSvg data={PISCES} />
      </div>
    </div>
  );
}
