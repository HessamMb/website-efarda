"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { companyHref } from "@/data/companies";
import type { Locale } from "@/i18n/provider";
import { planetLabels } from "./orbit-hero-labels";
import { center, desktopDiagram, orbitPosition, sparks } from "./orbit-hero-scene";
import "./orbit-hero.css";

const logoPath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/images/home/orbit";
const pulses = [0, 2.3, 4.6];

export default function OrbitHero({ locale }: { locale: Locale }) {
  const english = locale === "en";
  const [theme, setTheme] = useState<"light" | "dark">();

  return (
    <section className="orbit-hero" data-theme={theme} aria-labelledby="orbit-hero-title">
      <h1 id="orbit-hero-title" className="sr-only">{english ? "Ertebat Farda" : "ارتباط فردا"}</h1>
      <OrbitStage locale={locale} />
      <div className="orbit-hero-footer">
        <div className="orbit-controls">
          <button
            type="button"
            onClick={() => setTheme((value) => (value ?? (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light")) === "dark" ? "light" : "dark")}
          >
            {english ? "Dark / light" : "تیره / روشن"}
          </button>
          <a href={companyHref(locale)}>{english ? "Our companies" : "شرکت‌های ما"}</a>
        </div>
      </div>
    </section>
  );
}

function OrbitIntro({ locale, visible, onContinue }: { locale: Locale; visible: boolean; onContinue: () => void }) {
  const english = locale === "en";
  return (
    <div className="orbit-intro" inert={!visible}>
      <div className="orbit-intro-copy">
        <p>{english ? "Ertebat Farda, part of everyday financial experiences" : "ارتباط فردا؛ همراه تجربه‌های مالی روزمره"}</p>
        <p className="orbit-intro-title">
          {english ? <>15 years of connection,<br />looking ahead</> : <>۱۵ سال ارتباط،<br />رو به فردا</>}
        </p>
      </div>
      <button
        className="orbit-intro-trigger"
        type="button"
        onClick={onContinue}
      >
        {english ? "Explore the group" : "مشاهدهٔ منظومه"}
      </button>
    </div>
  );
}

function smooth(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

const automaticStartDelay = 2600;
const introDuration = 4000;

function OrbitStage({ locale }: { locale: Locale }) {
  const stage = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    if (started) return;
    let timer = 0;
    const visibility = new IntersectionObserver(([entry]) => {
      window.clearTimeout(timer);
      if (entry.isIntersecting) {
        timer = window.setTimeout(() => setStarted(true), automaticStartDelay);
      }
    }, { threshold: .15 });
    visibility.observe(stage.current!);

    return () => {
      visibility.disconnect();
      window.clearTimeout(timer);
    };
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const scene = stage.current!;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let began: number | undefined;
    let frame = 0;

    function draw(now: number) {
      began ??= now;
      const progress = reducedMotion.matches ? 1 : Math.min(1, (now - began) / introDuration);
      scene.style.setProperty("--orbit-zoom-in", String(smooth(progress / .225)));
      scene.style.setProperty("--orbit-zoom-out", String(smooth((progress - .225) / .775)));
      scene.style.setProperty("--orbit-intro-opacity", String(1 - smooth(progress / .2)));
      if (progress === 1) {
        setRevealed(true);
      } else {
        frame = requestAnimationFrame(draw);
      }
    }

    frame = requestAnimationFrame(draw);
    return () => cancelAnimationFrame(frame);
  }, [started]);

  return (
    <div className="orbit-stage" ref={stage}>
      <div className="orbit-camera" inert={!revealed}>
        <OrbitDiagram locale={locale} />
      </div>
      {!revealed && <OrbitIntro locale={locale} visible={!started} onContinue={() => setStarted(true)} />}
    </div>
  );
}

function OrbitDiagram({ locale }: { locale: Locale }) {
  const diagram = desktopDiagram;
  const { width, height, origin, planets, rings, axes, showPulses } = diagram;
  const english = locale === "en";
  const viewport = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [selected, setSelected] = useState<string>();
  const [hovered, setHovered] = useState<string>();
  const active = selected ?? hovered;
  const activeRef = useRef(active);
  const label = (id: string) => planetLabels[id][english ? 1 : 0];
  const selectedSlug = selected ? planetLabels[selected][2] : undefined;

  useEffect(() => {
    activeRef.current = active;
  }, [active]);

  useEffect(() => {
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
      scene.style.setProperty("--scene-scale", String(scene.parentElement!.clientWidth / width));
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(scene.parentElement!);
    resize();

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
      const active = activeRef.current;
      const playing = !reducedMotion.matches;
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
        dots.forEach((dot, index) => {
          const spark = sparks[index];
          const { x, y } = orbitPosition(spark, spark.angle + spark.speed * clock);
          dot.setAttribute("cx", String(x));
          dot.setAttribute("cy", String(y));
        });
        pulseElements.forEach((pulse, index) => {
          const offset = pulses[index];
          const phase = ((clock + offset) % 7) / 7;
          pulse.setAttribute("r", String(120 + 328 * phase));
          pulse.style.opacity = String(playing ? .55 * (1 - phase) * Math.min(1, clock / 2) : 0);
        });

        planets.forEach((planet, index) => {
          const { id, parent } = planet;
          const position = positions.get(id)!;
          const visible = !focused || id === active || parent === active || id === focused.parent;
          const magnification = id === active ? 1.55 : focused && visible ? 1.1 : 1;
          const button = planetElements[index];
          button.style.left = `${position.x - origin.x + xOffset * .5}px`;
          button.style.top = `${position.y - origin.y + yOffset * .5}px`;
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
    visibility.observe(scroller);

    return () => {
      visibility.disconnect();
      resizeObserver.disconnect();
      cancelAnimationFrame(frame);
      scroller.removeEventListener("pointermove", movePointer);
      scroller.removeEventListener("pointerleave", resetPointer);
    };
  }, [origin, planets, rings, width]);

  function clearFocus() {
    setSelected(undefined);
    setHovered(undefined);
  }

  return (
    <div className="orbit-diagram" onKeyDown={(event) => { if (event.key === "Escape") clearFocus(); }}>
      <div className="orbit-viewport" ref={viewport} dir="ltr" onClick={clearFocus}>
        <div className="orbit-frame" style={{ aspectRatio: width / height }}>
          <div
            className="orbit-scene"
            ref={stage}
            style={{ width, height }}
            role="group"
            aria-label={english ? "Group orbit diagram" : "نمودار مداری گروه"}
          >
            <svg viewBox={`${origin.x} ${origin.y} ${width} ${height}`} aria-hidden="true">
              <g className="orbit-backdrop">
                {axes.map(([a, b], index) => (
                  <line className="orbit-axis" key={index} x1={a.x} y1={a.y} x2={b.x} y2={b.y} />
                ))}
                {rings.map(({ center: ringCenter, radius, opacity, width }, index) => (
                  <circle className="orbit-ring" key={index} data-secondary={ringCenter !== center} cx={ringCenter.x} cy={ringCenter.y} r={radius} strokeOpacity={opacity} strokeWidth={width ?? 1} />
                ))}
                {showPulses && pulses.map((offset) => <circle className="orbit-pulse" key={offset} cx={center.x} cy={center.y} />)}
                {showPulses && sparks.map((spark, index) => {
                  const { x, y } = orbitPosition(spark, spark.angle);
                  return <circle className="orbit-spark" key={index} cx={x} cy={y} r={3} />;
                })}
              </g>
              <g className="orbit-links">
                {planets.map(({ id }) => <line className="orbit-connection" key={id} />)}
              </g>
            </svg>
            {planets.map((planet, index) => {
              const { x, y } = orbitPosition(planet, planet.angle);
              return (
                <button
                  className="orbit-planet"
                  key={planet.id}
                  type="button"
                  data-center={planet.id === "parent"}
                  data-satellite={Boolean(planet.parent)}
                  style={{ left: x - origin.x, top: y - origin.y, "--orbit-order": index } as CSSProperties}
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
                  <Image src={`${logoPath}/${planet.id}.png`} alt="" width={planet.id === "parent" ? 270 : 135} height={planet.id === "parent" ? 72 : 140} unoptimized />
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <p className="orbit-caption" aria-live="polite">
        {selectedSlug
          ? <a href={companyHref(locale, selectedSlug)}>{label(selected!)} ↗</a>
          : active && label(active)}
      </p>
    </div>
  );
}

function setLine(line: SVGLineElement, start: { x: number; y: number }, end: { x: number; y: number }) {
  line.setAttribute("x1", String(start.x));
  line.setAttribute("y1", String(start.y));
  line.setAttribute("x2", String(end.x));
  line.setAttribute("y2", String(end.y));
}
