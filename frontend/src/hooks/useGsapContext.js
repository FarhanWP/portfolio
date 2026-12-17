import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/**
 * Safely scopes GSAP & ScrollTrigger animations to a container ref
 * and guarantees clean revert on unmount or dependency change.
 */
export function useGsapContext(scopeRef, setupFn, deps = []) {
  useLayoutEffect(() => {
    const scopeEl = scopeRef?.current;
    if (!scopeEl) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      setupFn(gsap, ScrollTrigger);
    }, scopeEl);

    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
