import type { ReactNode } from "react";

interface Props {
  className?: string;
}

function Icon({ className, children }: Props & { children: ReactNode }) {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {children}
    </svg>
  );
}

export function GitHubIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <path d="M9 19c-4.3 1.4-4.3-2.2-6-2.6M15 21.5v-3.4a3 3 0 0 0-.8-2.3c2.8-.3 5.8-1.4 5.8-6.2a4.8 4.8 0 0 0-1.3-3.3A4.5 4.5 0 0 0 18.6 3S17.5 2.7 15 4.4a12.3 12.3 0 0 0-6.5 0C6 2.7 4.9 3 4.9 3a4.5 4.5 0 0 0-.1 3.3A4.8 4.8 0 0 0 3.5 9.6c0 4.7 2.9 5.8 5.7 6.2A3 3 0 0 0 8.5 18v3.5" />
    </Icon>
  );
}

export function LinkedInIcon({ className }: Props) {
  return (
    <Icon className={className}>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M7.5 10.5V17M7.5 7.2v.1M11.5 17v-6.5M11.5 13.5c0-4 5-4 5-.3V17" />
    </Icon>
  );
}
