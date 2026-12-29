import { useState } from 'react'
import { ArrowRight, Award, Cpu, Layers, Sparkles, Terminal } from 'lucide-react'
import { heroHighlights, profile } from '../data'
import ResumeButton from './ResumeButton'

const HERO_TABS = [
  { id: 'overview', label: 'Profile.ts', Icon: Terminal },
  { id: 'paypilot', label: 'PayPilot AI', Icon: Cpu },
  { id: 'impact', label: 'Impact', Icon: Award },
]

function Hero({ onOpenAssistant }) {
  const [activeTab, setActiveTab] = useState('overview')

  return (
    <section id="top" className="hero">
      <div className="hero__glow" aria-hidden="true" />
      <div className="hero__glow hero__glow--warm" aria-hidden="true" />

      <div className="hero__grid">
        <div className="hero__content">
          <div className="hero__badge">
            <span className="hero__badge-dot" aria-hidden="true" />
            <span>{profile.availability}</span>
          </div>
          <p className="eyebrow">{profile.location}</p>
          <h1 className="hero__title">
            {profile.name} <span className="hero__title-accent">— Building Full-Stack &amp; AI Systems</span>
          </h1>
          <p className="hero__role">
            {profile.roleTitle}
            <span className="dim"> · </span>
            {profile.roleTech.map((tech, index) => (
              <span key={tech}>
                <span className="mono accent">{tech}</span>
                {index < profile.roleTech.length - 1 ? ' · ' : ''}
              </span>
            ))}
          </p>
          <p className="hero__desc">{profile.heroDesc}</p>
          <div className="hero__cta">
            <a href="#work" className="btn btn--primary">
              <span>Explore Projects</span>
              <ArrowRight size={16} strokeWidth={2.2} />
            </a>
            <button type="button" onClick={onOpenAssistant} className="btn btn--ai">
              <Sparkles size={16} strokeWidth={2.1} />
              <span>Ask Portfolio AI</span>
            </button>
            <ResumeButton />
            <a href="#contact" className="btn btn--ghost">
              Contact
            </a>
          </div>
        </div>

        <div className="hero-panel" aria-label="Interactive developer showcase card">
          <div className="hero-panel__bar">
            <div className="hero-panel__dots" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <div className="hero-panel__tabs" role="tablist" aria-label="Showcase views">
              {HERO_TABS.map(({ id, label, Icon }) => (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={activeTab === id}
                  onClick={() => setActiveTab(id)}
                  className={`hero-panel__tab mono ${activeTab === id ? 'hero-panel__tab--active' : ''}`}
                >
                  <Icon size={13} strokeWidth={2} />
                  <span>{label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="hero-panel__body">
            {activeTab === 'overview' && (
              <pre className="code-block mono">
                <code>
                  <span className="c-kw">const</span> <span className="c-id">engineer</span> = {'{\n'}
                  {'  '}name: <span className="c-str">&quot;{profile.name}&quot;</span>,{'\n'}
                  {'  '}degree: <span className="c-str">&quot;B.Sc. CS (7.33 CGPA)&quot;</span>,{'\n'}
                  {'  '}tracks: [<span className="c-str">&quot;Java + Spring&quot;</span>, <span className="c-str">&quot;Python + Django&quot;</span>, <span className="c-str">&quot;React + TS&quot;</span>],{'\n'}
                  {'  '}aiStack: [<span className="c-str">&quot;Gemini API&quot;</span>, <span className="c-str">&quot;Zod Schemas&quot;</span>, <span className="c-str">&quot;AI Agents&quot;</span>],{'\n'}
                  {'  '}gssoc2026: {'{ '}rank: <span className="c-num">&quot;#79 / 47,935&quot;</span>, prs: <span className="c-num">111</span>{' }'},{'\n'}
                  {'  '}status: <span className="c-ok">&quot;Ready for Full-Time &amp; Intern-to-FTE&quot;</span>{'\n'}
                  {'}'}
                </code>
              </pre>
            )}

            {activeTab === 'paypilot' && (
              <div className="panel-flow">
                <div className="panel-flow__head">
                  <span className="panel-flow__title">PayPilot AI — PayPal AI Hackathon 2026</span>
                  <span className="panel-flow__tag mono">Verified Architecture</span>
                </div>
                <div className="panel-flow__steps">
                  <div className="flow-node">
                    <Layers size={15} className="accent" />
                    <div>
                      <strong>Seller &amp; Customer Portals</strong>
                      <span>React 18 + TypeScript · JWT vs `/pay/:token`</span>
                    </div>
                  </div>
                  <div className="flow-node">
                    <Sparkles size={15} className="warm" />
                    <div>
                      <strong>Gemini + Zod Extraction</strong>
                      <span>NL invoice draft → SHA-256 human approval</span>
                    </div>
                  </div>
                  <div className="flow-node">
                    <Cpu size={15} className="accent" />
                    <div>
                      <strong>Java 22 + Spring Boot 3 Core</strong>
                      <span>PayPal Orders v2 capture verification → MySQL 8</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'impact' && (
              <div className="panel-impact">
                <div className="impact-row">
                  <span className="impact-row__metric mono">#79</span>
                  <div>
                    <strong>GSSoC 2026 Global Rank (A Tier)</strong>
                    <p>111 PRs merged across 11 repositories out of 47,935 participants.</p>
                  </div>
                </div>
                <div className="impact-row">
                  <span className="impact-row__metric mono">2×</span>
                  <div>
                    <strong>Software Development Internships</strong>
                    <p>T4TEQ Software Solutions (Django + MongoDB) &amp; CDIS Bishop Heber (PHP/MySQL).</p>
                  </div>
                </div>
                <div className="impact-row">
                  <span className="impact-row__metric mono">IJCCT</span>
                  <div>
                    <strong>Published Author &amp; 2nd Prize Winner</strong>
                    <p>&ldquo;InsightQuest From Data&rdquo; (2023) &amp; Christ University INTERFACE 2023.</p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="hero__stats" aria-label="Developer highlights">
        {heroHighlights.map((item) => (
          <div key={item.label} className="stat-card">
            <span className="stat-card__value mono">{item.value}</span>
            <span className="stat-card__label">{item.label}</span>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Hero
