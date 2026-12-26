import { Mail } from "lucide-react";
import type { ReactNode } from "react";
import Button from "@/components/ui/Button";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/SocialIcons";

const field =
  "mt-1 block w-full border-b-2 border-ink bg-transparent pt-2.5 pb-3 font-normal placeholder:text-ink/80 focus-visible:bg-paper/40";

interface ContactLinkProps {
  href: string;
  icon: ReactNode;
  isExternal?: boolean;
  children: ReactNode;
}

function ContactLink({ href, icon, isExternal, children }: ContactLinkProps) {
  return (
    <li className="border-t-2 border-ink">
      <a
        href={href}
        {...(isExternal && { target: "_blank", rel: "noopener" })}
        className="flex items-center gap-3.5 py-4.5 font-semibold decoration-2 underline-offset-[5px] hover:underline"
      >
        {icon}
        {children}
      </a>
    </li>
  );
}

interface Props {
  line: string;
  email: string;
  github: string;
  linkedin: string;
}

export default function Contact({ line, email, github, linkedin }: Props) {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="grid gap-16 bg-sky px-gutter py-18 wide:grid-cols-[1fr_clamp(18.5rem,32vw,26.25rem)] wide:gap-[min(8.3vw,7.5rem)] wide:pt-30 wide:pb-27.5"
    >
      <div>
        <h2
          id="contact-heading"
          className="display mb-10 text-section wide:mb-14"
        >
          Get in touch
        </h2>
        {/* Sending is added with the form states. Until then the button is a
            plain one, so nothing typed here can end up in the URL. */}
        <form className="space-y-6.5 font-bold">
          <div className="grid gap-x-8 gap-y-6.5 sm:grid-cols-2 wide:grid-cols-1 lg:grid-cols-2">
            <label>
              Name
              <input
                name="name"
                autoComplete="name"
                placeholder="Your name"
                required
                className={field}
              />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                placeholder="your.email@example.com"
                required
                className={field}
              />
            </label>
          </div>
          <label className="block">
            Message
            <textarea
              name="message"
              placeholder="Your message..."
              required
              className={`${field} h-32.5 resize-y`}
            />
          </label>
          <Button variant="ink" className="mt-3.5">
            <Mail aria-hidden="true" size={20} strokeWidth={1.7} />
            Send message
          </Button>
        </form>
      </div>

      <div className="wide:pt-2">
        <p className="text-2xl leading-[1.4] font-semibold text-pretty">
          {line}
        </p>
        <ul className="mt-9 text-lg/normal xl:text-xl/normal">
          <ContactLink
            href={`mailto:${email}`}
            icon={<Mail aria-hidden="true" strokeWidth={1.7} />}
          >
            {email}
          </ContactLink>
          <ContactLink href={github} icon={<GitHubIcon />} isExternal>
            GitHub
          </ContactLink>
          <ContactLink href={linkedin} icon={<LinkedInIcon />} isExternal>
            LinkedIn
          </ContactLink>
        </ul>
      </div>
    </section>
  );
}
