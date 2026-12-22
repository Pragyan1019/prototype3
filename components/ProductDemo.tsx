'use client';

import { easeBackOut, easeCubicOut } from 'd3-ease';
import { interpolateRound } from 'd3-interpolate';
import { timer } from 'd3-timer';
import { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { questions } from '@/content/site';
import { prefersStill, watch } from '@/lib/motion';

const LETTER = 30; // ms to type one letter
const THINK = 320; // ms between the last letter and the answer
const NEXT = 8500; // ms until the next question asks itself
const NEXT_AFTER_CLICK = 14000;
const GROW = 800;
const STAGGER = 70;

const bounce = easeBackOut.overshoot(1.3);

type Question = (typeof questions)[number];

function Answer({ question, on }: { question: Question; on: boolean }) {
  const chart = useRef<HTMLDivElement>(null);
  const top = Math.max(...question.bars.map(([, v]) => v));

  // The bars grow one after another, each counting up to its own figure.
  useEffect(() => {
    if (!on || prefersStill()) return;
    const bars = Array.from(chart.current!.children, (el, i) => ({
      bar: el.querySelector('i')!,
      figure: el.querySelector('b')!,
      count: interpolateRound(0, question.bars[i][1]),
    }));
    const t = timer((ms) => {
      bars.forEach(({ bar, figure, count }, i) => {
        const k = Math.min(1, Math.max(0, (ms - i * STAGGER) / GROW));
        bar.style.transform = `scaleY(${bounce(k).toFixed(4)})`;
        figure.style.opacity = Math.min(1, k * 3).toFixed(2);
        figure.textContent = count(easeCubicOut(k)) + question.unit;
      });
      if (ms > GROW + bars.length * STAGGER) t.stop();
    });
    return () => t.stop();
  }, [on, question]);

  return (
    <div className={on ? 'ps-an on' : 'ps-an'} aria-hidden={!on}>
      <div className="ps-ch" ref={chart}>
        {question.bars.map(([name, value], i) => (
          <span key={name} className={i === question.best ? 'hi' : undefined}>
            <b>
              {value}
              {question.unit}
            </b>
            <i style={{ height: `${((value / top) * 82).toFixed(1)}%` }} />
            <em>{name}</em>
          </span>
        ))}
      </div>
      <div className="ps-tx">
        <p className="ps-a">{question.answer}</p>
        <p className="ps-s">{question.note}</p>
        <p className="ps-t">Tables used</p>
        <p className="ps-tb">
          {question.tables.map((t) => (
            <code key={t}>{t}</code>
          ))}
        </p>
      </div>
    </div>
  );
}

export default function ProductDemo() {
  const root = useRef<HTMLDivElement>(null);
  const typed = useRef<HTMLSpanElement>(null);
  const [visible, setVisible] = useState(false);
  const [asked, setAsked] = useState({ index: 0, byHand: false, run: 0 });
  const [answered, setAnswered] = useState(true);

  useEffect(() => watch(root.current!, setVisible, { threshold: 0.3 }), []);

  // Type the question, show its answer, then move on to the next one.
  useEffect(() => {
    if (!visible) return;
    const text = questions[asked.index].ask;
    if (prefersStill()) {
      typed.current!.textContent = text;
      setAnswered(true);
      return;
    }
    setAnswered(false);
    let shown = -1;
    let done = false;
    const t = timer((ms) => {
      const n = Math.min(text.length, Math.floor(ms / LETTER));
      if (n !== shown) typed.current!.textContent = text.slice(0, (shown = n));
      if (!done && ms > text.length * LETTER + THINK) {
        done = true;
        setAnswered(true);
      }
      if (ms > (asked.byHand ? NEXT_AFTER_CLICK : NEXT)) {
        t.stop();
        setAsked({ index: (asked.index + 1) % questions.length, byHand: false, run: asked.run + 1 });
      }
    });
    return () => t.stop();
  }, [asked, visible]);

  return (
    <div className={answered ? 'ps-ui' : 'ps-ui ty'} ref={root}>
      <div className="ps-top">
        <b>Data2Insights</b>
        <span>Sample data</span>
      </div>
      <div className="ps-in">
        <span className="ps-q" ref={typed}>
          {questions[0].ask}
        </span>
        <span className="ps-go">
          <Icon name="arrowUp" stroke={1.8} />
        </span>
      </div>
      <div className="ps-w">
        {questions.map((q, i) => (
          <Answer key={q.ask} question={q} on={answered && i === asked.index} />
        ))}
      </div>
      <div className="ps-c" role="group" aria-label="Try a question">
        {questions.map((q, i) => (
          <button key={q.ask} type="button" className={i === asked.index ? 'on' : undefined} aria-pressed={i === asked.index} onClick={() => setAsked({ index: i, byHand: true, run: asked.run + 1 })}>
            {q.ask}
          </button>
        ))}
      </div>
    </div>
  );
}
