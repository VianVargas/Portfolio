import { Download, Mail } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import Button from "@/components/ui/Button";
import { LOGO_PLANES, LOGO_VIEW_BOX } from "@/components/ui/Logo";
import type { Site } from "@/types/content";

const PLANE_COLORS = ["#3f82cc", "#163f73", "#3f82cc", "#184680"];

/** Two equal halves on phones. */
const heroButton = "whitespace-nowrap max-sm:flex-1 max-sm:px-2";

type PlaneStyle = CSSProperties & Record<"--delay", string>;

interface Props {
  site: Site;
}

export default function Hero({ site }: Props) {
  return (
    <section className="relative isolate overflow-hidden bg-royal px-gutter pt-32 text-paper wide:h-[62.5vw] wide:max-h-225 wide:min-h-160 wide:pt-[min(12.8vw,11.5rem)]">
      <svg
        viewBox={LOGO_VIEW_BOX}
        aria-hidden="true"
        className="absolute top-24 left-[-15%] -z-10 w-[190%] max-w-none wide:top-[-10.4vw] wide:left-[22.9%] wide:w-[86.1%]"
      >
        {LOGO_PLANES.map((d, index) => {
          const style: PlaneStyle = { "--delay": `${index * 100}ms` };
          return (
            <path
              key={d}
              d={d}
              fill={PLANE_COLORS[index]}
              className="hero-plane"
              style={style}
            />
          );
        })}
      </svg>

      <h1 className="display text-name wide:-ml-1.5">
        {site.name.split(" ").map((word) => (
          <span key={word} className="block">
            {word}{" "}
          </span>
        ))}
      </h1>
      <p className="mt-8 text-2xl leading-[1.3] font-semibold wide:mt-14 wide:text-[1.625rem]">
        {site.role}
        <br />
        {site.location}
      </p>
      {/* Stays above the photo, whose clear top edge overlaps it on phones. */}
      <div className="relative z-10 mt-8 flex gap-3">
        <Button href="#contact" className={heroButton}>
          <Mail aria-hidden="true" size={20} strokeWidth={1.7} />
          Get in touch
        </Button>
        <Button
          href={site.resume}
          download
          variant="ink"
          aria-label="Download résumé"
          className={heroButton}
        >
          <Download aria-hidden="true" size={20} strokeWidth={1.7} />
          <span className="wide:hidden">Résumé</span>
          <span className="max-wide:hidden">Download résumé</span>
        </Button>
      </div>

      {/* The panel is shorter than the photo, so the head breaks out of it. The
          top 12% of the photo's width is empty, so the margin takes that off. */}
      <div className="relative mx-auto mt-[calc(1.75rem-min(12%,3.15rem))] max-w-105 wide:absolute wide:right-gutter wide:bottom-0 wide:mt-0 wide:w-[37.5vw] wide:max-w-135">
        <div className="absolute inset-x-0 bottom-0 h-[76.4%] bg-sky" />
        <Image
          src="/assets/profile-photo.webp"
          alt={site.name}
          width={1072}
          height={1611}
          preload
          sizes="(min-width: 90rem) 540px, (min-width: 56.25rem) 37.5vw, (min-width: 30rem) 420px, 90vw"
          className="relative h-auto w-full"
        />
      </div>
    </section>
  );
}
