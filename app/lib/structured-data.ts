import CONFIG from "./config";
import { SOCIAL_PROFILES } from "./social-profiles";

const SITE_NAME = "Boris Nezlobin";
const PERSON_ID = `${CONFIG.API_URL}/#person`;
const WEBSITE_ID = `${CONFIG.API_URL}/#website`;

export const PERSON_REFERENCE = {
  "@type": "Person",
  "@id": PERSON_ID,
  name: SITE_NAME,
  url: CONFIG.API_URL,
};

export const WEBSITE_REFERENCE = { "@id": WEBSITE_ID };

export function homeJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "ProfilePage",
        url: CONFIG.API_URL,
        mainEntity: {
          ...PERSON_REFERENCE,
          sameAs: Object.values(SOCIAL_PROFILES),
          affiliation: { "@type": "CollegeOrUniversity", name: "University of California, Berkeley" },
        },
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        name: SITE_NAME,
        url: CONFIG.API_URL,
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
    ],
  };
}
