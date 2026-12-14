import Tool from '../models/Tool.js'
import Story from '../models/Story.js'
import Testimonial from '../models/Testimonial.js'

export const generateSitemap = async (baseUrl = 'https://farmertools.com') => {
  try {
    const staticPages = [
      { url: '/', priority: '1.0', changefreq: 'daily' },
      { url: '/story', priority: '0.8', changefreq: 'monthly' },
      { url: '/products', priority: '0.9', changefreq: 'weekly' },
      { url: '/testimonials', priority: '0.7', changefreq: 'weekly' },
      { url: '/contact', priority: '0.6', changefreq: 'monthly' }
    ]

    // Get dynamic content
    const [tools, stories, testimonials] = await Promise.all([
      Tool.find({ inStock: true }).select('_id updatedAt').lean(),
      Story.find({ published: true }).select('_id updatedAt').lean(),
      Testimonial.find({ approved: true }).select('_id updatedAt').lean()
    ])

    // Build sitemap XML
    let sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
`

    // Add static pages
    staticPages.forEach(page => {
      sitemap += `  <url>
    <loc>${baseUrl}${page.url}</loc>
    <lastmod>${new Date().toISOString().split('T')[0]}</lastmod>
    <changefreq>${page.changefreq}</changefreq>
    <priority>${page.priority}</priority>
  </url>
`
    })

    // Add dynamic tool pages
    tools.forEach(tool => {
      sitemap += `  <url>
    <loc>${baseUrl}/products/${tool._id}</loc>
    <lastmod>${tool.updatedAt.toISOString().split('T')[0]}</lastmod>
    <changefreq>weekly</changefreq>
    <priority>0.7</priority>
  </url>
`
    })

    // Add story pages
    stories.forEach(story => {
      sitemap += `  <url>
    <loc>${baseUrl}/story/${story._id}</loc>
    <lastmod>${story.updatedAt.toISOString().split('T')[0]}</lastmod>
    <changefreq>monthly</changefreq>
    <priority>0.6</priority>
  </url>
`
    })

    sitemap += '</urlset>'

    return sitemap
  } catch (error) {
    console.error('Error generating sitemap:', error)
    throw error
  }
}

export const generateRobotsTxt = (baseUrl = 'https://farmertools.com') => {
  return `User-agent: *
Allow: /

# Disallow admin and API routes
Disallow: /admin
Disallow: /api/

# Sitemap location
Sitemap: ${baseUrl}/sitemap.xml

# Crawl delay (optional)
Crawl-delay: 1
`
}