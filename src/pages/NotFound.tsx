import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Button } from '../components/ui/Button';
import { useRef, useEffect } from 'react';
import { useTheme } from '../context/ThemeContext';
import './NotFound.css';

export function NotFound() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    const isDark = theme === 'dark';
    const particles: { x: number; y: number; vy: number; r: number; alpha: number }[] = [];

    function init() {
      canvas!.width = window.innerWidth;
      canvas!.height = window.innerHeight;
      particles.length = 0;
      for (let i = 0; i < 80; i++) {
        particles.push({
          x: Math.random() * canvas!.width,
          y: Math.random() * canvas!.height,
          vy: Math.random() * 0.4 + 0.1,
          r: Math.random() * 2 + 0.5,
          alpha: Math.random() * 0.5 + 0.1,
        });
      }
    }

    function draw() {
      ctx!.clearRect(0, 0, canvas!.width, canvas!.height);
      const color = isDark ? '160,200,255' : '59,130,246';

      particles.forEach((p) => {
        p.y -= p.vy;
        if (p.y < -10) {
          p.y = canvas!.height + 10;
          p.x = Math.random() * canvas!.width;
        }

        ctx!.beginPath();
        ctx!.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx!.fillStyle = `rgba(${color},${p.alpha})`;
        ctx!.fill();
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
    <main className="not-found">
      <canvas ref={canvasRef} className="not-found__canvas" />
      <motion.div
        className="not-found__content"
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
      >
        <motion.span
          className="not-found__code"
          animate={{ rotate: [0, -5, 5, -3, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
        >
          404
        </motion.span>
        <h1 className="not-found__title">页面走丢了</h1>
        <p className="not-found__desc">
          就像调试时找不到的那个寄存器——它确实不在这里。
        </p>
        <div className="not-found__actions">
          <Link to="/">
            <Button variant="primary" size="lg">返回首页</Button>
          </Link>
          <Link to="/lab">
            <Button variant="secondary" size="lg">去展厅看看</Button>
          </Link>
        </div>
      </motion.div>
    </main>
  );
}
