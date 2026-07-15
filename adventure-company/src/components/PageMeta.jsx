/**
 * PageMeta — per-route <head> meta tags via react-helmet-async
 *
 * Usage:
 *   <PageMeta
 *     title="Services | Zipline Asia"
 *     description="World-class adventure park services..."
 *     canonical="https://zipline-asia.com/services"
 *   />
 */
import { Helmet } from "react-helmet-async";

const SITE_NAME = "Zipline Asia";
const DEFAULT_OG_IMAGE = "https://zipline-asia.com/og-image.jpg";

export default function PageMeta({
  title,
  description,
  canonical,
  ogImage = DEFAULT_OG_IMAGE,
}) {
  const fullTitle = title
    ? `${title} | ${SITE_NAME}`
    : `${SITE_NAME} — World-Class Adventure Parks`;

  return (
    <Helmet>
      {/* Primary */}
      <title>{fullTitle}</title>
      {description && <meta name="description" content={description} />}
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Open Graph */}
      <meta property="og:site_name" content={SITE_NAME} />
      <meta property="og:title"       content={fullTitle} />
      {description && (
        <meta property="og:description" content={description} />
      )}
      <meta property="og:image"  content={ogImage} />
      <meta property="og:type"   content="website" />
      {canonical && <meta property="og:url" content={canonical} />}

      {/* Twitter */}
      <meta name="twitter:card"  content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      {description && (
        <meta name="twitter:description" content={description} />
      )}
      <meta name="twitter:image" content={ogImage} />
    </Helmet>
  );
}
