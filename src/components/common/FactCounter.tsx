"use client";

import { useEffect, useRef, useState } from "react";

interface FactCounterProps {
  end: number;
  duration?: number;
  prefix?: string;
  suffix?: string;
}

export default function FactCounter({
  end,
  duration = 1500,
  prefix = "",
  suffix = "",
}: FactCounterProps) {
  const [count, setCount] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = elementRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasStarted) {
          setHasStarted(true);
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasStarted]);

  useEffect(() => {
    if (!hasStarted) return;

    let startTimestamp: number | null = null;
    const step = (timestamp: number) => {
      if (!startTimestamp) startTimestamp = timestamp;
      const progress = Math.min((timestamp - startTimestamp) / duration, 1);
      setCount(Math.floor(progress * end));

      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        setCount(end);
      }
    };

    const animId = requestAnimationFrame(step);
    return () => cancelAnimationFrame(animId);
  }, [hasStarted, end, duration]);

  return (
    <span ref={elementRef} className={`count-text ${hasStarted ? "counted" : ""}`}>
      {prefix}
      {hasStarted ? count : 0}
      {suffix}
    </span>
  );
}
