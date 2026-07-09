import { useState, useEffect } from 'react'

const LINES = [
  { prompt: '$', text: 'whoami', delay: 300 },
  { prompt: '>', text: 'Erick Isaac Cantos Chevez', delay: 600, isOutput: true },
  { prompt: '$', text: 'cat perfil.txt', delay: 500 },
  {
    prompt: '>',
    text: 'Ingeniero en Software · Universidad Estatal de Milagro',
    delay: 600,
    isOutput: true,
  },
  { prompt: '$', text: 'stack --list', delay: 500 },
  {
    prompt: '>',
    text: 'React · Node.js · PostgreSQL · Full Stack',
    delay: 700,
    isOutput: true,
  },
]

function useTypedLines(lines) {
  const [visibleLines, setVisibleLines] = useState([])
  const [currentText, setCurrentText] = useState('')
  const [lineIndex, setLineIndex] = useState(0)

  useEffect(() => {
    if (lineIndex >= lines.length) return

    const line = lines[lineIndex]
    let charIndex = 0
    setCurrentText('')

    const typingSpeed = line.isOutput ? 18 : 55

    const typeInterval = setInterval(() => {
      charIndex += 1
      setCurrentText(line.text.slice(0, charIndex))

      if (charIndex >= line.text.length) {
        clearInterval(typeInterval)
        setTimeout(() => {
          setVisibleLines((prev) => [...prev, line])
          setLineIndex((prev) => prev + 1)
        }, line.delay)
      }
    }, typingSpeed)

    return () => clearInterval(typeInterval)
  }, [lineIndex, lines])

  return { visibleLines, currentText, isDone: lineIndex >= lines.length }
}

export default function Hero() {
  const { visibleLines, currentText, isDone } = useTypedLines(LINES)
  const activeLine = LINES[visibleLines.length]

  return (
    <section
      id="inicio"
      className="min-h-screen flex items-center justify-center px-6 pt-24 pb-16 relative overflow-hidden"
    >
      {/* Grid técnico de fondo */}
      <div
        className="absolute inset-0 opacity-[0.07] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(#4FD1C5 1px, transparent 1px), linear-gradient(90deg, #4FD1C5 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="max-w-3xl w-full relative z-10">
        <div className="flex items-center gap-2 mb-4">
          <span className="w-2 h-2 rounded-full bg-[var(--teal)] animate-pulse" />
          <span className="font-mono-brand text-xs tracking-widest text-[var(--teal)] uppercase">
            Disponible para nuevas oportunidades
          </span>
        </div>

        {/* Ventana de terminal */}
        <div className="rounded-lg border border-white/10 bg-[var(--navy-light)] shadow-2xl overflow-hidden">
          <div className="flex items-center gap-2 px-4 py-3 bg-[var(--navy-lighter)] border-b border-white/10">
            <span className="w-3 h-3 rounded-full bg-red-400/70" />
            <span className="w-3 h-3 rounded-full bg-amber-300/70" />
            <span className="w-3 h-3 rounded-full bg-green-400/70" />
            <span className="font-mono-brand text-xs text-[var(--bone-dim)] ml-2">
              erick@portafolio: ~
            </span>
          </div>

          <div className="p-6 md:p-8 font-mono-brand text-sm md:text-base min-h-[280px]">
            {visibleLines.map((line, i) => (
              <div
                key={i}
                className={`mb-2 ${
                  line.isOutput ? 'text-[var(--amber)] pl-4' : 'text-[var(--bone)]'
                }`}
              >
                <span className="text-[var(--teal)] mr-2">{line.prompt}</span>
                {line.text}
              </div>
            ))}

            {activeLine && (
              <div
                className={`mb-2 ${
                  activeLine.isOutput ? 'text-[var(--amber)] pl-4' : 'text-[var(--bone)]'
                }`}
              >
                <span className="text-[var(--teal)] mr-2">{activeLine.prompt}</span>
                {currentText}
                <span className="inline-block w-2 h-4 bg-[var(--teal)] ml-0.5 animate-pulse align-middle" />
              </div>
            )}

            {isDone && (
              <div className="text-[var(--bone)] mt-4">
                <span className="text-[var(--teal)] mr-2">$</span>
                <span className="inline-block w-2 h-4 bg-[var(--teal)] animate-pulse align-middle" />
              </div>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-4 mt-8">
          <a
            href="#proyectos"
            className="px-6 py-3 bg-[var(--amber)] text-[var(--navy)] font-semibold rounded-md hover:brightness-110 transition font-mono-brand text-sm"
          >
            Ver proyectos
          </a>
          <a
            href="#contacto"
            className="px-6 py-3 border border-white/20 text-[var(--bone)] rounded-md hover:bg-white/5 transition font-mono-brand text-sm"
          >
            Contactar
          </a>
        </div>
      </div>
    </section>
  )
}
