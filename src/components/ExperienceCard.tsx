import { ArrowUpRight } from 'lucide-react'

type ExperienceStripProps = {
  name: string
  role: string
  description: string
  href: string
  logoSrc: string
}

export function ExperienceStrip({ name, role, description, href, logoSrc }: ExperienceStripProps) {
  return (
    <a className="row work" href={href} target="_blank" rel="noreferrer">
      <span className="work-logo">
        <img src={logoSrc} alt="" width={28} height={28} loading="lazy" />
      </span>
      <span className="work-head">
        <b>{name}</b>
        <span className="work-role">{role}</span>
      </span>
      <ArrowUpRight className="work-arrow" size={16} strokeWidth={1.75} aria-hidden="true" />
      <p className="work-desc">{description}</p>
    </a>
  )
}
