import { useEffect, useRef } from 'react'
import { useReducedMotion } from './useReducedMotion'

// "Portfolio" yazısındaki "o": dönen ağ küresi. Tutup çevirebilirsin.
const count = 130
const points = Array.from({ length: count }, (_, i) => {
  const y = 1 - ((i + 0.5) / count) * 2
  const r = Math.sqrt(1 - y * y)
  return [Math.cos(i * 2.39996) * r, y, Math.sin(i * 2.39996) * r]
})
const links = []
for (let i = 0; i < count; i++)
  for (let j = i + 1; j < count; j++)
    if (Math.hypot(...points[i].map((v, k) => v - points[j][k])) < 0.37) links.push([i, j])

export default function NetworkGlobe() {
  const canvas = useRef(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    const element = canvas.current
    const ctx = element.getContext('2d')
    let angle = 0
    let spin = 0.012
    let last = null
    let frame = 0

    function draw(time) {
      const size = Math.round(element.clientWidth * Math.min(window.devicePixelRatio, 2))
      if (size && element.width !== size) element.width = element.height = size
      const s = element.width
      if (last === null) spin += (0.012 - spin) * 0.03
      angle += spin
      const c = Math.cos(angle)
      const n = Math.sin(angle)
      const project = ([x, y, z]) => {
        const x1 = x * c + z * n
        const z1 = z * c - x * n
        const y1 = y * 0.92 - z1 * 0.39
        const z2 = y * 0.39 + z1 * 0.92
        const f = 3.4 / (3.4 - z2)
        return [s / 2 + x1 * s * 0.34 * f, s / 2 + y1 * s * 0.34 * f, z2]
      }
      ctx.clearRect(0, 0, s, s)
      const core = ctx.createRadialGradient(s * 0.42, s * 0.4, 0, s / 2, s / 2, s * 0.4)
      core.addColorStop(0, 'rgba(210,51,63,.75)')
      core.addColorStop(1, 'rgba(125,28,40,.15)')
      ctx.fillStyle = core
      ctx.beginPath()
      ctx.arc(s / 2, s / 2, s * 0.38, 0, 7)
      ctx.fill()
      const p = points.map(project)
      ctx.lineWidth = Math.max(1, s / 220)
      for (const [i, j] of links) {
        ctx.strokeStyle = `rgba(232,104,114,${0.12 + Math.max(0, p[i][2]) * 0.75})`
        ctx.beginPath()
        ctx.moveTo(p[i][0], p[i][1])
        ctx.lineTo(p[j][0], p[j][1])
        ctx.stroke()
      }
      for (const [x, y, z] of p) {
        ctx.fillStyle = `rgba(245,241,238,${0.2 + (z + 1) * 0.4})`
        ctx.beginPath()
        ctx.arc(x, y, (s / 200) * (1 + (z + 1) * 0.6), 0, 7)
        ctx.fill()
      }
      // etrafında dönen veri paketi
      const t = time / 700
      ctx.strokeStyle = 'rgba(255,190,194,.55)'
      ctx.beginPath()
      ctx.ellipse(s / 2, s / 2, s * 0.47, s * 0.15, -0.45, 0, 7)
      ctx.stroke()
      const ox = Math.cos(t) * s * 0.47
      const oy = Math.sin(t) * s * 0.15
      ctx.fillStyle = '#fff'
      ctx.beginPath()
      ctx.arc(s / 2 + ox * 0.9 + oy * 0.435, s / 2 - ox * 0.435 + oy * 0.9, s / 55, 0, 7)
      ctx.fill()
      element.classList.add('ready')
      if (!reduced) frame = requestAnimationFrame(draw)
    }
    frame = requestAnimationFrame(draw)

    const down = (e) => {
      e.stopPropagation()
      element.setPointerCapture(e.pointerId)
      last = e.clientX
    }
    const move = (e) => {
      if (last === null) return
      spin = (e.clientX - last) * 0.012
      last = e.clientX
    }
    const up = () => {
      last = null
    }
    element.addEventListener('pointerdown', down)
    element.addEventListener('pointermove', move)
    element.addEventListener('pointerup', up)
    element.addEventListener('pointercancel', up)
    return () => {
      cancelAnimationFrame(frame)
      element.removeEventListener('pointerdown', down)
      element.removeEventListener('pointermove', move)
      element.removeEventListener('pointerup', up)
      element.removeEventListener('pointercancel', up)
    }
  }, [reduced])

  return (
    <span className="sculpture" aria-hidden="true">
      <canvas ref={canvas} style={{ touchAction: 'pan-y' }} />
    </span>
  )
}
