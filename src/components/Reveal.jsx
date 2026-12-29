import { useEffect, useRef, useState } from 'react'

function Reveal({ children, className = '', as: Tag = 'div', ...rest }) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(
    () => typeof window === 'undefined' || !('IntersectionObserver' in window)
  )

  useEffect(() => {
    const el = ref.current
    if (!el || visible || !('IntersectionObserver' in window)) return

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          obs.unobserve(el)
        }
      },
      { threshold: 0.05, rootMargin: '0px 0px -30px 0px' }
    )
    obs.observe(el)
    return () => obs.disconnect()
  }, [visible])

  return (
    <Tag ref={ref} className={`reveal ${visible ? 'reveal--visible' : ''} ${className}`} {...rest}>
      {children}
    </Tag>
  )
}

export default Reveal
