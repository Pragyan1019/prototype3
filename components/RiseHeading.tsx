'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { prefersStill, watch } from '@/lib/motion';

/** A section heading that rises into place the first time it comes into view. */
export default function RiseHeading({ children }: { children: ReactNode }) {
  const heading = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = heading.current!;
    if (prefersStill() || el.getBoundingClientRect().top < window.innerHeight) return;
    el.classList.add('pre');
    const unwatch = watch(
      el,
      (visible) => {
        if (!visible) return;
        el.classList.remove('pre');
        unwatch();
      },
      // the heading waits 90px low, so it is measured from there
      { rootMargin: '0px 0px 40px 0px' },
    );
    return unwatch;
  }, []);

  return (
    <h2 className="rs" ref={heading}>
      {children}
    </h2>
  );
}
