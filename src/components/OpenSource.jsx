import { contributions, openSourceStats } from '../data'
import Reveal from './Reveal'

function OpenSource() {
  return (
    <Reveal as="section" id="opensource" className="section">
      <div className="section__header section__header--compact">
        <div>
          <p className="section__eyebrow">Open Source — GSSoC 2026 (May – Aug 2026)</p>
          <h2 className="section__title">Ranked #79 globally with 111 merged PRs</h2>
        </div>
      </div>

      <div className="oss-stats" aria-label="GSSoC 2026 statistics">
        {openSourceStats.map((item) => (
          <div key={item.label} className="oss-stat">
            <span className="oss-stat__value mono">{item.value}</span>
            <span className="oss-stat__label">{item.label}</span>
          </div>
        ))}
      </div>

      <div className="feed">
        {contributions.map((item) => (
          <div key={item.repo} className="feed__row">
            <span className="feed__dot" />
            <div className="feed__body">
              <div className="feed__head">
                <span className="feed__repo mono">{item.repo}</span>
                <span className="feed__stack">{item.stack}</span>
              </div>
              <p className="feed__detail">{item.detail}</p>
            </div>
          </div>
        ))}
      </div>
    </Reveal>
  )
}

export default OpenSource
