import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ArrayVisualization: React.FC = () => {
  const [array] = useState([5, 12, 8, 3, 7]);
  const [currentIndex, setCurrentIndex] = useState(0);

  const nextStep = () => {
    if (currentIndex < array.length - 1) {
      setCurrentIndex(currentIndex + 1);
    }
  };

  const prevStep = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <section className="panel rounded-3xl p-6 lg:p-8">
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.32em] text-neon-green">Visualization</p>
          <h3 className="mt-2 text-2xl font-semibold text-white">Index traversal demo</h3>
          <p className="subtle-text mt-2 max-w-2xl text-sm leading-6">
            Step through each element to see how arrays expose direct positions while maintaining a clean, linear structure.
          </p>
        </div>

        <div className="panel-muted glow-orange rounded-2xl px-4 py-3">
          <p className="text-xs uppercase tracking-[0.25em] text-slate-glow">Current Step</p>
          <p className="mt-2 text-sm text-white">Index {currentIndex} selected</p>
        </div>
      </div>

      <div className="mt-8 overflow-x-auto pb-2">
        <div className="flex min-w-max gap-4">
          <AnimatePresence>
            {array.map((value, index) => {
              const active = index === currentIndex;

              return (
                <div className="relative" key={index}>
                  <motion.div
                    className={`rounded-2xl border px-4 py-4 w-24 text-center ${
                      active
                        ? 'border-neon-blue/50 bg-neon-blue/12 shadow-[0_0_28px_rgba(56,189,248,0.18)]'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                    initial={{ opacity: 0, scale: 0.92, y: 8 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ duration: 0.2, delay: index * 0.04 }}
                  >
                    <p className="text-[10px] uppercase tracking-widest text-slate-500">0x{1000 + index * 4}</p>
                    <p className="text-[10px] uppercase tracking-widest text-slate-400 mt-1">Idx: {index}</p>
                    <p className={`mt-3 text-2xl font-mono font-semibold ${active ? 'text-neon-blue' : 'text-white'}`}>{value}</p>
                  </motion.div>
                  
                  {active && (
                    <motion.div
                      layoutId="activePointer"
                      className="absolute -bottom-3 left-1/2 -translate-x-1/2 text-neon-blue"
                    >
                      ▲
                    </motion.div>
                  )}
                </div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center">
        <div className="panel-muted rounded-2xl p-4">
          <p className="text-sm text-white">Selected value: <span className="text-neon-green">{array[currentIndex]}</span></p>
          <p className="subtle-text mt-2 text-sm">Use the controls to move backward or forward through the contiguous slots.</p>
        </div>

        <div className="flex gap-3">
          <button onClick={prevStep} disabled={currentIndex === 0} className="control-button rounded-2xl px-4 py-2.5 text-sm text-white">
            Previous
          </button>
          <button
            onClick={nextStep}
            disabled={currentIndex === array.length - 1}
            className="control-button rounded-2xl px-4 py-2.5 text-sm text-white"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
};

export default ArrayVisualization;
