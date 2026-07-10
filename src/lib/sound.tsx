import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";

/*
  Sound is OFF by default and never autoplays (CLAUDE.md §ACCESSIBILITY).
  Tones are synthesized with the Web Audio API so there is no audio asset to
  ship. The AudioContext is created lazily on the first user gesture (the toggle),
  which is exactly what browsers require. Preference persists across visits, but a
  returning "on" preference still only produces sound in response to interaction.
*/

type Cue = "tick" | "confirm" | "horn";
const STORAGE_KEY = "gt-sound";

interface SoundApi {
  enabled: boolean;
  toggle: () => void;
  play: (cue: Cue) => void;
}

const SoundContext = createContext<SoundApi | null>(null);

export function SoundProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(false);
  const ctxRef = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (localStorage.getItem(STORAGE_KEY) === "on") setEnabled(true);
  }, []);

  const beep = useCallback((freq: number) => {
    if (!ctxRef.current) ctxRef.current = new AudioContext();
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") void ctx.resume();

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = "sine";
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(0, now);
    gain.gain.linearRampToValueAtTime(0.05, now + 0.005);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.14);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.16);
  }, []);

  // A two-blast truck horn for the "farm mode" easter egg (CLAUDE.md §WOW #2),
  // synthesized from detuned sawtooths through a lowpass so it reads as brass.
  const horn = useCallback(() => {
    if (!ctxRef.current) ctxRef.current = new AudioContext();
    const ctx = ctxRef.current;
    if (ctx.state === "suspended") void ctx.resume();

    const now = ctx.currentTime;
    const master = ctx.createGain();
    master.gain.value = 0.0001;
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.value = 1800;
    master.connect(filter);
    filter.connect(ctx.destination);

    const oscs = [311, 415.3].map((f) => {
      const o = ctx.createOscillator();
      o.type = "sawtooth";
      o.frequency.value = f;
      o.connect(master);
      return o;
    });

    const g = master.gain;
    const blast = (t0: number, dur: number) => {
      g.setValueAtTime(0.0001, t0);
      g.exponentialRampToValueAtTime(0.08, t0 + 0.03);
      g.setValueAtTime(0.08, t0 + dur - 0.06);
      g.exponentialRampToValueAtTime(0.0001, t0 + dur);
    };
    blast(now, 0.18);
    blast(now + 0.26, 0.34);
    oscs.forEach((o) => {
      o.start(now);
      o.stop(now + 0.64);
    });
  }, []);

  const play = useCallback(
    (cue: Cue) => {
      if (!enabled) return;
      if (cue === "horn") {
        horn();
        return;
      }
      beep(cue === "confirm" ? 660 : 392);
    },
    [enabled, beep, horn],
  );

  const toggle = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      localStorage.setItem(STORAGE_KEY, next ? "on" : "off");
      // Confirm tone plays inside the click gesture, so it is allowed to sound.
      if (next) beep(660);
      return next;
    });
  }, [beep]);

  return (
    <SoundContext.Provider value={{ enabled, toggle, play }}>
      {children}
    </SoundContext.Provider>
  );
}

export function useSound(): SoundApi {
  const ctx = useContext(SoundContext);
  if (!ctx) throw new Error("useSound must be used within SoundProvider");
  return ctx;
}
