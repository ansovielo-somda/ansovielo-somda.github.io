import { absoluteUrl, OG_IMAGE_PATH } from "./site-config";
import { formatTimeframe } from "./timeframe";
import type { Award, Organisation, Profile } from "./types";

function toUniversity({ name, unit }: Organisation) {
  const university = { "@type": "CollegeOrUniversity", name };
  return unit ? { ...university, department: { "@type": "Organization", name: unit } } : university;
}

function describeAward({ title, issuer, timeframe }: Award): string {
  return `${title} – ${issuer} (${formatTimeframe(timeframe)})`;
}

/** Schools already completed: the current affiliation is excluded, each school appears once. */
function schoolsAttended(profile: Profile) {
  const completed = profile.education
    .map((degree) => degree.organisation)
    .filter((organisation) => organisation.name !== profile.affiliation.name);
  const byName = new Map(completed.map((organisation) => [organisation.name, organisation]));
  return [...byName.values()].map(toUniversity);
}

/** schema.org ProfilePage that tells Google who the page is about. */
export function buildProfilePageJsonLd(profile: Profile, siteUrl: string) {
  const pageUrl = absoluteUrl("/", siteUrl);
  return {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    url: pageUrl,
    mainEntity: {
      "@type": "Person",
      name: profile.name.display,
      givenName: profile.name.given,
      additionalName: profile.name.additional,
      familyName: profile.name.family,
      alternateName: profile.name.alternates,
      jobTitle: profile.headline,
      description: profile.tagline,
      url: pageUrl,
      image: absoluteUrl(OG_IMAGE_PATH, siteUrl),
      email: `mailto:${profile.contact.email}`,
      sameAs: [profile.contact.linkedin, profile.contact.website],
      affiliation: toUniversity(profile.affiliation),
      worksFor: { "@type": "Organization", name: profile.employer.name },
      alumniOf: schoolsAttended(profile),
      knowsAbout: profile.researchInterests,
      award: profile.awards.map(describeAward),
      knowsLanguage: profile.languages.map((language) => language.name),
    },
  };
}
