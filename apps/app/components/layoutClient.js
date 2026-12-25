'use client';

import { usePathname } from 'next/navigation';
import MetaHeader from './MetaStyleComponents/MetaHeader';
import MetaFooter from './MetaStyleComponents/MetaFooter';

export default function LayoutClient({ children }) {
  const pathname = usePathname();

  // Pages with their own full-page UI — no shared header/footer
  const isSelfContained =
    pathname === '/' ||
    pathname.startsWith('/toronto-media-inc') ||
    pathname.startsWith('/baltar-engineering') ||
    pathname.startsWith('/savour-and-sip') ||
    pathname === '/transac' ||
    pathname.startsWith('/transac/') ||
    pathname === '/savour-and-sip-coming-soon' ||
    pathname.startsWith('/vr') ||
    pathname.startsWith('/le-mode-co') ||
    pathname.startsWith('/consumer-pulse') ||
    pathname.startsWith('/admin') ||
    pathname === '/login' ||
    pathname === '/signup' ||
    pathname === '/client-dashboard' ||
    // route group paths (keep for forward compat)
    pathname.startsWith('/hospitality/') ||
    pathname.startsWith('/fashion/') ||
    pathname.startsWith('/consulting/') ||
    pathname.startsWith('/finance/') ||
    pathname.startsWith('/technologies/') ||
    pathname.startsWith('/media/');

  // These pages have their own branded footer — inject MetaHeader but not MetaFooter
  const hasOwnFooter =
    pathname.startsWith('/transac-');

  // Contact: MetaHeader + MetaFooter
  const isMetaPage = pathname === '/contact-us';

  if (isSelfContained) {
    return (
      <div style={{ overflowX: 'clip', width: '100%' }}>
        {children}
      </div>
    );
  }

  if (hasOwnFooter) {
    return (
      <div style={{ overflowX: 'clip', width: '100%' }}>
        <MetaHeader />
        <main>{children}</main>
      </div>
    );
  }

  if (isMetaPage) {
    return (
      <div style={{ overflowX: 'clip', width: '100%', background: '#0B0F19' }}>
        <MetaHeader />
        <main>{children}</main>
        <MetaFooter />
      </div>
    );
  }

  // All other pages: MetaHeader + content + MetaFooter
  return (
    <div style={{ overflowX: 'clip', width: '100%', background: '#0B0F19', color: '#fff' }}>
      <MetaHeader />
      <main>{children}</main>
      <MetaFooter />
    </div>
  );
}
