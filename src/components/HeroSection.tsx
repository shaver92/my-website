import { HeroParticleCanvas } from './HeroParticleCanvas'
import { ThemeToggle } from './ThemeToggle'

export type HeroSectionProps = {
  name: string
  title: string
  tagline: string
}

export function HeroSection({ name, title, tagline }: HeroSectionProps) {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-dvh w-full flex-col items-center justify-center overflow-hidden px-6 text-center"
    >
      <div
        className="absolute inset-0 z-0 bg-gradient-to-br from-slate-100 via-violet-100 to-cyan-100 dark:from-slate-950 dark:via-violet-950 dark:to-slate-900"
        aria-hidden
      />
      <HeroParticleCanvas className="absolute inset-0 z-[1] h-full w-full pointer-events-none" />
      <div className="absolute right-4 top-4 z-20">
        <ThemeToggle />
      </div>
      <div className="relative z-10 flex max-w-xl flex-col items-center">
        <h1
          id="hero-heading"
          className="text-balance text-3xl font-semibold tracking-tight text-neutral-900 sm:text-4xl dark:text-neutral-50"
        >
          {name}
        </h1>
        <p className="mt-3 text-lg text-neutral-700 dark:text-neutral-200">
          {title}
        </p>
        <p className="mt-4 text-pretty text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
          {tagline}
        </p>
        <a
          href="#projects"
          className="mt-6 rounded-lg border border-violet-500/40 bg-violet-500/10 px-4 py-2 text-sm font-medium text-violet-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:border-violet-400/40 dark:bg-violet-400/10 dark:text-violet-200"
        >
          查看项目
        </a>
      </div>
    </section>
  )
}
