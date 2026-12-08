"use client";

import { useCallback, useEffect, useRef, useState, type CSSProperties } from "react";
import Image from "next/image";
import { companyHref } from "@/data/companies";
import type { Locale } from "@/i18n/provider";
import { planetLabels } from "./orbit-hero-labels";
import { center, desktopDiagram, mobileDiagrams, orbitPosition, sparks } from "./orbit-hero-scene";
import "./orbit-hero.css";

const logoPath = (process.env.NEXT_PUBLIC_BASE_PATH ?? "") + "/images/home/orbit";
const pulses = [0, 2.3, 4.6];

export default function OrbitHero({ locale }: { locale: Locale }) {
  const english = locale === "en";
  const [theme, setTheme] = useState<"light" | "dark">();

  return (
    <section className="orbit-hero" data-theme={theme} aria-labelledby="orbit-hero-title">
      <h1 id="orbit-hero-title" className="sr-only">{english ? "Ertebat Farda" : "ارتباط فردا"}</h1>
      <DesktopOrbitStory locale={locale} />
      <MobileOrbitStory locale={locale} />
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

function useOrbitScroll(onProgress: (progress: number, frame: HTMLDivElement) => void) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const runway = track.current!;
    const frame = stage.current!;
    let pending = 0;

    function update() {
      pending = 0;
      const bounds = runway.getBoundingClientRect();
      const travel = bounds.height - frame.offsetHeight;
      if (travel <= 0) return;
      onProgress(Math.max(0, Math.min(1, -bounds.top / travel)), frame);
    }

    function schedule() {
      if (!pending) pending = requestAnimationFrame(update);
    }

    const resize = new ResizeObserver(schedule);
    resize.observe(runway);
    window.addEventListener("scroll", schedule, { passive: true });
    schedule();
    return () => {
      resize.disconnect();
      cancelAnimationFrame(pending);
      window.removeEventListener("scroll", schedule);
    };
  }, [onProgress]);

  return { track, stage };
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
        className="orbit-intro-scroll"
        type="button"
        aria-label={english ? "Explore the group" : "مشاهدهٔ منظومهٔ گروه"}
        onClick={onContinue}
      />
    </div>
  );
}

function scrollToOrbit(track: HTMLDivElement, stage: HTMLDivElement, fraction = 1) {
  const bounds = track.getBoundingClientRect();
  window.scrollBy({
    top: bounds.top + (bounds.height - stage.offsetHeight) * fraction,
    behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
  });
}

function smooth(value: number) {
  const t = Math.max(0, Math.min(1, value));
  return t * t * (3 - 2 * t);
}

function DesktopOrbitStory({ locale }: { locale: Locale }) {
  const [revealed, setRevealed] = useState(false);
  const [introVisible, setIntroVisible] = useState(true);
  const updateDesktop = useCallback((progress: number, frame: HTMLDivElement) => {
    const zoomIn = smooth(progress / .225);
    const zoomOut = smooth((progress - .225) / .775);
    frame.style.setProperty("--orbit-camera-x", `${-12 * (1 - zoomIn)}%`);
    frame.style.setProperty("--orbit-camera-scale", String(1.52 + .13 * zoomIn - .65 * zoomOut));
    frame.style.setProperty("--orbit-intro-opacity", String(1 - smooth(progress / .2)));
    frame.style.setProperty("--orbit-reveal", String(zoomOut));
    setIntroVisible(progress < .2);
    setRevealed(progress >= .985);
  }, []);
  const { track, stage } = useOrbitScroll(updateDesktop);

  return (
    <div className="orbit-desktop" ref={track}>
      <div className="orbit-desktop-stage" ref={stage}>
        <div className="orbit-camera" inert={!revealed}>
          <OrbitDiagram diagram={desktopDiagram} locale={locale} />
        </div>
        <OrbitIntro locale={locale} visible={introVisible} onContinue={() => scrollToOrbit(track.current!, stage.current!)} />
      </div>
    </div>
  );
}

function MobileOrbitStory({ locale }: { locale: Locale }) {
  const [step, setStep] = useState(0);
  const last = mobileDiagrams.length;
  const current = Math.max(0, step - 1);
  const updateMobile = useCallback((progress: number, frame: HTMLDivElement) => {
    const intro = smooth(progress * last * 1.8);
    frame.style.setProperty("--orbit-intro-opacity", String(1 - intro));
    frame.style.setProperty("--orbit-mobile-intro", String(intro));
    frame.style.setProperty("--orbit-reveal", String(intro));
    setStep(Math.round(progress * last));
  }, [last]);
  const { track, stage } = useOrbitScroll(updateMobile);

  const name = planetLabels[mobileDiagrams[current].id][locale === "en" ? 1 : 0];

  return (
    <div className="orbit-mobile" ref={track} style={{ "--orbit-steps": last } as CSSProperties}>
      <div className="orbit-mobile-stage" ref={stage} data-intro={step === 0}>
        <div className="orbit-mobile-progress" aria-hidden="true">
          {mobileDiagrams.map(({ id }, index) => (
            <span key={id} data-current={index === current} />
          ))}
        </div>
        <p className="orbit-mobile-name">{name}</p>
        <div className="orbit-mobile-panels">
          {mobileDiagrams.map((diagram, index) => (
            <div
              key={diagram.id}
              className="orbit-mobile-panel"
              data-position={index === current ? "current" : index < current ? "before" : "after"}
              inert={index !== current || step === 0}
            >
              <OrbitDiagram diagram={diagram} locale={locale} hub={diagram.id} enabled={index === current} />
            </div>
          ))}
        </div>
        <OrbitIntro locale={locale} visible={step === 0} onContinue={() => scrollToOrbit(track.current!, stage.current!, 1 / last)} />
      </div>
    </div>
  );
}

function OrbitDiagram({
  diagram, locale, hub, enabled = true,
}: {
  diagram: typeof desktopDiagram;
  locale: Locale;
  hub?: string;
  enabled?: boolean;
}) {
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
    if (!enabled) return;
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
      if (hub || event.pointerType !== "mouse") return;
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
  }, [enabled, hub, origin, planets, rings, width]);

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
            aria-label={hub ? label(hub) : english ? "Group orbit diagram" : "نمودار مداری گروه"}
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
