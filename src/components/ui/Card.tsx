import type { HTMLAttributes, ReactNode } from 'react';
import './Card.css';

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  clickable?: boolean;
  children: ReactNode;
}

export function Card({ clickable = false, children, className = '', ...props }: CardProps) {
  const classes = ['card', clickable ? 'card--clickable' : '', className].filter(Boolean).join(' ');

  return (
    <div className={classes} {...props}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = '', ...props }: HTMLAttributes<HTMLDivElement>) {
  return (
    <div className={['card__body', className].filter(Boolean).join(' ')} {...props}>
      {children}
    </div>
  );
}

export function CardImage({ src, alt, className = '' }: { src: string; alt: string; className?: string }) {
  return <img className={['card__image', className].filter(Boolean).join(' ')} src={src} alt={alt} loading="lazy" />;
}
