'use client';

/* oxlint-disable next/no-img-element */
import { useEffect, useRef, useState } from 'react';
import { essentialCopy } from '@/lib/essential-copy';
import type { Language } from '@/lib/project';

// Reuses the original home geometry and motion, including reduced-motion support.
export function EssentialRings({
  language,
  decorative = false,
  compact = false,
}: {
  language: Language;
  decorative?: boolean;
  compact?: boolean;
}) {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [ready, setReady] = useState(false);
  const t = essentialCopy[language];
  useEffect(() => {
    const controller = new AbortController();
    const target = canvas.current;
    if (!target) return;
    let dispose: (() => void) | undefined;
    // Keep the vector artwork on small screens and for reduced motion.
    const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const start = () => {
      if (motion.matches || controller.signal.aborted) return;
      void import('@/lib/rings-scene')
        .then(async ({ createRingsScene }) => {
          if (controller.signal.aborted) return;
          const instance = await createRingsScene(
            target,
            controller.signal,
            'combined',
            compact ? 'compact' : 'default',
          );
          if (!instance) return;
          if (controller.signal.aborted) {
            instance.dispose();
            return;
          }
          dispose = () => instance.dispose();
          setReady(true);
        })
        .catch(() => {
          /* Preserve the original vector fallback when WebGL is unavailable. */
        });
    };
    const observer = new IntersectionObserver(([entry]) => {
      if (
        !entry.isIntersecting ||
        motion.matches ||
        (compact && window.innerWidth < 768)
      )
        return;
      observer.disconnect();
      start();
    });
    observer.observe(target);
    return () => {
      observer.disconnect();
      controller.abort();
      dispose?.();
    };
  }, [compact]);
  return (
    <figure
      className={`he-rings rings-three${compact ? ' he-rings-compact' : ''} ${ready ? 'scene-ready' : ''}`}
      aria-label={decorative ? undefined : t.rings}
      aria-hidden={decorative || undefined}
    >
      <div className="ring-stage" aria-hidden="true">
        <canvas ref={canvas} className="rings-webgl" />
        <div className="ring-canvas">
          {['centro', 'extremadura', 'alentejo'].map((region) => (
            <img
              key={region}
              className={`living-ring ring-${region}`}
              src={`/brand/official/ring-${region}.svg`}
              width="356"
              height="356"
              alt=""
            />
          ))}
        </div>
      </div>
      {!decorative && (
        <figcaption>
          <ul>
            <li>
              <span className="he-dot-centro" />
              Centro
            </li>
            <li>
              <span className="he-dot-extremadura" />
              Extremadura
            </li>
            <li>
              <span className="he-dot-alentejo" />
              Alentejo
            </li>
          </ul>
        </figcaption>
      )}
    </figure>
  );
}
