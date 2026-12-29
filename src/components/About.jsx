import { aboutFacts, profile } from '../data'
import Reveal from './Reveal'

function About() {
  return (
    <Reveal as="section" id="about" className="section">
      <div className="section__header section__header--compact">
        <div>
          <p className="section__eyebrow">About</p>
          <h2 className="section__title">Engineering across backends, UIs, and AI</h2>
        </div>
      </div>

      <div className="about__grid">
        <div className="about__text">
          <p>
            I graduated with a B.Sc. in Computer Science from Bishop Heber College, Tiruchirappalli
            in 2025 (7.33 CGPA), and have since delivered two internships, seven full-stack
            applications, and client builds through <strong>TripleTechPhoenix</strong> — the studio I
            co-founded in 2024.
          </p>
          <p>
            In <strong>GSSoC 2026</strong> (May – Aug 2026), I placed{' '}
            <strong>Global Rank #79 out of 47,935 participants (A Tier)</strong> with{' '}
            <strong>111 pull requests merged across 11 repositories</strong>. Earlier, I co-authored{' '}
            <em>&ldquo;{profile.paperTitle}&rdquo;</em> in{' '}
            <a href={profile.paperUrl} target="_blank" rel="noreferrer">
              IJCCT
            </a>{' '}
            (Jul 2023 · DOI: {profile.paperDoi}) and won 2nd Prize at INTERFACE 2023, Christ
            University.
          </p>
        </div>

        <div className="about__facts">
          {aboutFacts.map((fact) => (
            <div key={fact.label} className="fact">
              <span className="fact__label">{fact.label}</span>
              <span className="fact__value">{fact.value}</span>
              <span className="fact__sub">{fact.sub}</span>
            </div>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

export default About
