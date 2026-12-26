import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

// Without this, tailwind-merge reads custom sizes such as `text-name` as
// colours and drops them when a text colour follows.
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: [
        "name",
        "section",
        "subsection",
        "project",
        "project-full",
        "project-scene",
        "intro",
        "lead",
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
