import { useEffect, useRef } from 'react';
import { useReducedMotion } from './useReducedMotion';

interface TiltOptions {
  /** Maximum rotation in degrees. */
  max?: number;
  /** Smoothing factor per frame, 0–1 (higher = snappier). */
  ease?: number;
  /** Track the pointer across the whole window instead of the element only. */
  global?: boolean;
}

/**
 * Pointer-driven 3D tilt. Writes `--rx`, `--ry`, `--px`, `--py` CSS variables
 * on the element every animation frame (no React re-renders), so styles can
 * compose rotations, parallax layers and glare from them.
 */
export function useTilt<T extends HTMLElement>({ max = 12, ease = 0.12, global = false }: TiltOptions = {}) {
  const ref = useRef<T>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return;
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };
    let frame = 0;

    const render = () => {
      current.x += (target.x - current.x) * ease;
      current.y += (target.y - current.y) * ease;
      el.style.setProperty('--rx', `${(-current.y * max).toFixed(2)}deg`);
      el.style.setProperty('--ry', `${(current.x * max).toFixed(2)}deg`);
      el.style.setProperty('--px', current.x.toFixed(3));
      el.style.setProperty('--py', current.y.toFixed(3));
      const settled = Math.abs(target.x - current.x) < 0.001 && Math.abs(target.y - current.y) < 0.001;
      frame = settled ? 0 : requestAnimationFrame(render);
    };
    const kick = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    const onMove = (e: PointerEvent) => {
      const rect = global
        ? { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight }
        : el.getBoundingClientRect();
      target.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      target.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
      kick();
    };
    const onLeave = () => {
      target.x = 0;
      target.y = 0;
      kick();
    };

    const source: HTMLElement | Window = global ? window : el;
    source.addEventListener('pointermove', onMove as EventListener);
    el.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      source.removeEventListener('pointermove', onMove as EventListener);
      el.removeEventListener('pointerleave', onLeave);
    };
  }, [max, ease, global, reduced]);

  return ref;
}
