import { useState } from 'react'
import { Download } from 'lucide-react'
import { profile } from '../data'

function ResumeButton({ className = '' }) {
  const [notice, setNotice] = useState('')
  const [checking, setChecking] = useState(false)

  const handleClick = async (e) => {
    e.preventDefault()
    if (checking) return

    setChecking(true)
    setNotice('')

    try {
      const res = await fetch(profile.resumePath, { method: 'HEAD' })
      const contentType = res.headers.get('content-type') || ''
      const isPdf = res.ok && contentType.toLowerCase().includes('pdf')

      if (!isPdf) {
        setNotice('Resume PDF not added yet (place resume.pdf in public/).')
        return
      }

      const link = document.createElement('a')
      link.href = profile.resumePath
      link.download = 'Suresh_P_Resume.pdf'
      document.body.appendChild(link)
      link.click()
      link.remove()
    } catch {
      setNotice('Unable to verify resume file right now.')
    } finally {
      setChecking(false)
    }
  }

  return (
    <div className="resume-action">
      <a
        href={profile.resumePath}
        download="Suresh_P_Resume.pdf"
        onClick={handleClick}
        className={`btn btn--warm ${className}`}
        aria-busy={checking}
      >
        <Download size={16} strokeWidth={2.2} />
        {checking ? 'Checking Resume...' : 'Download Resume'}
      </a>
      {notice && (
        <p className="resume-action__notice" role="status">
          {notice}
        </p>
      )}
    </div>
  )
}

export default ResumeButton
