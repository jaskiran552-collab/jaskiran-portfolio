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
    
    // Create grid cells with random initial states
    const cells: { opacity: number; targetOpacity: number; speed: number }[] = [];
    for (let i = 0; i < cols * rows; i++) {
      cells.push({
        opacity: Math.random() * 0.3,
        targetOpacity: Math.random() * 0.5,
        speed: 0.002 + Math.random() * 0.005,
      });
    }

    let animationFrame: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = col * gridSize;
        const y = row * gridSize;

        // Animate opacity towards target
        if (Math.abs(cell.opacity - cell.targetOpacity) < 0.01) {
          cell.targetOpacity = Math.random() * 0.5;
        } else {
          cell.opacity += (cell.targetOpacity - cell.opacity) * cell.speed;
        }

        // Draw cell with gradient colors
        const hue = 260 + (col / cols) * 60; // Purple to pink gradient
        ctx.fillStyle = `hsla(${hue}, 60%, 60%, ${cell.opacity})`;
        ctx.fillRect(x, y, gridSize - 1, gridSize - 1);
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
