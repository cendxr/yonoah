import { NAME } from '../content'

export function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="foot">
      <span>© {year} {NAME}</span>
      <span>yonoah.xyz</span>
    </footer>
  )
}
