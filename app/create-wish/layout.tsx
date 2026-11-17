import { Metadata } from 'next'
import {
  getPageAlternates,
  PUBLIC_ROBOTS,
  DEFAULT_MERCHANT_RETURN_POLICY,
  getDigitalOfferShippingDetails,
} from '@/lib/seo'

export const metadata: Metadata = {
  title: 'Free 3D Animated Wish Card Maker — Eid & Birthday | Cardzy',
  description:
    'Create free 3D animated wish cards with Urdu Eid wishes, birthday greetings & family photos. Add music and send interactive card links via WhatsApp in seconds!',
  keywords: [
    'Urdu Eid wishes',
    '3D animated wish cards',
    'online greeting card maker free',
    'Eid Mubarak card with photo',
    'Urdu Eid Mubarak wishes',
    'animated birthday card',
    'custom anniversary card',
    'WhatsApp wish card',
    'digital greeting card',
    'free Eid card maker',
    'birthday card with music online',
  ],
  alternates: getPageAlternates('/create-wish'),
  robots: PUBLIC_ROBOTS,
  openGraph: {
    title: 'Free 3D Animated Wish Card Maker — Eid & Birthday | Cardzy',
    description:
      'Make free personalized 3D animated wish cards with photos, music & Urdu messages. Share instantly on WhatsApp.',
    url: 'https://cardzy.online/create-wish',
    siteName: 'Cardzy',
    type: 'website',
    images: [{ url: 'https://cardzy.online/og-image.jpg', width: 1200, height: 630, alt: 'Free 3D Animated Wish Card Maker — Cardzy' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Free 3D Animated Wish Card Maker — Eid & Birthday | Cardzy',
    description: 'Free 3D animated wish cards with photos, music & Urdu messages. Share on WhatsApp instantly.',
    images: ['https://cardzy.online/og-image.jpg'],
  },
}

const wishCardProductJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Product',
  name: 'Cardzy 3D Animated Wish Card Maker',
  sku: 'cardzy-wish-maker',
  description:
    'Interactive 3D animated greeting cards with personalized photos, authentic Urdu messages, festive music, and instant WhatsApp sharing.',
  image: 'https://cardzy.online/og-image.jpg',
  brand: {
    '@type': 'Brand',
    name: 'Cardzy',
  },
  offers: {
    '@type': 'Offer',
    price: '0',
    priceCurrency: 'USD',
    availability: 'https://schema.org/InStock',
    validFrom: '2024-01-01',
    priceValidUntil: '2027-12-31',
    url: 'https://cardzy.online/create-wish',
    hasMerchantReturnPolicy: DEFAULT_MERCHANT_RETURN_POLICY,
    shippingDetails: getDigitalOfferShippingDetails('USD'),
  },
  aggregateRating: {
    '@type': 'AggregateRating',
    ratingValue: '4.9',
    reviewCount: '312',
  },
}

export default function CreateWishLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(wishCardProductJsonLd) }}
      />
      {children}
    </>
  )
}

