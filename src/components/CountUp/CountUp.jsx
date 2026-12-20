import { useEffect, useRef, useState } from "react";
import { animate, useReducedMotion } from "motion/react";

// Counts a number up from 0 once, when a stat card first appears.
// <CountUp value={52} format={(n) => `Rs ${n.toLocaleString()}`} />
export default function CountUp({ value, format = (n) => String(n) }) {
  const reduce = useReducedMotion();
  const [shown, setShown] = useState(0);
  const from = useRef(0);

  useEffect(() => {
    if (reduce) return;
    const controls = animate(from.current, value, {
      duration: from.current === 0 ? 0.8 : 0.4,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        from.current = n;
        setShown(Math.round(n));
      },
    });
    return () => controls.stop();
  }, [value, reduce]);

  return <span>{format(reduce ? value : shown)}</span>;
}
