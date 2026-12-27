export const LOGO_VIEW_BOX = "125 114 813 872";

/** The four planes of the logo, top to bottom. */
export const LOGO_PLANES = [
  "M135 200 477 115 845 122 607 200Z",
  "M619 210 858 132 672 339 386 435Z",
  "M400 445 670 354 915 365 670 442Z",
  "M126 985 678 454 937 373 835 855 741 570Q736 560 729 567L396 886Q392 892 398 903L687 985Z",
] as const;

interface Props {
  className?: string;
}

export default function Logo({ className }: Props) {
  return (
    <svg
      viewBox={LOGO_VIEW_BOX}
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      {LOGO_PLANES.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
