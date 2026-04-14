const NAV_ITEMS = [
  { href: '#home', label: '首页' },
  { href: '#projects', label: '项目' },
  { href: '#contact', label: '联系我' },
]

export function TopNavigation() {
  return (
    <nav
      aria-label="顶部导航"
      className="fixed inset-x-0 top-0 z-30 border-b border-neutral-200/70 bg-white/70 backdrop-blur-md dark:border-neutral-700/70 dark:bg-neutral-950/70"
    >
      <div className="mx-auto flex h-14 w-full max-w-6xl items-center justify-between px-4 sm:px-6">
        <a
          href="#home"
          className="text-sm font-semibold tracking-wide text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-neutral-100"
        >
          shaver
        </a>
        <ul className="flex items-center gap-4">
          {NAV_ITEMS.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="rounded px-1 text-sm text-neutral-700 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 dark:text-neutral-300 dark:hover:text-neutral-100"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
