'use client';

import { useMemo, useState } from 'react';

type Mode = 'pulse' | 'drift' | 'sync';

const modeDetails: Record<Mode, { description: string; frequency: number }> = {
  pulse: {
    description: 'Bold, staccato bursts inspired by the sharp lettering of xcxc.',
    frequency: 0.4
  },
  drift: {
    description: 'Dreamlike undulations that smear the glyph into echoes.',
    frequency: 0.18
  },
  sync: {
    description: 'Balanced rhythm that syncs motion and color in perfect loops.',
    frequency: 0.28
  }
};

export function WaveformControl() {
  const [mode, setMode] = useState<Mode>('drift');
  const [deform, setDeform] = useState<number>(0.45);

  const waveformPath = useMemo(() => {
    const segments = 48;
    const amplitude = 42 + deform * 38;
    const freq = modeDetails[mode].frequency + deform * 0.12;
    let path = `M 0 64`;
    for (let index = 0; index <= segments; index += 1) {
      const progress = index / segments;
      const x = progress * 320;
      const y = 64 + Math.sin(progress * Math.PI * 2 * (1 + freq)) * amplitude;
      path += ` L ${x.toFixed(2)} ${y.toFixed(2)}`;
    }
    return path;
  }, [mode, deform]);

  return (
    <section className="frosted relative overflow-hidden rounded-3xl p-8 shadow-2xl">
      <div className="absolute -right-6 -top-8 h-40 w-40 rounded-full border border-white/10 orbital-gradient opacity-60" />
      <header className="mb-6 flex flex-wrap items-center gap-4">
        <h2 className="text-xl font-medium uppercase tracking-widest text-secondary">Waveform Studio</h2>
        <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/70">XCXC Resonance</span>
      </header>

      <div className="grid gap-6 lg:grid-cols-[1fr,320px]">
        <div>
          <p className="text-sm leading-6 text-white/80">
            {modeDetails[mode].description}
          </p>
          <div className="mt-6 flex gap-3">
            {(Object.keys(modeDetails) as Mode[]).map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => setMode(option)}
                className={`rounded-full border px-4 py-2 text-xs uppercase tracking-[0.25em] transition ${
                  mode === option
                    ? 'border-secondary/70 bg-secondary/20 text-secondary'
                    : 'border-white/10 bg-white/5 text-white/70 hover:border-secondary/40 hover:text-secondary'
                }`}
              >
                {option}
              </button>
            ))}
          </div>

          <label className="mt-6 flex flex-col gap-2 text-xs uppercase tracking-[0.3em] text-white/60">
            Deformation
            <input
              type="range"
              min="0"
              max="1"
              step="0.01"
              value={deform}
              onChange={(event) => setDeform(parseFloat(event.target.value))}
              className="accent-secondary"
            />
          </label>
        </div>

        <div className="relative flex items-center justify-center">
          <svg
            viewBox="0 0 320 128"
            className="h-48 w-full rounded-2xl border border-white/10 bg-gradient-to-br from-white/5 via-white/0 to-secondary/10 p-4 shadow-inner"
          >
            <defs>
              <linearGradient id="xcxcGradient" x1="0%" x2="100%" y1="0%" y2="0%">
                <stop offset="0%" stopColor="#ff7edb" />
                <stop offset="50%" stopColor="#5825ff" />
                <stop offset="100%" stopColor="#52ffe0" />
              </linearGradient>
            </defs>
            <path
              d={waveformPath}
              stroke="url(#xcxcGradient)"
              strokeWidth="3"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </div>
    </section>
  );
}
