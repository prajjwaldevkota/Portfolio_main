import Image from "next/image"
import { ArrowDown, ArrowUpRight } from "lucide-react"

export function Hero() {
  return (
    <section aria-labelledby="intro-heading" className="hero">
      <div className="flex items-center gap-3 mb-8">
        <Image src="/memoji.png" alt="" width={48} height={48} priority className="rounded-full bg-surface" />
        <p className="text-sm text-body">Toronto, Canada</p>
      </div>
      <h1 id="intro-heading">Prajjwal Devkota<span className="text-muted">.</span></h1>
      <p className="mt-4 text-lg sm:text-xl text-secondary">IT support analyst with an interest in cybersecurity</p>
      <p className="mt-5 max-w-xl text-body leading-relaxed">
        I help people get back to work when their devices or accounts give them trouble.
        I’m especially interested in how we protect those devices and decide who has access.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4 text-sm">
        <a href="#projects" className="primary-link">
          View my work <ArrowDown size={15} aria-hidden="true" />
        </a>
        <a href="/PrajjwalDevkota_resume.pdf" target="_blank" rel="noopener noreferrer" className="text-link">
          Résumé <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
