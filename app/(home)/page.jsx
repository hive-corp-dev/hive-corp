import styles from "./home-page.module.scss";
import Mv from "../_components/pages/home/mv/mv";
import Business from "../_components/pages/home/business/business";
import About from "../_components/pages/home/about/about";
import Service from "../_components/pages/home/service/service";
import Blog from "../_components/pages/home/blog/blog";
import Contact from "../_components/pages/home/contact/contact";
import { TOP_METADATA } from "../_data/metadata";
import { outputMetadata } from "../_utils/outputMetadata";
import {
  BUSINESS_ACTIVITIES,
  BUSINESS_INFO,
  HIVE_URL,
  MAIL_ADDRESS,
  PHONE_NUMBER_INTL,
} from "../_data/data";

export const metadata = outputMetadata(null, TOP_METADATA.description, TOP_METADATA.slug);

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: BUSINESS_INFO.name,
  alternateName: BUSINESS_INFO.nameKana,
  url: HIVE_URL,
  logo: `${HIVE_URL}/images/logo.svg`,
  image: `${HIVE_URL}/images/ogp.png`,
  description: TOP_METADATA.description,
  email: MAIL_ADDRESS,
  telephone: PHONE_NUMBER_INTL,
  foundingDate: BUSINESS_INFO.foundedAt,
  founder: {
    "@type": "Person",
    name: BUSINESS_INFO.representative,
  },
  address: {
    "@type": "PostalAddress",
    postalCode: BUSINESS_INFO.postalCode,
    addressRegion: BUSINESS_INFO.region,
    addressLocality: BUSINESS_INFO.locality,
    streetAddress: BUSINESS_INFO.streetAddress,
    addressCountry: "JP",
  },
  areaServed: "JP",
  knowsAbout: BUSINESS_ACTIVITIES,
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "事業内容",
    itemListElement: BUSINESS_ACTIVITIES.map((activity) => ({
      "@type": "Offer",
      itemOffered: {
        "@type": "Service",
        name: activity,
      },
    })),
  },
};

export default function HomePage() {
  return (
    <main className={styles.main}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Mv />
      <Business />
      <Service />
      <About />
      <Blog />
      <Contact />
    </main>
  );
}
