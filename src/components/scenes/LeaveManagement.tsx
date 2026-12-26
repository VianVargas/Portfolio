import { Anim, C, Frame, Label, Pill, Scene } from "./primitives";

const LEDGER = [
  {
    period: "October",
    detail: "Credit",
    vacation: "+1.250",
    sick: "+1.250",
    balance: "10.000",
  },
  {
    period: "November",
    detail: "Credit",
    vacation: "+1.250",
    sick: "+1.250",
    balance: "11.250",
  },
  {
    period: "December",
    detail: "Credit",
    vacation: "+1.250",
    sick: "+1.250",
    balance: "12.500",
    at: 1200,
    fill: C.highlight,
  },
  {
    period: "Dec 14 to 15",
    detail: "Vacation leave",
    vacation: "−2.000",
    sick: "",
    balance: "10.500",
    at: 3900,
    fill: "#fff3d2",
  },
];

type LedgerRow = (typeof LEDGER)[number];

interface CardProps {
  x: number;
  y: number;
  width: number;
  title: string;
}

function BalanceCard({ x, y, width, title }: CardProps) {
  return (
    <>
      <rect
        x={x}
        y={y}
        width={width}
        height={92}
        fill={C.white}
        stroke={C.line}
      />
      <Label x={x + 16} y={y + 28} size={14} fill={C.slate}>
        {title}
      </Label>
    </>
  );
}

/** The credit is added, then the leave is taken off. */
function VacationBalance({ x, y }: { x: number; y: number }) {
  return (
    <>
      <Anim name="gone" at={1500}>
        <Label x={x} y={y} size={28} weight={700}>
          11.250
        </Label>
      </Anim>
      <Anim name="blip" at={1600} duration={2500}>
        <Label x={x} y={y} size={28} weight={700}>
          12.500
        </Label>
      </Anim>
      <Anim name="rise" at={4100}>
        <Label x={x} y={y} size={28} weight={700}>
          10.500
        </Label>
      </Anim>
    </>
  );
}

function SickBalance({ x, y }: { x: number; y: number }) {
  return (
    <>
      <Anim name="gone" at={1500}>
        <Label x={x} y={y} size={28} weight={700}>
          8.750
        </Label>
      </Anim>
      <Anim name="rise" at={1620}>
        <Label x={x} y={y} size={28} weight={700}>
          10.000
        </Label>
      </Anim>
    </>
  );
}

function FullRow({ row, y }: { row: LedgerRow; y: number }) {
  return (
    <>
      <rect x={32} y={y} width={558} height={52} fill={row.fill ?? C.white} />
      <Label x={48} y={y + 32} size={16} weight={600}>
        {row.period}
      </Label>
      <Label x={200} y={y + 32} size={15} fill={C.slate}>
        {row.detail}
      </Label>
      <Label x={430} y={y + 32} size={16} anchor="end">
        {row.vacation}
      </Label>
      <Label x={500} y={y + 32} size={16} anchor="end">
        {row.sick}
      </Label>
      <Label x={574} y={y + 32} size={16} weight={700} anchor="end">
        {row.balance}
      </Label>
      <path d={`M32 ${y + 52}H590`} stroke={C.line} />
    </>
  );
}

function Field({ y, title, value }: { y: number; title: string; value: string }) {
  return (
    <>
      <Label x={628} y={y} size={13} fill={C.slate}>
        {title}
      </Label>
      <rect x={628} y={y + 10} width={124} height={34} rx={3} fill={C.panel} />
      <Label x={638} y={y + 32} size={15} weight={600}>
        {value}
      </Label>
    </>
  );
}

function Full() {
  return (
    <Frame width={800} height={492} background={C.paper}>
      <Label x={32} y={50} size={24} weight={700}>
        Leave card
      </Label>
      <Label x={32} y={76} size={15} fill={C.slate}>
        Sample employee
      </Label>
      <Pill
        x={620}
        y={28}
        width={148}
        height={42}
        size={16}
        fill={C.royal}
        color={C.white}
      >
        Record leave
      </Pill>

      <BalanceCard x={32} y={100} width={178} title="Vacation leave" />
      <VacationBalance x={48} y={168} />
      <BalanceCard x={222} y={100} width={178} title="Sick leave" />
      <SickBalance x={238} y={168} />
      <BalanceCard x={412} y={100} width={178} title="Forced leave left" />
      <Label x={428} y={168} size={28} weight={700}>
        5
      </Label>
      <Label x={450} y={168} size={14} fill={C.slate}>
        of 5 days
      </Label>

      <rect x={32} y={216} width={558} height={38} fill={C.ink} />
      <Label x={48} y={241} size={14} weight={600} fill={C.paper}>
        Period
      </Label>
      <Label x={200} y={241} size={14} weight={600} fill={C.paper}>
        Particulars
      </Label>
      <Label x={430} y={241} size={14} weight={600} fill={C.paper} anchor="end">
        Vacation
      </Label>
      <Label x={500} y={241} size={14} weight={600} fill={C.paper} anchor="end">
        Sick
      </Label>
      <Label x={574} y={241} size={14} weight={600} fill={C.paper} anchor="end">
        Balance
      </Label>
      {LEDGER.map((row, index) => {
        const content = <FullRow row={row} y={254 + index * 52} />;
        return row.at === undefined ? (
          <g key={row.period}>{content}</g>
        ) : (
          <Anim key={row.period} name="row" at={row.at}>
            {content}
          </Anim>
        );
      })}

      <Anim name="rise" at={2400}>
        <rect
          x={612}
          y={92}
          width={156}
          height={370}
          fill={C.white}
          stroke={C.line}
        />
        <Label x={628} y={124} size={16} weight={700}>
          Record leave
        </Label>
        <Field y={156} title="Type" value="Vacation" />
        <Field y={228} title="Dates" value="Dec 14 to 15" />
        <Label x={628} y={300} size={13} fill={C.slate}>
          Days
        </Label>
        <Label x={628} y={324} size={20} weight={700}>
          2
        </Label>
        <Label x={628} y={356} size={13} fill={C.slate}>
          Credit left
        </Label>
        <Label x={628} y={380} size={20} weight={700}>
          10.500
        </Label>
        <Anim name="press" at={3500}>
          <Pill
            x={628}
            y={404}
            width={124}
            height={42}
            fill={C.royal}
            color={C.white}
          >
            Record
          </Pill>
        </Anim>
      </Anim>
    </Frame>
  );
}

function CompactRow({ row, y }: { row: LedgerRow; y: number }) {
  return (
    <>
      <rect x={16} y={y} width={368} height={62} fill={row.fill ?? C.white} />
      <Label x={32} y={y + 27} size={16} weight={600}>
        {row.period}
      </Label>
      <Label x={32} y={y + 48} size={14} fill={C.slate}>
        {row.detail}
      </Label>
      <Label x={272} y={y + 37} size={17} anchor="end">
        {row.vacation}
      </Label>
      <Label x={368} y={y + 37} size={17} weight={700} anchor="end">
        {row.balance}
      </Label>
      <path d={`M16 ${y + 62}H384`} stroke={C.line} />
    </>
  );
}

function Compact() {
  return (
    <Frame width={400} height={446} background={C.paper}>
      <Label x={16} y={42} size={24} weight={700}>
        Leave card
      </Label>
      <Label x={16} y={67} size={15} fill={C.slate}>
        Sample employee
      </Label>
      <Anim name="press" at={3500}>
        <Pill
          x={248}
          y={24}
          width={136}
          height={42}
          size={16}
          fill={C.royal}
          color={C.white}
        >
          Record leave
        </Pill>
      </Anim>

      <BalanceCard x={16} y={88} width={178} title="Vacation leave" />
      <VacationBalance x={32} y={156} />
      <BalanceCard x={206} y={88} width={178} title="Sick leave" />
      <SickBalance x={222} y={156} />

      <rect x={16} y={200} width={368} height={38} fill={C.ink} />
      <Label x={32} y={225} size={15} weight={600} fill={C.paper}>
        Period
      </Label>
      <Label x={272} y={225} size={15} weight={600} fill={C.paper} anchor="end">
        Vacation
      </Label>
      <Label x={368} y={225} size={15} weight={600} fill={C.paper} anchor="end">
        Balance
      </Label>
      {LEDGER.slice(1).map((row, index) => {
        const content = <CompactRow row={row} y={238 + index * 62} />;
        return row.at === undefined ? (
          <g key={row.period}>{content}</g>
        ) : (
          <Anim key={row.period} name="row" at={row.at}>
            {content}
          </Anim>
        );
      })}
    </Frame>
  );
}

export default function LeaveManagement() {
  return <Scene full={<Full />} compact={<Compact />} />;
}
