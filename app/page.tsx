import { profile } from "@/content/profile";
import { SITE_URL, withBasePath } from "@/lib/site-config";
import { buildProfilePageJsonLd } from "@/lib/structured-data";
import { StructuredData } from "@/components/ui/structured-data";
import { CursorTrail } from "@/components/ui/cursor-trail";
import { SiteHeader } from "@/components/ui/site-header";
import { SiteFooter } from "@/components/ui/site-footer";
import { PortfolioHero } from "@/components/ui/portfolio-hero";
import { AboutSection } from "@/components/sections/about-section";
import { ResearchSection } from "@/components/sections/research-section";
import { AwardsSection } from "@/components/sections/awards-section";
import { ExperienceSection } from "@/components/sections/experience-section";
import { EducationSection } from "@/components/sections/education-section";
import { ContactSection } from "@/components/sections/contact-section";

export default function Home() {
  const cvHref = withBasePath(profile.contact.cvPath);

  return (
    <>
      <StructuredData data={buildProfilePageJsonLd(profile, SITE_URL)} />
      <a
        href="#main"
        className="sr-only z-[60] bg-white px-4 py-3 font-display font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <SiteHeader brand={profile.name.short} homeLabel={`${profile.name.display}, back to top`} cvHref={cvHref} />
      <main id="main">
        <PortfolioHero profile={profile} />
        <AboutSection profile={profile} />
        <ResearchSection research={profile.research} />
        <AwardsSection awards={profile.awards} talks={profile.talks} />
        <ExperienceSection experience={profile.experience} />
        <EducationSection education={profile.education} graduationPhoto={profile.graduationPhoto} />
        <ContactSection contact={profile.contact} cvHref={cvHref} />
      </main>
      <SiteFooter name={profile.name.display} />
      <CursorTrail />
    </>
  );
}
