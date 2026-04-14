export type ProjectItem = {
  id: string
  name: string
  insight: string
  githubUrl: string
  screenshotUrl: string
  screenshotAlt: string
}

type ProjectCardProps = {
  project: ProjectItem
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="group h-full rounded-xl border border-neutral-200 bg-white p-4 shadow-sm transition duration-200 hover:-translate-y-1 hover:shadow-lg dark:border-neutral-800 dark:bg-neutral-900">
      <img
        src={project.screenshotUrl}
        alt={project.screenshotAlt}
        loading="lazy"
        width={640}
        height={360}
        className="h-44 w-full rounded-lg object-cover"
      />
      <h3 className="mt-4 text-lg font-semibold text-neutral-900 dark:text-neutral-100">
        {project.name}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
        {project.insight}
      </p>
      <a
        href={project.githubUrl}
        target="_blank"
        rel="noreferrer"
        className="mt-4 inline-flex rounded px-1 text-sm font-medium text-violet-700 underline decoration-violet-500/50 underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-violet-300"
      >
        GitHub
      </a>
    </article>
  )
}
