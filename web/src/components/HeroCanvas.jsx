import { useEffect, useRef } from 'react'

// Floating pickleball background. Ported from the original initCanvas().
export default function HeroCanvas() {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let raf = 0

    const resize = () => {
      canvas.width = canvas.offsetWidth
      canvas.height = canvas.offsetHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const balls = Array.from({ length: 12 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: 6 + Math.random() * 14,
      vx: (Math.random() - 0.5) * 1.2,
      vy: (Math.random() - 0.5) * 1.2,
      opacity: 0.08 + Math.random() * 0.18,
      spin: Math.random() * Math.PI * 2,
      spinV: (Math.random() - 0.5) * 0.04,
    }))

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      balls.forEach((b) => {
        b.x += b.vx
        b.y += b.vy
        b.spin += b.spinV
        if (b.x < -b.r) b.x = canvas.width + b.r
        if (b.x > canvas.width + b.r) b.x = -b.r
        if (b.y < -b.r) b.y = canvas.height + b.r
        if (b.y > canvas.height + b.r) b.y = -b.r

        // ball body
        const g = ctx.createRadialGradient(
          b.x - b.r * 0.3, b.y - b.r * 0.3, b.r * 0.1,
          b.x, b.y, b.r,
        )
        g.addColorStop(0, `rgba(212,240,80,${b.opacity * 1.4})`)
        g.addColorStop(1, `rgba(100,160,0,${b.opacity})`)
        ctx.beginPath()
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2)
        ctx.fillStyle = g
        ctx.fill()

        // holes
        for (let h = 0; h < 3; h++) {
          const hx = b.x + b.r * 0.35 * Math.cos(b.spin + h * 2.09)
          const hy = b.y + b.r * 0.35 * Math.sin(b.spin + h * 2.09)
          ctx.beginPath()
          ctx.arc(hx, hy, b.r * 0.18, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(0,0,0,${b.opacity * 1.8})`
          ctx.fill()
        }
      })
      raf = requestAnimationFrame(draw)
    }
    draw()

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return <canvas ref={canvasRef} className="hero__canvas" />
}
