'use client';

import BaseProvider from '@/app/providers/BaseProvider';
import NavBar from '@/packages/common/components/NavBar/NavBar';
import SessionManager from '@/packages/common/components/SessionManager';
import { useEffect } from 'react';
import { HydrationBoundary, type DehydratedState } from '@tanstack/react-query';
import { restoreSavedLanguage } from '@/i18n';
import Footer from '@/packages/common/components/Footer';
import { useTrackInAppHistory } from '@/packages/common/hooks/useInAppHistory';

type ClientLayoutProps = {
  children: React.ReactNode;
  /** Site-wide data loaded on the server (site settings for the footer). */
  dehydratedState?: DehydratedState;
};

// Always renders the page: never gate it behind "mounted" or "translations ready", or the server HTML is only
// a spinner and search engines see an empty site.
export default function ClientLayout({ children, dehydratedState }: ClientLayoutProps) {
  // Lets BackButton tell "came from another page here" from "opened directly".
  useTrackInAppHistory();

  // After the first (Arabic) render, so it matches the server HTML.
  useEffect(() => {
    restoreSavedLanguage();
  }, []);

  return (
    <BaseProvider>
      <HydrationBoundary state={dehydratedState}>
        <SessionManager />
        <div className="flex min-h-screen flex-col">
          <header className="sticky top-0 z-50">
            <NavBar />
          </header>
          <main className="flex-1">{children}</main>
          <Footer />
        </div>
      </HydrationBoundary>
    </BaseProvider>
  );
}
