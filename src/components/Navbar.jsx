const LINKS = [
  { href: '#sobre-mi', label: 'sobre-mi' },
  { href: '#stack', label: 'stack' },
  { href: '#proyectos', label: 'proyectos' },
  { href: '#contacto', label: 'contacto' },
]

export default function Navbar() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-white/10 bg-[var(--navy)]/85 backdrop-blur-md">
      <nav className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">
        <a href="#inicio" className="font-mono-brand text-sm text-[var(--bone)]">
          <span className="text-[var(--teal)]">~/</span>erick-cantos
        </a>
        <ul className="hidden sm:flex items-center gap-6 font-mono-brand text-xs">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-[var(--bone-dim)] hover:text-[var(--amber)] transition"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}
