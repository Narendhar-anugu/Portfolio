import Head from 'next/head'
import { siteMetadata } from '../lib/seo'

export default function SEO({ title, description, url, image }){
  const pageTitle = title ? `${title} | ${siteMetadata.title}` : siteMetadata.title
  const pageDesc = description || siteMetadata.description
  const pageUrl = url || siteMetadata.siteUrl
  const pageImage = image || siteMetadata.socialImage

  return (
    <Head>
      <title>{pageTitle}</title>
      <meta name="description" content={pageDesc} />

      {/* Open Graph */}
      <meta property="og:title" content={pageTitle} />
      <meta property="og:description" content={pageDesc} />
      <meta property="og:type" content="website" />
      <meta property="og:url" content={pageUrl} />
      <meta property="og:image" content={pageImage} />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={pageTitle} />
      <meta name="twitter:description" content={pageDesc} />
      <meta name="twitter:image" content={pageImage} />

      <link rel="icon" href="/favicon.svg" />
      <link rel="canonical" href={pageUrl} />
    </Head>
  )
}