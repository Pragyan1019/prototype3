'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import type { Film as Source } from '@/content/site';
import { prefersStill, watch } from '@/lib/motion';

type Props = Source & { sizes: string; priority?: boolean; playing?: boolean };

/**
 * One looping scene. The still comes first through next/image. The film is only fetched when it is
 * needed, plays only while it is on screen, and never starts for people who prefer no motion.
 */
export default function Film({ name, label, sizes, priority, playing = true }: Props) {
  const video = useRef<HTMLVideoElement>(null);
  const [rolling, setRolling] = useState(false);

  useEffect(() => {
    const v = video.current!;
    if (!playing || prefersStill()) return;
    v.muted = true;
    const unwatch = watch(v, (visible) => (visible ? void v.play().catch(() => {}) : v.pause()), { rootMargin: '120px' });
    return () => {
      unwatch();
      v.pause();
    };
  }, [playing]);

  return (
    <div className="film" role="img" aria-label={label}>
      <Image src={`/media/${name}.jpg`} alt="" fill sizes={sizes} priority={priority} />
      <video ref={video} className={rolling ? 'on' : undefined} src={`/media/${name}.mp4`} muted loop playsInline preload="none" onPlaying={() => setRolling(true)} aria-hidden="true" />
    </div>
  );
}
