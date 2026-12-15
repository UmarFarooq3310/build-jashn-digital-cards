'use client'

import Link from 'next/link'
import { CardzyLogo } from '@/components/ui/logo'
import { useLang } from '@/lib/lang/context'

import { usePathname } from 'next/navigation'
import { useState, useEffect, useRef } from 'react'
import type { CSSProperties } from 'react'

export function SiteFooter() {
  const { t } = useLang()
  const pathname = usePathname()
  const [isSenderMode, setIsSenderMode] = useState(false)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search)
      setIsSenderMode(
        params.get('mode') === 'sender' ||
        params.get('preview') === 'true' ||
        params.get('role') === 'sender'
      )
    }
  }, [pathname])

  const isCardRoute = pathname?.startsWith('/w/') || pathname?.startsWith('/i/') || pathname?.startsWith('/v/') || pathname?.startsWith('/m/')
  if (isCardRoute && !isSenderMode) return null

  return (
    <footer className="border-t border-emerald-900/40 bg-emerald-950 text-emerald-100 overflow-x-hidden" suppressHydrationWarning>
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        <div className="flex flex-col gap-8 md:flex-row md:justify-between">
          <div className="max-w-xs">
            <Link href="/" className="flex items-center gap-2.5 hover:opacity-90 transition-opacity">
              <CardzyLogo className="size-8" />
              <span className="text-xl font-extrabold bg-gradient-to-r from-amber-400 to-emerald-300 bg-clip-text text-transparent">Cardzy</span>
            </Link>
            <p className="mt-2.5 text-xs sm:text-sm leading-relaxed text-emerald-200/80">
              {t('footerTagline')}
            </p>
            <div className="mt-3 flex flex-col gap-1.5 text-xs text-emerald-200/70">
              <span>{t('globalHqLabel', '📍 Global HQ: Cardzy Digital Solutions, Islamabad / Rawalpindi, Pakistan')}</span>
              <a
                href="mailto:cardzyonline@gmail.com"
                suppressHydrationWarning
                className="hover:text-amber-400 transition-colors inline-flex items-center gap-1 min-h-[48px] py-2"
              >
                ✉️ cardzyonline@gmail.com
              </a>
              <a
                href="https://api.whatsapp.com/send?phone=923093518796"
                target="_blank"
                rel="noopener noreferrer"
                suppressHydrationWarning
                className="hover:text-amber-400 transition-colors inline-flex items-center gap-1 min-h-[48px] py-2"
              >
                💬 WhatsApp: +92 309 3518796
              </a>
            </div>

            {/* Social Media Links */}
            <div className="mt-4 flex items-center gap-3">
              {[
                { name: 'TikTok', href: 'https://www.tiktok.com/@cardzyonline', icon: <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 3 15.68 6.34 6.34 0 0 0 9.34 22a6.34 6.34 0 0 0 6.34-6.34V9.05a8.16 8.16 0 0 0 4.91 1.63V7.23a4.85 4.85 0 0 1-1-.54z"/> },
                { name: 'Instagram', href: 'https://www.instagram.com/cardzyonline/', icon: <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/> },
                { name: 'Facebook', href: 'https://www.facebook.com/people/Cardzyonline/61591756277026/', icon: <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/> },
              ].map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="min-h-[48px] min-w-[48px] size-12 rounded-full bg-emerald-900/60 border border-emerald-800/40 flex items-center justify-center text-amber-400 hover:bg-amber-500 hover:text-white transition-all shadow-xs p-3"
                >
                  <svg className="size-4 fill-current" viewBox="0 0 24 24">{s.icon}</svg>
                </a>
              ))}
            </div>
            {/* Quick Mobile & Desktop Poetry Callout Banner */}
            <div className="mt-4 p-3.5 rounded-2xl bg-gradient-to-r from-purple-900/50 via-indigo-900/30 to-emerald-900/50 border border-purple-500/30 text-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 shadow-md">
              <div className="flex items-center gap-2.5">
                <span className="text-xl">📜</span>
                <div>
                  <div className="font-extrabold text-amber-300">1,000+ Poetry Treasury</div>
                  <div className="text-[11px] text-emerald-200/80">Iqbal, Ghalib, Faiz, Rumi &amp; Sufi Masters — Download Royal Cards</div>
                </div>
              </div>
              <Link
                href="/poetry"
                className="px-3 py-1.5 rounded-xl bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold text-xs inline-flex items-center gap-1.5 transition-colors"
              >
                <span>Explore Treasury</span>
                <span>➔</span>
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            <FooterCol
              title={t('footerCards')}
              links={[
                { href: '/poetry', label: '1,000+ Poetry Treasury 📜' },
                { href: '/create-magic-link', label: '3D Magic Links 🪄' },
                { href: '/create-wish', label: t('sendWish') },
                { href: '/create-invitation', label: t('createInvitation') },
                { href: '/create-visiting-card', label: t('createVCardFooter', 'Create vCard') },
                { href: '/eid-mubarak-cards', label: 'Eid Mubarak 3D Cards 🌙' },
              ]}
            />
            <FooterCol
              title={t('guidesAndWording', 'Guides & Wording')}
              links={[
                { href: '/poetry', label: '📜 All 1,000+ Poems (Free)' },
                { href: '/calendar', label: t('celebrationCalendar', 'Celebration Calendar') },
                { href: '/guide/eid-wording-ideas', label: t('eidWordingAndReplies', 'Eid Wording & Replies') },
                { href: '/guide/pakistani-wedding-invitations', label: t('pakistaniWeddingInvitations', 'Pakistani Wedding Invitations') },
                { href: '/guide/birthday-wishes-wording', label: 'Birthday Wishes Wording 🎂' },
                { href: '/guide/magic-links-guide', label: '3D Magic Links Guide 🪄' },
                { href: '/guide/poetry-for-cards-and-invitations', label: 'Poetry Story Cards Guide ✍️' },
                { href: '/blog/complete-guide-to-pakistani-wedding-invitation-wording-urdu-english', label: t('pakistaniWeddingCardText', 'Pakistani Wedding Card Text') },
                { href: '/blog/smart-digital-business-cards-for-pakistani-entrepreneurs-and-executives', label: 'Smart Digital Business Cards 💼' },
                { href: '/blog/whatsapp-rsvp-wedding-guest-management-complete-guide', label: 'WhatsApp RSVP Guide 📱' },
                { href: '/authors', label: t('editorialAuthors', 'Editorial Authors') },
                { href: '/guide', label: t('allCelebrationGuides', 'All Celebration Guides') },
              ]}
            />
            <FooterCol
              title={t('footerAccount')}
              links={[
                { href: '/pricing', label: t('pricing') },
                { href: '/custom-order', label: t('customOrder', 'Custom Order') },
              ]}
            />
            <FooterCol
              title={t('footerPlatform')}
              links={[
                { href: '/', label: t('home') },
                { href: '/blog', label: t('blog') },
                { href: '/about', label: t('footerAbout') },
                { href: '/contact', label: t('contactUs', 'Contact Us') },
                { href: '/pricing', label: t('footerPlans') },
                { href: '/faq', label: t('faqs') },
                { href: '/privacy-policy', label: t('footerPrivacy') },
                { href: '/cookies', label: t('cookiePolicy', 'Cookie Policy') },
                { label: t('cookiePreferences', 'Cookie Preferences'), onClick: () => { if (typeof window !== 'undefined') window.openCookiePreferences?.() } },
                { href: '/terms-of-service', label: t('termsOfService', 'Terms of Service') },
                { href: '/disclaimer', label: t('disclaimer', 'Disclaimer') },
              ]}
            />
          </div>
        </div>

        <div className="mt-8 border-t border-emerald-900/50 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex flex-col sm:flex-row items-center gap-2 text-center sm:text-left text-xs sm:text-sm text-emerald-200/70">
            <span>{t('footerCopyright')}</span>
            <span className="hidden sm:inline text-emerald-300/40">•</span>
            <span className="text-xs text-emerald-300/60">
              {t('footerCraftedTagline', 'Crafted for weddings, religious festivals & contactless smart networking across 18 languages.')}
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center sm:justify-end gap-3.5">
            {FOOTER_BADGES.map((badge) => (
              <FooterBadge key={badge.href} {...badge} />
            ))}
          </div>

        </div>
      </div>
    </footer>
  )
}

type FooterBadgeConfig = {
  href: string
  title: string
  src: string
  fallbackSrc: string
  alt: string
  width: number
  height: number
  style?: CSSProperties
  dataAttrs?: Record<string, string>
}

const FOOTER_BADGES: FooterBadgeConfig[] = [
  {
    href: 'https://launchnest.io/p/cardzy',
    title: 'Cardzy on LaunchNest',
    src: 'https://launchnest.io/badge/cardzy.svg?variant=featured',
    fallbackSrc: '/badges/launchnest-featured.svg',
    alt: 'Cardzy on LaunchNest',
    width: 220,
    height: 56,
  },
  {
    href: 'https://sellwithboost.com',
    title: 'Listed on Sell With boost',
    src: 'https://sellwithboost.com/badge/listing.svg',
    fallbackSrc: '/badges/sellwithboost-listing.svg',
    alt: 'Listed on Sell With boost',
    width: 160,
    height: 40,
    style: { height: '40px', width: 'auto' },
  },
  {
    href: 'https://launchpadly.co/startup/cardzy?ref=badge',
    title: 'Launchpadly Startup Directory',
    src: 'https://launchpadly.co/embed/badges/startup/cardzy.svg?variant=listed-on',
    fallbackSrc: '/badges/launchpadly-listed-on.svg',
    alt: 'Launchpadly Startup Directory',
    width: 260,
    height: 48,
    style: { display: 'block', border: 0 },
    dataAttrs: {
      'data-launchpadly-badge': 'cardzy',
      'data-launchpadly-badge-variant': 'listed-on',
    },
  },
]

function applyBadgeFallback(img: HTMLImageElement, fallbackSrc: string) {
  if (!img.dataset.fallbackApplied) {
    img.dataset.fallbackApplied = '1'
    img.src = fallbackSrc
  }
}

/**
 * Renders a directory badge using the official remote URL for verification
 * while falling back to a local SVG copy if the remote host fails or stalls.
 */
function FooterBadge({
  href,
  title,
  src,
  fallbackSrc,
  alt,
  width,
  height,
  style,
  dataAttrs,
}: FooterBadgeConfig) {
  const imgRef = useRef<HTMLImageElement | null>(null)

  useEffect(() => {
    const img = imgRef.current
    if (!img) return

    if (img.complete && img.naturalWidth === 0) {
      applyBadgeFallback(img, fallbackSrc)
      return
    }

    const timer = window.setTimeout(() => {
      if (!img.complete || img.naturalWidth === 0) {
        applyBadgeFallback(img, fallbackSrc)
      }
    }, 2500)

    return () => window.clearTimeout(timer)
  }, [fallbackSrc])

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center transition-opacity hover:opacity-90"
      title={title}
      {...dataAttrs}
    >
      <img
        ref={imgRef}
        src={src}
        alt={alt}
        width={width}
        height={height}
        style={style}
        onError={(e) => applyBadgeFallback(e.currentTarget, fallbackSrc)}
      />
    </a>
  )
}

function FooterCol({
  title,
  links,
}: {
  title: string
  links: { href?: string; label: string; onClick?: () => void }[]
}) {
  return (
    <div suppressHydrationWarning>
      <p suppressHydrationWarning className="text-xs sm:text-sm font-bold uppercase tracking-wider text-amber-400">{title}</p>
      <ul className="mt-2.5 space-y-1">
        {links.map((l, idx) => (
          <li key={(l.href || l.label) + idx}>
            {l.onClick ? (
              <button
                type="button"
                onClick={l.onClick}
                className="text-xs sm:text-sm text-emerald-200/80 transition-colors hover:text-amber-300 inline-flex items-center py-2 min-h-[48px] text-left cursor-pointer"
              >
                {l.label}
              </button>
            ) : (
              <Link
                href={l.href || '#'}
                className="text-xs sm:text-sm text-emerald-200/80 transition-colors hover:text-amber-300 inline-flex items-center py-2 min-h-[48px]"
              >
                {l.label}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  )
}
