"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { companyHref } from "@/data/companies";
import type { Locale } from "@/i18n/provider";
import { planetLabels } from "./orbit-hero-labels";
import { axes, center, logoSizes, orbitPosition, planets, rings, sceneHeight, sceneWidth, sparks } from "./orbit-hero-scene";
import "./orbit-hero.css";

const logoPath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/images/home/orbit";
const pulses = [0, 2.3, 4.6];

export default function OrbitHero({ locale }: { locale: Locale }) {
  const english = locale === "en";
  const section = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [motion, setMotion] = useState<boolean>();
  const [theme, setTheme] = useState<"light" | "dark">();
  const [selected, setSelected] = useState<string>();
  const [hovered, setHovered] = useState<string>();
  const settings = useRef({ motion, active: selected ?? hovered });
  const active = selected ?? hovered;
  const label = (id: string) => planetLabels[id][english ? 1 : 0];
  const selectedSlug = selected ? planetLabels[selected][2] : undefined;

  useEffect(() => {
    settings.current = { motion, active };
  }, [motion, active]);

  useEffect(() => {
    const container = section.current!;
    const scroller = viewport.current!;
    const scene = stage.current!;
    const planetElements = Array.from(scene.querySelectorAll<HTMLButtonElement>(".orbit-planet"));
    const ringElements = Array.from(scene.querySelectorAll<SVGCircleElement>(".orbit-ring"));
    const backdrop = scene.querySelector<SVGGElement>(".orbit-backdrop")!;
    const connections = scene.querySelector<SVGGElement>(".orbit-links")!;
    const links = Array.from(scene.querySelectorAll<SVGLineElement>(".orbit-connection"));
    const dots = Array.from(scene.querySelectorAll<SVGCircleElement>(".orbit-spark"));
    const pulseElements = Array.from(scene.querySelectorAll<SVGCircleElement>(".orbit-pulse"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const resize = () => {
      scene.style.setProperty("--scene-scale", String(scene.parentElement!.clientWidth / sceneWidth));
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(scene.parentElement!);
    resize();
    scroller.scrollLeft = (scroller.scrollWidth - scroller.clientWidth) / 2;

    let targetX = 0;
    let targetY = 0;
    const movePointer = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const bounds = scroller.getBoundingClientRect();
      targetX = ((event.clientX - bounds.left) / bounds.width - .5) * -14;
      targetY = 0 - ((event.clientY - bounds.top) / bounds.height - .5) * 8;
    };
    const resetPointer = () => {
      targetX = 0;
      targetY = 0;
    };
    scroller.addEventListener("pointermove", movePointer);
    scroller.addEventListener("pointerleave", resetPointer);

    let frame = 0;
    let previous = 0;
    let clock = 0;
    let xOffset = 0;
    let yOffset = 0;
    let lastActive: string | undefined;
    let lastPlaying: boolean | undefined;
    function draw(now: number) {
      const delta = previous ? Math.min((now - previous) / 1000, .05) : 0;
      previous = now;
      const { motion, active } = settings.current;
      const playing = motion ?? !reducedMotion.matches;
      if (playing || active !== lastActive || playing !== lastPlaying) {
        lastActive = active;
        lastPlaying = playing;
        if (playing) {
          clock += delta * (active ? .12 : 1);
          const easing = 1 - Math.exp(-delta * 4);
          xOffset += (targetX - xOffset) * easing;
          yOffset += (targetY - yOffset) * easing;
        }
        backdrop.setAttribute("transform", `translate(${xOffset * 1.6} ${yOffset * 1.6})`);
        connections.setAttribute("transform", `translate(${xOffset * .5} ${yOffset * .5})`);
        const positions = new Map(planets.map((planet) => [
          planet.id, orbitPosition(planet, planet.angle + planet.speed * clock),
        ]));
        const focused = planets.find(({ id }) => id === active);

        rings.forEach((ring, index) => {
          if (ring.offset === undefined) return;
          const phase = (ring.drift ?? 0) + clock * .15;
          ringElements[index].setAttribute("cx", String(ring.center.x + ring.offset * Math.cos(phase)));
          ringElements[index].setAttribute("cy", String(ring.center.y + ring.offset * Math.sin(phase)));
        });
        sparks.forEach((spark, index) => {
          const { x, y } = orbitPosition(spark, spark.angle + spark.speed * clock);
          dots[index].setAttribute("cx", String(x));
          dots[index].setAttribute("cy", String(y));
        });
        pulses.forEach((offset, index) => {
          const phase = ((clock + offset) % 7) / 7;
          pulseElements[index].setAttribute("r", String(120 + 328 * phase));
          pulseElements[index].style.opacity = String(playing ? .55 * (1 - phase) * Math.min(1, clock / 2) : 0);
        });

        planets.forEach((planet, index) => {
          const { id, parent } = planet;
          const position = positions.get(id)!;
          const visible = !focused || id === active || parent === active || id === focused.parent;
          const magnification = id === active ? 1.55 : focused && visible ? 1.1 : 1;
          const button = planetElements[index];
          button.style.left = `${position.x + xOffset * .5}px`;
          button.style.top = `${position.y + yOffset * .5}px`;
          button.style.setProperty("--magnification", String(magnification));
          button.style.opacity = visible ? "1" : ".16";
          button.style.zIndex = id === active ? "2" : "auto";
          if (parent && (parent === active || (id === active && parent !== "parent"))) {
            setLine(links[index], positions.get(parent)!, position);
            links[index].style.opacity = ".85";
          } else {
            links[index].style.opacity = "0";
          }
        });
      }
      frame = requestAnimationFrame(draw);
    }

    draw(performance.now());
    const visibility = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      previous = 0;
      if (entry.isIntersecting) frame = requestAnimationFrame(draw);
    });
    visibility.observe(container);

    return () => {
      visibility.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(frame);
      scroller.removeEventListener("pointermove", movePointer);
      scroller.removeEventListener("pointerleave", resetPointer);
    };
  }, []);

  function clearFocus() {
    setSelected(undefined);
    setHovered(undefined);
  }

  return (
    <section
      className="orbit-hero"
      ref={section}
      data-theme={theme}
      aria-labelledby="orbit-hero-title"
      onKeyDown={(event) => { if (event.key === "Escape") clearFocus(); }}
    >
      <div className="orbit-hero-heading">
        <h1 id="orbit-hero-title">
          {english
            ? <>Ertebat Farda <span>System</span></>
            : <><span>منظومهٔ</span> ارتباط فردا</>}
          <i aria-hidden="true">_</i>
        </h1>
        <p>{english ? "Group structure" : "ساختار گروه"}</p>
      </div>

      <div className="orbit-viewport" ref={viewport} dir="ltr" onClick={clearFocus}>
        <div className="orbit-frame">
          <div className="orbit-scene" ref={stage} role="group" aria-label={english ? "Group orbit diagram" : "نمودار مداری گروه"}>
            <svg viewBox={`0 0 ${sceneWidth} ${sceneHeight}`} aria-hidden="true">
              <g className="orbit-backdrop">
                {axes.map(([a, b], index) => (
                  <line className="orbit-axis" key={index} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
                ))}
                {rings.map(({ center, radius, opacity, width }, index) => (
                  <circle className="orbit-ring" key={index} cx={center.x} cy={center.y} r={radius} strokeOpacity={opacity} strokeWidth={width ?? 1} />
                ))}
                {pulses.map((offset) => <circle className="orbit-pulse" key={offset} cx={center.x} cy={center.y} />)}
                {sparks.map((spark, index) => {
                  const { x, y } = orbitPosition(spark, spark.angle);
                  return <circle className="orbit-spark" key={index} cx={x} cy={y} r={3} />;
                })}
              </g>
              <g className="orbit-links">
                {planets.map(({ id }) => <line className="orbit-connection" key={id} />)}
              </g>
            </svg>
            {planets.map((planet) => {
              const { x, y } = orbitPosition(planet, planet.angle);
              const [width, height] = logoSizes[planet.id];
              return (
                <button
                  className="orbit-planet"
                  key={planet.id}
                  type="button"
                  data-center={planet.id === "parent"}
                  data-highlight={!planet.parent || planet.parent === "parent"}
                  style={{ left: x, top: y, "--logo-width": `${width}px` } as CSSProperties}
                  aria-label={label(planet.id)}
                  aria-pressed={selected === planet.id}
                  onPointerEnter={(event) => { if (event.pointerType === "mouse") setHovered(planet.id); }}
                  onPointerLeave={() => setHovered(undefined)}
                  onFocus={() => setHovered(planet.id)}
                  onBlur={() => setHovered(undefined)}
                  onClick={(event) => {
                    event.stopPropagation();
                    setHovered(undefined);
                    setSelected((id) => id === planet.id ? undefined : planet.id);
                  }}
                >
                  <Image src={`${logoPath}/${planet.id}.png`} alt="" width={Math.round(width)} height={Math.round(height)} unoptimized />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="orbit-hero-footer">
        <div className="orbit-controls">
          <button type="button" onClick={() => setMotion((value) => !(value ?? !window.matchMedia("(prefers-reduced-motion: reduce)").matches))}>
            <span className="orbit-pause" data-motion={motion}>{english ? "Pause motion" : "توقف حرکت"}</span>
            <span className="orbit-play" data-motion={motion}>{english ? "Play motion" : "پخش حرکت"}</span>
          </button>
          <button
            type="button"
            onClick={() => setTheme((value) => (value ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark" ? "light" : "dark")}
          >
            {english ? "Dark / light" : "تیره / روشن"}
          </button>
          <a href={companyHref(locale)}>{english ? "Our companies" : "شرکت‌های ما"}</a>
        </div>
        <p className="orbit-caption" aria-live="polite">
          {selectedSlug
            ? <a href={companyHref(locale, selectedSlug)}>{label(selected!)} ↗</a>
            : active && label(active)}
        </p>
        <p className="orbit-touch-hint">{english ? "Swipe to explore" : "برای دیدن خوشه‌ها به طرفین بکشید"}</p>
      </div>
    </section>
  );
}

function setLine(line: SVGLineElement, start: { x: number; y: number }, end: { x: number; y: number }) {
  line.setAttribute("x1", String(start.x));
  line.setAttribute("y1", String(start.y));
  line.setAttribute("x2", String(end.x));
  line.setAttribute("y2", String(end.y));
}
