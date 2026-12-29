import { experience } from '../data'
import Reveal from './Reveal'

function Experience() {
  return (
    <Reveal as="section" id="experience" className="section">
      <p className="section__eyebrow">Experience</p>
      <div className="timeline">
        {experience.map((item, index) => (
          <div key={`${item.role}-${item.org}`} className="timeline__row">
            <div className="timeline__marker">
              <span className="timeline__dot" />
              {index !== experience.length - 1 && <span className="timeline__line" />}
            </div>
            <div className="timeline__body">
              <div className="timeline__head">
                <h3>
                  {item.role} <span className="dim">· {item.org}</span>
                </h3>
                <span className="timeline__period mono">{item.period}</span>
              </div>
              <p className="timeline__detail">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  )
}

export default Experience
