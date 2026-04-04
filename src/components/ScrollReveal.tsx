import React, { useEffect, useRef, useState } from 'react';

interface ScrollRevealProps {
  children: React.ReactNode;
  animation?: 'fade-up' | 'fade-in' | 'slide-in-left';
  delay?: number;
}

const ScrollReveal: React.FC<ScrollRevealProps> = ({ children, animation = 'fade-up', delay = 0 }) => {
  const [isVisible, setIsVisible] = useState(false);
  const domRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

    const currentRef = domRef.current;
    if (currentRef) observer.observe(currentRef);

    return () => {
      if (currentRef) observer.unobserve(currentRef);
    };
  }, []);

  const getBaseStyles = () => {
    switch (animation) {
      case 'fade-up':
        return 'opacity-0 translate-y-12 transition-all duration-1000 ease-out';
      case 'fade-in':
        return 'opacity-0 transition-opacity duration-1000 ease-out';
      case 'slide-in-left':
        return 'opacity-0 -translate-x-12 transition-all duration-1000 ease-out';
      default:
        return 'opacity-0 translate-y-12 transition-all duration-1000 ease-out';
    }
  };

  const getVisibleStyles = () => {
    switch (animation) {
      case 'fade-up':
        return 'opacity-100 translate-y-0';
      case 'fade-in':
        return 'opacity-100';
      case 'slide-in-left':
        return 'opacity-100 translate-x-0';
      default:
        return 'opacity-100 translate-y-0';
    }
  };

  return (
    <div
      ref={domRef}
      className={`will-change-[opacity,transform] ${getBaseStyles()} ${isVisible ? getVisibleStyles() : ''}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  );
};

export default ScrollReveal;
