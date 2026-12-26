"use client";

import { useEffect, useRef, type KeyboardEvent } from "react";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/Logo";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import type { NavLink } from "@/types/content";

interface Props {
  links: NavLink[];
  github: string;
  linkedin: string;
}

/** Matches the `wide` breakpoint in globals.css. */
const WIDE_QUERY = "(width >= 56.25rem)";

const toggle =
  "-mr-2 flex min-h-11 cursor-pointer items-center gap-2 px-2 font-semibold";
const social = "flex min-h-11 items-center gap-3";

/** The browser would let Tab leave the page from the first and last items. */
function wrapFocus(event: KeyboardEvent<HTMLDialogElement>) {
  if (event.key !== "Tab") return;
  const items = event.currentTarget.querySelectorAll<HTMLElement>("a, button");
  const first = items[0];
  const last = items[items.length - 1];
  const edge = event.shiftKey ? first : last;
  if (document.activeElement !== edge) return;
  event.preventDefault();
  (event.shiftKey ? last : first).focus();
}

/** A modal dialog, so the browser handles Escape, keeps the page behind out of
 *  reach and returns focus to the button on close. */
export default function MobileMenu({ links, github, linkedin }: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const close = () => dialogRef.current?.close();

  useEffect(() => {
    const query = window.matchMedia(WIDE_QUERY);
    const closeIfWide = () => {
      if (query.matches) dialogRef.current?.close();
    };
    query.addEventListener("change", closeIfWide);
    return () => query.removeEventListener("change", closeIfWide);
  }, []);

  return (
    <div className="wide:hidden">
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={() => dialogRef.current?.showModal()}
        className={toggle}
      >
        <Menu aria-hidden="true" className="size-6" />
        Menu
      </button>

      <dialog
        ref={dialogRef}
        aria-label="Menu"
        onKeyDown={wrapFocus}
        className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-ink px-gutter pt-5 pb-10 text-paper motion-safe:animate-[menu-in_200ms_ease-out]"
      >
        {/* Lines up with the closed nav. */}
        <div className="flex items-center justify-between">
          <Logo className="w-10.5" />
          <button type="button" onClick={close} className={toggle}>
            <X aria-hidden="true" className="size-6" />
            Close
          </button>
        </div>

        <ul className="mt-10">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={close}
                className="display flex min-h-16 items-center text-[2.0625rem]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
        <ul className="mt-8 flex gap-8">
          <li>
            <a
              href={github}
              target="_blank"
              rel="noopener"
              onClick={close}
              className={social}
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
              className={social}
            >
              <LinkedInIcon />
              LinkedIn
            </a>
          </li>
        </ul>
      </dialog>
    </div>
  );
}
