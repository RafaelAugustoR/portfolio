import { useEffect, useRef } from "react";

const CursorGlow = () => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (e: MouseEvent) => {
      const { clientX: x, clientY: y } = e;
      el.style.background = `radial-gradient(600px circle at ${x}px ${y}px, hsl(var(--primary) / 0.15), transparent 40%)`;
    };

    const onLeave = () => {
      el.style.background = "transparent";
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <div
      ref={ref}
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 transition-[background] duration-300"
    />
  );
};

export default CursorGlow;
