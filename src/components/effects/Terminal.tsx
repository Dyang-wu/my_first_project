import { useState, useEffect, useRef, useCallback } from 'react';
import './Terminal.css';

interface Command {
  text: string;
  output?: string | string[];
  delay?: number;
}

const commands: Command[] = [
  { text: 'whoami', output: 'wuduanyang@embedded-dev' },
  { text: 'uname -a', output: 'Linux raspberrypi 6.6.51+rpt-rpi-2712, ARM Cortex-A76' },
  { text: 'ls ~/projects/', output: ['raspi-arm-control/', 'stm32-bare-metal/', 'dachuang-research/'], delay: 400 },
  { text: 'cat skills.yaml', output: ['- STM32 / ARM Cortex-M 裸机开发', '- Raspberry Pi 5 Linux 应用', '- OpenCV 图像处理与特征提取', '- PID / LQR 控制算法', '- C / C++ / Python'], delay: 300 },
  { text: 'echo "硬件的浪漫，在于代码与物理世界的交汇"', output: '硬件的浪漫，在于代码与物理世界的交汇' },
  { text: 'tree --charset=ascii', output: ['.', '├── embedded/', '│   ├── stm32/', '│   └── rtos/', '├── vision/', '│   └── opencv/', '└── control/', '    ├── pid/', '    └── lqr/'], delay: 500 },
];

export function Terminal() {
  const [lines, setLines] = useState<{ type: 'cmd' | 'output'; text: string }[]>([]);
  const [currentCmd, setCurrentCmd] = useState('');
  const [cmdIdx, setCmdIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [finished, setFinished] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const typeNext = useCallback(() => {
    if (cmdIdx >= commands.length) {
      setFinished(true);
      return;
    }

    const cmd = commands[cmdIdx];
    if (charIdx < cmd.text.length) {
      setCurrentCmd((c) => c + cmd.text[charIdx]);
      setCharIdx((c) => c + 1);
    } else {
      // Command complete, show output
      const newLines: { type: 'cmd' | 'output'; text: string }[] = [{ type: 'cmd', text: `$ ${cmd.text}` }];
      const output = cmd.output;
      if (output) {
        if (Array.isArray(output)) {
          output.forEach((line) => {
            newLines.push({ type: 'output', text: line });
          });
        } else {
          newLines.push({ type: 'output', text: output });
        }
      }
      // Move to next command after delay
      setTimeout(() => {
        setLines((l) => [...l, ...newLines]);
        setCurrentCmd('');
        setCmdIdx((c) => c + 1);
        setCharIdx(0);
      }, cmd.delay ?? 200);
      return () => {};
    }
  }, [cmdIdx, charIdx]);

  useEffect(() => {
    if (finished) return;
    const timer = setTimeout(typeNext, 60);
    return () => clearTimeout(timer);
  }, [typeNext, finished]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines, currentCmd]);

  return (
    <div className="terminal">
      <div className="terminal__header">
        <span className="terminal__dot terminal__dot--red" />
        <span className="terminal__dot terminal__dot--yellow" />
        <span className="terminal__dot terminal__dot--green" />
        <span className="terminal__title">wuduanyang@embedded — bash</span>
      </div>
      <div className="terminal__body">
        {lines.map((line, i) => (
          <div key={i} className={`terminal__line terminal__line--${line.type}`}>
            {line.text}
          </div>
        ))}
        {!finished && (
          <div className="terminal__line terminal__line--cmd">
            $ {currentCmd}
            <span className="terminal__cursor">|</span>
          </div>
        )}
        {finished && (
          <div className="terminal__line terminal__line--cmd">
            $ <span className="terminal__cursor terminal__cursor--blink">|</span>
          </div>
        )}
        <div ref={bottomRef} />
      </div>
    </div>
  );
}
