import React, { useEffect, useRef } from 'react';

interface AudioVisualizerProps {
  isPlaying: boolean;
  audioRef: React.RefObject<HTMLAudioElement | null>;
}

export default function AudioVisualizer({ isPlaying, audioRef }: AudioVisualizerProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = canvas.width;
    let height = canvas.height;

    // Resize observer to ensure fluid responsive canvas sizing
    const resizeObserver = new ResizeObserver((entries) => {
      for (let entry of entries) {
        const { width: w, height: h } = entry.contentRect;
        canvas.width = w * window.devicePixelRatio;
        canvas.height = h * window.devicePixelRatio;
        width = canvas.width;
        height = canvas.height;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
      }
    });

    if (canvas.parentElement) {
      resizeObserver.observe(canvas.parentElement);
    }

    // Audio Analysis or Simulated Visuals
    let bars: number[] = Array.from({ length: 40 }, () => Math.random() * 20 + 5);
    let phase = 0;

    const render = () => {
      // Clear canvas with subtle transparency for trails
      ctx.fillStyle = 'rgba(18, 18, 18, 0.2)';
      ctx.fillRect(0, 0, canvas.width / window.devicePixelRatio, canvas.height / window.devicePixelRatio);

      const drawWidth = canvas.width / window.devicePixelRatio;
      const drawHeight = canvas.height / window.devicePixelRatio;
      const barCount = 36;
      const gap = 3;
      const barWidth = (drawWidth - (barCount - 1) * gap) / barCount;

      phase += 0.08;

      for (let i = 0; i < barCount; i++) {
        // Generate wave value
        let amplitude = 0;
        if (isPlaying) {
          // Combination of sine waves to simulate audio spectrum
          amplitude = Math.sin(phase + i * 0.2) * 18 + Math.cos(phase * 1.5 - i * 0.4) * 8 + 30;
          amplitude = Math.max(4, amplitude);
        } else {
          // Slow floating pulse when paused
          amplitude = Math.sin(phase * 0.2 + i * 0.15) * 3 + 5;
        }

        // Add some noise to make it feel real
        if (isPlaying) {
          amplitude += Math.random() * 8 - 4;
        }

        // Draw bar reflecting off center line
        const x = i * (barWidth + gap);
        const yCenter = drawHeight / 2;
        const currentHeight = amplitude;

        // Custom Gradient
        const gradient = ctx.createLinearGradient(x, yCenter - currentHeight, x, yCenter + currentHeight);
        gradient.addColorStop(0, '#1DB954'); // Spotify Green
        gradient.addColorStop(0.5, '#10b981'); // Emerald
        gradient.addColorStop(1, '#1e40af'); // Indigo reflection

        ctx.fillStyle = gradient;
        
        // Rounded caps for premium UI feel
        ctx.beginPath();
        ctx.roundRect(x, yCenter - currentHeight / 2, barWidth, currentHeight, 3);
        ctx.fill();
      }

      animationRef.current = requestAnimationFrame(render);
    };

    render();

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      resizeObserver.disconnect();
    };
  }, [isPlaying]);

  return (
    <div id="audio-visualizer-container" className="w-full h-8 flex items-center justify-center overflow-hidden opacity-70 hover:opacity-100 transition-opacity">
      <canvas id="visualizer-canvas" ref={canvasRef} className="w-full h-full" />
    </div>
  );
}
