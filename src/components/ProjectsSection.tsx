import { ProjectCard, type ProjectItem } from './ProjectCard'

const PROJECTS: ProjectItem[] = [
  {
    id: 'agent-workflow',
    name: 'Agent Workflow Builder',
    insight: '将常见开发动作封装为可编排 Agent 流程，显著降低重复操作成本。',
    githubUrl: 'https://github.com/shaver/agent-workflow-builder',
    screenshotUrl: 'https://placehold.co/640x360/1f2937/a78bfa?text=Agent+Workflow',
    screenshotAlt: 'Agent Workflow Builder 项目截图',
  },
  {
    id: 'ai-coding-lab',
    name: 'AI Coding Lab',
    insight: '用于验证 Prompt 模板与代码生成质量的实验平台，支持多轮评估。',
    githubUrl: 'https://github.com/shaver/ai-coding-lab',
    screenshotUrl: 'https://placehold.co/640x360/0f172a/67e8f9?text=AI+Coding+Lab',
    screenshotAlt: 'AI Coding Lab 项目截图',
  },
  {
    id: 'java-observability',
    name: 'Java Observability Starter',
    insight: '面向 Java 服务的可观测性模板，内置指标、日志与追踪接入示例。',
    githubUrl: 'https://github.com/shaver/java-observability-starter',
    screenshotUrl: 'https://placehold.co/640x360/111827/f59e0b?text=Java+Observability',
    screenshotAlt: 'Java Observability Starter 项目截图',
  },
  {
    id: 'personal-site-v2',
    name: 'Personal Site v2',
    insight: '个人品牌站升级版，聚焦性能、可访问性与内容结构化展示。',
    githubUrl: 'https://github.com/shaver/personal-site-v2',
    screenshotUrl: 'https://placehold.co/640x360/1e293b/34d399?text=Personal+Site+v2',
    screenshotAlt: 'Personal Site v2 项目截图',
  },
]

export function ProjectsSection() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-16 bg-neutral-50 px-6 py-20 dark:bg-neutral-900/50"
    >
      <div className="mx-auto w-full max-w-6xl">
        <h2
          id="projects-heading"
          className="text-center text-2xl font-semibold text-neutral-900 dark:text-neutral-100"
        >
          项目
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-neutral-600 dark:text-neutral-300">
          以下是我近期重点实践的项目，涵盖 AI 编程、Agent 开发与 Java 工程化能力。
        </p>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {PROJECTS.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
