"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { HERO, SCARF } from "./pixelArt";
import { PixelSprite } from "./PixelSprite";
import { Skyline, Tower } from "./Skyline";

// Duracion de cada tramo, en milisegundos. Al cargar la pagina corre solo el
// titulo: quien entra a ver un perfil no puede esperar nueve segundos. La
// version completa, con la ciudad y la torre, queda en el boton del nav.
// Se saltea con el boton, que esta desde el primer cuadro, o con Escape. Las
// demas teclas y los toques no la cortan, para que no pase sin querer.
const CITY_MS = 3400;
const TOWER_MS = 3000;
const TITLE_MS = 2600;
const FADE_MS = 500;

export const PLAY_INTRO_EVENT = "portfolio:play-intro";

// Ya corrio en este documento. Es una variable de modulo y no algo guardado:
// se reinicia sola cuando el navegador carga la pagina de nuevo -- que es
// cuando queremos que vuelva a correr -- y sobrevive a las transiciones de
// cliente, como el cambio de idioma, que es cuando no. El boton del nav la
// ignora: ese pide la intro a proposito.
let yaCorrio = false;

type Phase = "city" | "tower" | "title" | "out" | null;

// Posiciones fijas: si fueran aleatorias, el HTML del servidor y el del
// navegador no coincidirian y React protestaria al hidratar.
const STARS = [
  [8, 12, 0],
  [17, 34, 1.1],
  [26, 7, 0.4],
  [35, 22, 1.8],
  [44, 41, 0.9],
  [52, 15, 1.4],
  [61, 30, 0.2],
  [69, 9, 2.1],
  [77, 25, 1.6],
  [84, 44, 0.7],
  [91, 18, 1.2],
  [96, 36, 2.4],
  [13, 48, 1.9],
  [30, 52, 0.6],
  [58, 50, 2.2],
  [73, 55, 1.3],
] as const;

export type IntroText = {
  ariaLabel: string;
  kicker: string;
  press: string;
  skip: string;
};

type OpeningIntroProps = {
  name: string;
  role: string;
  place: string;
  text: IntroText;
};

// Los textos llegan por props: este componente corre en el navegador, y con un
// import se llevaria el contenido de los dos idiomas al bundle.
export function OpeningIntro({ name, role, place, text }: OpeningIntroProps) {
  const [phase, setPhase] = useState<Phase>(null);
  const timers = useRef<number[]>([]);
  const skipRef = useRef<HTMLButtonElement>(null);
  const running = phase !== null && phase !== "out";

  const clearTimers = useCallback(() => {
    timers.current.forEach((t) => window.clearTimeout(t));
    timers.current = [];
  }, []);

  const finish = useCallback(() => {
    clearTimers();
    setPhase("out");
    timers.current.push(window.setTimeout(() => setPhase(null), FADE_MS));
  }, [clearTimers]);

  const startTitle = useCallback(() => {
    clearTimers();
    setPhase("title");
    timers.current.push(window.setTimeout(finish, TITLE_MS));
  }, [clearTimers, finish]);

  const startFull = useCallback(() => {
    clearTimers();
    setPhase("city");
    timers.current.push(window.setTimeout(() => setPhase("tower"), CITY_MS));
    timers.current.push(window.setTimeout(() => setPhase("title"), CITY_MS + TOWER_MS));
    timers.current.push(window.setTimeout(finish, CITY_MS + TOWER_MS + TITLE_MS));
  }, [clearTimers, finish]);

  // Arranca en cada carga de la pagina, salvo que el sistema pida menos
  // movimiento. El boton del nav dispara el evento para ver la completa sin
  // recargar.
  useEffect(() => {
    const quiet = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    // El arranque va en un timer y no directo: pintar el primer cuadro y
    // recien despues cambiar de estado evita el render en cascada.
    const salta = quiet || yaCorrio;
    if (!salta) yaCorrio = true;
    const boot = salta ? undefined : window.setTimeout(startTitle, 0);
    window.addEventListener(PLAY_INTRO_EVENT, startFull);
    return () => {
      if (boot) window.clearTimeout(boot);
      window.removeEventListener(PLAY_INTRO_EVENT, startFull);
      clearTimers();
    };
  }, [startTitle, startFull, clearTimers]);

  // Mientras corre la intro, el fondo no scrollea.
  useEffect(() => {
    if (!phase || phase === "out") return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previous;
    };
  }, [phase]);

  // Mientras corre es un dialogo: el foco entra al boton de saltar, no se
  // escapa a la pagina tapada, y al terminar vuelve a donde estaba.
  useEffect(() => {
    if (!running) return;
    const previous = document.activeElement;
    const skip = skipRef.current;
    skip?.focus({ preventScroll: true });

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        event.preventDefault();
        finish();
      } else if (event.key === "Tab") {
        // El boton es lo unico enfocable del dialogo.
        event.preventDefault();
        skip?.focus({ preventScroll: true });
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      if (previous instanceof HTMLElement && previous !== document.body) {
        previous.focus({ preventScroll: true });
      } else {
        skip?.blur();
      }
    };
  }, [running, finish]);

  if (!phase) return null;

  return (
    <div
      className={`intro${phase === "out" ? " intro--out" : ""}`}
      data-phase={phase}
      role="dialog"
      aria-modal="true"
      aria-label={text.ariaLabel}
    >
      {phase === "city" ? (
        <div className="intro__scene intro__city">
          <div className="intro__stars">
            {STARS.map(([left, top, delay]) => (
              <span
                key={`${left}-${top}`}
                style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${delay}s` }}
              />
            ))}
          </div>
          <Skyline className="intro__skyline" />
          <div className="intro__credits">
            <p className="intro__credits-kicker">{text.kicker}</p>
            <p className="intro__credits-name">{name}</p>
            <p className="intro__credits-role">{role}</p>
            <p className="intro__credits-place">{place}</p>
          </div>
        </div>
      ) : null}

      {phase === "tower" ? (
        <div className="intro__scene intro__tower">
          <div className="intro__world">
            <div className="intro__figure">
              <PixelSprite map={SCARF} className="intro__scarf" />
              <PixelSprite map={HERO} className="intro__hero" />
            </div>
            <Tower className="intro__tower-art" />
          </div>
        </div>
      ) : null}

      {(phase === "title" || phase === "out") ? (
        <div className="intro__scene intro__title">
          <span className="intro__flash" />
          <h2 className="intro__logo">
            <span>Victor R.</span>
            <span className="intro__logo-strong">Curzio</span>
          </h2>
          <p className="intro__logo-sub">{role}</p>
          <p className="intro__press">{text.press}</p>
        </div>
      ) : null}

      <div className="intro__scanlines" aria-hidden="true" />

      <button ref={skipRef} type="button" className="intro__skip" onClick={finish}>
        {text.skip}
      </button>
    </div>
  );
}
