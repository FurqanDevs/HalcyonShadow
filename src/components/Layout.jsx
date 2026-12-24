import React from 'react';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ activePage, children }) {
  return (
    <div className="min-h-screen flex flex-col bg-[#0B101B] text-[#F8FAFC]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2.5 focus:rounded-sm focus:bg-[#7DD3FC] focus:text-[#0B101B] focus:font-semibold focus:text-sm"
      >
        Skip to content
      </a>
      <Header activePage={activePage} />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none scroll-mt-20 lg:scroll-mt-24">
        {children}
      </main>
      <Footer />
    </div>
  );
}
