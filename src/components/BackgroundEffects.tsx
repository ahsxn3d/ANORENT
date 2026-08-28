import React, { useEffect, useRef } from 'react';

export const BackgroundEffects: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);

    // Dumbbell and Particle Objects
    interface FloatingItem {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      rotation: number;
      rotationSpeed: number;
      opacity: number;
      type: 'dumbbell' | 'kettlebell' | 'particle' | 'plate';
    }

    const itemCount = 24;
    const items: FloatingItem[] = [];

    for (let i = 0; i < itemCount; i++) {
      items.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: Math.random() * 18 + 10,
        speedY: Math.random() * 0.4 + 0.15,
        speedX: (Math.random() - 0.5) * 0.2,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.015,
        opacity: Math.random() * 0.25 + 0.1,
        type: i % 4 === 0 ? 'dumbbell' : i % 4 === 1 ? 'kettlebell' : i % 4 === 2 ? 'plate' : 'particle',
      });
    }

    // Helper to draw a sleek 3D vector Dumbbell
    const drawDumbbell = (ctx: CanvasRenderingContext2D, size: number) => {
      ctx.beginPath();
      // Handle bar
      ctx.rect(-size, -size * 0.15, size * 2, size * 0.3);
      ctx.fillStyle = '#f59e0b';
      ctx.fill();

      // Outer plates
      ctx.fillStyle = '#71717a';
      ctx.fillRect(-size * 1.1, -size * 0.7, size * 0.35, size * 1.4);
      ctx.fillRect(size * 0.75, -size * 0.7, size * 0.35, size * 1.4);

      // Inner plates
      ctx.fillStyle = '#d4d4d8';
      ctx.fillRect(-size * 0.75, -size * 0.5, size * 0.25, size * 1);
      ctx.fillRect(size * 0.5, -size * 0.5, size * 0.25, size * 1);
    };

    // Helper to draw Kettlebell
    const drawKettlebell = (ctx: CanvasRenderingContext2D, size: number) => {
      // Body
      ctx.beginPath();
      ctx.arc(0, size * 0.2, size * 0.65, 0, Math.PI * 2);
      ctx.fillStyle = '#a1a1aa';
      ctx.fill();

      // Handle loop
      ctx.beginPath();
      ctx.arc(0, -size * 0.3, size * 0.45, Math.PI, 0);
      ctx.lineWidth = size * 0.2;
      ctx.strokeStyle = '#f59e0b';
      ctx.stroke();
    };

    // Helper to draw Bumper Plate
    const drawPlate = (ctx: CanvasRenderingContext2D, size: number) => {
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.8, 0, Math.PI * 2);
      ctx.strokeStyle = '#f59e0b';
      ctx.lineWidth = size * 0.25;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, size * 0.25, 0, Math.PI * 2);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Render items
      items.forEach((item) => {
        // Move item downward
        item.y += item.speedY;
        item.x += item.speedX;
        item.rotation += item.rotationSpeed;

        // Reset if off bottom screen
        if (item.y > height + 40) {
          item.y = -40;
          item.x = Math.random() * width;
        }
        if (item.x < -40) item.x = width + 40;
        if (item.x > width + 40) item.x = -40;

        ctx.save();
        ctx.translate(item.x, item.y);
        ctx.rotate(item.rotation);
        ctx.globalAlpha = item.opacity;

        if (item.type === 'dumbbell') {
          drawDumbbell(ctx, item.size);
        } else if (item.type === 'kettlebell') {
          drawKettlebell(ctx, item.size);
        } else if (item.type === 'plate') {
          drawPlate(ctx, item.size);
        } else {
          // Glowing Ember / Particle
          ctx.beginPath();
          ctx.arc(0, 0, item.size * 0.25, 0, Math.PI * 2);
          ctx.fillStyle = '#fbbf24';
          ctx.shadowColor = '#f59e0b';
          ctx.shadowBlur = 10;
          ctx.fill();
        }

        ctx.restore();
      });

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none">
      {/* 3D Tech Grid Perspective Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.07] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:3.5rem_3.5rem]" 
        style={{
          maskImage: 'radial-gradient(ellipse 70% 70% at 50% 30%, #000 40%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 70% 70% at 50% 30%, #000 40%, transparent 100%)'
        }}
      />

      {/* Floating Canvas for Animated Dumbbells & Particles */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-60" />

      {/* Ambient Radial Spotlight Accents */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-amber-500/10 blur-[130px] rounded-full" />
      <div className="absolute top-1/3 right-10 w-[450px] h-[450px] bg-orange-600/10 blur-[140px] rounded-full" />
      <div className="absolute bottom-1/4 left-10 w-[500px] h-[500px] bg-amber-400/10 blur-[150px] rounded-full" />
    </div>
  );
};
