"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { companyHref } from "@/data/companies";
import type { Locale } from "@/i18n/provider";
import { planetLabels } from "./orbit-hero-labels";
import { axes, createCamera, planets, rings, sceneHeight, sceneWidth, sparks } from "./orbit-hero-scene";
import "./orbit-hero.css";

const logoPath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/images/home/orbit";
const initialCamera = createCamera(0, 38);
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
    const paths = Array.from(scene.querySelectorAll<SVGPathElement>(".orbit-ring"));
    const axisElements = Array.from(scene.querySelectorAll<SVGLineElement>(".orbit-axis"));
    const links = Array.from(scene.querySelectorAll<SVGLineElement>(".orbit-connection"));
    const dots = Array.from(scene.querySelectorAll<SVGCircleElement>(".orbit-spark"));
    const pulseElements = Array.from(scene.querySelectorAll<SVGPathElement>(".orbit-pulse"));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    const resize = () => {
      scene.style.setProperty("--scene-scale", String(scene.parentElement!.clientWidth / sceneWidth));
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(scene.parentElement!);
    resize();
    scroller.scrollLeft = (scroller.scrollWidth - scroller.clientWidth) / 2;

    let targetYaw = 0;
    let targetPitch = 38;
    const rotate = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      const bounds = scroller.getBoundingClientRect();
      targetYaw = ((event.clientX - bounds.left) / bounds.width - .5) * 9;
      targetPitch = 38 - ((event.clientY - bounds.top) / bounds.height - .5) * 8;
    };
    const resetCamera = () => {
      targetYaw = 0;
      targetPitch = 38;
    };
    scroller.addEventListener("pointermove", rotate);
    scroller.addEventListener("pointerleave", resetCamera);

    let frame = 0;
    let previous = 0;
    let clock = 0;
    let yaw = 0;
    let pitch = 38;
    let lastActive: string | undefined;
    let lastPlaying: boolean | undefined;
    function draw(now: number) {
      const delta = previous ? Math.min((now - previous) / 1000, .05) : 0;
      previous = now;
      const { motion, active } = settings.current;
      const playing = motion ?? !reducedMotion.matches;
      const nextYaw = playing ? targetYaw + Math.sin(clock * .25) * 2.5 : yaw;
      const nextPitch = playing ? targetPitch + Math.sin(clock * .19) * 1.5 : pitch;

      if (playing || active !== lastActive || playing !== lastPlaying) {
        lastActive = active;
        lastPlaying = playing;
        if (playing) clock += delta * (active ? .12 : 1);
        const easing = 1 - Math.exp(-delta * 4);
        yaw += (nextYaw - yaw) * easing;
        pitch += (nextPitch - pitch) * easing;
        const camera = createCamera(yaw, pitch);
        const positions = new Map(planets.map((planet) => [
          planet.id, camera.position(planet, planet.angle + planet.speed * clock),
        ]));
        const focused = planets.find(({ id }) => id === active);
        const depthRanges = new Map<string, [number, number]>();

        rings.forEach((ring, index) => {
          const phase = (ring.drift ?? 0) + clock * .15;
          const offset = ring.offset ?? 0;
          paths[index].setAttribute("d", camera.path(ring, offset * Math.cos(phase), offset * Math.sin(phase)));
        });
        axes.forEach(([start, end], index) => setLine(axisElements[index], camera.project(start), camera.project(end)));
        sparks.forEach((spark, index) => {
          const { x, y, scale } = camera.position(spark, spark.angle + spark.speed * clock);
          dots[index].setAttribute("cx", String(x));
          dots[index].setAttribute("cy", String(y));
          dots[index].setAttribute("r", String(3 * scale));
        });
        pulses.forEach((offset, index) => {
          const phase = ((clock + offset) % 7) / 7;
          pulseElements[index].setAttribute("d", camera.path({ ...planets[0], radius: 60 + 430 * phase }));
          pulseElements[index].style.opacity = String(playing ? .55 * (1 - phase) * Math.min(1, clock / 2) : 0);
        });

        planets.forEach((planet, index) => {
          const { id, parent, size, nearSize, focusSize } = planet;
          const position = positions.get(id)!;
          let depthFactor = 1;
          if (nearSize) {
            const key = `${parent}-${planet.radius}`;
            let range = depthRanges.get(key);
            if (!range) {
              const depths = Array.from({ length: 24 }, (_, i) => camera.position(planet, i * 15).depth);
              range = [Math.min(...depths), Math.max(...depths)];
              depthRanges.set(key, range);
            }
            depthFactor = Math.max(0, Math.min(1, (position.depth - range[0]) / (range[1] - range[0])));
          }
          const visible = !focused || id === active || parent === active || id === focused.parent || id === "parent";
          const diameter = nearSize ? size + (nearSize - size) * depthFactor : size;
          const magnification = id === active ? (focusSize ? Math.max(1, focusSize / diameter) : 1.28) : 1;
          const button = planetElements[index];
          button.style.left = `${position.x}px`;
          button.style.top = `${position.y}px`;
          button.style.setProperty("--diameter", `${diameter}px`);
          button.style.setProperty("--magnification", String(magnification));
          button.style.opacity = String((visible ? 1 : .16) * (nearSize ? .4 + .6 * depthFactor : 1));
          button.style.zIndex = String(id === active ? 5000 : id === "parent" ? 1000 : Math.round(1000 + position.depth * 2));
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
      scroller.removeEventListener("pointermove", rotate);
      scroller.removeEventListener("pointerleave", resetCamera);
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
        <p>{english ? "Group structure · 3D" : "ساختار گروه · سه‌بعدی"}</p>
      </div>

      <div className="orbit-viewport" ref={viewport} dir="ltr" onClick={clearFocus}>
        <div className="orbit-frame">
          <div className="orbit-scene" ref={stage} role="group" aria-label={english ? "Group orbit diagram" : "نمودار مداری گروه"}>
            <svg viewBox={`0 0 ${sceneWidth} ${sceneHeight}`} aria-hidden="true">
              {axes.map(([start, end], index) => {
                const a = initialCamera.project(start);
                const b = initialCamera.project(end);
                return <line className="orbit-axis" key={index} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />;
              })}
              {rings.map((ring, index) => (
                <path className="orbit-ring" key={index} data-strong={ring.strong} d={initialCamera.path(ring)} />
              ))}
              {pulses.map((offset) => <path className="orbit-pulse" key={offset} />)}
              {sparks.map((_, index) => <circle className="orbit-spark" key={index} />)}
              {planets.map(({ id }) => <line className="orbit-connection" key={id} />)}
            </svg>
            {planets.map((planet) => {
              const { x, y } = initialCamera.position(planet, planet.angle);
              return (
                <button
                  className="orbit-planet"
                  key={planet.id}
                  type="button"
                  data-center={planet.id === "parent"}
                  style={{ left: x, top: y, "--diameter": `${planet.size}px` } as CSSProperties}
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
                  <Image src={`${logoPath}/${planet.id}.png`} alt="" width={104} height={64} unoptimized />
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
