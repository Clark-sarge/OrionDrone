import { useCallback } from 'react';
import { useLocation } from 'wouter';

export function scrollToSection(sectionId: string) {
  if (!sectionId || sectionId === 'home') {
    window.scrollTo({ top: 0, behavior: 'auto' });
    return;
  }

  const section = document.getElementById(sectionId);
  if (section) {
    section.scrollIntoView({ behavior: 'auto', block: 'start' });
  }
}

/**
 * Scrolls to homepage sections from any route. Subpage navigation uses a
 * normal URL so GitHub Pages can serve the SPA entry point before scrolling.
 */
export function useSectionNavigation() {
  const [location] = useLocation();

  return useCallback(
    (sectionId: string) => {
      if (location !== '/') {
        const base = import.meta.env.BASE_URL || '/';
        const hash = sectionId && sectionId !== 'home' ? `#${sectionId}` : '';
        window.location.href = `${base}${hash}`;
        return;
      }

      scrollToSection(sectionId);
    },
    [location],
  );
}

export function goToQuoteOnHomepage(packageId?: string) {
  const base = import.meta.env.BASE_URL || '/';
  const params = packageId ? `?service=${encodeURIComponent(packageId)}` : '';
  window.location.href = `${base}${params}#contact`;
}