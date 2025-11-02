import { useEffect, useRef } from "react";

const AnimatedGrid = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // 🔹 Set up canvas size
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // 🔹 Grid setup
    const gridSize = 10; // smaller = finer pattern
    const cols = Math.ceil(canvas.width / gridSize);
    const rows = Math.ceil(canvas.height / gridSize);

    // 🔹 Initialize each cell with slight randomness
    const cells: {
      phase: number;
      hueShift: number;
    }[] = [];
    for (let i = 0; i < cols * rows; i++) {
      cells.push({
        phase: Math.random() * Math.PI * 2,
        hueShift: Math.random() * 40,
      });
    }

    let frameId: number;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const time = performance.now() * 0.0015; // slower timing for elegance

      // 🔹 Create directional “light wave” that travels across the screen
      const waveDirection = Math.sin(time * 0.3) > 0 ? 1 : -1; // flips direction every few seconds
      const travelSpeed = 0.5;
      const waveCenter =
        (Math.sin(time * travelSpeed) * 0.5 + 0.5) * canvas.width; // moves across width

      for (let i = 0; i < cells.length; i++) {
        const cell = cells[i];
        const col = i % cols;
        const row = Math.floor(i / cols);
        const x = col * gridSize;
        const y = row * gridSize;

        // 🔹 Calculate distance from the current traveling wave center
        const dx = (x - waveCenter) / canvas.width;
        const distanceFactor = Math.exp(-Math.abs(dx) * 8); // how far pixel is from active region

        // 🔹 Add local wave flicker for realism
        const flicker =
          0.4 + 0.6 * Math.sin(time * 2 + cell.phase + col * 0.3 + row * 0.2);

        // 🔹 Final brightness (stronger near the current wave side)
        const brightness = distanceFactor * flicker * 0.9;

        if (brightness > 0.05) {
          const hue = 220 + cell.hueShift; // blue-violet tones
          ctx.fillStyle = `hsla(${hue}, 80%, 60%, ${brightness * 0.7})`;
          ctx.fillRect(x, y, gridSize - 1, gridSize - 1);
        }
      }

      frameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 pointer-events-none"
      style={{ opacity: 0.7 }}
    />
  );
};

export default AnimatedGrid;
