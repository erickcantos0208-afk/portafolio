const LAYERS = [
  {
    label: 'Frontend',
    items: ['React', 'Tailwind CSS', 'JavaScript / TypeScript'],
  },
  {
    label: 'Backend',
    items: ['Node.js', 'Express', 'REST APIs'],
  },
  {
    label: 'Datos',
    items: ['PostgreSQL', 'MySQL', 'Modelado de datos'],
  },
  {
    label: 'Herramientas',
    items: ['Git / GitHub', 'Vite', 'Despliegue (Vercel, Render)'],
  },
]

export default function Stack() {
  return (
    <section id="stack" className="max-w-3xl mx-auto px-6 py-24 scroll-mt-20">
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono-brand text-[var(--teal)] text-sm">02</span>
        <h2 className="font-mono-brand text-2xl md:text-3xl font-bold text-[var(--bone)]">
          Stack
        </h2>
        <div className="flex-1 h-px bg-white/10" />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {LAYERS.map((layer, i) => (
          <div
            key={layer.label}
            className="border border-white/10 rounded-lg p-5 bg-[var(--navy-light)] relative"
          >
            <div className="flex items-center gap-2 mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--amber)]" />
              <span className="font-mono-brand text-xs uppercase tracking-wider text-[var(--amber)]">
                {layer.label}
              </span>
            </div>
            <ul className="space-y-1.5">
              {layer.items.map((item) => (
                <li key={item} className="text-[var(--bone-dim)] text-sm">
                  {item}
                </li>
              ))}
            </ul>
            {i < LAYERS.length - 1 && (
              <span className="hidden sm:block absolute -bottom-4 left-1/2 -translate-x-1/2 text-[var(--teal)]/40 font-mono-brand text-xs">
                │
              </span>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}
