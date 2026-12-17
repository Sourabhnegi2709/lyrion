import { Helmet } from "react-helmet-async";

import { useLocation } from "react-router-dom";

export default function Seo({
  title = "Lyrion Frame Art",
  description = "Brand films and campaigns with a clear point of view—made to earn attention, spark feeling and stay remembered.",
  noIndex = false,
}) {
  const location = useLocation();

  const url = `https://lyrionframearts.com${location.pathname}`;
  const image = "https://lyrionframearts.com/favicon.png";

  return (
    <Helmet>
      <title>{title}</title>

      <meta name="description" content={description} />
      <meta name="author" content="Lyrion Frame Art" />
      <meta name="theme-color" content="#F04C0B" />

      {/* SEO */}
      <meta name="robots" content={noIndex ? "noindex, follow" : "index, follow"} />

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:site_name" content="Lyrion Frame Art" />
      <meta property="og:url" content={url} />
      <meta property="og:image" content={image} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {/* Canonical */}
      <link rel="canonical" href={url} />
    </Helmet>
  );
}
