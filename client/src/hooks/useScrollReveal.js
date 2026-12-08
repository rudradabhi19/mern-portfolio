import { useEffect } from 'react';

export function useScrollRevealAndProgress(deps = []) {
  useEffect(() => {
    const updateScrollVar = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - window.innerHeight;
      const ratio = scrollable > 0 ? Math.min(1, Math.max(0, window.scrollY / scrollable)) : 0;
      doc.style.setProperty('--scroll-progress', ratio.toFixed(4));
    };

    const supportsNativeProgress = CSS.supports('animation-timeline: scroll()');
    if (!supportsNativeProgress) {
      updateScrollVar();
      window.addEventListener('scroll', updateScrollVar, { passive: true });
    }

    const supportsNativeViewReveal = CSS.supports(
      '(animation-timeline: view()) and (animation-range: entry)'
    );
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let observer;
    if (!supportsNativeViewReveal && !reduced) {
      const elements = document.querySelectorAll('.reveal-card');
      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          }
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );
      elements.forEach((el) => observer.observe(el));
    }

    return () => {
      if (!supportsNativeProgress) {
        window.removeEventListener('scroll', updateScrollVar);
      }
      if (observer) {
        observer.disconnect();
      }
    };
  }, deps);
}
