import { Anim, C, Frame, Label, Pill, Scene } from "./primitives";

const ITEMS = [
  {
    name: "Storage box",
    quantity: 4,
    price: "₱1,200",
    before: 26,
    after: 22,
    level: 154,
  },
  {
    name: "Packing tape",
    quantity: 12,
    price: "₱540",
    before: 20,
    after: 8,
    level: 60,
    isLow: true,
  },
  {
    name: "Work gloves",
    quantity: 6,
    price: "₱780",
    before: 48,
    after: 42,
    level: 210,
  },
];

const MENU = ["Home", "Sales", "Purchasing", "Products", "Reports"];
const SALES_BARS = [28, 40, 22, 48, 36, 54];
const FULL_BAR = 256;

const addedAt = (index: number) => 700 + index * 650;
const soldAt = (index: number) => 3900 + index * 200;

interface SwapProps {
  x: number;
  y: number;
  size: number;
  weight: 600 | 700;
  anchor?: "end";
  before: string | number;
  after: string | number;
  at: number;
}

/** One value replacing another in the same place. */
function Swap({ before, after, at, ...label }: SwapProps) {
  return (
    <>
      <Anim name="gone" at={at}>
        <Label {...label}>{before}</Label>
      </Anim>
      <Anim name="rise" at={at + 120}>
        <Label {...label}>{after}</Label>
      </Anim>
    </>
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
    y: y + 30,
    size,
    weight: 700,
    fill: C.white,
    anchor: "middle",
  } as const;
  return (
    <>
      <Anim name="press" at={3200}>
        <rect x={x} y={y} width={width} height={48} rx={4} fill={C.royal} />
      </Anim>
      <Anim name="gone" at={3400}>
        <Label {...label}>Save receipt</Label>
      </Anim>
      <Anim name="rise" at={3500}>
        <Label {...label}>Saved</Label>
      </Anim>
    </>
  );
}

interface StockBarProps {
  x: number;
  y: number;
  width: number;
  item: (typeof ITEMS)[number];
  at: number;
}

function StockBar({ x, y, width, item, at }: StockBarProps) {
  return (
    <>
      <rect x={x} y={y} width={width} height={12} rx={2} fill="#dfe9f4" />
      <Anim name="shrink" at={at} from={item.before / item.after}>
        <rect
          x={x}
          y={y}
          width={(item.level / FULL_BAR) * width}
          height={12}
          rx={2}
          fill={item.isLow ? C.sun : C.bar}
        />
      </Anim>
    </>
  );
}

function SalesBars({ x, bottom }: { x: number; bottom: number }) {
  return SALES_BARS.map((height, index) => (
    <rect
      key={height}
      x={x + index * 20}
      y={bottom - height}
      width={14}
      height={height}
      fill={C.sky}
    />
  ));
}

function Full() {
  return (
    <Frame width={800} height={500} background={C.white}>
      <rect width={160} height={500} fill={C.ink} />
      <Label x={26} y={48} size={19} weight={700} fill={C.paper}>
        Inventory
      </Label>
      <rect x={14} y={124} width={132} height={38} rx={4} fill={C.royal} />
      {MENU.map((item, index) => (
        <Label
          key={item}
          x={30}
          y={103 + index * 46}
          size={15}
          weight={item === "Sales" ? 600 : 400}
          fill={item === "Sales" ? C.paper : C.haze}
        >
          {item}
        </Label>
      ))}

      <rect x={184} y={24} width={300} height={452} rx={4} fill={C.panel} />
      <Label x={204} y={58} size={21} weight={700}>
        New receipt
      </Label>
      <Label x={204} y={84} size={14} fill={C.slate}>
        No. 0412
      </Label>
      {ITEMS.map(({ name, quantity, price }, index) => {
        const y = 128 + index * 52;
        return (
          <g key={name}>
            <Anim name="rise" at={addedAt(index)}>
              <Label x={204} y={y} size={16} weight={600}>
                {name}
              </Label>
              <Label x={204} y={y + 20} size={13} fill={C.slate}>
                {quantity} pcs
              </Label>
              <Label x={464} y={y} size={16} weight={600} anchor="end">
                {price}
              </Label>
            </Anim>
            <path d={`M204 ${y + 32}H464`} stroke="#cbd8e6" />
          </g>
        );
      })}
      <Label x={204} y={372} size={16} fill={C.slate}>
        Total
      </Label>
      <Anim name="rise" at={2650}>
        <Label x={464} y={374} size={24} weight={700} anchor="end">
          ₱2,520
        </Label>
      </Anim>
      <SaveButton x={204} y={404} width={260} />

      <Label x={512} y={58} size={21} weight={700}>
        Stock
      </Label>
      {ITEMS.map((item, index) => {
        const y = 100 + index * 84;
        return (
          <g key={item.name}>
            <Label x={512} y={y} size={16} weight={600}>
              {item.name}
            </Label>
            <Swap
              x={768}
              y={y}
              size={16}
              weight={600}
              anchor="end"
              before={item.before}
              after={item.after}
              at={soldAt(index)}
            />
            <StockBar
              x={512}
              y={y + 12}
              width={FULL_BAR}
              item={item}
              at={soldAt(index)}
            />
            {item.isLow && (
              <Anim name="pop" at={4900}>
                <Pill
                  x={512}
                  y={y + 28}
                  width={150}
                  height={24}
                  size={13}
                  fill={C.sun}
                >
                  Time to reorder
                </Pill>
              </Anim>
            )}
          </g>
        );
      })}
      <path d="M512 330H768" stroke={C.line} />
      <Label x={512} y={364} size={15} fill={C.slate}>
        Sales today
      </Label>
      <Swap
        x={512}
        y={398}
        size={27}
        weight={700}
        before="₱14,300"
        after="₱16,820"
        at={4500}
      />
      <SalesBars x={650} bottom={470} />
      <Label x={512} y={462} size={15} fill={C.slate}>
        Profit
      </Label>
      <Anim name="rise" at={4800}>
        <Label x={564} y={462} size={15} weight={700} fill={C.royal}>
          updated
        </Label>
      </Anim>
    </Frame>
  );
}

function Compact() {
  return (
    <Frame width={400} height={636} background={C.white}>
      <rect x={16} y={16} width={368} height={276} rx={4} fill={C.panel} />
      <Label x={34} y={50} size={21} weight={700}>
        New receipt
      </Label>
      {ITEMS.map(({ name, quantity, price }, index) => {
        const y = 86 + index * 38;
        return (
          <g key={name}>
            <Anim name="rise" at={addedAt(index)}>
              <Label x={34} y={y} size={17} weight={600}>
                {name}
              </Label>
              <Label x={208} y={y} size={17} fill={C.slate}>
                {quantity} pcs
              </Label>
              <Label x={366} y={y} size={17} weight={600} anchor="end">
                {price}
              </Label>
            </Anim>
            <path d={`M34 ${y + 14}H366`} stroke="#cbd8e6" />
          </g>
        );
      })}
      <Label x={34} y={206} size={17} fill={C.slate}>
        Total
      </Label>
      <Anim name="rise" at={2650}>
        <Label x={366} y={208} size={24} weight={700} anchor="end">
          ₱2,520
        </Label>
      </Anim>
      <SaveButton x={34} y={226} width={332} size={17} />

      <Label x={20} y={332} size={21} weight={700}>
        Stock
      </Label>
      {ITEMS.map((item, index) => {
        const y = 366 + index * 54;
        return (
          <g key={item.name}>
            <Label x={20} y={y} size={17} weight={600}>
              {item.name}
            </Label>
            <Swap
              x={380}
              y={y}
              size={17}
              weight={600}
              anchor="end"
              before={item.before}
              after={item.after}
              at={soldAt(index)}
            />
            <StockBar
              x={20}
              y={y + 11}
              width={360}
              item={item}
              at={soldAt(index)}
            />
            {item.isLow && (
              <Anim name="pop" at={4900}>
                <Pill
                  x={136}
                  y={y - 21}
                  width={148}
                  height={28}
                  size={17}
                  fill={C.sun}
                >
                  Time to reorder
                </Pill>
              </Anim>
            )}
          </g>
        );
      })}
      <path d="M20 520H380" stroke={C.line} />
      <Label x={20} y={556} size={17} fill={C.slate}>
        Sales today
      </Label>
      <Swap
        x={20}
        y={594}
        size={29}
        weight={700}
        before="₱14,300"
        after="₱16,820"
        at={4500}
      />
      <SalesBars x={266} bottom={600} />
    </Frame>
  );
}

export default function Inventory() {
  return <Scene full={<Full />} compact={<Compact />} isCompactUntilWide />;
}
