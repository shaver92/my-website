import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from './App'

describe('Hero section', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.classList.remove('dark')
  })

  it('renders name, title and tagline', () => {
    render(<App />)

    expect(
      screen.getByRole('heading', { level: 1, name: 'shaver' })
    ).toBeInTheDocument()
    expect(screen.getByText('Java 开发工程师')).toBeInTheDocument()
    expect(screen.getByText('擅长 AI 编程与 Agent 开发')).toBeInTheDocument()
  })

  it('toggles theme and persists choice', async () => {
    const user = userEvent.setup()
    render(<App />)

    const toggle = screen.getByRole('button', { name: '切换到暗黑模式' })
    await user.click(toggle)

    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(localStorage.getItem('theme')).toBe('dark')
  })

  it('renders navigation links for home, projects, and contact', () => {
    render(<App />)

    expect(
      screen.getByRole('link', { name: '首页' })
    ).toHaveAttribute('href', '#home')
    expect(
      screen.getByRole('link', { name: '项目' })
    ).toHaveAttribute('href', '#projects')
    expect(
      screen.getByRole('link', { name: '联系我' })
    ).toHaveAttribute('href', '#contact')
  })

  it('renders at least four project cards and github links', () => {
    render(<App />)

    const githubLinks = screen.getAllByRole('link', { name: 'GitHub' })
    expect(githubLinks.length).toBeGreaterThanOrEqual(4)
  })

  it('renders hero cta pointing to projects section', () => {
    render(<App />)

    expect(
      screen.getByRole('link', { name: '查看项目' })
    ).toHaveAttribute('href', '#projects')
  })

  it('keeps a single main landmark and single h1', () => {
    render(<App />)

    expect(screen.getAllByRole('main')).toHaveLength(1)
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1)
  })
})
