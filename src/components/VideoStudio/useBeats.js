import { useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const BEAT = 2600;

// Avance de una pieza de muestra: tres tomas, pausa fuera de pantalla y con movimiento reducido.
export function useBeats({ count = 3, active = true, onEnd } = {}) {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const [wants, setWants] = useState(null); // null: la persona no ha tocado el botón
  const [seen, setSeen] = useState(false);
  const [beat, setBeat] = useState(0);
  const end = useRef(onEnd);
  useEffect(() => { end.current = onEnd; });

  useEffect(() => {
    const io = new IntersectionObserver(([e]) => setSeen(e.isIntersecting), { threshold: 0.25 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const on = wants ?? !reduce;
  const playing = on && seen && active;

  useEffect(() => {
    if (!playing) return undefined;
    const id = setTimeout(() => {
      if (beat + 1 < count) { setBeat(beat + 1); return; }
      setBeat(0);
      end.current?.();
    }, BEAT);
    return () => clearTimeout(id);
  }, [playing, beat, count]);

  return {
    ref, on, playing,
    beat: reduce && wants === null ? count - 1 : beat,
    toggle: () => { if (!on) setBeat(0); setWants(!on); },
    setOn: setWants,
    restart: () => setBeat(0),
  };
}
