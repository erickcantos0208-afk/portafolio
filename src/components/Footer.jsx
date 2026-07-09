export default function Footer() {
  return (
    <footer className="border-t border-white/10 py-8 px-6">
      <p className="max-w-3xl mx-auto font-mono-brand text-xs text-[var(--bone-dim)] text-center">
        Erick Isaac Cantos Chevez · Ingeniero en Software · {new Date().getFullYear()}
      </p>
    </footer>
  )
}
