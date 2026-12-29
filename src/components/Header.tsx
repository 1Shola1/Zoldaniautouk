import {useEffect, useState} from 'react';
import {Menu, Phone, X} from 'lucide-react';
import {BrandMark} from './BrandMark';
import {Link, useRouter} from '../lib/router';
import {SITE_CONFIG} from '../config/siteConfig';

const NAV_LINKS = [
  {label: 'Home', to: '/'},
  {label: 'Services', to: '/services'},
  {label: 'Our Work', to: '/our-work'},
  {label: 'About', to: '/about'},
  {label: 'Journal', to: '/journal'},
  {label: 'Shop', to: '/shop'},
] as const;

export function Header() {
  const {pathname, navigate} = useRouter();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  const isHome = pathname === '/';

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 36);
      if (isHome) {
        const heroEl = document.querySelector('section[aria-label="Hero"]');
        if (heroEl) {
          setPastHero(heroEl.getBoundingClientRect().bottom <= 80);
        } else {
          setPastHero(window.scrollY > Math.max(window.innerHeight * 0.75, 480));
        }
      } else {
        setPastHero(true);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, {passive: true});
    window.addEventListener('resize', onScroll, {passive: true});
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  const isActive = (to: string) =>
    to === '/' ? pathname === '/' : pathname === to || pathname.startsWith(`${to}/`);

  const useTransparent = isHome && !scrolled;
  const showMobileBar = !isHome || pastHero;

  return (
    <>
      <header
        className={`z-40 h-14 transition-colors duration-300 lg:h-[76px] ${
          isHome ? 'fixed inset-x-0 top-0' : 'sticky top-0'
        } ${
          useTransparent
            ? 'border-b border-transparent bg-transparent'
            : 'border-b border-white/10 bg-[#0A0A0A]/92 backdrop-blur-md'
        }`}
      >
        <div className="salon-container flex h-full items-center justify-between gap-6">
          {/* Left: Stacked Zoldani Auto Salon monochrome wordmark */}
          <Link to="/" aria-label="Zoldani Auto Salon home" className="shrink-0">
            <BrandMark tone="light" />
          </Link>

          {/* Center: Clean single-line navigation links */}
          <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex xl:gap-9">
            {NAV_LINKS.map((link) => {
              const active = isActive(link.to);
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={`relative whitespace-nowrap shrink-0 py-1 text-[13.5px] font-medium tracking-[0.01em] transition-colors duration-200 ${
                    active ? 'text-[#F7F6F3]' : 'text-[#D6D4CE]/82 hover:text-[#F7F6F3]'
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Solid white pill CTA matching mockup */}
          <div className="flex shrink-0 items-center">
            <button
              type="button"
              onClick={() => navigate('/#quote')}
              className="hidden cursor-pointer whitespace-nowrap shrink-0 rounded-full bg-[#F4F2ED] px-6 py-2.5 text-[13px] font-semibold text-[#0B0B0B] transition-colors duration-200 hover:bg-white lg:inline-flex"
            >
              Request a Quote
            </button>

            <button
              type="button"
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((prev) => !prev)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[#F4F2ED] lg:hidden"
            >
              {menuOpen ? <X className="h-5 w-5" strokeWidth={1.6} /> : <Menu className="h-5 w-5" strokeWidth={1.6} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-screen slide-over navigation drawer */}
      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
          className="fixed inset-0 z-50 flex flex-col bg-[#080808] lg:hidden"
        >
          <div className="flex h-14 items-center justify-between border-b border-white/10 px-5">
            <Link to="/" onClick={() => setMenuOpen(false)}>
              <BrandMark tone="light" compact />
            </Link>
            <button
              type="button"
              aria-label="Close navigation menu"
              onClick={() => setMenuOpen(false)}
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center text-[#F4F2ED]"
            >
              <X className="h-5 w-5" strokeWidth={1.6} />
            </button>
          </div>

          <nav className="flex flex-1 flex-col justify-between px-5 py-8">
            <div className="flex flex-col divide-y divide-white/10">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.to}
                  to={link.to}
                  onClick={() => setMenuOpen(false)}
                  className="flex min-h-[54px] items-center font-display text-2xl font-medium tracking-[-0.02em] text-[#F4F2ED]"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setMenuOpen(false)}
                className="flex min-h-[54px] items-center font-display text-2xl font-medium tracking-[-0.02em] text-[#A7A7A0]"
              >
                Contact
              </Link>
            </div>

            <div className="space-y-3 pt-8">
              <button
                type="button"
                onClick={() => {
                  setMenuOpen(false);
                  navigate('/#quote');
                }}
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-center rounded-full bg-[#F4F2ED] px-6 text-sm font-semibold text-[#0B0B0B]"
              >
                Request a Quote
              </button>
              <p className="text-center text-xs text-[#A7A7A0]">
                {SITE_CONFIG.locationSummary} · By appointment
              </p>
            </div>
          </nav>
        </div>
      )}

      {/* Unobtrusive mobile bottom action bar (hidden while viewing the homepage hero) */}
      <div
        aria-hidden={!showMobileBar}
        className={`fixed inset-x-0 bottom-0 z-30 flex h-12 items-center border-t border-white/12 bg-[#080808]/96 px-3 backdrop-blur-md transition-[opacity,transform] duration-200 lg:hidden ${
          showMobileBar
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none translate-y-full opacity-0'
        }`}
      >
        <div className="grid w-full grid-cols-2 gap-2">
          {SITE_CONFIG.contact.phoneVerified ? (
            <a
              href={SITE_CONFIG.contact.phoneHref}
              tabIndex={showMobileBar ? 0 : -1}
              className="flex h-10 items-center justify-center gap-2 rounded-full border border-white/20 text-xs font-medium text-[#F4F2ED]"
            >
              <Phone className="h-3.5 w-3.5" strokeWidth={1.7} />
              Call Studio
            </a>
          ) : (
            <Link
              to="/contact"
              tabIndex={showMobileBar ? 0 : -1}
              className="flex h-10 items-center justify-center gap-2 rounded-full border border-white/20 text-xs font-medium text-[#F4F2ED]"
            >
              Studio Info
            </Link>
          )}
          <button
            type="button"
            tabIndex={showMobileBar ? 0 : -1}
            onClick={() => navigate('/#quote')}
            className="flex h-10 cursor-pointer items-center justify-center rounded-full bg-[#F4F2ED] text-xs font-semibold text-[#0B0B0B]"
          >
            Get a Quote
          </button>
        </div>
      </div>
    </>
  );
}
