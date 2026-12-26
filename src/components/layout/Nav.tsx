import MobileMenu from "@/components/layout/MobileMenu";
import Logo from "@/components/ui/Logo";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";
import type { NavLink } from "@/types/content";

interface Props {
  links: NavLink[];
  github: string;
  linkedin: string;
}

const iconLink = "flex size-11 items-center justify-center";

export default function Nav({ links, github, linkedin }: Props) {
  return (
    <nav
      aria-label="Main"
      className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-5 pt-5 font-semibold text-paper wide:px-16 wide:pt-9"
    >
      <Logo className="w-10.5" />

      <ul className="hidden items-center gap-9 wide:flex">
        {links.map((link) => (
          <li key={link.href}>
            <a
              href={link.href}
              className="flex min-h-11 items-center decoration-2 underline-offset-[5px] hover:underline"
            >
              {link.label}
            </a>
          </li>
        ))}
        {/* Pulled in so the gap is measured from the icons, not their 44px targets. */}
        <li className="-mx-2.5">
          <a
            href={github}
            target="_blank"
            rel="noopener"
            aria-label="GitHub"
            className={iconLink}
          >
            <GitHubIcon />
          </a>
        </li>
        <li className="-mx-2.5">
          <a
            href={linkedin}
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn"
            className={iconLink}
          >
            <LinkedInIcon />
          </a>
        </li>
      </ul>

      <MobileMenu links={links} github={github} linkedin={linkedin} />
    </nav>
  );
}
