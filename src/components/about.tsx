import { Skills } from "@/components/skills"

export function About() {
  return (
    <section id="about" aria-labelledby="about-heading" className="section">
      <h2 id="about-heading" className="section-heading">A little about me</h2>
      <div className="space-y-4 max-w-2xl text-body leading-relaxed">
        <p>
          On the help desk, I manage application access in Microsoft Entra ID and
          look after Macs with Jamf Pro. That includes configuring FileVault
          encryption and supporting endpoint protection with Jamf Protect.
        </p>
        <p>
          I studied Computer Programming and Analysis. I still put that training
          to work writing PowerShell scripts for onboarding and building side
          projects like TCF Writing for people practising their French.
        </p>
      </div>
      <Skills />
    </section>
  )
}
