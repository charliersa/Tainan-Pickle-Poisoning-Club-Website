import { useEffect } from 'react'

// Adds `.visible` to every `.reveal` element once it enters the viewport.
// Ported from the original vanilla initScrollReveal().
export default function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')

    // Show elements already in the viewport on mount.
    els.forEach((el) => {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add('visible')
      }
    })

    // Watch the rest.
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            obs.unobserve(e.target)
          }
        })
      },
      { threshold: 0.05, rootMargin: '0px 200px 0px 0px' },
    )

    els.forEach((el) => {
      if (!el.classList.contains('visible')) obs.observe(el)
    })

    return () => obs.disconnect()
  }, [])
}
