export default function About() {
  return (
    <section id="sobre-mi" className="max-w-3xl mx-auto px-6 py-24 scroll-mt-20">
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono-brand text-[var(--teal)] text-sm">01</span>
        <h2 className="font-mono-brand text-2xl md:text-3xl font-bold text-[var(--bone)]">
          Sobre mí
        </h2>
        <div className="flex-1 h-px bg-white/10" />
      </div>

      <p className="text-lg leading-relaxed text-[var(--bone-dim)] mb-4">
        Soy <span className="text-[var(--bone)] font-medium">Erick Isaac Cantos Chevez</span>,
        próximo a graduarme como Ingeniero en Software en la{' '}
        <span className="text-[var(--amber)]">Universidad Estatal de Milagro</span>. Me interesa
        el desarrollo full stack: entender un problema real, diseñar la solución de punta a
        punta —interfaz, lógica de negocio y base de datos— y llevarla a producción.
      </p>

      <p className="text-lg leading-relaxed text-[var(--bone-dim)]">
        Estoy construyendo este portafolio con proyectos que resuelven problemas concretos del
        mercado ecuatoriano: gestión para pequeños negocios, procesos financieros y logística.
        Busco mi primera oportunidad profesional en Guayaquil, Quito, Milagro o de forma remota.
      </p>
    </section>
  )
}
