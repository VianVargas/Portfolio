import { useId } from "react";
import { Anim, C, Frame, Label, Pill, Scene } from "./primitives";

const TYPES = ["A+", "A−", "B+", "B−", "AB+", "AB−", "O+", "O−"];
const NEEDED = "O−";

const DONORS = [
  { initial: "A", name: "Donor A", status: "Priority match" },
  { initial: "B", name: "Donor B", status: "Available" },
  { initial: "C", name: "Donor C", status: "Available" },
];

const DROP =
  "M130 118C170 178 206 222 206 272A76 76 0 0 1 54 272C54 222 90 178 130 118Z";

function BloodDrop() {
  const clipId = useId();
  return (
    <>
      <clipPath id={clipId}>
        <path d={DROP} />
      </clipPath>
      <path d={DROP} fill="#e4ecf5" />
      <g clipPath={`url(#${clipId})`}>
        <Anim name="fill" at={500}>
          <rect x={50} y={210} width={160} height={150} fill={C.red} />
        </Anim>
      </g>
      <Label
        x={130}
        y={290}
        size={38}
        weight={700}
        fill={C.white}
        anchor="middle"
      >
        {NEEDED}
      </Label>
      <Label x={130} y={392} size={15} fill={C.slate} anchor="middle">
        Blood type needed
      </Label>
    </>
  );
}

interface TypeGridProps {
  x: number;
  y: number;
  columns: number;
  width: number;
}

function TypeGrid({ x, y, columns, width }: TypeGridProps) {
  return TYPES.map((type, index) => {
    const left = x + (index % columns) * (width + 12);
    const top = y + Math.floor(index / columns) * 52;
    return (
      <g key={type}>
        <rect
          x={left}
          y={top}
          width={width}
          height={40}
          rx={4}
          fill={C.panel}
        />
        <Label
          x={left + width / 2}
          y={top + 26}
          size={16}
          weight={600}
          anchor="middle"
        >
          {type}
        </Label>
        {type === NEEDED && (
          <Anim name="pop" at={1100}>
            <Pill
              x={left}
              y={top}
              width={width}
              height={40}
              size={16}
              fill={C.ink}
              color={C.paper}
            >
              {type}
            </Pill>
          </Anim>
        )}
      </g>
    );
  });
}

interface DonorsProps {
  x: number;
  y: number;
  right: number;
  typeX: number;
  pitch: number;
}

function Donors({ x, y, right, typeX, pitch }: DonorsProps) {
  return DONORS.map(({ initial, name, status }, index) => {
    const top = y + index * pitch;
    return (
      <g key={name}>
        <Anim name="row" at={1700 + index * 250}>
          <path d={`M${x} ${top}H${right}`} stroke={C.line} />
          <circle cx={x + 26} cy={top + 41} r={20} fill={C.sky} />
          <Label
            x={x + 26}
            y={top + 47}
            size={16}
            weight={700}
            anchor="middle"
          >
            {initial}
          </Label>
          <Label x={x + 62} y={top + 36} size={17} weight={600}>
            {name}
          </Label>
          <Label x={x + 62} y={top + 58} size={14} fill={C.slate}>
            {status}
          </Label>
          <Label x={typeX} y={top + 47} size={18} weight={700} fill={C.red}>
            {NEEDED}
          </Label>
        </Anim>
        {index === 0 && (
          <Anim name="pop" at={2900}>
            <Pill
              x={right - 120}
              y={top + 22}
              width={120}
              height={38}
              fill={C.royal}
              color={C.white}
            >
              Matched
            </Pill>
          </Anim>
        )}
      </g>
    );
  });
}

function Full() {
  return (
    <Frame width={800} height={500} background={C.white}>
      <Label x={36} y={54} size={24} weight={700}>
        Find a donor
      </Label>
      <BloodDrop />
      <TypeGrid x={276} y={92} columns={4} width={112} />
      <Donors x={276} y={226} right={760} typeX={560} pitch={82} />
    </Frame>
  );
}

function Compact() {
  return (
    <Frame width={400} height={618} background={C.white}>
      <Label x={20} y={46} size={24} weight={700}>
        Find a donor
      </Label>
      <g transform="translate(-30 -42)">
        <BloodDrop />
      </g>
      <TypeGrid x={212} y={102} columns={2} width={78} />
      <Donors x={16} y={374} right={384} typeX={212} pitch={80} />
    </Frame>
  );
}

export default function Lifestream() {
  return <Scene full={<Full />} compact={<Compact />} />;
}
