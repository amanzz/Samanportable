import React, { useState, useEffect, useRef, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { Button } from '@/components/ui/button';
import { Menu, X, ChevronDown, Phone, User, LogOut, Package, ArrowRight, Building2, Container, BadgeCheck } from 'lucide-react';
import { PRICE_CALCULATOR_H1, PRICE_CALCULATOR_ROUTE } from '@/lib/priceCalculatorRouteCopy';

import { useAuth } from '@/contexts/AuthContext';
import { DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator } from '@/components/ui/dropdown-menu';
import { dsCssVariables } from '@/components/ds/tokens';
import { GST_REGISTRATIONS } from '@/data/certifications';
import { cn } from '@/lib/utils';
import { isTemporarilyGatedCommercialPath } from '@/lib/unapprovedCommercialGating';

/**
 * The price calculator icon, CALC-L7 §2.3.
 *
 * Written as literal inline SVG rather than pulled from an icon set: the ruling
 * is no icon font, no sprite and no new network request, and this ships inside
 * the markup that is already being sent.
 *
 * Geometry is matched to the Phone icon it sits beside rather than eyeballed -
 * 24x24 viewBox, strokeWidth 2, round caps and joins, which is what lucide
 * renders at h-5 w-5. `currentColor` on stroke and `none` on fill so it inherits
 * the header's colour in every state and cannot vanish the way the stepper
 * values did when a rule stopped applying to them.
 *
 * A calculator, drawn as one: body, display bar, and a keypad grid.
 */
function CalculatorIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <rect x="4" y="2" width="16" height="20" rx="2" />
      <rect x="7" y="5" width="10" height="4" rx="1" />
      <line x1="8" y1="13" x2="8" y2="13" />
      <line x1="12" y1="13" x2="12" y2="13" />
      <line x1="16" y1="13" x2="16" y2="13" />
      <line x1="8" y1="17" x2="8" y2="17" />
      <line x1="12" y1="17" x2="12" y2="17" />
      <line x1="16" y1="17" x2="16" y2="17" />
    </svg>
  );
}

const LoginModal = dynamic(() => import('@/components/LoginModal'), { ssr: false });
const EnquiryDialog = dynamic(() => import('@/components/EnquiryDialog'), { ssr: false });

// T1 — SAP-aligned single-bar header. Content authority:
// page-structure/content-drafts/T1_Header_Redesign_SAP_Draft_v1_12Jul2026.md.
//
// The DS `--ds-*` custom properties are NOT defined globally (only the homepage main
// injects them), so this global-chrome component scopes its own [data-ds-root] token
// block onto the <header> — every var(--ds-*) below then resolves within the header
// subtree (including the SSR mega-menu). Generated from tokens.ts; components stay hex-free.
//
// Crawl-equity (draft §4): the Products mega-menu is rendered in the DOM on every load
// (visually hidden until open via opacity/visibility, NEVER conditionally mounted), so
// every category <a> is present in the server HTML. This replaces the old black
// CategoryMenu bar (+ its per-page /api/categories client fetch — now gone).

const NAV_ITEMS = [
  { name: 'Home', href: '/' },
  { name: 'About Us', href: '/about-us', menu: 'about' as const },
  { name: 'Products', href: '/product', menu: 'products' as const },
  { name: 'Projects', href: '/completed-projects', menu: 'projects' as const },
  { name: 'Rental Services', href: '/rental-services', menu: 'rental' as const },
  { name: 'Gallery', href: '/gallery' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact', href: '/contact' },
];

const ABOUT_MENU_LINKS = [
  {
    name: 'Leadership & Team',
    href: '/about-us/leadership',
    description: 'Meet SAMAN POS India’s directors and company team.',
  },
  {
    name: 'Md Monazir Alam',
    href: '/about-us/md-monazir-alam',
    description: 'Read about the First Director of SAMAN POS India Pvt. Ltd.',
  },
  {
    name: 'Workforce & Contractors',
    href: '/about-us/workforce',
    description: 'Explore the trades and contractor teams supporting projects.',
  },
];

const PROJECTS_MENU_LINKS = [
  { name: 'Completed Projects', href: '/completed-projects' },
  { name: 'Ongoing Projects', href: '/ongoing-projects' },
];

// Products mega-menu — 4 grouped columns (draft §2.3). All hrefs are /product/* hubs,
// a superset of the old two-bar system (adds Sandwich Panels; keeps Roofing Sheets).
const MEGA_COLUMNS = [
  {
    title: 'Cabins & Offices',
    items: [
      { name: 'Porta Cabin', href: '/product/porta-cabins' },
      // Phase 1 (15 Aug 2026): the 'Portable Cabin' entry is deleted, not
      // re-pointed. /product/portable-cabin 301s into /product/porta-cabins,
      // which is the entry directly above, so re-pointing would leave two
      // identically-labelled items on the same URL in every page's mega-menu.
      { name: 'Portable Office Cabin', href: '/product/portable-office' },
      { name: 'Container Office', href: '/product/container-offices' },
      { name: 'Container Cafe', href: '/product/container-cafe' },
      { name: 'Security Cabin', href: '/product/security-cabins' },
    ],
  },
  {
    title: 'Accommodation & Site',
    items: [
      { name: 'Labour Colony', href: '/product/labor-colony' },
      { name: 'Container House', href: '/product/container-houses' },
      { name: 'Portable Toilet', href: '/product/portable-toilet' },
    ],
  },
  {
    title: 'Structures & Buildings',
    items: [
      { name: 'Industrial Shed', href: '/product/industrial-sheds' },
      { name: 'PEB Construction', href: '/product/peb-constructions' },
      { name: 'Pre-Engineered Building', href: '/product/pre-engineered-buildings' },
      { name: 'Prefab Building', href: '/product/prefab-buildings' },
      { name: 'Prefabricated House', href: '/product/prefabricated-houses' },
    ],
  },
  {
    title: 'Panels & Sheets',
    items: [
      { name: 'PUF Panels', href: '/product/puf-panel' },
      { name: 'Sandwich Panels', href: '/product/sandwich-panel' },
      { name: 'Roofing Sheets', href: '/product/roofing-sheet' },
    ],
  },
];

const RENTAL_GROUPS = [
  {
    category: 'Porta Cabin Rentals',
    items: [
      { name: '40×10 Porta Cabin', href: '/container-rent-services/40x10-porta-cabin-rental', icon: Building2 },
      { name: '30×10 Porta Cabin', href: '/container-rent-services/30x10-porta-cabin-rental', icon: Building2 },
      { name: '20×10 Porta Cabin', href: '/container-rent-services/20x10-porta-cabin-rental', icon: Building2 },
      { name: '10×10 Porta Cabin', href: '/container-rent-services/10x10-porta-cabin-rental', icon: Building2 },
    ],
  },
  {
    category: 'Container Office Rentals',
    items: [
      { name: '40×8 Container Office', href: '/container-rent-services/40x8-container-office-rental', icon: Container },
      { name: '30×8 Container Office', href: '/container-rent-services/30x8-container-office-rental', icon: Container },
      { name: '20×8 Container Office', href: '/container-rent-services/20x8-container-office-rental', icon: Container },
      { name: '10×8 Container Office', href: '/container-rent-services/10x8-container-office-rental', icon: Container },
    ],
  },
];

const Header = () => {
  const router = useRouter();
  const isHomepage = router.pathname === '/';
  const { user, logout } = useAuth();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showEnquiry, setShowEnquiry] = useState(false);
  const [activeMenu, setActiveMenu] = useState<'about' | 'products' | 'projects' | 'rental' | null>(null);
  const [gstOpen, setGstOpen] = useState(false);
  const [condensed, setCondensed] = useState(false);
  const [mobileGroup, setMobileGroup] = useState<string | null>('Cabins & Offices');
  const [mobileAboutOpen, setMobileAboutOpen] = useState(false);
  const [mobileProjectsOpen, setMobileProjectsOpen] = useState(false);
  const hoverTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const paidLabourColonyDialogOpened = useRef(false);

  // Send paid Labour Colony visitors directly into the existing qualification
  // flow. The dialog stays dismissible so the destination remains usable and
  // visitors can review the product page before submitting.
  useEffect(() => {
    if (!router.isReady || paidLabourColonyDialogOpened.current || typeof window === 'undefined') return;

    const path = router.asPath.split('?')[0].replace(/\/$/, '');
    if (path !== '/product/labor-colony') return;

    const query = new URLSearchParams(window.location.search);
    const source = query.get('utm_source')?.toLowerCase();
    const medium = query.get('utm_medium')?.toLowerCase();
    const isGooglePaidClick = Boolean(query.get('gclid') || query.get('gbraid') || query.get('wbraid'))
      || (source === 'google' && ['cpc', 'ppc', 'paid', 'paid_search'].includes(medium || ''));

    if (isGooglePaidClick) {
      paidLabourColonyDialogOpened.current = true;
      setShowEnquiry(true);
    }
  }, [router.asPath, router.isReady]);

  // Scroll-condense: past ~80px, slide the utility strip out and the main bar up using
  // transform + opacity only (never height/padding). rAF-throttled; only flips state on
  // threshold crossing (no per-scroll re-render). A constant-height spacer reserves the
  // full header height in normal flow, so the fixed header condensing reflows nothing → 0 CLS.
  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        setCondensed((prev) => {
          const next = window.scrollY > 80;
          return prev === next ? prev : next;
        });
        ticking = false;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Lock body scroll when the mobile menu is open.
  useEffect(() => {
    document.body.style.overflow = isMenuOpen ? 'hidden' : 'unset';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isMenuOpen]);

  // Close any open desktop mega-menu on route change.
  useEffect(() => {
    const close = () => setActiveMenu(null);
    router.events.on('routeChangeStart', close);
    return () => router.events.off('routeChangeStart', close);
  }, [router.events]);

  const openMenu = useCallback((menu: 'about' | 'products' | 'projects' | 'rental') => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setActiveMenu(menu), 120);
  }, []);
  const scheduleClose = useCallback(() => {
    if (hoverTimer.current) clearTimeout(hoverTimer.current);
    hoverTimer.current = setTimeout(() => setActiveMenu(null), 160);
  }, []);

  const isActive = (href: string) => router.pathname === href;

  return (
    <>
      {/* Constant-height spacer in normal flow — reserves the full header height so the
          fixed, condensing header never reflows page content (zero CLS). */}
      <div aria-hidden="true" className="h-16 lg:h-[6.25rem]" />
      <header
        data-ds-root=""
        className="pointer-events-none fixed inset-x-0 top-0 z-50"
        onKeyDown={(e) => {
          if (e.key === 'Escape') setActiveMenu(null);
        }}
      >
      <style dangerouslySetInnerHTML={{ __html: `[data-ds-root]{${dsCssVariables()}}` }} />

      {/* Utility strip (desktop ≥lg only) — fixed height; slides out on condense
          (transform + opacity only, never height). */}
      <div
        className={cn(
          'pointer-events-auto hidden h-9 bg-[var(--ds-color-forest)] text-[var(--ds-color-on-dark)] transition-[transform,opacity] duration-300 motion-reduce:transition-none lg:block',
          condensed ? '-translate-y-full opacity-0' : 'translate-y-0 opacity-100'
        )}
        aria-hidden={condensed}
      >
        <div className="mx-auto flex h-full max-w-7xl items-center justify-between whitespace-nowrap px-4 text-xs sm:px-6 lg:px-8">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-2">
              <span className="text-white/60">South, Bengaluru:</span>
              <a href="tel:+918861622859" className="font-medium transition-colors hover:text-white">+91 88616 22859</a>
              <span className="text-white/40">·</span>
              <a href="mailto:sales@samanportable.com" className="font-medium transition-colors hover:text-white">sales@samanportable.com</a>
            </span>
            <span className="text-white/30">|</span>
            <span className="flex items-center gap-2">
              <span className="text-white/60">North, Greater Noida:</span>
              <a href="tel:+918796039938" className="font-medium transition-colors hover:text-white">+91 87960 39938</a>
              <span className="text-white/40">·</span>
              <a href="mailto:ncr@samanportable.com" className="font-medium transition-colors hover:text-white">ncr@samanportable.com</a>
            </span>
          </div>
          <div className="flex items-center gap-3">
            {/* T1.4 — GST trust badge. The popover is absolutely positioned and the strip keeps
                its fixed h-9, so opening it overlays and never reflows anything (zero CLS). */}
            <div
              className="relative"
              onMouseEnter={() => setGstOpen(true)}
              onMouseLeave={() => setGstOpen(false)}
            >
              <button
                type="button"
                aria-expanded={gstOpen}
                aria-describedby="gst-registrations"
                onClick={() => setGstOpen((open) => !open)}
                onFocus={() => setGstOpen(true)}
                onBlur={() => setGstOpen(false)}
                className="flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-2.5 py-0.5 font-medium transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-color-focus)]"
              >
                <BadgeCheck className="h-3.5 w-3.5 text-[var(--ds-color-focus)]" aria-hidden="true" />
                GST Registered
              </button>
              <div
                id="gst-registrations"
                role="tooltip"
                className={cn(
                  'absolute right-0 top-full z-50 mt-1.5 w-max rounded-lg bg-white p-3 text-left shadow-lg transition-opacity duration-200 motion-reduce:transition-none',
                  gstOpen ? 'opacity-100' : 'invisible pointer-events-none opacity-0'
                )}
              >
                <ul className="space-y-1">
                  {GST_REGISTRATIONS.map(({ state, gstin }) => (
                    <li key={state} className="flex items-baseline gap-2 whitespace-nowrap">
                      <span className="text-gray-500">{state}:</span>
                      <span className="font-semibold tracking-wide text-[var(--ds-color-forest)]">{gstin}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <span className="text-white/30">|</span>
            <span className="text-white/80">Custom quote target: 48 business hours</span>
          </div>
        </div>
      </div>

      {/* Bar group: main bar + mega-menus. On condense this slides UP by the strip height
          (transform only) so the main bar pins to the top; the mega-menus are absolute
          children so they stay anchored to the bar's bottom. */}
      <div
        className={cn(
          'pointer-events-auto relative bg-white shadow-card transition-transform duration-300 motion-reduce:transition-none',
          condensed && 'lg:-translate-y-9'
        )}
      >
      {/* Main bar — fixed height (zero CLS on condense). */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex flex-shrink-0 items-center transition-opacity duration-200 hover:opacity-90">
            <Image
              src="/saman-logo.svg"
              alt="SAMAN Portable header logo"
              width={200}
              height={100}
              className="h-11 w-auto object-contain"
              unoptimized
              priority
            />
          </Link>

          {/* Desktop nav */}
          <nav className="hidden flex-1 items-center justify-center lg:flex" aria-label="Primary">
            {NAV_ITEMS.map((item) => {
              const hasMenu = !!item.menu;
              const itemIsActive = item.href === '/about-us'
                ? router.pathname.startsWith('/about-us')
                : item.name === 'Projects'
                  ? router.pathname.startsWith('/completed-projects') || router.pathname === '/ongoing-projects'
                : isActive(item.href);
              return (
                <div
                  key={item.name}
                  className="relative"
                  onMouseEnter={hasMenu ? () => openMenu(item.menu!) : undefined}
                  onMouseLeave={hasMenu ? scheduleClose : undefined}
                >
                  <div className="flex items-center">
                    <Link
                      href={item.href}
                      aria-haspopup={hasMenu ? 'true' : undefined}
                      aria-expanded={hasMenu ? activeMenu === item.menu : undefined}
                      onKeyDown={
                        hasMenu
                          ? (e) => {
                              if (e.key === 'ArrowDown') {
                                e.preventDefault();
                                setActiveMenu(item.menu!);
                              }
                            }
                          : undefined
                      }
                      className={cn(
                        'group relative whitespace-nowrap px-3 py-2 text-base font-medium transition-colors',
                        itemIsActive ? 'text-[var(--ds-color-leaf)]' : 'text-gray-800 hover:text-[var(--ds-color-leaf)]'
                      )}
                    >
                      {item.name}
                      <span
                        className={cn(
                          'absolute bottom-0 left-3 right-3 h-0.5 rounded-full bg-[var(--ds-color-leaf)] transition-all duration-200',
                          itemIsActive || activeMenu === item.menu ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                        )}
                      />
                    </Link>
                    {hasMenu && (
                      <ChevronDown
                        className={cn(
                          'ml-0.5 h-4 w-4 text-gray-500 transition-transform duration-200',
                          activeMenu === item.menu && 'rotate-180'
                        )}
                        aria-hidden="true"
                      />
                    )}
                  </div>
                </div>
              );
            })}
          </nav>

          {/* Right actions (desktop) */}
          <div className="hidden flex-shrink-0 items-center gap-3 lg:flex">
            <a
              href="tel:+918861622859"
              aria-label="Call SAMAN Portable, Bengaluru"
              className="relative after:absolute after:-inset-0.5 after:content-[''] flex h-10 w-10 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--ds-color-forest)_20%,transparent)] text-[var(--ds-color-forest)] transition-colors hover:bg-[var(--ds-color-mist)]"
            >
              <Phone className="h-5 w-5" />
            </a>
            {/* CALC-L7 2.3: order is call link, then calculator, then Get Quote. */}
            <a
              href={PRICE_CALCULATOR_ROUTE}
              aria-label={PRICE_CALCULATOR_H1}
              className="relative after:absolute after:-inset-0.5 after:content-[''] flex h-10 w-10 items-center justify-center rounded-full border border-[color-mix(in_srgb,var(--ds-color-forest)_20%,transparent)] text-[var(--ds-color-forest)] transition-colors hover:bg-[var(--ds-color-mist)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-color-forest)]"
            >
              <CalculatorIcon className="h-5 w-5" />
            </a>
            <button
              type="button"
              onClick={() => setShowEnquiry(true)}
              className="inline-flex items-center rounded-full bg-[var(--ds-color-leaf)] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[var(--ds-color-forest)]"
            >
              Get Quote
            </button>
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <div className="flex cursor-pointer items-center space-x-2 transition-opacity hover:opacity-80">
                    <User className="h-6 w-6 text-gray-700" />
                    <ChevronDown className="h-4 w-4 text-gray-700" />
                  </div>
                </DropdownMenuTrigger>
                <DropdownMenuContent className="z-50 mt-2 w-56 rounded-md bg-white text-gray-900 shadow-lg">
                  <div className="border-b px-3 py-2">
                    <p className="text-sm font-medium">{user.firstName} {user.lastName}</p>
                    <p className="text-xs text-gray-600">{user.email}</p>
                  </div>
                  <DropdownMenuItem className="cursor-pointer p-0">
                    <Link href="/my-orders" className="flex w-full items-center rounded-md px-3 py-2 text-left transition-colors hover:bg-primary hover:text-white">
                      <Package className="mr-3 h-4 w-4 text-muted-foreground" />
                      My Orders
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem onClick={logout} className="cursor-pointer px-3 py-2 transition-colors hover:bg-red-50 hover:text-red-700">
                    <LogOut className="mr-3 h-4 w-4" />
                    Logout
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <button
                type="button"
                aria-label="Open login"
                className="cursor-pointer transition-opacity hover:opacity-80"
                onClick={() => setShowLoginModal(true)}
              >
                <User className="h-6 w-6 text-gray-700" />
              </button>
            )}
          </div>

          {/* Mobile actions */}
          <div className="flex items-center gap-2 lg:hidden">
            <a
              href="tel:+918861622859"
              aria-label="Call SAMAN Portable, Bengaluru"
              className="relative after:absolute after:-inset-0.5 after:content-[''] flex h-10 w-10 items-center justify-center rounded-full text-[var(--ds-color-forest)]"
            >
              <Phone className="h-5 w-5" />
            </a>
            {/* CALC-L7 2.3: present at every breakpoint, not desktop only. */}
            <a
              href={PRICE_CALCULATOR_ROUTE}
              aria-label={PRICE_CALCULATOR_H1}
              className="relative after:absolute after:-inset-0.5 after:content-[''] flex h-10 w-10 items-center justify-center rounded-full text-[var(--ds-color-forest)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ds-color-forest)]"
            >
              <CalculatorIcon className="h-5 w-5" />
            </a>
            <button
              className="rounded-full border border-border bg-gray-50 p-2"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              aria-label={isMenuOpen ? 'Close mobile menu' : 'Open mobile menu'}
            >
              {isMenuOpen ? <X className="h-6 w-6 text-foreground" /> : <Menu className="h-6 w-6 text-foreground" />}
            </button>
          </div>
        </div>
      </div>

      {/* ===== Desktop mega-menu panels (SSR, always in DOM; toggled by visibility) ===== */}
      {/* About Us */}
      <div
        className={cn(
          'absolute inset-x-0 top-full hidden border-t border-gray-100 bg-white shadow-lg transition-all duration-200 lg:block',
          activeMenu === 'about' ? 'visible opacity-100' : 'invisible opacity-0'
        )}
        aria-hidden={activeMenu !== 'about'}
        aria-label="About Us menu"
        onMouseEnter={() => openMenu('about')}
        onMouseLeave={scheduleClose}
      >
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--ds-color-forest)]">About SAMAN POS India</p>
              <p className="mt-1 text-sm text-gray-600">Company story, leadership and the people behind our projects.</p>
            </div>
            <Link
              href="/about-us"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ds-color-leaf)] transition-colors hover:text-[var(--ds-color-forest)]"
              onClick={() => setActiveMenu(null)}
            >
              Company overview
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
          <div className="grid grid-cols-3 gap-4">
            {ABOUT_MENU_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className="group rounded-xl border border-gray-100 p-4 transition-colors hover:border-[var(--ds-color-leaf)]/30 hover:bg-[var(--ds-color-mist)]"
                onClick={() => setActiveMenu(null)}
              >
                <span className="flex items-center justify-between gap-3 text-sm font-semibold text-gray-900 group-hover:text-[var(--ds-color-forest)]">
                  {item.name}
                  <ArrowRight className="h-4 w-4 flex-shrink-0 text-[var(--ds-color-leaf)] transition-transform group-hover:translate-x-0.5" />
                </span>
                <span className="mt-2 block text-sm leading-6 text-gray-600">{item.description}</span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Products */}
      <div
        className={cn(
          'absolute inset-x-0 top-full hidden border-t border-gray-100 bg-white shadow-lg transition-all duration-200 lg:block',
          activeMenu === 'projects' ? 'visible opacity-100' : 'invisible opacity-0'
        )}
        aria-hidden={activeMenu !== 'projects'}
        aria-label="Projects menu"
        onMouseEnter={() => openMenu('projects')}
        onMouseLeave={scheduleClose}
      >
        <div className="mx-auto max-w-7xl px-4 py-7 sm:px-6 lg:px-8">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--ds-color-forest)]">Projects</p>
          <div className="grid grid-cols-2 gap-4">
            {PROJECTS_MENU_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                prefetch={false}
                className="group flex items-center justify-between rounded-xl border border-gray-100 p-4 text-sm font-semibold text-gray-900 transition-colors hover:border-[var(--ds-color-leaf)]/30 hover:bg-[var(--ds-color-mist)] hover:text-[var(--ds-color-forest)]"
                onClick={() => setActiveMenu(null)}
              >
                {item.name}
                <ArrowRight className="h-4 w-4 flex-shrink-0 text-[var(--ds-color-leaf)] transition-transform group-hover:translate-x-0.5" />
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Products */}
      <div
        className={cn(
          'absolute inset-x-0 top-full hidden border-t border-gray-100 bg-white shadow-lg transition-all duration-200 lg:block',
          activeMenu === 'products' ? 'visible opacity-100' : 'invisible opacity-0'
        )}
        aria-hidden={activeMenu !== 'products'}
        aria-label="Products menu"
        onMouseEnter={() => openMenu('products')}
        onMouseLeave={scheduleClose}
      >
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--ds-color-forest)]">Products</p>
          <div className="grid grid-cols-4 gap-8">
            {MEGA_COLUMNS.map((col) => (
              <div key={col.title}>
                <h3 className="mb-3 text-sm font-semibold text-gray-900">{col.title}</h3>
                <ul className="space-y-1">
                  {col.items.filter((it) => !isTemporarilyGatedCommercialPath(it.href)).map((it) => (
                    <li key={it.href}>
                      <Link
                        href={it.href}
                        prefetch={false}
                        className="block rounded-md px-2 py-1.5 text-sm text-gray-600 transition-colors hover:bg-[var(--ds-color-mist)] hover:text-[var(--ds-color-leaf)]"
                        onClick={() => setActiveMenu(null)}
                      >
                        {it.name}
                      </Link>
                    </li>
                  ))}
                  {col.title === 'Panels & Sheets' && (
                    <li className="mt-4 rounded-xl bg-[var(--ds-color-mist)] p-4">
                      <p className="text-sm font-bold text-[var(--ds-color-forest)]">Not sure which fits?</p>
                      <p className="mt-1 text-xs text-gray-600">Send your size. Custom quote target: 48 business hours.</p>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveMenu(null);
                          setShowEnquiry(true);
                        }}
                        className="mt-3 inline-flex items-center gap-1.5 rounded-lg bg-[var(--ds-color-leaf)] px-3 py-2 text-xs font-bold text-white transition-colors hover:bg-[var(--ds-color-forest)]"
                      >
                        Get a Quote
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    </li>
                  )}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-6 border-t border-gray-100 pt-4">
            <Link
              href="/product"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ds-color-leaf)] transition-colors hover:text-[var(--ds-color-forest)]"
              onClick={() => setActiveMenu(null)}
            >
              View all products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Rental Services */}
      <div
        className={cn(
          'absolute inset-x-0 top-full hidden border-t border-gray-100 bg-white shadow-lg transition-all duration-200 lg:block',
          activeMenu === 'rental' ? 'visible opacity-100' : 'invisible opacity-0'
        )}
        aria-hidden={activeMenu !== 'rental'}
        aria-label="Rental Services menu"
        onMouseEnter={() => openMenu('rental')}
        onMouseLeave={scheduleClose}
      >
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <p className="mb-5 text-xs font-bold uppercase tracking-[0.2em] text-[var(--ds-color-forest)]">Rental Services</p>
          <div className="grid grid-cols-3 gap-8">
            {RENTAL_GROUPS.map((group) => (
              <div key={group.category}>
                {isHomepage ? (
                  <Link
                    href={group.items[0].href}
                    prefetch={false}
                    className="mb-3 block text-sm font-semibold text-gray-900"
                    onClick={() => setActiveMenu(null)}
                  >
                    {group.category}
                  </Link>
                ) : (
                  <h3 className="mb-3 text-sm font-semibold text-gray-900">{group.category}</h3>
                )}
                <ul className="space-y-1">
                  {group.items.map((it) => (
                    <li key={it.href}>
                      <Link
                        href={it.href}
                        prefetch={false}
                        className="flex items-center gap-2 rounded-md px-2 py-1.5 text-sm text-gray-600 transition-colors hover:bg-[var(--ds-color-mist)] hover:text-[var(--ds-color-leaf)]"
                        onClick={() => setActiveMenu(null)}
                      >
                        <it.icon className="h-4 w-4 text-gray-400" />
                        {it.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div className="flex items-end">
              <Link
                href="/rental-services"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ds-color-leaf)] transition-colors hover:text-[var(--ds-color-forest)]"
                onClick={() => setActiveMenu(null)}
              >
                View all rental services
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
      </div>
      {/* /bar group */}

      {/* ===== Mobile menu ===== */}
      {isMenuOpen && (
        <div className="pointer-events-auto fixed inset-0 z-50 flex flex-col bg-white lg:hidden">
          <div className="flex flex-shrink-0 items-center justify-between border-b border-border p-4">
            <Link href="/" onClick={() => setIsMenuOpen(false)}>
              <Image src="/saman-logo.svg" alt="SAMAN Portable mobile menu logo" width={200} height={100} className="h-8 w-auto object-contain" unoptimized />
            </Link>
            <button className="p-2" onClick={() => setIsMenuOpen(false)} aria-label="Close mobile menu">
              <X className="h-6 w-6 text-foreground" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            <nav className="space-y-1" aria-label="Mobile">
              {/* Contact block (top) */}
              <div className="mb-2 rounded-lg bg-[var(--ds-color-mist)] p-3">
                <a href="tel:+918861622859" className="block text-sm font-semibold text-[var(--ds-color-forest)]">
                  South, Bengaluru: +91 88616 22859
                </a>
                <a href="tel:+918796039938" className="mt-1 block text-sm font-semibold text-[var(--ds-color-forest)]">
                  North, Greater Noida: +91 87960 39938
                </a>
                {/* CALC-L7 2.3: the calculator entry point inside the mobile menu,
                    not only on the collapsed action bar. */}
                <a
                  href={PRICE_CALCULATOR_ROUTE}
                  onClick={() => setIsMenuOpen(false)}
                  aria-label={PRICE_CALCULATOR_H1}
                  className="mt-2 flex min-h-[44px] items-center gap-2 text-sm font-semibold text-[var(--ds-color-forest)]"
                >
                  <CalculatorIcon className="h-5 w-5 flex-shrink-0" />
                  {PRICE_CALCULATOR_H1}
                </a>
                {/* T1.4 — the utility strip is desktop-only, so the GSTINs surface here on mobile. */}
                <div className="mt-2 border-t border-[var(--ds-color-forest)]/10 pt-2">
                  <p className="flex items-center gap-1.5 text-xs font-semibold text-[var(--ds-color-forest)]">
                    <BadgeCheck className="h-3.5 w-3.5 text-[var(--ds-color-leaf)]" aria-hidden="true" />
                    GST Registered
                  </p>
                  {GST_REGISTRATIONS.map(({ state, gstin }) => (
                    <p key={state} className="mt-0.5 text-xs text-gray-600">
                      {state}: <span className="font-medium tracking-wide">{gstin}</span>
                    </p>
                  ))}
                </div>
              </div>
              {NAV_ITEMS.map((item) => {
                if (item.name === 'About Us') {
                  return (
                    <div key={item.name} className="border-b border-gray-100 pb-1">
                      <div className="flex items-center">
                        <Link
                          href={item.href}
                          className="flex-1 rounded-md px-2 py-2.5 text-base font-medium text-gray-800 transition-colors hover:bg-[var(--ds-color-mist)] hover:text-[var(--ds-color-leaf)]"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          About Us
                        </Link>
                        <button
                          type="button"
                          className="flex h-11 w-11 items-center justify-center rounded-md text-gray-600 hover:bg-[var(--ds-color-mist)]"
                          aria-label={mobileAboutOpen ? 'Collapse About Us pages' : 'Expand About Us pages'}
                          aria-expanded={mobileAboutOpen}
                          aria-controls="mobile-about-links"
                          onClick={() => setMobileAboutOpen((open) => !open)}
                        >
                          <ChevronDown className={cn('h-4 w-4 transition-transform', mobileAboutOpen && 'rotate-180')} />
                        </button>
                      </div>
                      {mobileAboutOpen && (
                        <div id="mobile-about-links" className="pb-2 pl-3">
                          {ABOUT_MENU_LINKS.map((aboutLink) => (
                            <Link
                              key={aboutLink.href}
                              href={aboutLink.href}
                              prefetch={false}
                              className="block rounded-md px-2 py-2 text-sm text-gray-600 hover:bg-[var(--ds-color-mist)] hover:text-[var(--ds-color-leaf)]"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {aboutLink.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                if (item.name === 'Projects') {
                  return (
                    <div key={item.name} className="border-b border-gray-100 pb-1">
                      <div className="flex items-center">
                        <Link
                          href={item.href}
                          className="flex-1 rounded-md px-2 py-2.5 text-base font-medium text-gray-800 transition-colors hover:bg-[var(--ds-color-mist)] hover:text-[var(--ds-color-leaf)]"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          Projects
                        </Link>
                        <button
                          type="button"
                          className="flex h-11 w-11 items-center justify-center rounded-md text-gray-600 hover:bg-[var(--ds-color-mist)]"
                          aria-label={mobileProjectsOpen ? 'Collapse project pages' : 'Expand project pages'}
                          aria-expanded={mobileProjectsOpen}
                          aria-controls="mobile-project-links"
                          onClick={() => setMobileProjectsOpen((open) => !open)}
                        >
                          <ChevronDown className={cn('h-4 w-4 transition-transform', mobileProjectsOpen && 'rotate-180')} />
                        </button>
                      </div>
                      {mobileProjectsOpen && (
                        <div id="mobile-project-links" className="pb-2 pl-3">
                          {PROJECTS_MENU_LINKS.map((projectLink) => (
                            <Link
                              key={projectLink.href}
                              href={projectLink.href}
                              prefetch={false}
                              className="block rounded-md px-2 py-2 text-sm text-gray-600 hover:bg-[var(--ds-color-mist)] hover:text-[var(--ds-color-leaf)]"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {projectLink.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                }

                if (item.menu) return null;

                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className="block rounded-md px-2 py-2.5 text-base font-medium text-gray-800 transition-colors hover:bg-[var(--ds-color-mist)] hover:text-[var(--ds-color-leaf)]"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                );
              })}

              {/* Product groups (collapsible) */}
              <div className="border-t pt-3">
                <p className="mb-1 px-2 text-xs font-bold uppercase tracking-widest text-[var(--ds-color-forest)]">Products</p>
                {MEGA_COLUMNS.map((col) => {
                  const open = mobileGroup === col.title;
                  return (
                    <div key={col.title}>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between rounded-md px-2 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-50"
                        onClick={() => setMobileGroup(open ? null : col.title)}
                        aria-expanded={open}
                      >
                        {col.title}
                        <ChevronDown className={cn('h-4 w-4 text-gray-500 transition-transform', open && 'rotate-180')} />
                      </button>
                      {open && (
                        <div className="pb-2 pl-3">
                          {col.items.filter((it) => !isTemporarilyGatedCommercialPath(it.href)).map((it) => (
                            <Link
                              key={it.href}
                              href={it.href}
                              prefetch={false}
                              className="block rounded-md px-2 py-1.5 text-sm text-gray-600 hover:bg-[var(--ds-color-mist)] hover:text-[var(--ds-color-leaf)]"
                              onClick={() => setIsMenuOpen(false)}
                            >
                              {it.name}
                            </Link>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })}
                <Link
                  href="/product"
                  className="mt-1 block rounded-md px-2 py-2 text-sm font-semibold text-[var(--ds-color-leaf)] hover:bg-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  View all products →
                </Link>
              </div>

              {/* Rental Services */}
              <div className="border-t pt-3">
                <p className="mb-1 px-2 text-xs font-bold uppercase tracking-widest text-[var(--ds-color-forest)]">Rental Services</p>
                {RENTAL_GROUPS.map((group) => (
                  <div key={group.category} className="mb-2">
                    {isHomepage ? (
                      <Link
                        href={group.items[0].href}
                        prefetch={false}
                        className="block px-2 py-1 text-sm font-medium text-gray-700"
                        onClick={() => setIsMenuOpen(false)}
                      >
                        {group.category}
                      </Link>
                    ) : (
                      <h4 className="px-2 py-1 text-sm font-medium text-gray-700">{group.category}</h4>
                    )}
                    <div className="pl-3">
                      {group.items.map((it) => (
                        <Link
                          key={it.href}
                          href={it.href}
                          prefetch={false}
                          className="block rounded-md px-2 py-1.5 text-sm text-gray-600 hover:bg-[var(--ds-color-mist)] hover:text-[var(--ds-color-leaf)]"
                          onClick={() => setIsMenuOpen(false)}
                        >
                          {it.name}
                        </Link>
                      ))}
                    </div>
                  </div>
                ))}
                <Link
                  href="/rental-services"
                  className="block rounded-md px-2 py-2 text-sm font-semibold text-[var(--ds-color-leaf)] hover:bg-gray-50"
                  onClick={() => setIsMenuOpen(false)}
                >
                  View all rental services →
                </Link>
              </div>

              {/* Foot: Get Quote + auth */}
              <div className="space-y-3 border-t pt-4">
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    setShowEnquiry(true);
                  }}
                  className="w-full rounded-full bg-[var(--ds-color-leaf)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--ds-color-forest)]"
                >
                  Get Quote
                </button>
                {user ? (
                  <div className="space-y-3">
                    <div className="rounded-md bg-gray-50 px-3 py-2">
                      <p className="text-sm font-medium">{user.firstName} {user.lastName}</p>
                      <p className="text-xs text-gray-600">{user.email}</p>
                    </div>
                    <Link
                      href="/my-orders"
                      className="block rounded-md px-3 py-2 text-sm font-medium text-gray-800 hover:bg-gray-50"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <Package className="mr-2 inline h-4 w-4" />
                      My Orders
                    </Link>
                    <Button variant="outline" size="sm" className="w-full text-red-600 hover:text-red-700" onClick={() => { logout(); setIsMenuOpen(false); }}>
                      <LogOut className="mr-2 h-4 w-4" />
                      Logout
                    </Button>
                  </div>
                ) : (
                  <Button variant="outline" size="sm" className="w-full" onClick={() => { setShowLoginModal(true); setIsMenuOpen(false); }}>
                    <User className="mr-2 h-4 w-4" />
                    Login
                  </Button>
                )}
              </div>
            </nav>
          </div>
        </div>
      )}

      <LoginModal isOpen={showLoginModal} onClose={() => setShowLoginModal(false)} onSuccess={() => setShowLoginModal(false)} />
      <EnquiryDialog isOpen={showEnquiry} onClose={() => setShowEnquiry(false)} />
      </header>
    </>
  );
};

export default Header;
