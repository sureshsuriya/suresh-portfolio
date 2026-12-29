import { Briefcase } from 'lucide-react'
import { aiFrontendSkills, javaSkills, pythonSkills, targetRoles } from '../data'
import Reveal from './Reveal'

function SkillTrack({ title, badge, skills }) {
  return (
    <div className="track-card">
      <div className="track-card__head">
        <h3 className="track-card__title">{title}</h3>
        <span className="track-card__badge mono">{badge}</span>
      </div>
      <div className="skill-grid">
        {skills.map(({ name, Icon }) => (
          <div key={name} className="skill-pill">
            <Icon size={16} strokeWidth={2} className="skill-pill__icon" />
            <span>{name}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function Skills() {
  return (
    <Reveal as="section" id="skills" className="section section--tight">
      <div className="section__header section__header--compact">
        <div>
          <p className="section__eyebrow">Technical Stack</p>
          <h2 className="section__title">Multi-stack engineering readiness</h2>
        </div>
      </div>

      <div className="tracks tracks--three">
        <SkillTrack title="Java &amp; Enterprise" badge="Track 01" skills={javaSkills} />
        <SkillTrack title="Python &amp; Backend" badge="Track 02" skills={pythonSkills} />
        <SkillTrack title="Frontend, AI &amp; DevOps" badge="Track 03" skills={aiFrontendSkills} />
      </div>

      <div className="roles-bar" aria-label="Target developer roles">
        <span className="roles-bar__label mono">
          <Briefcase size={15} strokeWidth={2} />
          Applying for:
        </span>
        <div className="roles-bar__list">
          {targetRoles.map((role) => (
            <span key={role} className="role-chip">
              {role}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  )
}

export default Skills
