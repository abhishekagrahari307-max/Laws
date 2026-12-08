import { useEffect, useRef, useState } from 'react';

/**
 * useScrollReveal — IntersectionObserver-based scroll reveal.
 * Returns a ref to attach and a boolean for whether the element has entered viewport.
 */
export function useScrollReveal<T extends HTMLElement = HTMLDivElement>(
  options?: IntersectionObserverInit
) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -60px 0px', ...options }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [options]);

  return { ref, visible };
}

/**
 * Reveal — wrapper component that fades + slides its children in on scroll.
 */
export function Reveal({
  children,
  variant = 'up',
  delay = 0,
  className = '',
  as: Tag = 'div',
}: {
  children: React.ReactNode;
  variant?: 'up' | 'left' | 'right' | 'scale';
  delay?: number;
  className?: string;
  as?: React.ElementType;
}) {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  const variantClass =
    variant === 'left'
      ? 'bl-reveal--left'
      : variant === 'right'
        ? 'bl-reveal--right'
        : variant === 'scale'
          ? 'bl-reveal--scale'
          : '';
  return (
    <Tag
      ref={ref as any}
      className={`bl-reveal ${variantClass} ${visible ? 'bl-reveal--visible' : ''} ${className}`}
      style={{ animationDelay: delay ? `${delay}s` : undefined }}
    >
      {children}
    </Tag>
  );
}

/**
 * StaggerGroup — container that reveals children one-by-one on scroll.
 */
export function StaggerGroup({
  children,
  className = '',
  as: Tag = 'div',
}: {
  children: React.ReactNode;
  className?: string;
  as?: React.ElementType;
}) {
  const { ref, visible } = useScrollReveal<HTMLDivElement>();
  return (
    <Tag
      ref={ref as any}
      className={`bl-stagger ${visible ? 'bl-stagger--visible' : ''} ${className}`}
    >
      {children}
    </Tag>
  );
}
