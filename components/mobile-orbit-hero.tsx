import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import type { Locale } from "@/i18n/provider";
import { planetHref, planetLabels } from "./orbit-hero-labels";

// Group companies near the starting angles so all appear within the first few seconds.
const inner = ["finotech", "peyda", "razi", "bamdad", "damavand"];
const outer = ["finnova", "lendo", "infon", "sagal", "nedaye", "timcheh"];
const remaining = Object.keys(planetLabels).filter(id =>
  id !== "parent" && id !== "bahin" && !inner.includes(id) && !outer.includes(id)
);
const tracks = [
  { ids: [...inner, ...remaining.slice(0, 5), "bahin"], radius: 33, step: 35, speed: 9, limit: 175 },
  { ids: [...outer, ...remaining.slice(5)], radius: 58, step: 20, speed: -5.2, limit: 126 },
];

export default function MobileOrbitHero({ locale }: { locale: Locale }) {
  const english = locale === "en";
  const stage = useRef<HTMLDivElement>(null);
  const drag = useRef({ start: 0, last: 0, active: false, moved: false });
  const offset = useRef([0, 0]);
  const label = (id: string) => planetLabels[id][english ? 1 : 0];

  useLayoutEffect(() => {
    const root = stage.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const nodes = tracks.map(({ ids }) => ids.map(id => root.querySelector<HTMLElement>(`[data-logo="${id}"]`)!));
    let frame = 0;
    let previous = 0;
    let visible = false;

    function draw(time: number) {
      const dt = Math.min(50, time - previous) / 1000;
      previous = time;
      const moving = visible && !reduced.matches && !root.querySelector(":focus-visible");
      tracks.forEach(({ ids, radius, step, speed, limit }, ring) => {
        if (moving && !drag.current.active) offset.current[ring] += speed * dt;
        const cycle = ids.length * step;
        nodes[ring].forEach((node, index) => {
          const raw = (index - (ring ? 1.5 : 2)) * step + offset.current[ring];
          const angle = raw - cycle * Math.round(raw / cycle);
          // Recycle logos only once they are below the clipped viewport.
          node.hidden = Math.abs(angle) > limit;
          if (node.hidden) return;
          const radians = angle * Math.PI / 180;
          node.style.transform = `translate(-50%, -50%) translate(${radius * Math.sin(radians)}cqw, ${-radius * Math.cos(radians)}cqw)`;
        });
      });
      if (moving) frame = requestAnimationFrame(draw);
    }
    function refresh() {
      cancelAnimationFrame(frame);
      previous = performance.now();
      draw(previous);
    }
    function move(event: PointerEvent) {
      const d = drag.current;
      if (!d.active || (!d.moved && Math.abs(event.clientX - d.start) < 6)) return;
      d.moved = true;
      tracks.forEach(({ radius }, i) => {
        offset.current[i] += (event.clientX - d.last) * 5700 / (root.clientWidth * radius);
      });
      d.last = event.clientX;
      refresh();
    }
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; refresh(); });
    observer.observe(root);
    root.addEventListener("pointermove", move);
    const resume = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(refresh); };
    root.addEventListener("focusout", resume);
    reduced.addEventListener("change", refresh);
    refresh();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      root.removeEventListener("pointermove", move);
      root.removeEventListener("focusout", resume);
      reduced.removeEventListener("change", refresh);
    };
  }, []);

  function logo(id: string) {
    const image = (
      <Image src={`${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}/images/home/orbit/${id}.png`}
        alt={label(id)} width={id === "parent" ? 270 : 135} height={id === "parent" ? 72 : 140} unoptimized />
    );
    return (
      <a key={id} data-logo={id} href={planetHref(locale, id)} draggable={false}
        onClick={event => {
          if (event.detail && drag.current.moved) event.preventDefault();
        }}>
        {image}
      </a>
    );
  }

  return (
    <div className="mobile-orbit">
      <div className="mobile-rings" ref={stage} dir="ltr"
        onPointerDown={event => {
          if (!event.isPrimary) return;
          drag.current = { start: event.clientX, last: event.clientX, active: true, moved: false };
          (event.target as Element).setPointerCapture(event.pointerId);
        }}
        onLostPointerCapture={() => { drag.current.active = false; }}>
        {tracks.map(({ radius, ids }) => (
          <div key={radius} style={{ width: `${radius * 2}cqw` }}>{ids.map(logo)}</div>
        ))}
        {logo("parent")}
      </div>
    </div>
  );
}
