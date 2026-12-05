import { useEffect, useState } from 'react';

/**
 * Shared scroll & section visibility state for floating conversion controls.
 * - `pastHero`: true once the user scrolls past the initial hero viewport.
 * - `nearBottom`: true while `#contact` or `footer` is visible so bottom-docked
 *   controls yield cleanly to the dedicated studio contact desk and footer.
 */
export function useFloatingVisibility() {
  const [pastHero, setPastHero] = useState(false);
  const [nearBottom, setNearBottom] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 360);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return undefined;

    const targets = [
      document.getElementById('contact'),
      document.querySelector('footer'),
    ].filter(Boolean);

    if (targets.length === 0) return undefined;

    const intersecting = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            intersecting.add(entry.target);
          } else {
            intersecting.delete(entry.target);
          }
        }
        setNearBottom(intersecting.size > 0);
      },
      { threshold: 0.08 },
    );

    for (const el of targets) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { pastHero, nearBottom };
}
