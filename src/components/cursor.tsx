import { useEffect, useRef, useState } from "react";

type CursorType = "default" | "link" | "button" | "project" | "icon";

export default function UniqueCursor() {
  const theme = {
    main: "linear-gradient(135deg,#7c3aed 0%,#ec4899 100%)",
    accent: "rgba(236,72,153,0.12)",
    dot: "#f8fafc",
  };

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLDivElement | null>(null);
  const haloRef = useRef<HTMLDivElement | null>(null);
  const rafRef = useRef<number>(0);

  const lastPos = useRef({
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  });
  const curPos = useRef({
    x: lastPos.current.x,
    y: lastPos.current.y,
  });

  const [label, setLabel] = useState<string>("");

  useEffect(() => {
    const cursor = cursorRef.current;
    const dot = dotRef.current;
    const halo = haloRef.current;
    if (!cursor || !dot || !halo) return;

    // Cursor base style
    Object.assign(cursor.style, {
      position: "fixed",
      left: "0px",
      top: "0px",
      width: "64px",
      height: "64px",
      transform: "translate(-50%,-50%)",
      pointerEvents: "none",
      zIndex: "9999",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      mixBlendMode: "screen",
    });

    // Dot
    Object.assign(dot.style, {
      width: "10px",
      height: "10px",
      borderRadius: "999px",
      background: theme.dot,
      boxShadow: "0 2px 10px rgba(2,6,23,0.4)",
      position: "absolute",
      left: "50%",
      top: "50%",
      transform: "translate(-50%,-50%)",
      transition:
        "width 160ms ease, height 160ms ease, background 200ms ease, transform 200ms ease",
    });

    // Halo Glow
    Object.assign(halo.style, {
      position: "absolute",
      left: "50%",
      top: "50%",
      transform: "translate(-50%,-50%)",
      width: "160px",
      height: "160px",
      borderRadius: "50%",
      pointerEvents: "none",
      background: theme.accent,
      filter: "blur(18px)",
      opacity: "0",
      transition:
        "width 220ms ease, height 220ms ease, opacity 220ms ease, transform 220ms ease",
    });

    // Mouse Move
    const onMouseMove = (e: MouseEvent) => {
      curPos.current.x = e.clientX;
      curPos.current.y = e.clientY;
    };

    const prefersReduced =
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animate = () => {
      const ease = prefersReduced ? 1 : 0.18;

      lastPos.current.x += (curPos.current.x - lastPos.current.x) * ease;
      lastPos.current.y += (curPos.current.y - lastPos.current.y) * ease;

      cursor.style.left = lastPos.current.x + "px";
      cursor.style.top = lastPos.current.y + "px";

      const vx = curPos.current.x - lastPos.current.x;
      const vy = curPos.current.y - lastPos.current.y;
      const angle = Math.atan2(vy, vx) * (180 / Math.PI);

      cursor.style.transform = `translate(-50%,-50%) rotate(${
        angle * 0.08
      }deg)`;

      rafRef.current = requestAnimationFrame(animate);
    };

    rafRef.current = requestAnimationFrame(animate);

    // Hover Effects
    const onPointerOver = (e: Event) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const el = target.closest("[data-cursor]") as HTMLElement | null;
      if (!el) return;

      const type = el.getAttribute("data-cursor") as CursorType;
      const labelText = el.getAttribute("data-cursor-label") || "";

      setLabel(labelText);

      switch (type) {
        case "link":
          dot.style.width = "6px";
          dot.style.height = "6px";
          halo.style.opacity = "0.9";
          halo.style.transform = "translate(-50%,-50%) scale(1.08)";
          halo.style.width = "140px";
          halo.style.height = "140px";
          break;

        case "button":
          dot.style.width = "18px";
          dot.style.height = "18px";
          halo.style.opacity = "1";
          halo.style.width = "200px";
          halo.style.height = "200px";
          break;

        case "project":
          dot.style.width = "26px";
          dot.style.height = "26px";
          halo.style.opacity = "1";
          halo.style.width = "260px";
          halo.style.height = "260px";
          break;

        case "icon":
          dot.style.width = "8px";
          dot.style.height = "8px";
          halo.style.opacity = "0.7";
          halo.style.width = "100px";
          halo.style.height = "100px";
          break;

        default:
          dot.style.width = "10px";
          dot.style.height = "10px";
          halo.style.opacity = "0";
      }
    };

    const onPointerOut = () => {
      dot.style.width = "10px";
      dot.style.height = "10px";
      halo.style.opacity = "0";
      halo.style.width = "160px";
      halo.style.height = "160px";
      setLabel("");
    };

    // CLICK EFFECT — COMPLETE
    const onClick = (e: MouseEvent) => {
      // Impact Ring
      const impact = document.createElement("div");
      Object.assign(impact.style, {
        position: "fixed",
        left: e.clientX + "px",
        top: e.clientY + "px",
        width: "6px",
        height: "6px",
        borderRadius: "50%",
        transform: "translate(-50%, -50%)",
        background: "rgba(236,72,153,0.9)",
        mixBlendMode: "screen",
        pointerEvents: "none",
        zIndex: "9998",
        opacity: "1",
        transition:
          "width 350ms cubic-bezier(.25,1,.3,1), height 350ms cubic-bezier(.25,1,.3,1), opacity 400ms ease",
      });

      document.body.appendChild(impact);

      requestAnimationFrame(() => {
        impact.style.width = "120px";
        impact.style.height = "120px";
        impact.style.opacity = "0";
      });

      setTimeout(() => impact.remove(), 450);

      // Flow Trail
      const flow = document.createElement("div");
      Object.assign(flow.style, {
        position: "fixed",
        left: e.clientX + "px",
        top: e.clientY + "px",
        width: "20px",
        height: "20px",
        borderRadius: "50%",
        transform: "translate(-50%, -50%)",
        background: "rgba(124,58,237,0.25)",
        mixBlendMode: "screen",
        pointerEvents: "none",
        zIndex: "9997",
        filter: "blur(10px)",
        opacity: "1",
        transition:
          "width 900ms ease, height 900ms ease, opacity 900ms ease",
      });

      document.body.appendChild(flow);

      requestAnimationFrame(() => {
        flow.style.width = "200px";
        flow.style.height = "200px";
        flow.style.opacity = "0";
      });

      setTimeout(() => flow.remove(), 1000);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("pointerover", onPointerOver);
    window.addEventListener("pointerout", onPointerOut);
    window.addEventListener("click", onClick);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("pointerover", onPointerOver);
      window.removeEventListener("pointerout", onPointerOut);
      window.removeEventListener("click", onClick);
      cancelAnimationFrame(rafRef.current);
    };
  });

  return (
    <div ref={cursorRef}>
      <div ref={haloRef}></div>
      <div ref={dotRef}></div>

      {label && (
        <span
          style={{
            position: "absolute",
            fontSize: "12px",
            color: "#fff",
            fontWeight: "600",
            textShadow: "0 0 6px rgba(0,0,0,0.5)",
            pointerEvents: "none",
          }}
        >
          {label}
        </span>
      )}
    </div>
  );
}
