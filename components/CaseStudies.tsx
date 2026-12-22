'use client';

import { useEffect, useRef, useState, type PointerEvent } from 'react';
import Film from './Film';
import RiseHeading from './RiseHeading';
import { allCases, cases } from '@/content/site';

const NARROW = '(max-width: 900px)';

export default function CaseStudies() {
  const [open, setOpen] = useState(0);
  const [stacked, setStacked] = useState(false);
  const wait = useRef<ReturnType<typeof setTimeout>>(undefined);

  // On a phone the cards stack, and every one of them is open.
  useEffect(() => {
    const query = window.matchMedia(NARROW);
    const update = () => setStacked(query.matches);
    update();
    query.addEventListener('change', update);
    return () => {
      query.removeEventListener('change', update);
      clearTimeout(wait.current);
    };
  }, []);

  // a short pause, so crossing a card on the way elsewhere does not open it
  const hover = (e: PointerEvent, i: number) => {
    if (e.pointerType !== 'mouse' || stacked) return;
    clearTimeout(wait.current);
    wait.current = setTimeout(() => setOpen(i), 90);
  };

  return (
    <section className="wrap cs" id="work">
      <div className="hd">
        <RiseHeading>Case studies</RiseHeading>
        <a className="lk" href={allCases}>
          All case studies
        </a>
      </div>
      <div className="cs-r">
        {cases.map((c, i) => (
          <article key={c.client} className={i === open ? 'cs-i on' : 'cs-i'}>
            <div className="cs-m" onPointerEnter={(e) => hover(e, i)} onPointerLeave={() => clearTimeout(wait.current)}>
              <Film {...c.film} sizes="(max-width: 900px) 100vw, 800px" playing={stacked || i === open} />
              <button type="button" onClick={() => setOpen(i)} aria-expanded={stacked || i === open} aria-controls={`case-${i}`} aria-label={`Show the ${c.client} case study`} />
            </div>
            <p className="cs-n">{c.stat}</p>
            <p className="cs-l">{c.statLabel}</p>
            <div className="cs-d" id={`case-${i}`}>
              <p className="cs-c">{c.client}</p>
              <h3>{c.title}</h3>
              <p className="cs-b">{c.body}</p>
              <a href={c.href} aria-label={`Read the story: ${c.title}`}>
                Read the story
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
