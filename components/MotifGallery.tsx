import { motifs } from '@/lib/patterns';

export function MotifGallery() {
  return (
    <section className="mt-16 grid gap-6 md:grid-cols-3">
      {motifs.map((motif) => (
        <article
          key={motif.id}
          className="frosted relative flex h-full flex-col justify-between overflow-hidden rounded-3xl p-6 transition hover:-translate-y-1 hover:border-secondary/50"
        >
          <div className="absolute right-6 top-6 h-24 w-24 rounded-full border border-white/10 bg-gradient-to-br from-secondary/30 via-transparent to-primary/40" />
          <div className="relative z-10">
            <span className="text-xs uppercase tracking-[0.35em] text-secondary/60">{motif.id}</span>
            <h3 className="mt-3 text-2xl font-semibold text-white">{motif.title}</h3>
            <p className="mt-4 text-sm leading-6 text-white/75">{motif.description}</p>
          </div>
          <dl className="relative z-10 mt-8 grid gap-3 text-xs text-white/70">
            {motif.metrics.map((metric) => (
              <div key={metric.label} className="flex justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3">
                <dt className="tracking-[0.24em] uppercase">{metric.label}</dt>
                <dd className="font-mono text-sm text-secondary">{metric.value}</dd>
              </div>
            ))}
          </dl>
        </article>
      ))}
    </section>
  );
}
