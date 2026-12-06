import Link from 'next/link';
import BackgroundBlobs from '@/components/layout/BackgroundBlobs';
import Navbar from '@/components/layout/Navbar';
import HeroSection from '@/components/sections/HeroSection';
import ServicesSection from '@/components/sections/ServicesSection';
import AboutSection from '@/components/sections/AboutSection';
import PortfolioSection from '@/components/sections/PortfolioSection';
import ContactSection from '@/components/sections/ContactSection';
import Footer from '@/components/layout/Footer';
import { buildApiUrl } from '@/lib/api';

export const dynamic = 'force-dynamic';

async function loadDynamicPortfolio() {
  try {
    const res = await fetch(buildApiUrl('/api/portfolio'), {
      cache: 'no-store',
      signal: AbortSignal.timeout(8000),
    });
    const data = await res.json();
    return data;
  } catch (err) {
    return {
      source: 'error',
      error:
        err instanceof Error
          ? err.message
          : 'Unable to reach Express/MongoDB backend API.',
      profile: null,
      services: [],
      projects: [],
    };
  }
}

export default async function HomePage() {
  const portfolio = await loadDynamicPortfolio();

  if (!portfolio.profile) {
    return (
      <div className="relative min-h-screen flex items-center justify-center px-6">
        <BackgroundBlobs />
        <div className="relative z-10 max-w-xl w-full rounded-[28px] bg-white dark:bg-gray-800 border border-pink-100 dark:border-gray-700 shadow-2xl p-8 md:p-10 text-center space-y-5">
          <h1 className="text-3xl font-extrabold tracking-tighter">
            <span className="text-black dark:text-white">Portfolio</span>{' '}
            <span className="text-[#ff004f]">CMS</span>
          </h1>
          <h2 className="text-xl font-bold text-black dark:text-white">
            {portfolio.source === 'mongodb'
              ? 'Portfolio Profile Not Created Yet'
              : 'Waiting for Backend & MongoDB Connection'}
          </h2>
          <p className="text-sm leading-relaxed text-gray-600 dark:text-gray-300">
            {portfolio.error ||
              'This portfolio is 100% dynamic and powered by MongoDB. Open the Admin Dashboard to add your profile, services, and projects.'}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
            <Link
              href="/admin"
              className="px-6 py-3 rounded-xl bg-[#ff004f] text-white font-bold shadow-md hover:opacity-90 transition"
            >
              Open Admin Dashboard
            </Link>
            <a
              href="/"
              className="px-6 py-3 rounded-xl border border-gray-300 dark:border-gray-600 text-sm font-bold text-gray-800 dark:text-gray-200 hover:border-[#ff004f] transition"
            >
              Retry Connection
            </a>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen">
      <BackgroundBlobs />
      <Navbar
        brandPrefix={portfolio.profile.brandPrefix}
        brandAccent={portfolio.profile.brandAccent}
      />

      <main className="relative z-10">
        <HeroSection
          profile={portfolio.profile}
          marqueeIcons={portfolio.marqueeIcons || []}
        />
        <ServicesSection services={portfolio.services} />
        <AboutSection profile={portfolio.profile} />
        <PortfolioSection projects={portfolio.projects} />
        <ContactSection profile={portfolio.profile} />
      </main>

      <Footer profile={portfolio.profile} />
    </div>
  );
}
