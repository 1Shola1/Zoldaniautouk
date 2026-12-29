/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {Header} from './components/Header';
import {Footer} from './components/Footer';
import {RouterProvider, useRouter, Link} from './lib/router';
import {BUILD_DOSSIERS, JOURNAL_ARTICLES, SERVICES} from './data/content';
import {HomePage} from './pages/HomePage';
import {ServicesPage} from './pages/ServicesPage';
import {ServiceDetailPage} from './pages/ServiceDetailPage';
import {WorkPage} from './pages/WorkPage';
import {WorkDetailPage} from './pages/WorkDetailPage';
import {AboutPage} from './pages/AboutPage';
import {JournalPage} from './pages/JournalPage';
import {JournalDetailPage} from './pages/JournalDetailPage';
import {ShopPage} from './pages/ShopPage';
import {ContactPage} from './pages/ContactPage';

function RouteView() {
  const {pathname} = useRouter();

  if (pathname === '/') return <HomePage />;
  if (pathname === '/services') return <ServicesPage />;
  if (pathname.startsWith('/services/')) {
    const slug = pathname.slice('/services/'.length);
    const service = SERVICES.find((item) => item.slug === slug);
    if (service) return <ServiceDetailPage service={service} />;
  }

  if (pathname === '/our-work') return <WorkPage />;
  if (pathname.startsWith('/our-work/')) {
    const slug = pathname.slice('/our-work/'.length);
    const build = BUILD_DOSSIERS.find((item) => item.slug === slug);
    if (build) return <WorkDetailPage build={build} />;
  }

  if (pathname === '/about') return <AboutPage />;

  if (pathname === '/journal') return <JournalPage />;
  if (pathname.startsWith('/journal/')) {
    const slug = pathname.slice('/journal/'.length);
    const article = JOURNAL_ARTICLES.find((item) => item.slug === slug);
    if (article) return <JournalDetailPage article={article} />;
  }

  if (pathname === '/shop') return <ShopPage />;
  if (pathname === '/contact') return <ContactPage />;

  return (
    <section className="salon-section bg-[#101010] text-[#F4F2ED]">
      <div className="salon-container py-20">
        <p className="text-[12px] font-medium tracking-[0.04em] text-[#A7A7A0]">Page not found</p>
        <h1 className="type-hero mt-3 text-[#F4F2ED]">That route isn’t available.</h1>
        <p className="mt-4 max-w-[48ch] text-[16px] text-[#A7A7A0]">
          Return to the Zoldani Auto Salon homepage or browse our detailing and protection services.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link
            to="/"
            className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#F4F2ED] px-7 text-[14px] font-semibold text-[#101010]"
          >
            Back to Home
          </Link>
          <Link
            to="/services"
            className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-white/25 px-6 text-[14px] font-medium text-[#F4F2ED]"
          >
            View Services
          </Link>
        </div>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <div className="flex min-h-screen flex-col bg-[#101010] text-[#F4F2ED]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[#F4F2ED] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-[#101010]"
        >
          Skip to main content
        </a>
        <Header />
        <main id="main-content" className="flex-1">
          <RouteView />
        </main>
        <Footer />
      </div>
    </RouterProvider>
  );
}
