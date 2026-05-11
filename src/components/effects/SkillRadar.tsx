import { useRef, useEffect } from 'react';
import { useTheme } from '../../context/ThemeContext';

interface Skill {
  label: string;
  level: number;
}

interface SkillRadarProps {
  skills: Skill[];
  size?: number;
}

export function SkillRadar({ skills, size = 280 }: SkillRadarProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { theme } = useTheme();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = size * dpr;
    canvas.height = size * dpr;
    canvas.style.width = `${size}px`;
    canvas.style.height = `${size}px`;
    ctx.scale(dpr, dpr);

    const cx = size / 2;
    const cy = size / 2;
    const maxR = size * 0.38;
    const count = skills.length;
    const isDark = theme === 'dark';

    const levels = [0.2, 0.4, 0.6, 0.8, 1.0];

    ctx.clearRect(0, 0, size, size);

    const gridColor = isDark ? 'rgba(100,150,210,0.15)' : 'rgba(59,130,246,0.12)';
    const fillColor = isDark ? 'rgba(96,165,250,0.2)' : 'rgba(59,130,246,0.18)';
    const strokeColor = isDark ? '#60a5fa' : '#3b82f6';
    const textColor = isDark ? '#93b4e8' : '#475569';
    const labelColor = isDark ? '#cbd5e1' : '#1e293b';

    levels.forEach((lvl) => {
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
        const r = maxR * lvl;
        const x = cx + r * Math.cos(angle);
        const y = cy + r * Math.sin(angle);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.closePath();
      ctx.strokeStyle = gridColor;
      ctx.lineWidth = 1;
      ctx.stroke();
    });

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + maxR * Math.cos(angle), cy + maxR * Math.sin(angle));
      ctx.strokeStyle = gridColor;
      ctx.stroke();
    }

    ctx.beginPath();
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
      const r = maxR * (skills[i].level / 100);
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fillStyle = fillColor;
    ctx.fill();
    ctx.strokeStyle = strokeColor;
    ctx.lineWidth = 2;
    ctx.stroke();

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count - Math.PI / 2;
      const r = maxR * (skills[i].level / 100);
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fillStyle = strokeColor;
      ctx.fill();

      const lx = cx + (maxR + 28) * Math.cos(angle);
      const ly = cy + (maxR + 28) * Math.sin(angle);
      ctx.font = 'bold 12px Inter, system-ui, sans-serif';
      ctx.fillStyle = labelColor;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(skills[i].label, lx, ly);

      const vx = cx + (r + 14) * Math.cos(angle);
      const vy = cy + (r + 14) * Math.sin(angle);
      ctx.font = '11px Inter, system-ui, sans-serif';
      ctx.fillStyle = textColor;
      ctx.fillText(`${skills[i].level}%`, vx, vy);
    }
  }, [skills, size, theme]);

  return <canvas ref={canvasRef} />;
}
