import { useEffect, useRef, useState } from "react";

export function useOdometer(target, duration = 500) {
  const [value, setValue] = useState(target);
  const raf = useRef(null);
  const start = useRef(null);
  const from = useRef(target);

  useEffect(() => {
    from.current = value;
    start.current = null;
    cancelAnimationFrame(raf.current);

    const step = (ts) => {
      if (!start.current) start.current = ts;
      const progress = Math.min((ts - start.current) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(from.current + (target - from.current) * eased);
      if (progress < 1) raf.current = requestAnimationFrame(step);
    };
    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, duration]);

  return value;
}
