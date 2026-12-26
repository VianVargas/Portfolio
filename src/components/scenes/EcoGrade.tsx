import { Anim, C, Frame, Label, Pill, Scene } from "./primitives";

const ITEMS = [
  {
    name: "PET Bottle",
    grade: "High Value",
    color: C.green,
    level: 10,
    box: { x: 86, y: 152, width: 92, height: 224 },
    labelWidth: 99,
    compactLabelWidth: 111,
  },
  {
    name: "Tin-Steel Can",
    grade: "Low Value",
    color: C.sun,
    level: 56,
    box: { x: 236, y: 230, width: 84, height: 152 },
    labelWidth: 122,
    compactLabelWidth: 137,
  },
  {
    name: "LDPE",
    grade: "Rejected",
    color: C.coral,
    level: 76,
    box: { x: 400, y: 270, width: 112, height: 112 },
    labelWidth: 53,
    compactLabelWidth: 58,
  },
];

const ROLLERS = [20, 80, 140, 200, 260, 320, 380, 440, 500];

/** When each item is detected. */
const detectedAt = (index: number) => 1500 + index * 1250;

function Belt() {
  return (
    <>
      <path d="M0 372H560V500H0Z" fill={C.navy} />
      <rect y={372} width={560} height={10} fill={C.ink} />
      {ROLLERS.map((cx) => (
        <circle key={cx} cx={cx} cy={440} r={15} fill={C.royal} />
      ))}
      <rect y={412} width={560} height={8} fill={C.ink} />
      <Anim name="belt" at={0}>
        <g transform="translate(10 112) scale(.6)">
          <path
            d="M186 104h38v26q0 14 14 30 22 24 22 54v190q0 18-18 18h-74q-18 0-18-18V214q0-30 22-54 14-16 14-30z"
            fill={C.glass}
          />
          <rect x={182} y={84} width={46} height={26} rx={4} fill={C.white} />
          <path d="M150 236h110v82H150z" fill={C.ink} />
          <path d="M150 262h110v14H150z" fill={C.white} />
          <path
            d="M168 200q2-20 16-34v230h-16z"
            fill={C.white}
            opacity={0.5}
          />
        </g>
        <g transform="translate(-4 100) scale(.67)">
          <path
            d="M372 222l10-14h76l10 14v182l-10 14h-76l-10-14z"
            fill={C.sun}
          />
          <path
            d="M372 222h96v12h-96zM372 392h96v12h-96z"
            fill={C.ink}
            opacity={0.75}
          />
          <path d="M372 330 468 262v50l-96 68z" fill={C.ink} />
          <path
            d="M432 350q18-8 22 10t-16 18-6-28M392 250q12-4 14 8t-14 8"
            fill="#7a5a2c"
          />
        </g>
        <g transform="translate(30 98) scale(.65)">
          <path
            d="M590 300l14-20 24 12 30-14 20 16 28-8 10 34-8 28 14 30-20 40-34-6-28 10-30-12-22 4-10-36 8-30z"
            fill={C.mist}
          />
          <path
            d="M618 330q30-22 60 4 18 30-10 48-34 12-50-10z"
            fill="#7a5a2c"
          />
        </g>
      </Anim>
    </>
  );
}

function Detections({ isCompact = false }: { isCompact?: boolean }) {
  return ITEMS.map(({ name, box, labelWidth, compactLabelWidth }, index) => (
    <Anim key={name} name="snap" at={detectedAt(index)}>
      <rect {...box} fill="none" stroke={C.white} strokeWidth={3.5} />
      <rect
        x={box.x - 1.7}
        y={box.y - 28}
        width={isCompact ? compactLabelWidth : labelWidth}
        height={28}
        fill={C.white}
      />
      <Label x={box.x + 9} y={box.y - 9} size={isCompact ? 16 : 14} weight={700}>
        {name}
      </Label>
    </Anim>
  ));
}

function Full() {
  return (
    <Frame width={800} height={500} background={C.azure}>
      <Belt />
      <rect x={560} width={240} height={500} fill={C.ink} />
      <Label x={584} y={48} size={20} weight={700} fill={C.paper}>
        Detected
      </Label>
      <Detections />
      {ITEMS.map(({ name, grade, color, level }, index) => {
        const y = 84 + index * 134;
        const at = detectedAt(index);
        return (
          <g key={name}>
            <path d={`M584 ${y}H776`} stroke={C.darkLine} />
            <Anim name="rise" at={at + 300}>
              <Label x={584} y={y + 34} size={18} weight={700} fill={C.paper}>
                {name}
              </Label>
              <Label x={584} y={y + 58} size={14} fill={C.haze}>
                Contamination
              </Label>
            </Anim>
            <rect
              x={690}
              y={y + 48}
              width={86}
              height={10}
              rx={2}
              fill={C.darkLine}
            />
            <Anim name="grow" at={at + 450}>
              <rect
                x={690}
                y={y + 48}
                width={level}
                height={10}
                rx={2}
                fill={color}
              />
            </Anim>
            <Anim name="pop" at={at + 850}>
              <Pill x={584} y={y + 76} width={112} height={32} fill={color}>
                {grade}
              </Pill>
            </Anim>
          </g>
        );
      })}
    </Frame>
  );
}

function Compact() {
  return (
    <Frame width={460} height={630} background={C.azure}>
      <g transform="translate(-70 -90)">
        <Belt />
      </g>
      <rect y={390} width={460} height={240} fill={C.ink} />
      <g transform="translate(-70 -90)">
        <Detections isCompact />
      </g>
      {ITEMS.map(({ name, grade, color, level }, index) => {
        const y = 390 + index * 80;
        const at = detectedAt(index);
        return (
          <g key={name}>
            {index > 0 && <path d={`M24 ${y}H436`} stroke={C.darkLine} />}
            <Anim name="rise" at={at + 300}>
              <Label x={24} y={y + 33} size={20} weight={700} fill={C.paper}>
                {name}
              </Label>
              <Label x={24} y={y + 59} size={18} fill={C.haze}>
                Contamination
              </Label>
            </Anim>
            <rect
              x={160}
              y={y + 48}
              width={129}
              height={10}
              rx={2}
              fill={C.darkLine}
            />
            <Anim name="grow" at={at + 450}>
              <rect
                x={160}
                y={y + 48}
                width={level * 1.5}
                height={10}
                rx={2}
                fill={color}
              />
            </Anim>
            <Anim name="pop" at={at + 850}>
              <Pill
                x={316}
                y={y + 21}
                width={120}
                height={38}
                size={18}
                fill={color}
              >
                {grade}
              </Pill>
            </Anim>
          </g>
        );
      })}
    </Frame>
  );
}

export default function EcoGrade() {
  return <Scene full={<Full />} compact={<Compact />} />;
}
