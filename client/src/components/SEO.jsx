import { Helmet } from 'react-helmet-async'
import { useLocation } from 'react-router-dom'

const SEO = ({ 
  title, 
  description, 
  keywords, 
  image, 
  article = false,
  author = 'AgroForge Tools'
}) => {
  const location = useLocation()
  const siteUrl = 'https://agroforgetools.com'
  const currentUrl = `${siteUrl}${location.pathname}`

  const defaultTitle = 'AgroForge Tools - Precision Tools for Modern Farming'
  const defaultDescription = 'Discover our comprehensive range of premium farming tools designed to enhance productivity and efficiency. Three generations of expertise in agricultural tool manufacturing.'
  const defaultKeywords = 'AgroForge Tools, farming tools, agriculture equipment, hand tools, power tools, smart farming, agricultural machinery'
  const defaultImage = `${siteUrl}/og-image.jpg`

  const seo = {
    title: title ? `${title} | AgroForge Tools` : defaultTitle,
    description: description || defaultDescription,
    keywords: keywords || defaultKeywords,
    image: image || defaultImage,
    url: currentUrl
  }

  return (
    <Helmet>
      {/* Basic Meta Tags */}
      <title>{seo.title}</title>
      <meta name="description" content={seo.description} />
      <meta name="keywords" content={seo.keywords} />
      <meta name="author" content={author} />
      <link rel="canonical" href={seo.url} />

      {/* Open Graph / Facebook */}
      <meta property="og:type" content={article ? 'article' : 'website'} />
      <meta property="og:title" content={seo.title} />
      <meta property="og:description" content={seo.description} />
      <meta property="og:image" content={seo.image} />
      <meta property="og:url" content={seo.url} />
      <meta property="og:site_name" content="AgroForge Tools" />

      {/* Twitter */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={seo.title} />
      <meta name="twitter:description" content={seo.description} />
      <meta name="twitter:image" content={seo.image} />
      <meta name="twitter:creator" content="@agroforgetools" />

      {/* Additional Meta Tags */}
      <meta name="robots" content="index, follow" />
      <meta name="language" content="English" />
      <meta name="revisit-after" content="7 days" />
      
      {/* Structured Data */}
      <script type="application/ld+json">
        {JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Organization",
          "name": "AgroForge Tools",
          "url": siteUrl,
          "logo": `${siteUrl}/logo.png`,
          "description": defaultDescription,
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "123 Farm Road",
            "addressLocality": "Rural Valley",
            "addressRegion": "RV",
            "postalCode": "12345",
            "addressCountry": "US"
          },
          "contactPoint": {
            "@type": "ContactPoint",
            "telephone": "+1-555-123-4567",
            "contactType": "customer service"
          },
          "sameAs": [
            "https://facebook.com/farmertools",
            "https://twitter.com/farmertools",
            "https://instagram.com/farmertools"
          ]
        })}
      </script>
    </Helmet>
  )
}

export default SEO