import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';

export function CustomCursor() {
  const cursorRef = useRef(null);
  const [label, setLabel] = useState('');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = cursorRef.current;
    if (
      !el ||
      window.matchMedia('(hover: none)').matches ||
      window.matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      return undefined;
    }

    const xTo = gsap.quickTo(el, 'x', { duration: 0.22, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.22, ease: 'power3.out' });

    const onMove = (e) => {
      xTo(e.clientX);
      yTo(e.clientY);
      setVisible(true);
    };

    const onOver = (e) => {
      const target = e.target.closest('[data-cursor]');
      setLabel(target ? target.getAttribute('data-cursor') || '' : '');
    };

    window.addEventListener('mousemove', onMove);
    document.addEventListener('mouseover', onOver);

    return () => {
      window.removeEventListener('mousemove', onMove);
      document.removeEventListener('mouseover', onOver);
    };
  }, []);

  return (
    <div
      ref={cursorRef}
      className={`custom-cursor ${visible ? 'is-visible' : ''} ${label ? 'is-labeled' : ''}`}
      aria-hidden="true"
    >
      {label}
    </div>
  );
}
