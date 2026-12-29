import { profile } from '../data'

const CURRENT_YEAR = new Date().getFullYear()

function Footer() {
  return (
    <footer className="footer">
      <span>
        © {CURRENT_YEAR} {profile.name} · {profile.shortLocation}
      </span>
    </footer>
  )
}

export default Footer
