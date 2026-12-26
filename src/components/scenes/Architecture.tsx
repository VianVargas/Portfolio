import { Anim, C, Frame, Label, Scene } from "./primitives";

const TAGLINE = [
  { text: "Drawn.", x: 32, at: 400 },
  { text: "Built.", x: 144, at: 1200 },
  { text: "Lived in.", x: 230, at: 2500 },
];

function Tagline() {
  return TAGLINE.map(({ text, x, at }) => (
    <Anim key={text} name="rise" at={at}>
      <Label x={x} y={116} size={32} weight={700}>
        {text}
      </Label>
    </Anim>
  ));
}

// The frame is the colour of the ground, so no sky shows at the bottom edge
// where the drawing meets the text block below it.
function Landscape() {
  return (
    <>
      <path
        d="M0 330 130 250 250 322 380 270 520 330 800 262V410H0Z"
        fill="#6db0ec"
      />
      <rect y={408} width={800} height={92} fill={C.navy} />
    </>
  );
}

function House() {
  return (
    <>
      <Anim name="lift" at={300}>
        <path d="M200 332H400V410H200Z" fill={C.mist} />
      </Anim>
      <Anim name="lift" at={420}>
        <path d="M400 332H560V410H400Z" fill={C.royal} />
      </Anim>
      <Anim name="lift" at={560}>
        <path d="M600 252h10v158h-10z" fill={C.haze} />
      </Anim>
      <Anim name="drop" at={800}>
        <path d="M170 318H560V332H170Z" fill={C.ink} />
      </Anim>
      <Anim name="lift" at={1100}>
        <path d="M270 252H620V318H270Z" fill={C.paper} />
      </Anim>
      <Anim name="drop" at={1400}>
        <path d="M250 236H640V252H250Z" fill={C.ink} />
      </Anim>
      <Anim name="fade" at={1800}>
        <path d="M290 262H420V318H290Z" fill={C.bar} />
        <path
          d="M355 262v56M290 290h130"
          stroke={C.paper}
          strokeWidth={3}
        />
        <path d="M350 350h34v60h-34z" fill={C.ink} />
      </Anim>
      <Anim name="fade" at={2300}>
        <path d="M450 262H600V318H450Z" fill={C.sun} />
        <path d="M500 262v56M550 262v56" stroke={C.ink} strokeWidth={3} />
      </Anim>
      <Anim name="fade" at={2550}>
        <path d="M216 344H330V410H216Z" fill={C.sun} />
        <path d="M254 344v66M292 344v66" stroke={C.ink} strokeWidth={3} />
      </Anim>
      <Anim name="grow" at={2000}>
        <rect x={590} y={410} width={170} height={14} fill="#6fd0ff" />
      </Anim>
    </>
  );
}

function Sun({ cx }: { cx: number }) {
  return (
    <Anim name="sun" at={1900}>
      <circle cx={cx} cy={150} r={38} fill={C.white} opacity={0.8} />
    </Anim>
  );
}

function Full() {
  return (
    <Frame width={800} height={500} background={C.navy}>
      <rect width={800} height={410} fill={C.sky} />
      <Sun cx={668} />
      <Landscape />
      <House />
      <Anim name="lift" at={1500}>
        <path d="M87 410V326h6v84z" fill={C.ink} />
      </Anim>
      <Anim name="lift" at={1600}>
        <path d="M90 220 126 330H54Z" fill={C.royal} />
      </Anim>
      <Anim name="lift" at={1650}>
        <path d="M721 408V350h6v58z" fill={C.ink} />
      </Anim>
      <Anim name="lift" at={1750}>
        <path d="M724 276 754 356H694Z" fill={C.royal} />
      </Anim>
      <rect width={800} height={60} fill={C.paper} />
      <Label x={32} y={37} size={18} weight={700}>
        Architecture studio
      </Label>
      <Label x={560} y={37} size={15}>
        Projects
      </Label>
      <Label x={646} y={37} size={15}>
        About
      </Label>
      <Label x={718} y={37} size={15}>
        Contact
      </Label>
      <Tagline />
    </Frame>
  );
}

function Compact() {
  return (
    <Frame width={500} height={490} background={C.navy}>
      <rect width={500} height={400} fill={C.sky} />
      <Sun cx={436} />
      <g transform="translate(-155 -10)">
        <Landscape />
        <House />
      </g>
      <rect width={500} height={60} fill={C.paper} />
      <Label x={32} y={38} size={20} weight={700}>
        Architecture studio
      </Label>
      <path d="M440 23h28M440 31h28M440 39h28" stroke={C.ink} strokeWidth={3} />
      <Tagline />
    </Frame>
  );
}

export default function Architecture() {
  return <Scene full={<Full />} compact={<Compact />} />;
}
