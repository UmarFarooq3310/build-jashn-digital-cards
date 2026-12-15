import { MetadataRoute } from 'next'
import { BLOG_POSTS } from '@/lib/blog/data'
import { SITE_URL } from '@/lib/seo'

const FEATURED_BLOG_SLUGS = new Set([
  'the-ultimate-guide-to-cardzy-poetry-treasury-and-story-cards',
  'top-10-creative-ways-to-use-magic-links-for-digital-cards',
  'how-read-receipts-are-changing-digital-invitations',
  'magic-links-real-time-view-tracking-digital-cards',
])

export default function sitemap(): MetadataRoute.Sitemap {
  const updatedToday = new Date('2026-12-04')
  const frequentUpdateDate = new Date('2026-10-23')
  const monthlyUpdateDate = new Date('2026-10-23')

  // ─── Static pages ────────────────────────────────────────────────────────────
  const staticRoutes: MetadataRoute.Sitemap = [
    // Core app pages
    {
      url: SITE_URL,
      lastModified: updatedToday,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${SITE_URL}/poetry`,
      lastModified: updatedToday,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/calendar`,
      lastModified: updatedToday,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/blog`,
      lastModified: updatedToday,
      changeFrequency: 'daily',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/custom-order`,
      lastModified: monthlyUpdateDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${SITE_URL}/create-wish`,
      lastModified: monthlyUpdateDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/create-invitation`,
      lastModified: monthlyUpdateDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/create-magic-link`,
      lastModified: updatedToday,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/create-visiting-card`,
      lastModified: monthlyUpdateDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // Utility pages
    {
      url: `${SITE_URL}/pricing`,
      lastModified: monthlyUpdateDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/faq`,
      lastModified: monthlyUpdateDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/eid-mubarak-cards`,
      lastModified: monthlyUpdateDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    // Guide pages
    {
      url: `${SITE_URL}/guide`,
      lastModified: frequentUpdateDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/guide/eid-wording-ideas`,
      lastModified: frequentUpdateDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/guide/pakistani-wedding-invitations`,
      lastModified: frequentUpdateDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/guide/poetry-for-cards-and-invitations`,
      lastModified: frequentUpdateDate,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/guide/birthday-wishes-wording`,
      lastModified: monthlyUpdateDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/guide/magic-links-guide`,
      lastModified: frequentUpdateDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    },
    // Company / editorial pages
    {
      url: `${SITE_URL}/about`,
      lastModified: monthlyUpdateDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/authors`,
      lastModified: monthlyUpdateDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/authors/umar-farooq`,
      lastModified: monthlyUpdateDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/authors/kainat-rasheed`,
      lastModified: monthlyUpdateDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/authors/hasnain-sajid`,
      lastModified: monthlyUpdateDate,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${SITE_URL}/contact`,
      lastModified: monthlyUpdateDate,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
  ]

  // ─── Blog posts (derived directly from BLOG_POSTS so dates & slugs stay in sync) ─
  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt || post.publishedAt),
    changeFrequency: 'weekly',
    priority: FEATURED_BLOG_SLUGS.has(post.slug) ? 0.9 : 0.8,
  }))

  return [...staticRoutes, ...blogRoutes]
}
