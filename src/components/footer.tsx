"use client"

import { useEffect, useState } from "react"

export function Footer() {
  const [year, setYear] = useState<number | null>(null)

  useEffect(() => {
    let timer: number
    function updateYear() {
      const now = new Date()
      setYear(now.getFullYear())
      const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1)
      timer = window.setTimeout(updateYear, midnight.getTime() - now.getTime())
    }
    updateYear()
    return () => window.clearTimeout(timer)
  }, [])

  return (
    <footer className="page-width flex items-center justify-between gap-4 border-t border-divider py-7 text-xs text-muted">
      <p>© {year} Prajjwal Devkota</p>
      <a href="#top" className="shrink-0">Back to top ↑</a>
    </footer>
  )
}
