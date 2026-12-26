import { Anim, C, Frame, Label, Pill, Scene } from "./primitives";

const LINES = [
  { name: "Pizza", price: "36 XLM" },
  { name: "Drinks", price: "18 XLM" },
  { name: "Dessert", price: "6 XLM" },
];

const PEOPLE = [
  { name: "You", initial: "Y", color: C.sun },
  { name: "Friend 1", initial: "1", color: C.sky },
  { name: "Friend 2", initial: "2", color: C.white },
];

const drawnAt = (index: number) => 2100 + index * 300;
const paidAt = (index: number) => 3500 + index * 350;

function Receipt() {
  return (
    <>
      <Anim name="drop" at={200}>
        <path
          d="M60 60H330V430l-22.500-16-22.500 16-22.500-16-22.500 16-22.500-16-22.500 16-22.500-16-22.500 16-22.500-16-22.500 16-22.500-16-22.500 16Z"
          fill={C.white}
        />
        <Label x={88} y={104} size={20} weight={700}>
          Dinner receipt
        </Label>
        <path d="M88 124H302M88 268H302" stroke={C.line} />
      </Anim>
      {LINES.map(({ name, price }, index) => (
        <Anim key={name} name="rise" at={700 + index * 250}>
          <Label x={88} y={160 + index * 38} size={17}>
            {name}
          </Label>
          <Label x={302} y={160 + index * 38} size={17} weight={600} anchor="end">
            {price}
          </Label>
        </Anim>
      ))}
      <Anim name="rise" at={1500}>
        <Label x={88} y={308} size={16} fill={C.slate}>
          Total
        </Label>
        <Label x={302} y={310} size={25} weight={700} anchor="end">
          60 XLM
        </Label>
      </Anim>
      <Anim name="rise" at={1750}>
        <Label x={88} y={350} size={16} weight={700} fill={C.royal}>
          Split 3 ways
        </Label>
      </Anim>
    </>
  );
}

function Connector({ d, at }: { d: string; at: number }) {
  return (
    <Anim name="draw" at={at}>
      <path
        d={d}
        pathLength={1}
        strokeDasharray={1}
        stroke={C.white}
        strokeWidth={4}
        fill="none"
      />
    </Anim>
  );
}

function Full() {
  return (
    <Frame width={800} height={500} background={C.azure}>
      <Receipt />
      {PEOPLE.map(({ name, initial, color }, index) => {
        const y = 112 + index * 138;
        return (
          <g key={name}>
            <Connector d={`M330 250L470 ${y}`} at={drawnAt(index)} />
            <Anim name="pop" at={drawnAt(index) + 250}>
              <rect
                x={470}
                y={y - 46}
                width={274}
                height={92}
                rx={4}
                fill={C.ink}
              />
              <circle cx={514} cy={y} r={24} fill={color} />
              <Label x={514} y={y + 7} size={18} weight={700} anchor="middle">
                {initial}
              </Label>
              <Label x={554} y={y - 4} size={17} weight={700} fill={C.paper}>
                {name}
              </Label>
              <Label x={554} y={y + 20} size={16} fill={C.haze}>
                20 XLM
              </Label>
            </Anim>
            <Anim name="pop" at={paidAt(index)}>
              <Pill x={664} y={y - 16} width={64} height={32} fill={C.green}>
                Paid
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
    <Frame width={400} height={638} background={C.azure}>
      <g transform="translate(5 -32)">
        <Receipt />
      </g>
      {PEOPLE.map(({ name, initial, color }, index) => {
        const x = 76 + index * 124;
        return (
          <g key={name}>
            <Connector d={`M200 390L${x} 452`} at={drawnAt(index)} />
            <Anim name="pop" at={drawnAt(index) + 250}>
              <rect
                x={x - 56}
                y={450}
                width={112}
                height={160}
                rx={4}
                fill={C.ink}
              />
              <circle cx={x} cy={484} r={20} fill={color} />
              <Label x={x} y={490} size={17} weight={700} anchor="middle">
                {initial}
              </Label>
              <Label
                x={x}
                y={530}
                size={17}
                weight={700}
                fill={C.paper}
                anchor="middle"
              >
                {name}
              </Label>
              <Label x={x} y={553} size={16} fill={C.haze} anchor="middle">
                20 XLM
              </Label>
            </Anim>
            <Anim name="pop" at={paidAt(index)}>
              <Pill
                x={x - 32}
                y={566}
                width={64}
                height={30}
                size={16}
                fill={C.green}
              >
                Paid
              </Pill>
            </Anim>
          </g>
        );
      })}
    </Frame>
  );
}

export default function Splittr() {
  return <Scene full={<Full />} compact={<Compact />} />;
}
