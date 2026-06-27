"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

export function CinematicBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animationFrameId: number;
    let time = 0;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    // Film grain generation
    const generateGrain = () => {
      const imageData = ctx.createImageData(canvas.width, canvas.height);
      const buffer = new Uint32Array(imageData.data.buffer);

      for (let i = 0; i < buffer.length; i++) {
        const noise = Math.random() * 15;
        const value = Math.floor(noise);
        buffer[i] = (value << 24) | (value << 16) | (value << 8) | 0xff;
      }

      return imageData;
    };

    const animate = () => {
      time += 0.0003; // Extremely slow motion

      // Clear canvas
      ctx.fillStyle = "#fafafa";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Create volumetric fog layers with moving gradients
      const gradient1 = ctx.createRadialGradient(
        canvas.width * 0.3 + Math.sin(time) * 100,
        canvas.height * 0.4 + Math.cos(time * 0.8) * 80,
        0,
        canvas.width * 0.3 + Math.sin(time) * 100,
        canvas.height * 0.4 + Math.cos(time * 0.8) * 80,
        canvas.width * 0.8
      );
      gradient1.addColorStop(0, "rgba(14, 165, 233, 0.02)");
      gradient1.addColorStop(0.5, "rgba(14, 165, 233, 0.005)");
      gradient1.addColorStop(1, "rgba(14, 165, 233, 0)");

      ctx.fillStyle = gradient1;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Second fog layer
      const gradient2 = ctx.createRadialGradient(
        canvas.width * 0.7 + Math.cos(time * 0.7) * 120,
        canvas.height * 0.6 + Math.sin(time * 0.5) * 90,
        0,
        canvas.width * 0.7 + Math.cos(time * 0.7) * 120,
        canvas.height * 0.6 + Math.sin(time * 0.5) * 90,
        canvas.width * 0.7
      );
      gradient2.addColorStop(0, "rgba(2, 132, 199, 0.015)");
      gradient2.addColorStop(0.6, "rgba(2, 132, 199, 0.008)");
      gradient2.addColorStop(1, "rgba(2, 132, 199, 0)");

      ctx.fillStyle = gradient2;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Third ambient layer
      const gradient3 = ctx.createRadialGradient(
        canvas.width * 0.5 + Math.sin(time * 0.6) * 80,
        canvas.height * 0.5 + Math.cos(time * 0.9) * 60,
        0,
        canvas.width * 0.5 + Math.sin(time * 0.6) * 80,
        canvas.height * 0.5 + Math.cos(time * 0.9) * 60,
        canvas.width * 0.6
      );
      gradient3.addColorStop(0, "rgba(245, 245, 245, 0.3)");
      gradient3.addColorStop(0.5, "rgba(245, 245, 245, 0.1)");
      gradient3.addColorStop(1, "rgba(245, 245, 245, 0)");

      ctx.fillStyle = gradient3;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Film grain (subtle)
      if (Math.random() > 0.7) {
        const grain = generateGrain();
        ctx.globalAlpha = 0.015;
        ctx.putImageData(grain, 0, 0);
        ctx.globalAlpha = 1;
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Canvas for animated fog and grain */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 -z-10"
        style={{ opacity: 0.6 }}
      />

      {/* Vignette overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 2 }}
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 0%, transparent 50%, rgba(0, 0, 0, 0.03) 100%)",
        }}
      />

      {/* Subtle depth layers */}
      <motion.div
        animate={{
          opacity: [0.02, 0.04, 0.02],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none fixed inset-0 -z-10"
        style={{
          background:
            "linear-gradient(180deg, rgba(14, 165, 233, 0.01) 0%, transparent 30%, transparent 70%, rgba(2, 132, 199, 0.01) 100%)",
        }}
      />

      {/* Ambient light layer */}
      <motion.div
        animate={{
          opacity: [0.01, 0.03, 0.01],
          scale: [1, 1.05, 1],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="pointer-events-none fixed left-1/2 top-1/2 -z-10 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            "radial-gradient(circle at center, rgba(14, 165, 233, 0.015) 0%, transparent 60%)",
          filter: "blur(80px)",
        }}
      />
    </>
  );
}
