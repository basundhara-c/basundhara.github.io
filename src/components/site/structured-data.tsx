import { portfolio } from "@/lib/portfolio-data";

// schema.org JSON-LD so search and answer engines can identify the person,
// their profiles, and their talks and papers as structured facts.
function buildStructuredData() {
  const personId = `${portfolio.siteUrl}/#person`;

  const person = {
    "@type": "Person",
    "@id": personId,
    name: portfolio.name,
    url: `${portfolio.siteUrl}/`,
    jobTitle: portfolio.jobTitle,
    description: portfolio.description,
    worksFor: { "@type": "Organization", name: "Databricks" },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "University of Massachusetts Amherst",
      },
      { "@type": "CollegeOrUniversity", name: "Vellore Institute of Technology" },
    ],
    knowsAbout: [
      ...portfolio.focusAreas,
      "Envoy reverse tunnels",
      "Envoy dynamic modules",
      "Carbon-aware scheduling",
    ],
    sameAs: portfolio.profileLinks
      .filter((link) => link.kind !== "email")
      .map((link) => link.href),
  };

  const talks = portfolio.talks.map((talk) => ({
    "@type": "CreativeWork",
    name: talk.title,
    description: talk.description,
    datePublished: talk.publishedAt,
    url: "videoUrl" in talk ? talk.videoUrl : talk.eventUrl,
    author: { "@id": personId },
    about: talk.event,
  }));

  const writing = portfolio.externalWriting.flatMap((item) =>
    item.links
      .filter((link) => "coauthoredWith" in link)
      .map((link) => ({
        "@type": "BlogPosting",
        headline: `${item.title}, ${link.label}`,
        url: link.href,
        publisher: { "@type": "Organization", name: item.publisher },
        author: [
          { "@id": personId },
          ...("coauthoredWith" in link
            ? [{ "@type": "Person", name: link.coauthoredWith }]
            : []),
        ],
      })),
  );

  const papers = portfolio.publications.map((publication) => ({
    "@type": "ScholarlyArticle",
    headline: publication.title,
    datePublished: publication.year,
    isPartOf: publication.venue,
    author: { "@id": personId },
    ...("links" in publication ? { url: publication.links[0].href } : {}),
  }));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        "@id": `${portfolio.siteUrl}/#profile`,
        url: `${portfolio.siteUrl}/`,
        name: portfolio.name,
        mainEntity: { "@id": personId },
      },
      { ...person, workExample: [...talks, ...writing, ...papers] },
    ],
  };
}

export function StructuredData() {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so no string value can close the <script> tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(buildStructuredData()).replace(/</g, "\\u003c"),
      }}
    />
  );
}
