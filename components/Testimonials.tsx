'use client';

import { easeCubicInOut } from 'd3-ease';
import { interpolateNumber } from 'd3-interpolate';
import { timer, type Timer } from 'd3-timer';
import { useEffect, useRef } from 'react';
import Icon from './Icon';
import RiseHeading from './RiseHeading';
import { quotes } from '@/content/site';
import { prefersStill, watch } from '@/lib/motion';

const ROLL = 1150; // ms on the move
const SETTLE = 1100; // ms rocking to rest
const REST = 5600; // ms before the belt moves by itself
const TREAD = 44; // px between the ribs of the belt

// every quote is on the belt twice, so it can run round for ever
const belt = [...quotes, ...quotes];
const N = belt.length;
const wrap = (v: number, n: number) => ((v % n) + n) % n;
const offset = (i: number, at: number) => {
  const d = wrap(i - at, N);
  return d > N / 2 ? d - N : d;
};

/** Testimonials ride a conveyor belt: they pull away, lean into the move and rock to a stop. */
export default function Testimonials() {
  const stage = useRef<HTMLDivElement>(null);
  const ribs = useRef<HTMLElement>(null);
  const move = useRef<(by: number) => void>(() => {});

  useEffect(() => {
    const cards = Array.from(stage.current!.querySelectorAll<HTMLElement>('.bl-q'));
    const still = prefersStill();
    let at = 0;
    let goal = 0;
    let rolling: Timer | null = null;
    let next: ReturnType<typeof setTimeout>;
    let visible = false;
    let held = false;

    const place = (lean = 0) => {
      const step = window.innerWidth <= 900 ? 338 : 452;
      cards.forEach((el, i) => {
        const d = offset(i, at);
        el.style.transform = `translate3d(${(d * step).toFixed(2)}px,0,0) rotate(${lean.toFixed(3)}deg)`;
        el.style.visibility = Math.abs(d) > 4.6 ? 'hidden' : 'visible';
        el.classList.toggle('on', Math.abs(d) < 0.5);
      });
      ribs.current!.style.transform = `translate3d(${(-wrap(at * step, TREAD)).toFixed(2)}px,0,0)`;
    };
    const queue = (ms = REST) => {
      clearTimeout(next);
      if (visible && !held && !still) next = setTimeout(() => move.current(1), ms);
    };

    move.current = (by) => {
      goal = Math.round(rolling ? goal : at) + by;
      queue();
      if (still) {
        at = goal;
        return place();
      }
      const path = interpolateNumber(at, goal);
      const way = Math.sign(goal - at);
      rolling?.stop();
      rolling = timer((ms) => {
        const k = Math.min(1, ms / ROLL);
        at = path(easeCubicInOut(k));
        const after = (ms - ROLL) / 1000;
        place(way * (k < 1 ? Math.sin(k * Math.PI) * 3.2 : -3 * Math.exp(-5 * after) * Math.sin(15 * after)));
        if (ms < ROLL + SETTLE) return;
        rolling?.stop();
        rolling = null;
        at = goal = wrap(goal, N);
        place();
      });
    };

    const el = stage.current!;
    const hold = () => {
      held = true;
      clearTimeout(next);
    };
    const free = () => {
      held = false;
      queue(1800);
    };
    const onResize = () => {
      if (!rolling) place();
    };
    place();
    const unwatch = watch(el, (v) => {
      visible = v;
      if (v) queue(4500);
      else clearTimeout(next);
    });
    el.addEventListener('pointerenter', hold);
    el.addEventListener('pointerleave', free);
    window.addEventListener('resize', onResize);
    return () => {
      unwatch();
      clearTimeout(next);
      rolling?.stop();
      el.removeEventListener('pointerenter', hold);
      el.removeEventListener('pointerleave', free);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <section className="bl" id="clients">
      <div className="wrap hd">
        <RiseHeading>What clients say</RiseHeading>
        <div className="bl-n">
          <button type="button" onClick={() => move.current(-1)} aria-label="Previous testimonial">
            <Icon name="chevronLeft" size={18} stroke={1.8} />
          </button>
          <button type="button" onClick={() => move.current(1)} aria-label="Next testimonial">
            <Icon name="chevronRight" size={18} stroke={1.8} />
          </button>
        </div>
      </div>
      <div className="bl-s" ref={stage}>
        {belt.map((q, i) => (
          <figure key={i} className={i === 0 ? 'bl-q on' : 'bl-q'} aria-hidden={i >= quotes.length} style={{ transform: `translate3d(${offset(i, 0) * 452}px,0,0)` }}>
            <div className="bl-b">
              <blockquote>{q.text}</blockquote>
              <figcaption>
                <b>{q.name}</b>
                {q.role}, {q.company}
              </figcaption>
            </div>
          </figure>
        ))}
        <div className="bl-top">
          <i ref={ribs} />
        </div>
        <div className="bl-bd">
          <i />
        </div>
        <div className="bl-lg" />
      </div>
    </section>
  );
}
