const skills = [
  { label: "Identity & access", value: "Microsoft Entra ID, Active Directory, SCIM provisioning" },
  { label: "Endpoint security", value: "Intune, Jamf Pro, FileVault, Jamf Protect" },
  { label: "Automation", value: "PowerShell, Python, Microsoft Graph, Azure Functions" },
]

export function Skills() {
  return (
    <dl className="mt-8 space-y-3 text-sm">
      {skills.map((skill) => (
        <div key={skill.label} className="grid gap-1 sm:grid-cols-[145px_1fr] sm:gap-4">
          <dt className="text-secondary">{skill.label}</dt>
          <dd className="text-body leading-relaxed">{skill.value}</dd>
        </div>
      ))}
    </dl>
  )
}
