import { useEffect, useRef, useState } from 'react';

/*
 * One shared IntersectionObserver for the whole page. Each element is
 * observed once and unobserved as soon as it enters the viewport, so
 * reveal animations never re-trigger on scroll.
 */
const callbacks = new WeakMap();
let sharedObserver = null;

function getObserver() {
  if (sharedObserver) return sharedObserver;
  sharedObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const cb = callbacks.get(entry.target);
        if (cb) cb();
        sharedObserver.unobserve(entry.target);
        callbacks.delete(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
  );
  return sharedObserver;
}

export default function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || inView) return undefined;

    if (typeof window === 'undefined' || !('IntersectionObserver' in window)) {
      setInView(true);
      return undefined;
    }

    const observer = getObserver();
    callbacks.set(node, () => setInView(true));
    observer.observe(node);

    return () => {
      observer.unobserve(node);
      callbacks.delete(node);
    };
  }, [inView]);

  return [ref, inView];
}
