import { useEffect, useRef } from "react";

const AnimatedGrid = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const updateCanvasSize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    updateCanvasSize();
    window.addEventListener("resize", updateCanvasSize);

    const gridSize = 20;
    const cols = Math.ceil(canvas.width / gridSize);
    const rows = Math.ceil(canvas.height / gridSize);
    
    // Wave animation state
    let waveProgress = 0;
    let waveDirection: "left" | "right" | "top" | "bottom" = "right";
    let waveSpeed = 0.015;
    
    // Create grid cells
    const cells: { opacity: number }[] = [];
    for (let i = 0; i < cols * rows; i++) {
      cells.push({ opacity: 0 });
    }

    const startNewWave = () => {
      waveProgress = 0;
      const directions: ("left" | "right" | "top" | "bottom")[] = ["left", "right", "top", "bottom"];
      waveDirection = directions[Math.floor(Math.random() * directions.length)];
      waveSpeed = 0.01 + Math.random() * 0.02;
    };

    startNewWave();

    let animationFrame: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Update wave progress
      waveProgress += waveSpeed;
      if (waveProgress > 1.5) {
        startNewWave();
      }

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = col * gridSize;
        const y = row * gridSize;

        // Calculate distance based on wave direction
        let distance = 0;
        if (waveDirection === "right") {
          distance = col / cols;
        } else if (waveDirection === "left") {
          distance = 1 - col / cols;
        } else if (waveDirection === "bottom") {
          distance = row / rows;
        } else if (waveDirection === "top") {
          distance = 1 - row / rows;
        }

        // Calculate target opacity based on wave progress
        const waveFront = waveProgress;
        const waveWidth = 0.3;
        let targetOpacity = 0;

        if (distance >= waveFront - waveWidth && distance <= waveFront) {
          const wavePosition = (waveFront - distance) / waveWidth;
          targetOpacity = Math.sin(wavePosition * Math.PI) * 0.6;
        } else if (distance < waveFront - waveWidth && waveProgress < 1.2) {
          targetOpacity = Math.random() * 0.15;
        }

        // Smooth transition
        cell.opacity += (targetOpacity - cell.opacity) * 0.1;

        if (cell.opacity > 0.01) {
          // Draw cell with gradient colors
          const hue = 260 + (col / cols) * 60; // Purple to pink gradient
          ctx.fillStyle = `hsla(${hue}, 60%, 60%, ${cell.opacity})`;
          ctx.fillRect(x, y, gridSize - 1, gridSize - 1);
        }
      }

      animationFrame = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", updateCanvasSize);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
};

export default AnimatedGrid;
