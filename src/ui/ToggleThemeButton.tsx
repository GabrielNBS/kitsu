'use client'

import { useTheme } from '@/hooks/useTheme'

export function ToggleThemeButton() {
  const { theme, toggleTheme } = useTheme()

  return (
    <button
      onClick={toggleTheme}
      className="rounded-md border border-border px-3 py-2
                 text-sm text-text
                 hover:bg-surface"
    >
      {theme === 'dark' ? 'Light mode' : 'Dark mode'}
    </button>
  )
}
