import type { ReactNode } from "react";
import type { Profile } from "@/lib/types";
import { Section } from "@/components/ui/section";

function Fact({ term, children }: { term: string; children: ReactNode }) {
  return (
    <div>
      <dt className="label-wide text-accent-strong">{term}</dt>
      <dd className="mt-2 font-serif text-[1.0625rem] leading-relaxed">{children}</dd>
    </div>
  );
}

export function AboutSection({ profile }: { profile: Profile }) {
  const [lead, ...rest] = profile.bio;

  return (
    <Section id="about">
      <div className="grid gap-10 xl:grid-cols-[minmax(0,1fr)_19rem] xl:gap-12">
      <div className="max-w-[65ch] space-y-4">
        <p className="font-serif text-xl leading-snug sm:text-2xl sm:leading-snug">{lead}</p>
        {rest.map((paragraph) => (
          <p key={paragraph} className="font-serif text-lg leading-relaxed text-ink-soft">
            {paragraph}
          </p>
        ))}
      </div>

      <dl className="grid gap-x-10 gap-y-7 border-t border-rule pt-7 sm:grid-cols-2 xl:grid-cols-1 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
        <Fact term="Research interests">
          <ul className="divide-y divide-rule">
            {profile.researchInterests.map((interest) => (
              <li key={interest} className="py-1.5 first:pt-0">{interest}</li>
            ))}
          </ul>
        </Fact>
        <Fact term="Methods">{profile.methods.join(" · ")}</Fact>
        <Fact term="Software">{profile.software.join(" · ")}</Fact>
        <Fact term="Languages">
          <ul className="space-y-0.5">
            {profile.languages.map(({ name, level }) => (
              <li key={name}>
                {name} <span className="text-ink-soft">— <span>{level}</span></span>
              </li>
            ))}
          </ul>
        </Fact>
      </dl>
      </div>
    </Section>
  );
}
