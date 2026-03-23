import { useEffect, useRef } from "react";

const CustomCursor = () => {
  const dotRef = useRef(null);
  const ringRef = useRef(null);
  const pos = useRef({ x: 0, y: 0 });
  const ring = useRef({ x: 0, y: 0 });
  const frame = useRef(null);

  useEffect(() => {
    const move = (e) => {
      pos.current = { x: e.clientX, y: e.clientY };
      if (dotRef.current) {
        dotRef.current.style.left = e.clientX - 4 + "px";
        dotRef.current.style.top = e.clientY - 4 + "px";
      }
    };

    const animate = () => {
      ring.current.x += (pos.current.x - ring.current.x) * 0.12;
      ring.current.y += (pos.current.y - ring.current.y) * 0.12;
      if (ringRef.current) {
        ringRef.current.style.left = ring.current.x - 16 + "px";
        ringRef.current.style.top = ring.current.y - 16 + "px";
      }
      frame.current = requestAnimationFrame(animate);
    };

    const onHover = () => {
      if (dotRef.current) dotRef.current.style.transform = "scale(2.5)";
      if (ringRef.current) { ringRef.current.style.transform = "scale(1.6)"; ringRef.current.style.opacity = "1"; }
    };
    const onLeave = () => {
      if (dotRef.current) dotRef.current.style.transform = "scale(1)";
      if (ringRef.current) { ringRef.current.style.transform = "scale(1)"; ringRef.current.style.opacity = "0.6"; }
    };

    document.addEventListener("mousemove", move);
    frame.current = requestAnimationFrame(animate);

    const interactables = document.querySelectorAll("a, button, .tilt-card, input, textarea");
    interactables.forEach((el) => { el.addEventListener("mouseenter", onHover); el.addEventListener("mouseleave", onLeave); });

    return () => {
      document.removeEventListener("mousemove", move);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <>
      <div ref={dotRef} className="cursor-dot" />
      <div ref={ringRef} className="cursor-ring" />
    </>
  );
};

export default CustomCursor;
