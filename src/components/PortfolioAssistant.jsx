import { useEffect, useRef, useState } from 'react'
import { Bot, KeyRound, Send, Sparkles, X } from 'lucide-react'
import {
  aiFrontendSkills,
  certifications,
  contributions,
  experience,
  javaSkills,
  profile,
  projects,
  pythonSkills,
} from '../data'

const QUICK_PROMPTS = [
  'Java Full Stack fit?',
  'Explain PayPilot AI',
  'Python & Django experience?',
  'React & TypeScript work?',
  'GSSoC & Achievements',
]

const ALL_SKILLS = [...javaSkills, ...pythonSkills, ...aiFrontendSkills].map((s) => s.name)

function buildPortfolioContext() {
  const projectSummary = projects
    .map((p) => `- ${p.name} (${p.role}): ${p.desc} Stack: ${p.stack.join(', ')}.`)
    .join('\n')
  const expSummary = experience
    .map((e) => `- ${e.role} at ${e.org} (${e.period}): ${e.detail}`)
    .join('\n')
  return `Candidate: ${profile.name} (${profile.location})
Education: B.Sc. Computer Science, Bishop Heber College (2021-2025, CGPA 7.33)
Paper: "${profile.paperTitle}" — IJCCT (Jul 2023, DOI ${profile.paperDoi})
Award: 2nd Prize, Head Hunter, INTERFACE 2023 — Christ University, Bengaluru
Open Source: GSSoC 2026 Global Rank #79 of 47,935 (A Tier), 111 PRs merged across 11 projects
Target Roles: Software Developer, Java Full Stack, Python/Django Backend, React/TypeScript Frontend, AI-Enabled Full Stack
Skills: ${ALL_SKILLS.join(', ')}
Projects:\n${projectSummary}
Experience:\n${expSummary}
OSS Highlights: ${contributions.map((c) => `${c.repo} (${c.stack})`).join(', ')}
Certifications: Azure Fundamentals (AZ-900), IBM Data Science, Spring Boot, Git & GitHub, MongoDB Schema Design, Kaggle AI Agents, plus ${certifications.length} total credentials`
}

function generateLocalAnswer(rawQuery) {
  const q = rawQuery.toLowerCase().trim()

  const matchedProjects = projects.filter((p) => {
    const haystack = `${p.name} ${p.role} ${p.desc} ${p.stack.join(' ')} ${p.bullets.join(' ')}`.toLowerCase()
    return q
      .split(/[\s,./+]+/)
      .filter((w) => w.length >= 2)
      .some((token) => haystack.includes(token))
  })

  if (q.includes('paypilot') || q.includes('paypal') || q.includes('hackathon')) {
    const paypilot = projects[0]
    return {
      text: `**${paypilot.name}** (${paypilot.role}) is Suresh's flagship AI + Payments build:\n• Uses **Google Gemini + Zod** to turn plain English into structured invoice drafts with explicit seller SHA-256 snapshot approval.\n• Orchestrates **PayPal Sandbox Orders v2** in **Java 22 / Spring Boot 3**, marking invoices PAID only after backend capture verification.\n• Isolates the Customer Payment Portal (\`/pay/:token\`) via 256-bit SHA-256 hashed links, SMTP email previews, and WhatsApp click-to-chat drafts.`,
      links: [{ label: 'View PayPilot AI on GitHub', url: paypilot.github }],
    }
  }

  if (q.includes('java') || q.includes('spring') || q.includes('enterprise')) {
    const javaProjects = projects.filter((p) => p.categories.includes('Java Full Stack'))
    return {
      text: `**Java Full Stack Fit:**\nSuresh builds with **Java 21/22, Spring Boot 3, Spring MVC, Spring Security, JWT, OAuth2, MySQL, PostgreSQL, and MongoDB**.\n• Projects: ${javaProjects.map((p) => p.name).join(', ')}.\n• Certified in *Spring Boot (Coursera)*, *Spring 6 with Spring Boot 3*, and *MongoDB Schema Design*.`,
      links: javaProjects
        .filter((p) => p.github)
        .map((p) => ({ label: `${p.name} Repo`, url: p.github })),
    }
  }

  if (q.includes('python') || q.includes('django') || q.includes('backend')) {
    return {
      text: `**Python & Backend Fit:**\n• Built **FormToHome** end-to-end during his **T4TEQ Software Solutions** internship (Apr – May 2026) using **Python, Django REST, and MongoDB**, deployed within 1 month.\n• Built **HePTA** (PHP + MySQL, 15+ table normalized schema) at **CDIS, Bishop Heber College**.\n• Contributed Django unit test coverage for **Checkora** in **GSSoC 2026**.`,
      links: [{ label: 'FormToHome Repo', url: 'https://github.com/sureshsuriya/FormToHome' }],
    }
  }

  if (q.includes('react') || q.includes('frontend') || q.includes('typescript') || q.includes('ui')) {
    const feProjects = projects.filter((p) => p.categories.includes('React & TypeScript'))
    return {
      text: `**Frontend (React & TypeScript) Fit:**\nSuresh ships responsive UIs with **React, TypeScript, Vite, Tailwind CSS, and Framer Motion**.\n• Key builds: ${feProjects.map((p) => p.name).join(', ')}.\n• Implements SEO/Open Graph, role-based dashboards, and tested component flows (Vitest / Jest).`,
      links: feProjects
        .filter((p) => p.github)
        .slice(0, 3)
        .map((p) => ({ label: `${p.name} Repo`, url: p.github })),
    }
  }

  if (q.includes('ai') || q.includes('gemini') || q.includes('llm') || q.includes('agent')) {
    return {
      text: `**AI Engineering Experience:**\n• Built **PayPilot AI** using **Google Gemini + Zod** structured extraction with human-in-the-loop SHA-256 snapshot approval.\n• Built **JobTrackr** (automated Gmail API email parsing) and contributed TypeScript tests for \`geminiService.ts\` in **gitverse-nextjs**.\n• Completed **Kaggle × Google 5-Day AI Agents Intensive** & **IBM Data Science**.`,
      links: [{ label: 'PayPilot AI Repo', url: 'https://github.com/sureshsuriya/paypilot-ai' }],
    }
  }

  if (
    q.includes('open source') ||
    q.includes('gssoc') ||
    q.includes('achievement') ||
    q.includes('education') ||
    q.includes('college')
  ) {
    return {
      text: `**Achievements, Open Source & Education:**\n• **GSSoC 2026 (May – Aug 2026):** **Global Rank #79 of 47,935 (A Tier)** with **111 PRs merged across 11 projects**.\n• **B.Sc. Computer Science** — Bishop Heber College (2021 – 2025, **7.33 CGPA**).\n• **Research & Awards:** Co-authored *"${profile.paperTitle}"* (IJCCT, Jul 2023) & won **2nd Prize at INTERFACE 2023** (Christ University, Bengaluru).`,
      links: [{ label: 'GitHub Profile', url: profile.githubUrl }],
    }
  }

  if (matchedProjects.length > 0) {
    const matchedSkills = ALL_SKILLS.filter((skill) =>
      skill
        .toLowerCase()
        .split(/[\s/]+/)
        .some((part) => part.length >= 2 && q.includes(part))
    )
    return {
      text: `**Role / Stack Match Found:**\n${
        matchedSkills.length ? `• **Matched Skills:** ${matchedSkills.join(', ')}\n` : ''
      }• **Relevant Projects:** ${matchedProjects
        .map((p) => `${p.name} (${p.stack.join(', ')})`)
        .join(' · ')}\n• Backed by 2 internships, Azure AZ-900, and GSSoC '26 Rank #79.`,
      links: matchedProjects
        .filter((p) => p.github)
        .slice(0, 3)
        .map((p) => ({ label: `${p.name} Repo`, url: p.github })),
    }
  }

  return {
    text: `Suresh P is a **Software Developer** (**B.Sc. CS, 2025 · 2 Internships**) working across **Java / Spring Boot**, **Python / Django**, **React / TypeScript**, **MySQL / PostgreSQL / MongoDB**, and **Google Gemini AI**.\n\nTry asking about a role or stack (e.g. *"Spring Boot + React"*, *"PayPilot AI"*, *"Python Django"*, or *"GSSoC"*).`,
    links: [{ label: 'GitHub Profile', url: profile.githubUrl }],
  }
}

async function queryGeminiLive(apiKey, prompt) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(
    apiKey
  )}`
  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [
        {
          role: 'user',
          parts: [
            {
              text: `You are Suresh P's concise portfolio assistant for recruiters. Answer strictly using this verified portfolio data (do not invent facts):\n\n${buildPortfolioContext()}\n\nRecruiter question: ${prompt}`,
            },
          ],
        },
      ],
    }),
  })
  if (!res.ok) {
    throw new Error(`Gemini request failed (${res.status})`)
  }
  const data = await res.json()
  const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text
  if (!reply) throw new Error('Empty Gemini response')
  return reply
}

function PortfolioAssistant({ open, onOpen, onClose }) {
  const [input, setInput] = useState('')
  const [apiKey, setApiKey] = useState('')
  const [showKeyInput, setShowKeyInput] = useState(false)
  const [loading, setLoading] = useState(false)
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      text: "Hi! Ask me about Suresh's **Java**, **Python**, **React/TS**, or **AI** projects — or paste job skills to check his best matches.",
      links: [],
    },
  ])
  const bodyRef = useRef(null)

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight
    }
  }, [messages, open])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [open, onClose])

  const sendPrompt = async (promptText) => {
    const trimmed = promptText.trim()
    if (!trimmed || loading) return

    setMessages((prev) => [...prev, { role: 'user', text: trimmed, links: [] }])
    setInput('')

    if (apiKey.trim()) {
      setLoading(true)
      try {
        const aiText = await queryGeminiLive(apiKey.trim(), trimmed)
        setMessages((prev) => [...prev, { role: 'assistant', text: aiText, links: [] }])
      } catch {
        const fallback = generateLocalAnswer(trimmed)
        setMessages((prev) => [
          ...prev,
          {
            role: 'assistant',
            text: `*(Gemini key check failed — showing instant local match)*\n\n${fallback.text}`,
            links: fallback.links,
          },
        ])
      } finally {
        setLoading(false)
      }
      return
    }

    const answer = generateLocalAnswer(trimmed)
    setMessages((prev) => [...prev, { role: 'assistant', ...answer }])
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    sendPrompt(input)
  }

  return (
    <>
      {!open && (
        <button
          type="button"
          className="assistant-fab"
          onClick={onOpen}
          aria-label="Open Portfolio AI Assistant"
        >
          <Sparkles size={17} strokeWidth={2.2} />
          <span>Ask Portfolio AI</span>
        </button>
      )}

      {open && (
        <aside
          className="assistant-drawer"
          role="dialog"
          aria-modal="true"
          aria-label="Suresh Portfolio AI Assistant"
        >
          <div className="assistant-drawer__head">
            <div className="assistant-drawer__title">
              <Bot size={18} strokeWidth={2} className="accent" />
              <div>
                <p className="assistant-drawer__name">Portfolio AI Assistant</p>
                <p className="assistant-drawer__mode mono">
                  {apiKey.trim() ? 'Gemini Live Mode' : 'Instant Role Matcher'}
                </p>
              </div>
            </div>
            <div className="assistant-drawer__actions">
              <button
                type="button"
                className={`assistant-icon-btn ${showKeyInput ? 'assistant-icon-btn--active' : ''}`}
                onClick={() => setShowKeyInput((prev) => !prev)}
                title="Optional: Add Gemini API key for live LLM answers"
                aria-label="Configure optional Gemini API key"
              >
                <KeyRound size={15} strokeWidth={2} />
              </button>
              <button
                type="button"
                className="assistant-icon-btn"
                onClick={onClose}
                aria-label="Close assistant"
              >
                <X size={16} strokeWidth={2} />
              </button>
            </div>
          </div>

          {showKeyInput && (
            <div className="assistant-key-bar">
              <input
                type="password"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                placeholder="Optional Gemini API key (memory-only)"
                aria-label="Optional Gemini API key"
              />
            </div>
          )}

          <div className="assistant-prompts">
            {QUICK_PROMPTS.map((prompt) => (
              <button
                key={prompt}
                type="button"
                className="assistant-chip"
                onClick={() => sendPrompt(prompt)}
              >
                {prompt}
              </button>
            ))}
          </div>

          <div className="assistant-messages" ref={bodyRef}>
            {messages.map((msg, idx) => (
              <div key={idx} className={`assistant-msg assistant-msg--${msg.role}`}>
                <div className="assistant-msg__text">
                  {msg.text.split('\n').map((line, lineIdx) => (
                    <p key={lineIdx}>{line}</p>
                  ))}
                </div>
                {msg.links?.length > 0 && (
                  <div className="assistant-msg__links">
                    {msg.links.map((link) => (
                      <a
                        key={link.url}
                        href={link.url}
                        target="_blank"
                        rel="noreferrer"
                        className="assistant-link mono"
                      >
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
            {loading && <p className="assistant-loading mono">Thinking with Gemini...</p>}
          </div>

          <form className="assistant-form" onSubmit={handleSubmit}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about a role, project, or stack..."
              aria-label="Ask a question about Suresh's portfolio"
            />
            <button type="submit" disabled={!input.trim() || loading} aria-label="Send message">
              <Send size={15} strokeWidth={2.2} />
            </button>
          </form>
        </aside>
      )}
    </>
  )
}

export default PortfolioAssistant
