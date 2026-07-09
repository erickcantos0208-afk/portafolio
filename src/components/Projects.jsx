const PROJECTS = [
  {
    name: 'Sistema de Facturación e Inventario',
    description:
      'Gestión de productos, control de stock, generación de facturas y reportes de ventas para pequeños negocios.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    status: 'en construcción',
  },
  {
    name: 'Billetera Digital',
    description:
      'Transferencias entre usuarios, historial de transacciones y validaciones de saldo. Demo de un flujo fintech.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
    status: 'próximamente',
  },
  {
    name: 'Seguimiento de Pedidos en Tiempo Real',
    description:
      'Tracking de pedidos con actualización en vivo, roles de repartidor/cliente y mapa de ubicación.',
    stack: ['React', 'Node.js', 'WebSockets'],
    status: 'próximamente',
  },
]

function StatusBadge({ status }) {
  const isActive = status === 'en construcción'
  return (
    <span
      className={`font-mono-brand text-[10px] uppercase tracking-wider px-2 py-1 rounded border ${
        isActive
          ? 'text-[var(--teal)] border-[var(--teal)]/40 bg-[var(--teal)]/10'
          : 'text-[var(--bone-dim)] border-white/15'
      }`}
    >
      {status}
    </span>
  )
}

export default function Projects() {
  return (
    <section id="proyectos" className="max-w-3xl mx-auto px-6 py-24 scroll-mt-20">
      <div className="flex items-center gap-3 mb-8">
        <span className="font-mono-brand text-[var(--teal)] text-sm">03</span>
        <h2 className="font-mono-brand text-2xl md:text-3xl font-bold text-[var(--bone)]">
          Proyectos
        </h2>
        <div className="flex-1 h-px bg-white/10" />
      </div>

      <div className="space-y-5">
        {PROJECTS.map((project) => (
          <div
            key={project.name}
            className="border border-white/10 rounded-lg p-6 bg-[var(--navy-light)] hover:border-[var(--amber)]/40 transition"
          >
            <div className="flex items-start justify-between gap-4 mb-2">
              <h3 className="text-[var(--bone)] font-semibold text-lg">{project.name}</h3>
              <StatusBadge status={project.status} />
            </div>
            <p className="text-[var(--bone-dim)] text-sm leading-relaxed mb-4">
              {project.description}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono-brand text-[10px] text-[var(--amber)] bg-[var(--amber)]/10 px-2 py-1 rounded"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
