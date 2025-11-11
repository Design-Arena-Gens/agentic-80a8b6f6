'use client';

import { useEffect, useRef } from 'react';

type Star = {
  x: number;
  y: number;
  vx: number;
  vy: number;
};

const STAR_COUNT = 48;
const LINK_DISTANCE = 180;

function createStars(width: number, height: number): Star[] {
  return new Array(STAR_COUNT).fill(null).map(() => ({
    x: Math.random() * width,
    y: Math.random() * height,
    vx: (Math.random() - 0.5) * 0.55,
    vy: (Math.random() - 0.5) * 0.55
  }));
}

export function ConstellationCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const starsRef = useRef<Star[]>([]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas?.getContext('2d');
    if (!canvas || !context) return;

    let animationFrameId: number;
    const resize = () => {
      const { innerWidth, innerHeight } = window;
      canvas.width = innerWidth;
      canvas.height = innerHeight * 0.85;
      starsRef.current = createStars(canvas.width, canvas.height);
    };

    resize();

    const onResize = () => resize();
    window.addEventListener('resize', onResize);

    const render = () => {
      const { width, height } = canvas;
      const stars = starsRef.current;
      context.clearRect(0, 0, width, height);

      stars.forEach((star, index) => {
        star.x += star.vx;
        star.y += star.vy;

        if (star.x < 0 || star.x > width) star.vx *= -1;
        if (star.y < 0 || star.y > height) star.vy *= -1;

        context.beginPath();
        context.fillStyle = 'rgba(255, 255, 255, 0.78)';
        context.arc(star.x, star.y, 1.6, 0, Math.PI * 2);
        context.fill();

        for (let partner = index + 1; partner < stars.length; partner += 1) {
          const other = stars[partner];
          const dx = other.x - star.x;
          const dy = other.y - star.y;
          const distance = Math.hypot(dx, dy);
          if (distance < LINK_DISTANCE) {
            const opacity = 0.18 - (distance / LINK_DISTANCE) * 0.18;
            context.strokeStyle = `rgba(82, 255, 224, ${opacity.toFixed(3)})`;
            context.lineWidth = 0.5;
            context.beginPath();
            context.moveTo(star.x, star.y);
            context.lineTo(other.x, other.y);
            context.stroke();
          }
        }
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 h-full w-full"
      aria-hidden
    />
  );
}
