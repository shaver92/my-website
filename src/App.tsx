import { HeroSection } from './components/HeroSection'
import { ProjectsSection } from './components/ProjectsSection'
import { TopNavigation } from './components/TopNavigation'

function App() {
  return (
    <>
      <TopNavigation />

      <main aria-label="个人品牌站主要内容">
        <section id="home" className="scroll-mt-16">
          <HeroSection
            name="shaver"
            title="Java 开发工程师"
            tagline="擅长 AI 编程与 Agent 开发"
          />
        </section>

        <ProjectsSection />

        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="scroll-mt-16 flex min-h-dvh items-center justify-center bg-white px-6 py-20 text-center dark:bg-neutral-950"
        >
          <div>
            <h2
              id="contact-heading"
              className="text-2xl font-semibold text-neutral-900 dark:text-neutral-100"
            >
              联系我
            </h2>
            <p className="mt-3 text-neutral-600 dark:text-neutral-300">
              联系方式占位区，后续可补充邮箱或社交链接。
            </p>
          </div>
        </section>
      </main>
    </>
  )
}

export default App
