import { ArrowUpRight, Mail } from "lucide-react";
import type { Contact } from "@/lib/types";
import { Section } from "@/components/ui/section";
import { LinkedInLogo } from "@/components/ui/linkedin-logo";

const SECONDARY_LINK_CLASS =
  "inline-flex min-h-11 items-center gap-2 underline decoration-on-ink/40 decoration-1 underline-offset-[6px] transition-colors duration-200 hover:decoration-accent";

export function ContactSection({ contact }: { contact: Contact }) {
  return (
    <Section id="contact" tone="dark">
      <p className="max-w-[38ch] text-pretty font-serif text-xl leading-snug sm:text-[1.75rem] sm:leading-snug">
        For research collaborations, seminar invitations or any question about this work, the best way to reach me is by email.
      </p>

      <a
        href={`mailto:${contact.email}`}
        className="mt-7 inline-flex max-w-full items-center gap-3 break-all font-sans text-xl font-semibold text-accent-soft underline decoration-2 underline-offset-8 transition-colors duration-200 hover:text-on-ink sm:text-3xl lg:text-4xl"
      >
        <Mail aria-hidden="true" className="size-6 shrink-0 sm:size-8" />
        {contact.email}
      </a>

      <ul className="mt-6 flex flex-wrap gap-x-10 gap-y-2 font-sans text-lg font-semibold">
        <li>
          <a href={contact.linkedin} target="_blank" rel="me noopener noreferrer" className={SECONDARY_LINK_CLASS}>
            <LinkedInLogo className="size-5 shrink-0" />
            LinkedIn
          </a>
        </li>
        <li>
          <a href={contact.cvUrl} target="_blank" rel="noopener noreferrer" className={SECONDARY_LINK_CLASS}>
            View CV (PDF)
            <ArrowUpRight aria-hidden="true" className="size-4" />
          </a>
        </li>
      </ul>
    </Section>
  );
}
