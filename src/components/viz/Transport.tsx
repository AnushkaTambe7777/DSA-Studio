import React from 'react';

interface TransportProps {
  index: number;
  total: number;
  playing: boolean;
  speed: number;
  onTogglePlay: () => void;
  onNext: () => void;
  onPrevious: () => void;
  onReset: () => void;
  onSpeedChange: (speed: number) => void;
}

const Transport: React.FC<TransportProps> = ({
  index,
  total,
  playing,
  speed,
  onTogglePlay,
  onNext,
  onPrevious,
  onReset,
  onSpeedChange,
}) => {
  const progress = total > 1 ? (index / (total - 1)) * 100 : 100;

  return (
    <div className="space-y-3">
      <div className="h-1.5 overflow-hidden rounded-full bg-white/8">
        <div
          className="h-full rounded-full bg-gradient-to-r from-neon-blue via-neon-green to-neon-orange transition-all duration-200"
          style={{ width: `${progress}%` }}
        />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onReset}
            disabled={index === 0 && !playing}
            className="control-button rounded-xl px-3 py-2 text-sm text-slate-200"
            aria-label="Reset visualization"
            title="Reset"
          >
            ↺
          </button>
          <button
            type="button"
            onClick={onPrevious}
            disabled={index === 0}
            className="control-button rounded-xl px-3 py-2 text-sm text-slate-200"
            aria-label="Previous step"
            title="Previous step"
          >
            ⏮
          </button>
          <button
            type="button"
            onClick={onTogglePlay}
            disabled={total <= 1}
            className={`control-button rounded-xl px-5 py-2 text-sm font-semibold ${
              playing ? 'border-neon-green/40 text-neon-green' : 'text-white'
            }`}
            aria-label={playing ? 'Pause visualization' : 'Play visualization'}
          >
            {playing ? '⏸ Pause' : '▶ Play'}
          </button>
          <button
            type="button"
            onClick={onNext}
            disabled={index >= total - 1}
            className="control-button rounded-xl px-3 py-2 text-sm text-slate-200"
            aria-label="Next step"
            title="Next step"
          >
            ⏭
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-4">
          <p className="text-xs uppercase tracking-[0.22em] text-slate-500">
            Step <span className="text-slate-200">{Math.min(index + 1, total)}</span> / {total}
          </p>
          <label className="flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-500">
            Speed
            <input
              type="range"
              min={1}
              max={5}
              step={1}
              value={speed}
              onChange={(event) => onSpeedChange(Number(event.target.value))}
              className="h-1.5 w-24 cursor-pointer appearance-none rounded-full bg-white/10 accent-neon-blue"
              aria-label="Animation speed"
            />
          </label>
        </div>
      </div>
    </div>
  );
};

export default Transport;
