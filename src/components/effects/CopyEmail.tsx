import { useState, useCallback, useRef } from 'react';
import './CopyEmail.css';

interface CopyEmailProps {
  email: string;
  className?: string;
}

export function CopyEmail({ email, className = '' }: CopyEmailProps) {
  const [copied, setCopied] = useState(false);
  const timeoutId = useRef<ReturnType<typeof setTimeout> | null>(null);

  const handleClick = useCallback(async () => {
    if (timeoutId.current !== null) {
      clearTimeout(timeoutId.current);
    }
    await navigator.clipboard.writeText(email);
    setCopied(true);
    timeoutId.current = setTimeout(() => setCopied(false), 2000);
  }, [email]);

  return (
    <span className={`copy-email ${className}`} onClick={handleClick} title="点击复制邮箱">
      {email}
      <span className={`copy-email__badge${copied ? ' copy-email__badge--show' : ''}`}>
        已复制 ✓
      </span>
    </span>
  );
}
