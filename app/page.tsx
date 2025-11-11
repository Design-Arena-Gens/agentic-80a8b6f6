import { ConstellationCanvas } from '@/components/ConstellationCanvas';
import { MotifGallery } from '@/components/MotifGallery';
import { WaveformControl } from '@/components/WaveformControl';

const manifesto = [
  {
    heading: 'Glyph as Signal',
    body: 'XCXC is a minimalist cipher. Each stroke becomes a pulse that can be remixed without losing identity.'
  },
  {
    heading: 'Loops over Lines',
    body: 'Rather than reading left-to-right, the motif loops, folds, and inverts—inviting circular storytelling.'
  },
  {
    heading: 'Noise into Pattern',
    body: 'Granular glitches are shaped into neon geometry, balancing chaos with crystalline precision.'
  }
];

const timeline = [
  {
    title: 'Concept Echo',
    caption: 'Catalyzing visions of modular typography and synesthetic branding. XCXC becomes a sonic logo designer.'
  },
  {
    title: 'Prototype DNA',
    caption: 'Explorations in procedural visuals reveal thousands of micro-variations orbiting the core motif.'
  },
  {
    title: 'Luminous Launch',
    caption: 'Interactive release invites guests to remix xcxc waveforms in real time with audio-reactive lighting.'
  }
];

export default function Home() {
  return (
    <main className="relative flex min-h-screen flex-col overflow-hidden">
      <div className="grid-overlay absolute inset-0">
        <ConstellationCanvas />
      </div>

      <section className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col gap-16 px-6 py-20 lg:px-12">
        <header className="relative rounded-3xl border border-white/10 bg-black/40 px-10 py-16 shadow-2xl">
          <div className="absolute -left-6 top-10 h-24 w-24 rounded-full border border-white/10 bg-gradient-to-br from-primary/50 via-transparent to-secondary/40 blur-xl" />
          <div className="absolute right-12 top-8 text-xs uppercase tracking-[0.4em] text-white/40">Spectral Issue · 2024</div>
          <div className="relative z-10 flex flex-col gap-8">
            <span className="w-max rounded-full border border-secondary/40 bg-secondary/20 px-4 py-1 text-xs uppercase tracking-[0.35em] text-secondary">
              XCXC
            </span>
            <h1 className="max-w-3xl text-5xl font-semibold leading-tight text-white lg:text-6xl">
              A Micro-verse of Looped Glyphs, Neon Grids, and Procedural Echoes
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-white/75">
              Dive into an audiovisual atlas inspired by the repeating motif “xcxc”. Explore looping systems, modular
              design, and interactive waveforms that translate typography into living energy.
            </p>
            <div className="flex flex-wrap gap-4 text-xs uppercase tracking-[0.3em] text-white/60">
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Procedural Design</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Generative Audio</span>
              <span className="rounded-full border border-white/10 bg-white/5 px-4 py-2">Holographic Systems</span>
            </div>
          </div>
        </header>

        <WaveformControl />

        <section className="grid gap-6 md:grid-cols-3">
          {manifesto.map((item) => (
            <article key={item.heading} className="frosted min-h-full rounded-3xl p-6">
              <h2 className="text-lg font-semibold text-white">{item.heading}</h2>
              <p className="mt-3 text-sm leading-6 text-white/75">{item.body}</p>
            </article>
          ))}
        </section>

        <MotifGallery />

        <section className="frosted rounded-3xl p-8">
          <div className="flex flex-col gap-6">
            <header className="flex flex-wrap items-center justify-between gap-4">
              <h2 className="text-xl font-medium uppercase tracking-[0.35em] text-secondary/80">Orbit Log</h2>
              <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.3em] text-white/60">
                03 phases
              </span>
            </header>
            <ol className="grid gap-6 md:grid-cols-3">
              {timeline.map((item) => (
                <li key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                  <h3 className="font-mono text-sm uppercase tracking-[0.3em] text-secondary">{item.title}</h3>
                  <p className="mt-4 text-sm leading-6 text-white/75">{item.caption}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <footer className="mb-10 mt-4 flex flex-col items-start gap-4 border-t border-white/10 pt-8 text-xs uppercase tracking-[0.35em] text-white/50 md:flex-row md:items-center md:justify-between">
          <p>XCXC Studio · spectral edition</p>
          <p>Built for luminous remixers &amp; typography futurists</p>
        </footer>
      </section>
    </main>
  );
}
