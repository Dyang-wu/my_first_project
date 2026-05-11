import { useState, useEffect, useCallback } from 'react';

interface TypewriterTextProps {
  texts: string[];
  speed?: number;
  deleteSpeed?: number;
  pauseDuration?: number;
  className?: string;
  cursor?: boolean;
}

export function TypewriterText({
  texts,
  speed = 80,
  deleteSpeed = 40,
  pauseDuration = 2000,
  className = '',
  cursor = true,
}: TypewriterTextProps) {
  const [displayText, setDisplayText] = useState('');
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showCursor, setShowCursor] = useState(true);

  const tick = useCallback(() => {
    const currentText = texts[textIndex];

    if (!isDeleting) {
      if (charIndex < currentText.length) {
        setCharIndex((c) => c + 1);
      } else {
        setTimeout(() => setIsDeleting(true), pauseDuration);
        return;
      }
    } else {
      if (charIndex > 0) {
        setCharIndex((c) => c - 1);
      } else {
        setIsDeleting(false);
        setTextIndex((t) => (t + 1) % texts.length);
        return;
      }
    }

    setDisplayText(currentText.substring(0, isDeleting ? charIndex - 1 : charIndex + 1));
  }, [texts, textIndex, charIndex, isDeleting, pauseDuration]);

  useEffect(() => {
    const delay = isDeleting ? deleteSpeed : speed;
    const timer = setTimeout(tick, delay);
    return () => clearTimeout(timer);
  }, [tick, isDeleting, speed, deleteSpeed]);

  useEffect(() => {
    if (!cursor) return;
    const blink = setInterval(() => {
      setShowCursor((s) => !s);
    }, 530);
    return () => clearInterval(blink);
  }, [cursor]);

  return (
    <span className={className}>
      {displayText}
      {cursor && (
        <span style={{ opacity: showCursor ? 1 : 0, transition: 'opacity 0.1s' }}>
          |
        </span>
      )}
    </span>
  );
}
