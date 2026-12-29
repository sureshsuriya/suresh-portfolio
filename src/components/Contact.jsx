import { useState } from 'react'
import { Check, Code2, Copy, Globe, Mail } from 'lucide-react'
import { profile } from '../data'
import ResumeButton from './ResumeButton'
import Reveal from './Reveal'

function Contact() {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2000)
    } catch {
      setCopied(false)
    }
  }

  return (
    <Reveal as="section" id="contact" className="section section--contact">
      <div className="contact-box">
        <p className="section__eyebrow">Contact</p>
        <h2 className="contact__title">Let&apos;s build something impactful.</h2>
        <p className="contact__desc">
          Open to Software Developer, Full Stack, Backend, Frontend, and AI-enabled engineering
          roles (Java, Python, React/TypeScript), plus freelance builds.
        </p>

        <div className="contact__grid">
          <div className="contact-card contact-card--wide">
            <Mail size={17} className="accent" />
            <a href={`mailto:${profile.email}`} className="mono">
              {profile.email}
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="copy-btn mono"
              aria-label="Copy email address"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          </div>

          <a href={profile.githubUrl} target="_blank" rel="noreferrer" className="contact-card">
            <Code2 size={17} className="accent" />
            <span className="mono">{profile.githubLabel}</span>
          </a>

          <a href={profile.linkedinUrl} target="_blank" rel="noreferrer" className="contact-card">
            <Globe size={17} className="accent" />
            <span className="mono">{profile.linkedinLabel}</span>
          </a>
        </div>

        <ResumeButton className="contact__resume-btn" />
      </div>
    </Reveal>
  )
}

export default Contact
