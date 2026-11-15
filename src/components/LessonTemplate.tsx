import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface Slide {
  title: string;
  content: React.ReactNode;
}

interface LessonTemplateProps {
  topic: string;
  slides: Slide[];
}

export const LessonTemplate: React.FC<LessonTemplateProps> = ({ topic, slides }) => {
  const [currentSlide, setCurrentSlide] = useState(0);

  return (
    <div className="space-y-6">
      <section className="panel rounded-[28px] p-6 lg:p-8">
        <p className="text-sm font-semibold uppercase tracking-[0.32em] text-neon-blue">{topic}</p>
        <h2 className="mt-3 text-4xl font-semibold text-white">{slides[currentSlide].title}</h2>
      </section>

      <div className="panel rounded-3xl p-6 lg:p-8 min-h-[400px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.2 }}
          >
            {slides[currentSlide].content}
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="flex justify-between items-center">
        <p className="text-sm text-slate-400">Slide {currentSlide + 1} of {slides.length}</p>
        <div className="flex gap-4">
          <button 
            onClick={() => setCurrentSlide(Math.max(0, currentSlide - 1))}
            disabled={currentSlide === 0}
            className="control-button rounded-2xl px-6 py-3 text-sm text-white disabled:opacity-50"
          >
            Previous
          </button>
          <button 
            onClick={() => setCurrentSlide(Math.min(slides.length - 1, currentSlide + 1))}
            disabled={currentSlide === slides.length - 1}
            className="control-button rounded-2xl px-6 py-3 text-sm text-white disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
};
