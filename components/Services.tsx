'use client';

import { useEffect, useRef, useState } from 'react';
import Film from './Film';
import Icon from './Icon';
import { services } from '@/content/site';
import { prefersStill } from '@/lib/motion';

const N = services.length;

/** The card stays still while the page scrolls past it. The scroll position picks the service, and its text rises into place. */
export default function Services() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const read = () => {
      frame = 0;
      const { top, height } = track.current!.getBoundingClientRect();
      const travelled = -top / Math.max(1, height - window.innerHeight);
      setActive(Math.min(N - 1, Math.max(0, Math.floor(travelled * N))));
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const goTo = (i: number) => {
    const { top, height } = track.current!.getBoundingClientRect();
    const to = window.scrollY + top + ((height - window.innerHeight) * (i + 0.5)) / N;
    window.scrollTo({ top: to, behavior: prefersStill() ? 'auto' : 'smooth' });
  };
  const state = (i: number) => (i === active ? 'on' : i < active ? 'up' : 'dn');

  return (
    <section className="sv" id="services">
      <div className="sv-track" ref={track}>
        <div className="sv-pin">
          <div className="sv-hd">
            <h2>What we do</h2>
            <p>What we build, and how we build it with you.</p>
          </div>
          <div className="sv-card">
            <div className="sv-txt">
              {services.map((s, i) => (
                <article key={s.tag} className={`sv-p ${state(i)}`} aria-hidden={i !== active}>
                  <p className="sv-pill">{s.tag}</p>
                  <h3>
                    {s.title} <span>{s.accent}</span>
                  </h3>
                  <p className="sv-b">{s.body}</p>
                  <p className="sv-f">
                    <b>{s.proof.client}</b> {s.proof.result}
                  </p>
                  <div className="sv-a">
                    <a className="sv-1" href="#contact">
                      {s.cta}
                      <Icon name="arrowRight" size={14} stroke={1.8} />
                    </a>
                    <a className="sv-2" href={s.more.href}>
                      {s.more.label}
                    </a>
                  </div>
                </article>
              ))}
            </div>
            <div className="sv-art">
              {services.map((s, i) => (
                <div key={s.tag} className={`sv-v ${state(i)}`} aria-hidden={i !== active}>
                  <Film {...s.film} sizes="(max-width: 900px) 100vw, 650px" playing={i === active} />
                </div>
              ))}
              <div className="sv-rail" role="group" aria-label="Services">
                {services.map((s, i) => (
                  <button key={s.tag} type="button" className={i === active ? 'on' : undefined} aria-pressed={i === active} aria-label={`Show ${s.tag}`} onClick={() => goTo(i)} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
