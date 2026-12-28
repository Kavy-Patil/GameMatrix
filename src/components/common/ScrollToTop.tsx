import { useLayoutEffect } from 'react';
import { useLocation, useNavigationType } from 'react-router-dom';

/** How far down each visited page was, by history entry */
const positions = new Map<string, number>();

/** Starts each new page at the top. Going back or forward returns to the place you were at. */
export const ScrollToTop: React.FC = () => {
  const { pathname, hash, key } = useLocation();
  const navigationType = useNavigationType();

  // Runs only for a change of page or section, so changing a filter does not move the page
  useLayoutEffect(() => {
    const isReturning = navigationType === 'POP';
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else if (!isReturning || positions.has(key)) {
      window.scrollTo({ top: isReturning ? positions.get(key) : 0, left: 0, behavior: 'instant' });
    }
  }, [pathname, hash]);

  useLayoutEffect(() => {
    const remember = () => positions.set(key, window.scrollY);
    remember();
    window.addEventListener('scroll', remember, { passive: true });
    return () => window.removeEventListener('scroll', remember);
  }, [key]);

  return null;
};
