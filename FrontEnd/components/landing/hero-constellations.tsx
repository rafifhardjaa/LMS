type Point = [number, number];

type Constellation = {
  viewBox: string;
  points: Point[];
  edges: [number, number][];
};

const SAGITTARIUS: Constellation = {
  viewBox: "0 0 320 270",
  points: [
    [78, 30],
    [112, 52],
    [128, 48],
    [214, 30],
    [148, 82],
    [180, 70],
    [196, 76],
    [168, 100],
    [148, 115],
    [132, 96],
    [212, 112],
    [245, 114],
    [280, 82],
    [206, 142],
    [225, 162],
    [92, 92],
    [58, 112],
    [36, 138],
    [74, 188],
    [92, 216],
    [122, 196],
    [144, 236],
  ],
  edges: [
    [0, 1],
    [1, 2],
    [2, 4],
    [2, 5],
    [3, 6],
    [5, 6],
    [4, 7],
    [7, 6],
    [7, 8],
    [6, 10],
    [10, 11],
    [11, 12],
    [10, 13],
    [13, 14],
    [8, 9],
    [9, 15],
    [15, 16],
    [16, 17],
    [17, 18],
    [18, 19],
    [19, 20],
    [19, 21],
  ],
};

const SCORPIO: Constellation = {
  viewBox: "0 0 320 270",
  points: [
    [56, 168],
    [42, 180],
    [68, 212],
    [108, 215],
    [144, 205],
    [162, 132],
    [190, 96],
    [202, 82],
    [224, 74],
    [274, 48],
    [254, 24],
    [276, 82],
    [279, 110],
  ],
  edges: [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4],
    [4, 5],
    [5, 6],
    [6, 7],
    [7, 8],
    [8, 9],
    [10, 9],
    [9, 11],
    [11, 12],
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
            stroke="rgba(255, 255, 255, 0.24)"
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
      <div className="landing-constellation absolute right-[12%] top-[7%] hidden w-[220px] lg:block">
        <ConstellationSvg data={SCORPIO} />
      </div>
    </div>
  );
}
