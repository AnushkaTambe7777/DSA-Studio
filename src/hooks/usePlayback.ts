import { useCallback, useEffect, useState } from 'react';

export function usePlayback(total: number, speed: number) {
  const [rawIndex, setRawIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const lastIndex = Math.max(0, total - 1);
  const index = Math.min(rawIndex, lastIndex);

  useEffect(() => {
    if (!playing) return;
    if (index >= lastIndex) {
      setPlaying(false);
      return;
    }
    const delay = Math.max(110, 940 - speed * 170);
    const timer = window.setTimeout(() => {
      setRawIndex((value) => Math.min(value + 1, lastIndex));
    }, delay);
    return () => window.clearTimeout(timer);
  }, [playing, index, lastIndex, speed]);

  const next = useCallback(() => {
    setPlaying(false);
    setRawIndex((value) => Math.min(value + 1, lastIndex));
  }, [lastIndex]);

  const previous = useCallback(() => {
    setPlaying(false);
    setRawIndex((value) => Math.max(value - 1, 0));
  }, []);

  const reset = useCallback(() => {
    setPlaying(false);
    setRawIndex(0);
  }, []);

  const pause = useCallback(() => setPlaying(false), []);

  const toggle = useCallback(() => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (index >= lastIndex) setRawIndex(0);
    setPlaying(true);
  }, [playing, index, lastIndex]);

  const goTo = useCallback(
    (target: number) => {
      setPlaying(false);
      setRawIndex(Math.max(0, Math.min(target, lastIndex)));
    },
    [lastIndex],
  );

  return {
    index,
    total,
    playing,
    atStart: index === 0,
    atEnd: index === lastIndex,
    next,
    previous,
    reset,
    pause,
    toggle,
    goTo,
  };
}
