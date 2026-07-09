const CONTACTS = [
  { label: 'Email', value: 'erickcantoschevez@hotmail.com', href: 'mailto:erickcantoschevez@hotmail.com' },
  { label: 'GitHub', value: 'github.com/erick-cantos', href: 'https://github.com/' },
]

export default function Contact() {
  return (
    <section id="contacto" className="max-w-3xl mx-auto px-6 py-24 scroll-mt-20">
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono-brand text-[var(--teal)] text-sm">04</span>
        <h2 className="font-mono-brand text-2xl md:text-3xl font-bold text-[var(--bone)]">
          Contacto
        </h2>
        <div className="flex-1 h-px bg-white/10" />
      </div>

      <p className="text-[var(--bone-dim)] text-lg mb-8">
        Estoy buscando mi primera oportunidad como ingeniero de software. Si tienes una vacante o
        quieres conversar, escríbeme.
      </p>

      <div className="flex flex-col sm:flex-row gap-4">
        {CONTACTS.map((c) => (
          <a
            key={c.label}
            href={c.href}
            className="flex-1 border border-white/10 rounded-lg p-5 bg-[var(--navy-light)] hover:border-[var(--teal)]/40 transition"
          >
            <span className="font-mono-brand text-xs uppercase tracking-wider text-[var(--teal)] block mb-1">
              {c.label}
            </span>
            <span className="text-[var(--bone)]">{c.value}</span>
          </a>
        ))}
      </div>
    </section>
  )
}
