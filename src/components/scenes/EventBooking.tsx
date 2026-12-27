import { Anim, C, Frame, Label, Scene } from "./primitives";

const KINDS = {
  full: { label: "Full event", color: C.bar },
  food: { label: "Food only", color: "#7cc7f7" },
  decor: { label: "Decor only", color: C.sun },
  venue: { label: "Venue only", color: C.ink },
} as const;

const BOOKINGS: Partial<Record<number, (keyof typeof KINDS)[]>> = {
  4: ["full"],
  5: ["food", "decor"],
  11: ["venue"],
  12: ["full"],
  18: ["decor"],
  26: ["full", "food"],
  29: ["venue"],
};

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];
const BOOKED_DAY = 19;
/** The sample month starts on a Tuesday. */
const FIRST_WEEKDAY = 2;

const DETAILS = [
  { label: "Type", value: "Full event", at: 1600 },
  { label: "Guests", value: "120", at: 1900 },
  { label: "Per guest", value: "₱450", at: 2200 },
];

interface CalendarProps {
  x: number;
  y: number;
  columnWidth: number;
  rowHeight: number;
  firstDay: number;
  lastDay: number;
  weekdaySize?: number;
}

function Calendar({
  x,
  y,
  columnWidth,
  rowHeight,
  firstDay,
  lastDay,
  weekdaySize = 14,
}: CalendarProps) {
  const days = Array.from(
    { length: lastDay - firstDay + 1 },
    (_, index) => firstDay + index,
  );
  const firstWeek = Math.floor((firstDay - 1 + FIRST_WEEKDAY) / 7);

  return (
    <>
      {WEEKDAYS.map((day, index) => (
        <Label
          key={index}
          x={x + index * columnWidth}
          y={y - 42}
          size={weekdaySize}
          weight={600}
          fill={C.slate}
          anchor="middle"
        >
          {day}
        </Label>
      ))}
      {days.map((day) => {
        const cell = day - 1 + FIRST_WEEKDAY;
        const cx = x + (cell % 7) * columnWidth;
        const baseline = y + (Math.floor(cell / 7) - firstWeek) * rowHeight;
        const isBooked = day === BOOKED_DAY;
        const kinds = BOOKINGS[day] ?? [];
        return (
          <g key={day}>
            {isBooked && (
              <Anim name="pop" at={900}>
                <rect
                  x={cx - Math.min(32, columnWidth / 2)}
                  y={baseline - Math.min(32, rowHeight / 2)}
                  width={Math.min(64, columnWidth)}
                  height={Math.min(72, rowHeight)}
                  rx={4}
                  fill={C.highlight}
                />
              </Anim>
            )}
            <Label
              x={cx}
              y={baseline}
              size={19}
              weight={isBooked ? 700 : 400}
              anchor="middle"
            >
              {day}
            </Label>
            {kinds.map((kind, index) => (
              <circle
                key={kind}
                cx={cx + (index - (kinds.length - 1) / 2) * 14}
                cy={baseline + (rowHeight > 60 ? 20 : 16)}
                r={5}
                fill={KINDS[kind].color}
              />
            ))}
            {isBooked && (
              <Anim name="pop" at={4300}>
                <circle
                  cx={cx}
                  cy={baseline + (rowHeight > 60 ? 20 : 16)}
                  r={6}
                  fill={KINDS.full.color}
                />
              </Anim>
            )}
          </g>
        );
      })}
    </>
  );
}

interface DetailProps {
  left: number;
  right: number;
  y: number;
  label: string;
  value: string;
  at: number;
  labelSize?: number;
  valueSize?: number;
  valueColor?: string;
}

function Detail({
  left,
  right,
  y,
  label,
  value,
  at,
  labelSize = 15,
  valueSize = 17,
  valueColor = C.paper,
}: DetailProps) {
  return (
    <Anim name="rise" at={at}>
      <Label x={left} y={y} size={labelSize} fill={C.haze}>
        {label}
      </Label>
      <Label
        x={right}
        y={y}
        size={valueSize}
        weight={700}
        fill={valueColor}
        anchor="end"
      >
        {value}
      </Label>
    </Anim>
  );
}

interface SaveButtonProps {
  x: number;
  y: number;
  width: number;
  size?: number;
}

function SaveButton({ x, y, width, size = 16 }: SaveButtonProps) {
  const label = {
    x: x + width / 2,
    y: y + 31,
    size,
    weight: 700,
    anchor: "middle",
  } as const;
  return (
    <>
      <Anim name="press" at={3800}>
        <rect x={x} y={y} width={width} height={50} rx={4} fill={C.sky} />
      </Anim>
      <Anim name="gone" at={4000}>
        <Label {...label}>Save booking</Label>
      </Anim>
      <Anim name="rise" at={4100}>
        <Label {...label}>Saved</Label>
      </Anim>
    </>
  );
}

function Full() {
  const sides = { left: 616, right: 834 };
  return (
    <Frame width={860} height={560} background={C.white}>
      <Label x={36} y={56} size={28} weight={700}>
        December
      </Label>
      {Object.values(KINDS).map(({ label, color }, index) => (
        <g key={label}>
          <circle cx={222 + index * 88} cy={50} r={6} fill={color} />
          <Label x={234 + index * 88} y={55} size={13} fill={C.slate}>
            {label}
          </Label>
        </g>
      ))}
      <Calendar
        x={71}
        y={138}
        columnWidth={74}
        rowHeight={84}
        firstDay={1}
        lastDay={31}
      />

      <rect x={590} width={270} height={560} fill={C.ink} />
      <Anim name="rise" at={1200}>
        <Label x={616} y={56} size={22} weight={700} fill={C.paper}>
          New booking
        </Label>
        <Label x={616} y={82} size={15} fill={C.haze}>
          Saturday, December 19
        </Label>
      </Anim>
      {DETAILS.map((detail, index) => (
        <Detail key={detail.label} {...sides} {...detail} y={136 + index * 38} />
      ))}
      <path d="M616 236H834" stroke={C.darkLine} />
      <Detail
        {...sides}
        y={276}
        label="Total"
        value="₱54,000"
        valueSize={24}
        at={2650}
      />
      <Detail
        {...sides}
        y={320}
        label="Down payment"
        value="₱15,000"
        at={3000}
      />
      <Detail
        {...sides}
        y={358}
        label="Balance"
        value="₱39,000"
        valueColor={C.sun}
        at={3300}
      />
      <Anim name="rise" at={4400}>
        <Label x={616} y={440} size={15} fill={C.haze}>
          Shared with the team
        </Label>
      </Anim>
      <SaveButton x={616} y={470} width={218} />
    </Frame>
  );
}

function Compact() {
  const sides = { left: 24, right: 376, labelSize: 18, valueSize: 18 };
  return (
    <Frame width={400} height={670} background={C.white}>
      <Label x={24} y={46} size={26} weight={700}>
        December
      </Label>
      <Calendar
        x={41}
        y={122}
        columnWidth={53}
        rowHeight={58}
        firstDay={6}
        lastDay={26}
        weekdaySize={18}
      />

      <rect y={274} width={400} height={396} fill={C.ink} />
      <Anim name="rise" at={1200}>
        <Label x={24} y={314} size={22} weight={700} fill={C.paper}>
          New booking
        </Label>
        <Label x={24} y={341} size={18} fill={C.haze}>
          Saturday, December 19
        </Label>
      </Anim>
      {DETAILS.map((detail, index) => (
        <Detail key={detail.label} {...sides} {...detail} y={380 + index * 32} />
      ))}
      <path d="M24 464H376" stroke={C.darkLine} />
      <Detail
        {...sides}
        y={500}
        label="Total"
        value="₱54,000"
        valueSize={24}
        at={2650}
      />
      <Detail
        {...sides}
        y={536}
        label="Down payment"
        value="₱15,000"
        at={3000}
      />
      <Detail
        {...sides}
        y={568}
        label="Balance"
        value="₱39,000"
        valueColor={C.sun}
        at={3300}
      />
      <SaveButton x={24} y={596} width={352} size={18} />
    </Frame>
  );
}

export default function EventBooking() {
  return (
    <div className="outline outline-navy/15">
      <Scene full={<Full />} compact={<Compact />} isCompactUntilWide />
    </div>
  );
}
