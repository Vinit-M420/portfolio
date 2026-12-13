import { site } from "@/items/site";

// Tells search engines who the site is about, so a search for the name can show a profile.
const data = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${site.url}/#website`,
      url: site.url,
      name: site.fullName,
      inLanguage: "en",
      publisher: { "@id": `${site.url}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${site.url}/#person`,
      name: site.fullName,
      alternateName: "Vinit M",
      url: site.url,
      image: `${site.url}${site.images.photo}`,
      jobTitle: site.role,
      description: site.intro,
      address: { "@type": "PostalAddress", addressLocality: site.location, addressCountry: "IN" },
      email: `mailto:${site.links.email}`,
      sameAs: [site.links.github, site.links.x],
      knowsAbout: Object.values(site.skills).flat(),
    },
  ],
};

export function PersonJsonLd() {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output is safe here: every value is our own static text.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
