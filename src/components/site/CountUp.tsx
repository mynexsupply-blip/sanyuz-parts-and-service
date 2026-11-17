import { useEffect, useRef, useState } from "react";

/** Animates the number inside a label like "4 500+" or "99.8%" once it scrolls into view. */
export function CountUp({ value, className }: { value: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const m = value.match(/^(\D*)([\d\s.,]+?)(\D*)$/);
    const el = ref.current;
    if (!m || !el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, pre = "", num = "", post = ""] = m;
    const target = parseFloat(num.replace(/\s/g, "").replace(",", "."));
    const decimals = (num.split(".")[1] ?? "").length;
    const grouped = /\s/.test(num.trim());
    const fmt = (n: number) => {
      const fixed = n.toFixed(decimals);
      return grouped ? fixed.replace(/\B(?=(\d{3})+(?!\d))/g, " ") : fixed;
    };

    let raf = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return;
        io.disconnect();
        const start = performance.now();
        const tick = (t: number) => {
          const p = Math.min(1, (t - start) / 1500);
          const eased = 1 - Math.pow(1 - p, 3);
          setDisplay(p < 1 ? pre + fmt(target * eased) + post : value);
          if (p < 1) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      },
      { threshold: 0.4 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value]);

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  );
}
