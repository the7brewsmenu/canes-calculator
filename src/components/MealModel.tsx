"use client";
import Image from "next/image";
import { Rotate3D } from "lucide-react";
import { useEffect, useRef, useState } from "react";

type Scene = ReturnType<typeof import("./meal-scene.mjs").mealScene>;
export function MealModel({ variant = "box" }: { variant?: "box" | "sauce" }) {
  const cup = variant === "sauce";
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);
  const frame = useRef(0);
  const phase = useRef(0);
  const [state, setState] = useState<
    "still" | "loading" | "play" | "step" | "error"
  >("still");
  useEffect(
    () => () => {
      cancelAnimationFrame(frame.current);
      scene.current?.dispose();
    },
    [],
  );
  async function turn() {
    if (state === "loading") return;
    if (!scene.current) {
      setState("loading");
      try {
        const { mealScene } = await import("./meal-scene.mjs");
        if (!canvas.current) return;
        scene.current = mealScene(
          canvas.current,
          variant,
          cup ? 400 : 900,
          cup ? 300 : 540,
        );
      } catch {
        setState("error");
        return;
      }
    }
    cancelAnimationFrame(frame.current);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState("step");
      phase.current = (phase.current + Math.PI / 4) % (2 * Math.PI);
      scene.current.render(phase.current);
      return;
    }
    setState("play");
    const start = performance.now();
    const initial = phase.current;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 2600);
      phase.current =
        initial + (2 * Math.PI - initial) * (0.5 - 0.5 * Math.cos(Math.PI * t));
      scene.current?.render(phase.current);
      if (t < 1) frame.current = requestAnimationFrame(tick);
      else {
        phase.current = 0;
        setState("still");
      }
    };
    frame.current = requestAnimationFrame(tick);
  }
  return (
    <div className={cup ? "sauce-model" : "model"}>
      <div className="meal-shadow" />
      <Image
        className="meal-poster"
        unoptimized
        loading={cup ? "lazy" : "eager"}
        fetchPriority={cup ? "auto" : "high"}
        src={"/food/" + variant + ".webp"}
        width={cup ? 300 : 1200}
        height={cup ? 225 : 720}
        alt={
          cup
            ? "Dipping cup of sauce"
            : "A chicken finger basket with crinkle-cut fries, toast, slaw, sauce and a striped drink cup"
        }
        style={{ opacity: state === "play" || state === "step" ? 0 : 1 }}
      />
      <canvas
        ref={canvas}
        aria-hidden="true"
        style={{ opacity: state === "play" || state === "step" ? 1 : 0 }}
      />
      <button
        type="button"
        onClick={turn}
        disabled={state === "loading" || state === "error" || state === "play"}
      >
        <Rotate3D size={18} />
        {state === "loading"
          ? "Loading…"
          : state === "error"
            ? "3D unavailable"
            : cup
              ? "Rotate sauce"
              : "Rotate 3D"}
      </button>
    </div>
  );
}
