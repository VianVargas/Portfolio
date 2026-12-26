import type { CSSProperties, ReactNode, SVGProps } from "react";

/** Colours for SVG fills and strokes. Those after `sun` are only for drawings. */
export const C = {
  royal: "var(--color-royal)",
  ink: "var(--color-ink)",
  sky: "var(--color-sky)",
  mist: "var(--color-mist)",
  paper: "var(--color-paper)",
  navy: "var(--color-navy)",
  azure: "var(--color-azure)",
  sun: "var(--color-sun)",
  white: "#fff",
  slate: "#4c5a6b",
  haze: "#9db6d3",
  panel: "#eef4fa",
  line: "#d9e3ee",
  darkLine: "#2c4468",
  highlight: "#dff1fd",
  bar: "#2f7fd0",
  glass: "#d3effd",
  green: "#8fe0b0",
  coral: "#ffb0a0",
  red: "#d93a50",
} as const;

interface SceneProps {
  full: ReactNode;
  /** Redrawn for narrow spaces so the text stays readable. */
  compact?: ReactNode;
  /** Keeps the compact version on every single-column screen, for drawings whose
   *  full version is too detailed for a tablet. */
  isCompactUntilWide?: boolean;
}

/** Picks the drawing that suits the space it is given. Hidden from screen
 *  readers, because the project's title and text already explain it. */
export function Scene({ full, compact, isCompactUntilWide }: SceneProps) {
  if (!compact) return <div aria-hidden="true">{full}</div>;
  return (
    <div aria-hidden="true" className="@container">
      <div
        className={
          isCompactUntilWide
            ? "wide:@min-[33.75rem]:hidden"
            : "@min-[33.75rem]:hidden"
        }
      >
        {compact}
      </div>
      <div
        className={
          isCompactUntilWide
            ? "hidden wide:@min-[33.75rem]:block"
            : "hidden @min-[33.75rem]:block"
        }
      >
        {full}
      </div>
    </div>
  );
}

interface FrameProps {
  width: number;
  height: number;
  background: string;
  children: ReactNode;
}

export function Frame({ width, height, background, children }: FrameProps) {
  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className="block h-auto w-full font-sans"
    >
      <rect width={width} height={height} fill={background} />
      {children}
    </svg>
  );
}

type AnimName =
  | "belt"
  | "blip"
  | "draw"
  | "drop"
  | "fade"
  | "fill"
  | "gone"
  | "grow"
  | "lift"
  | "night"
  | "pop"
  | "press"
  | "rise"
  | "row"
  | "shrink"
  | "snap"
  | "sun"
  | "swim";

interface AnimProps {
  name: AnimName;
  /** Delay in milliseconds from the start of the drawing. */
  at: number;
  /** Overrides the animation's usual length, in milliseconds. */
  duration?: number;
  /** Starting scale for `shrink`, or starting offset for `swim`. */
  from?: number | string;
  children: ReactNode;
}

type AnimStyle = CSSProperties &
  Partial<Record<"--delay" | "--duration" | "--from", string | number>>;

/** Marks part of a drawing as animated. The motion itself is in globals.css. */
export function Anim({ name, at, duration, from, children }: AnimProps) {
  const style: AnimStyle = { "--delay": `${at}ms` };
  if (duration !== undefined) style["--duration"] = `${duration}ms`;
  if (from !== undefined) style["--from"] = from;

  return (
    <g className={`anim anim-${name}`} style={style}>
      {children}
    </g>
  );
}

interface LabelProps {
  x: number;
  y: number;
  size: number;
  weight?: 400 | 600 | 700;
  fill?: string;
  anchor?: SVGProps<SVGTextElement>["textAnchor"];
  children: ReactNode;
}

export function Label({
  x,
  y,
  size,
  weight = 400,
  fill = C.ink,
  anchor,
  children,
}: LabelProps) {
  return (
    <text
      x={x}
      y={y}
      fontSize={size}
      fontWeight={weight}
      fill={fill}
      textAnchor={anchor}
    >
      {children}
    </text>
  );
}

interface PillProps {
  x: number;
  y: number;
  width: number;
  height: number;
  fill: string;
  color?: string;
  size?: number;
  children: ReactNode;
}

/** A filled box with centred text. */
export function Pill({
  x,
  y,
  width,
  height,
  fill,
  color = C.ink,
  size = 15,
  children,
}: PillProps) {
  return (
    <>
      <rect x={x} y={y} width={width} height={height} rx={4} fill={fill} />
      <Label
        x={x + width / 2}
        y={y + height / 2 + size * 0.36}
        size={size}
        weight={700}
        fill={color}
        anchor="middle"
      >
        {children}
      </Label>
    </>
  );
}
