import { useEffect, useRef } from 'react';

export function useReveal(options = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const items = el.hasAttribute('data-reveal-group')
      ? Array.from(el.children)
      : [el];

    items.forEach((item, i) => {
      item.classList.add('reveal');
      item.style.transitionDelay = `${i * (options.stagger ?? 90)}ms`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: options.threshold ?? 0.15 }
    );

    items.forEach((item) => observer.observe(item));

    return () => observer.disconnect();
  }, [options.stagger, options.threshold]);

  return ref;
}
