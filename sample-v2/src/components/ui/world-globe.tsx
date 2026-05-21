"use client";
import createGlobe from "cobe";
import { useEffect, useRef, useState } from "react";
import type { Pin } from "@/lib/countries";

export type GlobeArc = {
  from: [number, number]; // [lat, lng]
  to: [number, number];
};

/**
 * World globe rendered with cobe (4KB WebGL globe library, v2 API).
 * Auto-rotates; drag to spin manually.
 */
export function WorldGlobe({
  pins,
  arcs,
}: {
  pins: Pin[];
  arcs?: GlobeArc[];
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const pointerInteracting = useRef<number | null>(null);
  const pointerInteractionMovement = useRef(0);
  const phiRef = useRef(0);
  const [size, setSize] = useState(600);

  useEffect(() => {
    const updateSize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.offsetWidth;
      setSize(Math.min(w, 600));
    };
    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  useEffect(() => {
    if (!canvasRef.current) return;
    const canvas = canvasRef.current;
    let rafId = 0;

    const markers = pins.map((p) => ({
      location: [p.lat, p.lng] as [number, number],
      // Uniform, smaller dots across all pins (lived + visited)
      size: 0.04,
    }));

    const gold: [number, number, number] = [
      253 / 255,
      181 / 255,
      21 / 255,
    ];
    const berkeleyNavy: [number, number, number] = [
      0 / 255,
      50 / 255,
      98 / 255,
    ];
    const cobeArcs = (arcs ?? []).map((a, i) => ({
      from: a.from,
      to: a.to,
      color: berkeleyNavy,
      id: `arc-${i}`,
    }));

    const globe = createGlobe(canvas, {
      devicePixelRatio: 2,
      width: size * 2,
      height: size * 2,
      phi: 0,
      theta: 0.25,
      dark: 0,
      diffuse: 1.4,
      mapSamples: 18000,
      mapBrightness: 6,
      baseColor: [0.92, 0.92, 0.92],
      markerColor: gold,
      glowColor: [0.98, 0.88, 0.55],
      markers,
      arcs: cobeArcs,
      arcColor: berkeleyNavy,
      arcWidth: 2.2,
      arcHeight: 0.5,
      markerElevation: 0.012,
    });

    const render = () => {
      if (!pointerInteracting.current) {
        phiRef.current += 0.0012;
      }
      globe.update({
        phi: phiRef.current + pointerInteractionMovement.current,
      });
      rafId = requestAnimationFrame(render);
    };
    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      globe.destroy();
    };
  }, [pins, size]);

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (pointerInteracting.current !== null) {
      const delta = e.clientX - pointerInteracting.current;
      pointerInteractionMovement.current = delta / 200;
    }
  };

  return (
    <div
      ref={containerRef}
      className="w-full flex items-center justify-center"
    >
      <div
        className="relative"
        style={{ width: size, aspectRatio: "1", maxWidth: "100%" }}
      >
        <canvas
          ref={canvasRef}
          style={{
            width: "100%",
            height: "100%",
            cursor: "grab",
            contain: "layout paint size",
          }}
          onPointerDown={(e) => {
            pointerInteracting.current =
              e.clientX - pointerInteractionMovement.current;
            if (canvasRef.current) canvasRef.current.style.cursor = "grabbing";
          }}
          onPointerUp={() => {
            pointerInteracting.current = null;
            if (canvasRef.current) canvasRef.current.style.cursor = "grab";
          }}
          onPointerOut={() => {
            pointerInteracting.current = null;
            if (canvasRef.current) canvasRef.current.style.cursor = "grab";
          }}
          onMouseMove={handleMouseMove}
          onTouchMove={(e) => {
            if (pointerInteracting.current !== null && e.touches[0]) {
              const delta = e.touches[0].clientX - pointerInteracting.current;
              pointerInteractionMovement.current = delta / 100;
            }
          }}
        />
      </div>
    </div>
  );
}
