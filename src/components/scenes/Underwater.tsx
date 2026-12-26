import { Anim, C, Frame, Scene } from "./primitives";

const CORAL_BLUE = "#8fdcf0";
const SUB_SHADE = "#e0a92e";

const FISH = [
  { x: 840, y: 150, scale: 1, color: C.sky, at: 300, from: "500px" },
  { x: 930, y: 205, scale: 0.7, color: C.sky, at: 500, from: "520px" },
  { x: 1210, y: 120, scale: 0.8, color: C.coral, at: 200, from: "420px" },
  { x: 700, y: 330, scale: 0.8, color: C.coral, at: 700, from: "640px" },
  { x: 1260, y: 480, scale: 1.1, color: C.sky, at: 400, from: "380px" },
  { x: 610, y: 190, scale: 0.6, color: C.mist, at: 900, from: "700px" },
];

const BUBBLES = [
  { cx: 770, cy: 300, r: 9 },
  { cx: 748, cy: 262, r: 6 },
  { cx: 784, cy: 232, r: 12 },
  { cx: 756, cy: 190, r: 7 },
  { cx: 790, cy: 150, r: 5 },
];

const CORALS = [
  { d: "M700 640V520m0 54l-26-38.4m26 12l28-48", color: C.coral, at: 1000 },
  { d: "M1180 640V480m0 72l-26-51.2m26 16l28-64", color: C.coral, at: 1200 },
  { d: "M1250 640V550m0 40.5l-26-28.8m26 9l28-36", color: C.sun, at: 1350 },
  {
    d: "M1370 640V510m0 58.5l-26-41.6m26 13l28-52",
    color: CORAL_BLUE,
    at: 1500,
  },
  { d: "M790 640V560m0 36l-26-25.6m26 8l28-32", color: CORAL_BLUE, at: 1150 },
];

export default function Underwater() {
  return (
    <Scene
      full={
        <Frame width={1440} height={700} background="#3581cf">
          <path
            d="M0 130Q240 90 480 130T960 130T1440 130V700H0Z"
            fill="#2f74c0"
          />
          <path
            d="M0 290Q240 250 480 290T960 290T1440 290V700H0Z"
            fill="#2764ab"
          />
          <path
            d="M0 450Q240 420 480 450T960 450T1440 450V700H0Z"
            fill={C.royal}
          />
          <Anim name="night" at={3200}>
            <rect width={1440} height={700} fill={C.ink} opacity={0.5} />
          </Anim>

          {FISH.map(({ x, y, scale, color, at, from }) => (
            <Anim key={x} name="swim" at={at} from={from}>
              <g transform={`translate(${x} ${y}) scale(${scale})`}>
                <path d="M0 0q34-30 74 0-40 30-74 0Z" fill={color} />
                <path d="M66 0l28-18v36z" fill={color} />
                <circle cx={18} cy={-4} r={4} fill={C.ink} />
              </g>
            </Anim>
          ))}

          <Anim name="fade" at={4200}>
            <path
              d="M1105 372 1440 270V520Z"
              fill={C.sun}
              opacity={0.35}
            />
          </Anim>
          {BUBBLES.map((bubble, index) => (
            <Anim key={bubble.cy} name="rise" at={2600 + index * 220}>
              <circle {...bubble} fill="none" stroke={C.glass} strokeWidth={3} />
            </Anim>
          ))}

          <Anim name="swim" at={0} duration={4000} from="-900px">
            <path
              d="M930 300v-46h46"
              stroke={C.sun}
              strokeWidth={14}
              fill="none"
              strokeLinejoin="round"
            />
            <rect
              x={900}
              y={292}
              width={90}
              height={40}
              rx={8}
              fill={SUB_SHADE}
            />
            <rect
              x={820}
              y={322}
              width={290}
              height={116}
              rx={58}
              fill={C.sun}
            />
            <path d="M836 380l-44-40v80z" fill={SUB_SHADE} />
            <path
              d="M786 332v96"
              stroke={C.ink}
              strokeWidth={10}
              strokeLinecap="round"
            />
            <circle cx={1030} cy={372} r={30} fill={C.ink} />
            <circle cx={1030} cy={372} r={21} fill={C.sky} />
            <circle cx={946} cy={376} r={18} fill={C.ink} />
            <circle cx={946} cy={376} r={11} fill={C.sky} />
          </Anim>

          {CORALS.map(({ d, color, at }) => (
            <Anim key={d} name="lift" at={at}>
              <path
                d={d}
                stroke={color}
                strokeWidth={16}
                strokeLinecap="round"
                strokeLinejoin="round"
                fill="none"
              />
            </Anim>
          ))}
          <path d="M0 640Q300 600 620 634T1440 620V700H0Z" fill={C.ink} />
        </Frame>
      }
    />
  );
}
