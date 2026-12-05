let ctx: AudioContext | null = null;
let enabled = true;

export function setSound(on: boolean) {
  enabled = on;
}

export function sfx(kind: "ui" | "play" | "hit" | "block" | "heal" | "win" | "lose") {
  if (!enabled || typeof window === "undefined") return;
  const AC = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AC) return;
  if (!ctx) ctx = new AC();
  if (ctx.state === "suspended") void ctx.resume();
  const now = ctx.currentTime;
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  const tones: Record<typeof kind, [number, number, OscillatorType]> = {
    ui: [520, 0.05, "triangle"],
    play: [340, 0.07, "square"],
    hit: [180, 0.09, "sawtooth"],
    block: [260, 0.06, "triangle"],
    heal: [640, 0.1, "sine"],
    win: [520, 0.16, "triangle"],
    lose: [110, 0.22, "sine"],
  };
  const [freq, dur, type] = tones[kind];
  o.type = type;
  o.frequency.setValueAtTime(freq, now);
  if (kind === "win") o.frequency.exponentialRampToValueAtTime(780, now + dur);
  if (kind === "lose") o.frequency.exponentialRampToValueAtTime(70, now + dur);
  g.gain.setValueAtTime(0.0001, now);
  g.gain.exponentialRampToValueAtTime(0.045, now + 0.01);
  g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
  o.connect(g);
  g.connect(ctx.destination);
  o.start(now);
  o.stop(now + dur + 0.02);
}
