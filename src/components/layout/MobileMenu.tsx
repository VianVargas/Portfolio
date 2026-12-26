"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import type { NavLink } from "@/types/content";

interface Props {
  links: NavLink[];
  github: string;
  linkedin: string;
}

const PANEL_ID = "mobile-menu";
const row = "flex min-h-14 items-center gap-3";

export default function MobileMenu({ links, github, linkedin }: Props) {
  const [isOpen, setIsOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      buttonRef.current?.focus();
    };
    // Covers both tapping elsewhere and tabbing past the last link.
    const closeIfOutside = (event: Event) => {
      if (event.target instanceof Node && !rootRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", closeIfOutside);
    document.addEventListener("focusin", closeIfOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", closeIfOutside);
      document.removeEventListener("focusin", closeIfOutside);
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);
  const Icon = isOpen ? X : Menu;

  return (
    <div ref={rootRef} className="wide:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={isOpen}
        aria-controls={PANEL_ID}
        onClick={() => setIsOpen((open) => !open)}
        className="relative z-10 -mr-2 flex min-h-11 cursor-pointer items-center gap-2 px-2"
      >
        <Icon aria-hidden="true" className="size-6" />
        Menu
      </button>

      <div
        id={PANEL_ID}
        hidden={!isOpen}
        className="absolute inset-x-0 top-full mt-4 bg-ink px-gutter py-4 text-2xl"
      >
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <a href={link.href} onClick={close} className={row}>
                {link.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={github}
              target="_blank"
              rel="noopener"
              onClick={close}
              className={row}
            >
              <GitHubIcon />
              GitHub
            </a>
          </li>
          <li>
            <a
              href={linkedin}
              target="_blank"
              rel="noopener"
              onClick={close}
              className={row}
            >
              <LinkedInIcon />
              LinkedIn
            </a>
          </li>
        </ul>
      </div>
    </div>
  );
}
