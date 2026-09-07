"use client";

import { useEffect, useRef } from "react";
import {
  ShaderMount,
  liquidMetalFragmentShader,
  getShaderColorFromString,
} from "@paper-design/shaders";

const TRANSPARENT_PIXEL =
  "data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";

export default function LiquidMetalRenderPage() {
  const hostRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    let mount: ShaderMount | null = null;

    const img = document.createElement("img");
    img.src = TRANSPARENT_PIXEL;

    const init = () => {
      try {
        // Exact same visual as the hero's `liquidMetalPresets[2]` (Backdrop),
        // mounted via the low-level ShaderMount so we can drive animation time
        // deterministically for video capture.
        mount = new ShaderMount(
          host,
          liquidMetalFragmentShader,
          {
            u_colorBack: getShaderColorFromString("#AAAAAC"),
            u_colorTint: getShaderColorFromString("#ffffff"),
            u_image: img,
            u_isImage: 0,
            u_repetition: 1.5,
            u_softness: 0.05,
            u_shiftRed: 0.3,
            u_shiftBlue: 0.3,
            u_distortion: 0.1,
            u_contour: 0.4,
            u_angle: 90,
            u_shape: 0,
            u_fit: 1,
            u_scale: 1,
            u_rotation: 0,
            u_offsetX: 0,
            u_offsetY: 0,
            u_originX: 0.5,
            u_originY: 0.5,
            u_worldWidth: 0,
            u_worldHeight: 0,
          },
          { preserveDrawingBuffer: true }, // webGlContextAttributes
          0, // speed 0 -> static; we drive u_time deterministically
          0, // frame
        );

        // Render a specific animation frame (ms) and return a JPEG data URL of
        // exactly that frame read straight from the WebGL canvas. This bypasses
        // headless compositor/screenshot staleness entirely.
        (window as unknown as Record<string, unknown>).__getLiquidFrame = (
          ms: number
        ): string => {
          mount?.setFrame(ms);
          (mount as unknown as { render: (time: number) => void }).render(
            performance.now()
          );
          const canvas = mount?.canvasElement;
          return canvas ? canvas.toDataURL("image/jpeg", 0.95) : "";
        };
      } catch (e) {
        console.error("liquid-metal init failed:", e);
      }
    };

    if (img.complete && img.naturalWidth > 0) {
      init();
    } else {
      img.onload = init;
      img.onerror = init;
    }

    return () => {
      delete (window as unknown as Record<string, unknown>).__getLiquidFrame;
      mount?.dispose();
      mount = null;
    };
  }, []);

  return (
    <main
      style={{
        margin: 0,
        padding: 0,
        width: "100vw",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      <div
        ref={hostRef}
        style={{ width: "100%", height: "100%", display: "block" }}
      />
    </main>
  );
}
