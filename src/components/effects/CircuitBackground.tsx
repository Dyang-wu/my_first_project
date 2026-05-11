import { useRef, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface Node {
  x: number;
  y: number;
}

interface Trace {
  from: number;
  to: number;
  progress: number;
  speed: number;
  active: boolean;
}

export function CircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const nodes: Node[] = [];
    const traces: Trace[] = [];
    const isDark = theme === 'dark';

    const nodeColor = isDark ? 'rgba(96,165,250,0.5)' : 'rgba(59,130,246,0.35)';
    const traceColor = isDark ? 'rgba(96,165,250,0.25)' : 'rgba(59,130,246,0.18)';
    const activeColor = isDark ? '#60a5fa' : '#3b82f6';

    function init() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;

      nodes.length = 0;
      traces.length = 0;

      const cols = Math.ceil(canvas!.width / 120);
      const rows = Math.ceil(canvas!.height / 100);

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          nodes.push({
            x: c * 120 + (Math.random() - 0.5) * 80,
            y: r * 100 + (Math.random() - 0.5) * 60,
          });
        }
      }

      for (let i = 0; i < nodes.length; i++) {
        const right = nodes.find((n) => Math.abs(n.x - nodes[i].x - 120) < 40 && Math.abs(n.y - nodes[i].y) < 40);
        const down = nodes.find((n) => Math.abs(n.y - nodes[i].y - 100) < 40 && Math.abs(n.x - nodes[i].x) < 40);

        if (right) {
          traces.push({ from: i, to: nodes.indexOf(right), progress: 0, speed: 0.003 + Math.random() * 0.008, active: false });
        }
        if (down) {
          traces.push({ from: i, to: nodes.indexOf(down), progress: 0, speed: 0.003 + Math.random() * 0.008, active: false });
        }
      }
    }

    function draw() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);

      nodes.forEach((n) => {
        ctx!.beginPath();
        ctx!.arc(n.x, n.y, 2, 0, Math.PI * 2);
        ctx!.fillStyle = nodeColor;
        ctx!.fill();
      });

      traces.forEach((t) => {
        if (t.active) {
          t.progress += t.speed;
          if (t.progress >= 1) {
            t.progress = 0;
            t.active = Math.random() < 0.05;
          }

          const from = nodes[t.from];
          const to = nodes[t.to];
          const x1 = from.x + (to.x - from.x) * Math.max(0, t.progress - 0.05);
          const y1 = from.y + (to.y - from.y) * Math.max(0, t.progress - 0.05);
          const x2 = from.x + (to.x - from.x) * t.progress;
          const y2 = from.y + (to.y - from.y) * t.progress;

          ctx!.beginPath();
          ctx!.moveTo(x1, y1);
          ctx!.lineTo(x2, y2);
          ctx!.strokeStyle = activeColor;
          ctx!.lineWidth = 1.5;
          ctx!.stroke();
        } else {
          if (Math.random() < 0.002) {
            t.active = true;
            t.progress = 0;
          }

          const from = nodes[t.from];
          const to = nodes[t.to];
          ctx!.beginPath();
          ctx!.moveTo(from.x, from.y);
          ctx!.lineTo(to.x, to.y);
          ctx!.strokeStyle = traceColor;
          ctx!.lineWidth = 1;
          ctx!.stroke();
        }
      });

      animId = requestAnimationFrame(draw);
    }

    init();
    draw();

    const handleResize = () => init();
    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [theme]);

  return (
    <canvas
      ref={canvasRef}
      style={{
        position: 'absolute',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
      }}
    />
  );
}
