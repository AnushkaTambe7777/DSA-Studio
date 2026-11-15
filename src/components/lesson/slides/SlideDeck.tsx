import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useLessonNav } from './LessonNavContext';

export interface LessonSlide {
  id: string;
  label: string;
  kicker?: string;
  content: React.ReactNode;
}

interface SlideDeckProps {
  slides: LessonSlide[];
  ariaLabel?: string;
  previousLesson?: { label: string; onClick: () => void };
  nextLesson?: { label: string; onClick: () => void };
}

const SlideDeck: React.FC<SlideDeckProps> = ({ slides, ariaLabel = 'Lesson slides', previousLesson, nextLesson }) => {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  const reduceMotion = useReducedMotion();
  const nav = useLessonNav();
  const previousTarget = previousLesson ?? nav.previousLesson;
  const nextTarget = nextLesson ?? nav.nextLesson;
  const lastIndex = slides.length - 1;
  const slide = slides[index];

  const goTo = useCallback(
    (target: number) => {
      const bounded = Math.max(0, Math.min(target, lastIndex));
      setDirection(bounded >= index ? 1 : -1);
      setIndex(bounded);
    },
    [index, lastIndex],
  );

  const next = useCallback(() => goTo(index + 1), [goTo, index]);
  const previous = useCallback(() => goTo(index - 1), [goTo, index]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      if (target?.closest('input, textarea, select, [contenteditable="true"]')) return;
      if (event.metaKey || event.ctrlKey || event.altKey) return;

      if (event.key === 'ArrowRight' || event.key === 'PageDown') {
        event.preventDefault();
        if (index < lastIndex) next();
      }
      if (event.key === 'ArrowLeft' || event.key === 'PageUp') {
        event.preventDefault();
        if (index > 0) previous();
      }
      if (event.key === 'Home') {
        event.preventDefault();
        goTo(0);
      }
      if (event.key === 'End') {
        event.preventDefault();
        goTo(lastIndex);
      }
    };

    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goTo, index, lastIndex, next, previous]);

  if (!slide) return null;

  const slideTransition = reduceMotion
    ? { duration: 0 }
    : { duration: 0.18, ease: 'easeOut' as const };

  return (
    <section
      className="slide-shell flex h-[72vh] min-h-[540px] max-h-[820px] flex-col overflow-hidden rounded-3xl border border-white/10 bg-dark-950/55"
      aria-roledescription="carousel"
      aria-label={ariaLabel}
      onTouchStart={(event) => {
        const touch = event.touches[0];
        touchStart.current = { x: touch.clientX, y: touch.clientY };
      }}
      onTouchEnd={(event) => {
        if (!touchStart.current) return;
        const touch = event.changedTouches[0];
        const deltaX = touch.clientX - touchStart.current.x;
        const deltaY = touch.clientY - touchStart.current.y;
        touchStart.current = null;
        if (Math.abs(deltaX) < 56 || Math.abs(deltaY) > Math.abs(deltaX)) return;
        if (deltaX < 0 && index < lastIndex) next();
        if (deltaX > 0 && index > 0) previous();
      }}
    >
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/8 px-4 py-2.5 lg:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <span className="h-1.5 w-1.5 rounded-full bg-neon-blue" />
          <p className="truncate text-[11px] font-semibold uppercase tracking-[0.22em] text-slate-400">
            {slide.kicker ? `${slide.kicker} · ` : ''}
            {slide.label}
          </p>
        </div>
        <p className="shrink-0 text-[10px] uppercase tracking-[0.2em] text-slate-500">
          Slide <span className="text-slate-200">{index + 1}</span> / {slides.length}
        </p>
      </div>

      <div className="h-1 shrink-0 bg-white/5">
        <motion.div
          className="h-full bg-gradient-to-r from-neon-blue via-neon-green to-neon-orange"
          animate={{ width: `${((index + 1) / slides.length) * 100}%` }}
          transition={{ duration: 0.25 }}
        />
      </div>

      <div className="relative min-h-0 flex-1">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={slide.id}
            custom={direction}
            initial={{ opacity: 0, x: direction * 32 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: direction * -32 }}
            transition={slideTransition}
            className="slide-scroll absolute inset-0 overflow-y-auto overflow-x-hidden px-4 py-4 lg:px-5 lg:py-5"
            aria-live="polite"
          >
            {slide.content}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="border-t border-white/8 px-3 py-2 lg:px-4">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => {
              if (index > 0) previous();
              else previousTarget?.onClick();
            }}
            disabled={index === 0 && !previousTarget}
            className="control-button flex min-w-0 items-center gap-1 rounded-xl px-2.5 py-2 text-xs text-slate-200 sm:px-3"
            aria-label={index > 0 ? 'Previous slide' : 'Previous lesson'}
          >
            <ChevronLeft size={16} className="shrink-0" />
            <span className="hidden truncate sm:inline">{index > 0 ? 'Previous' : previousTarget?.label ?? 'Previous'}</span>
          </button>

          <div className="flex min-w-0 flex-1 items-center justify-center gap-1 overflow-x-auto px-1">
            {slides.map((item, slideIndex) => (
              <button
                key={item.id}
                type="button"
                onClick={() => goTo(slideIndex)}
                className={`h-2 shrink-0 rounded-full transition-all ${
                  slideIndex === index ? 'w-6 bg-neon-blue' : 'w-2 bg-white/15 hover:bg-white/30'
                }`}
                aria-label={`Go to slide ${slideIndex + 1}: ${item.label}`}
                aria-current={slideIndex === index ? 'step' : undefined}
                title={item.label}
              />
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              if (index < lastIndex) next();
              else nextTarget?.onClick();
            }}
            disabled={index === lastIndex && !nextTarget}
            className="control-button flex min-w-0 items-center gap-1 rounded-xl px-2.5 py-2 text-xs text-slate-200 sm:px-3"
            aria-label={index < lastIndex ? 'Next slide' : 'Next lesson'}
          >
            <span className="hidden truncate sm:inline">
              {index < lastIndex ? 'Next' : nextTarget?.label ?? 'Last slide'}
            </span>
            <ChevronRight size={16} className="shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
};

export default SlideDeck;
