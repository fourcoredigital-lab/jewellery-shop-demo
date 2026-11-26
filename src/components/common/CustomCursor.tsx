import React, { useEffect, useState } from 'react';

export const CustomCursor: React.FC = () => {
  const [position, setPosition] = useState({ x: -100, y: -100 });
  const [isHovered, setIsHovered] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Only enable on desktop pointer devices
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const handleMouseMove = (e: MouseEvent) => {
      // Instantaneous 1:1 hardware coordinates - ZERO LAG
      setPosition({ x: e.clientX, y: e.clientY });
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'BUTTON' ||
          target.tagName === 'A' ||
          target.closest('button') ||
          target.closest('a') ||
          target.closest('[role="button"]') ||
          target.closest('select') ||
          target.closest('input') ||
          target.classList.contains('interactive') ||
          target.dataset.cursorHover === 'true')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [isVisible]);

  if (!isVisible) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden">
      {/* High-speed Responsive Outer Gold Halo Ring with instant tracking */}
      <div
        className={`fixed rounded-full border border-gold-400/70 transition-all duration-75 ease-out will-change-transform ${
          isHovered
            ? 'h-10 w-10 -ml-5 -mt-5 bg-gold-400/20 scale-125 border-gold-300 shadow-[0_0_20px_rgba(212,175,55,0.45)]'
            : 'h-6 w-6 -ml-3 -mt-3 scale-100 shadow-[0_0_10px_rgba(212,175,55,0.2)]'
        }`}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        }}
      />
      {/* Precision Instantaneous Gold Center Dot */}
      <div
        className={`fixed h-1.5 w-1.5 -ml-[3px] -mt-[3px] rounded-full bg-gold-300 shadow-[0_0_8px_#D4AF37] will-change-transform ${
          isHovered ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
        }`}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`,
        }}
      />
    </div>
  );
};
