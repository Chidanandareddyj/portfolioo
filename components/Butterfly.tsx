"use client";

/* eslint-disable @next/next/no-img-element */
import { useEffect, useRef, useSyncExternalStore } from "react";

type Point = { x: number; y: number };

const MARGIN = 60; // keep the butterfly away from the very edges
const MIN_SPEED = 90; // px per second (slow drift)
const MAX_SPEED = 190; // px per second (quick dart)

function randomTarget(): Point {
  const w = typeof window === "undefined" ? 1024 : window.innerWidth;
  const h = typeof window === "undefined" ? 768 : window.innerHeight;
  return {
    x: MARGIN + Math.random() * Math.max(1, w - MARGIN * 2),
    y: MARGIN + Math.random() * Math.max(1, h - MARGIN * 2),
  };
}

function subscribeMotionPreference(onChange: () => void) {
  const media = window.matchMedia("(prefers-reduced-motion: reduce)");
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

function usePrefersReducedMotion() {
  return useSyncExternalStore(
    subscribeMotionPreference,
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => true,
  );
}

function useIsClient() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
}

export function Butterfly() {
  const prefersReducedMotion = usePrefersReducedMotion();
  const isClient = useIsClient();
  const mounted = isClient && !prefersReducedMotion;
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  // Kept in refs so the animation loop never triggers React re-renders.
  const pos = useRef<Point>({ x: 0, y: 0 });
  const target = useRef<Point>({ x: 0, y: 0 });
  const angle = useRef<number>(0); // current facing angle (deg), image points up at 0
  const timeoutRef = useRef<number | null>(null);

  useEffect(() => {
    if (!mounted) return;

    // Start somewhere on screen and pick a first destination.
    pos.current = randomTarget();
    target.current = randomTarget();

    const wrapper = wrapperRef.current;
    if (wrapper) {
      wrapper.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0)`;
    }

    let raf = 0;
    let last = performance.now();

    const pickNewTarget = () => {
      target.current = randomTarget();
    };

    const step = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000); // clamp for tab-switch jumps
      last = now;

      const dx = target.current.x - pos.current.x;
      const dy = target.current.y - pos.current.y;
      const dist = Math.hypot(dx, dy);

      if (dist < 4) {
        // Arrived: brief hover, then pick a new random destination.
        pickNewTarget();
      } else {
        // Speed scales a little with remaining distance for a natural ease.
        const speed = Math.min(MAX_SPEED, MIN_SPEED + dist * 0.35);
        const move = Math.min(dist, speed * dt);
        const nx = dx / dist;
        const ny = dy / dist;

        // Gentle sine wobble perpendicular to travel for a fluttery path.
        const wobble = Math.sin(now / 220) * 14 * dt;

        pos.current.x += nx * move - ny * wobble;
        pos.current.y += ny * move + nx * wobble;

        // Face the direction of travel (image drawn pointing up).
        const desired = (Math.atan2(dx, -dy) * 180) / Math.PI;
        let diff = desired - angle.current;
        while (diff > 180) diff -= 360;
        while (diff < -180) diff += 360;
        angle.current += diff * Math.min(1, dt * 4);
      }

      const el = wrapperRef.current;
      if (el) {
        el.style.transform = `translate3d(${pos.current.x}px, ${pos.current.y}px, 0) rotate(${angle.current}deg)`;
      }

      raf = requestAnimationFrame(step);
    };

    raf = requestAnimationFrame(step);

    const handleResize = () => {
      // Keep it in bounds after a resize.
      const w = window.innerWidth;
      const h = window.innerHeight;
      pos.current.x = Math.min(pos.current.x, w - MARGIN);
      pos.current.y = Math.min(pos.current.y, h - MARGIN);
    };
    window.addEventListener("resize", handleResize);

    const timeoutId = timeoutRef.current;
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", handleResize);
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [mounted]);

  if (!mounted) return null;

  const size = 52; // rendered butterfly width/height in px
  const half = size / 2;

  return (
    <div
      ref={wrapperRef}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[9999] will-change-transform"
      style={{ transform: "translate3d(-100px, -100px, 0)" }}
    >
      {/* The extra wrapper isolates flap animation from the movement transform. */}
      <div
        className="butterfly-body flex drop-shadow-[0_3px_5px_rgba(0,0,0,0.3)]"
        style={{ width: size, height: size, marginLeft: -half, marginTop: -half }}
      >
        {/* Left wing: left half of the image, hinged at its inner (right) edge. */}
        <div
          className="butterfly-wing-left overflow-hidden"
          style={{ width: half, height: size }}
        >
          <img
            src="/butterfly.png"
            alt=""
            style={{ width: size, height: size, maxWidth: "none", display: "block" }}
          />
        </div>
        {/* Right wing: right half of the image, hinged at its inner (left) edge. */}
        <div
          className="butterfly-wing-right overflow-hidden"
          style={{ width: half, height: size }}
        >
          <img
            src="/butterfly.png"
            alt=""
            style={{
              width: size,
              height: size,
              maxWidth: "none",
              display: "block",
              marginLeft: -half,
            }}
          />
        </div>
      </div>
    </div>
  );
}
