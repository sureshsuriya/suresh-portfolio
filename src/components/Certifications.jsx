import { useState } from 'react'
import { Award, BookOpen } from 'lucide-react'
import { certifications, workshops } from '../data'
import Reveal from './Reveal'

function CertGrid({ items, Icon, muted = false }) {
  return (
    <div className="cert-grid">
      {items.map((item) => (
        <div key={item.name} className={`cert-card ${muted ? 'cert-card--muted' : ''}`}>
          <Icon size={16} strokeWidth={2} className="cert-card__icon" />
          <div>
            <p className="cert-card__name">{item.name}</p>
            <p className="cert-card__meta">
              {item.issuer}
              {item.date ? ` · ${item.date}` : ''}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}

function Certifications() {
  const [tab, setTab] = useState('certs')

  return (
    <Reveal as="section" id="certifications" className="section">
      <div className="section__header">
        <div>
          <p className="section__eyebrow">Credentials &amp; Awards</p>
          <h2 className="section__title">Certifications &amp; recognition</h2>
        </div>

        <div className="filter-pills" role="tablist" aria-label="Credential categories">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'certs'}
            onClick={() => setTab('certs')}
            className={`filter-pill ${tab === 'certs' ? 'filter-pill--active' : ''}`}
          >
            <span>Certifications</span>
            <span className="filter-pill__count mono">{certifications.length}</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'workshops'}
            onClick={() => setTab('workshops')}
            className={`filter-pill ${tab === 'workshops' ? 'filter-pill--active' : ''}`}
          >
            <span>Awards &amp; Workshops</span>
            <span className="filter-pill__count mono">{workshops.length}</span>
          </button>
        </div>
      </div>

      {tab === 'certs' ? (
        <CertGrid items={certifications} Icon={Award} />
      ) : (
        <CertGrid items={workshops} Icon={BookOpen} muted />
      )}
    </Reveal>
  )
}

export default Certifications
