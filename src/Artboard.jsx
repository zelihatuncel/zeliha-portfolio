import { say, lang, switchLang, skipIntro } from './lang'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import '@fontsource/mrs-saint-delafield'
import { motion, useScroll, useTransform } from 'motion/react'
import { useReducedMotion } from './useReducedMotion'
import { MousePointer2 } from 'lucide-react'
import NetworkGlobe from './NetworkGlobe'
import TitleLens from './TitleLens'
import FloatingTools from './FloatingTools'

const handles = [
  [-1, -1],
  [0, -1],
  [1, -1],
  [1, 0],
  [1, 1],
  [0, 1],
  [-1, 1],
  [-1, 0],
]
const css = `
:root { --acid: #D2333F; }
.primary { color: #fff; }
.primary:hover { background: #A9252F; border-color: #A9252F; }
.hint b { color: #fff; }
.hero { grid-template-columns: minmax(0, 1fr); }
.hero-inner { min-width: 0; }
.sign { position: absolute; right: 3cqw; bottom: .2cqw; z-index: 2; margin: 0; pointer-events: none; }
.sign, .sign-intro b { display: block; width: max-content; white-space: nowrap; font-family: 'Mrs Saint Delafield', cursive;
  font-weight: 400; line-height: 1.1; }
.sign { font-size: 9.5cqw; color: #F5F1EE; filter: drop-shadow(0 3px 6px #000a); }
.sign-intro { position: fixed; inset: 0; z-index: 100; display: grid; place-items: center; }
.sign-bg { position: absolute; inset: 0; background: #0B0809; }
.sign-intro b { position: relative; color: #F5F1EE; font-size: clamp(3.2rem, 12vw, 10rem); }
.sign-intro i { display: inline-block; font-style: normal; }
.sign-intro i + i { margin-left: .25em; }
@media (max-width: 680px) { .sign { font-size: 17cqw; right: 6cqw; bottom: 2cqw; } }
`

// Yazı ilk karede gizli başlar; yoksa bir an tam görünüp sonra baştan yazılıyor
const hidden = { clipPath: 'inset(0 100% 0 0)' }

// El yazısı ortada yazılır, sonra imzanın yerine uçar
function useSignatureIntro(sign) {
  const [phase, setPhase] = useState(skipIntro ? 'done' : 'write')
  const words = useRef(null)
  const background = useRef(null)

  useEffect(() => {
    if (skipIntro) return
    let alive = true
    const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))
    const reveal = (element, duration) =>
      element.animate(
        [{ clipPath: 'inset(-30% 100% -30% -15%)' }, { clipPath: 'inset(-30% -15% -30% -15%)' }],
        { duration, easing: 'cubic-bezier(.45,.05,.55,.95)', fill: 'both' },
      )

    async function run() {
      window.scrollTo(0, 0)
      const [first, last] = words.current.children
      await document.fonts.load("64px 'Mrs Saint Delafield'").catch(() => {})
      if (!alive) return
      await reveal(first, 1100).finished
      await reveal(last, 1000).finished
      await wait(350)
      if (!alive) return

      const from = words.current.getBoundingClientRect()
      const to = sign.current.getBoundingClientRect()
      const x = to.left + to.width / 2 - (from.left + from.width / 2)
      const y = to.top + to.height / 2 - (from.top + from.height / 2)
      const size = sign.current.offsetWidth / words.current.offsetWidth
      background.current.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 900, fill: 'forwards' })
      await words.current.animate(
        [
          { transform: 'none', color: '#F5F1EE' },
          {
            transform: `translate(${x}px, ${y}px) scale(${size})`,
            color: getComputedStyle(sign.current).color,
          },
        ],
        { duration: 1100, easing: 'cubic-bezier(.7,0,.2,1)', fill: 'forwards' },
      ).finished
      if (alive) setPhase('done')
    }
    run()
    return () => {
      alive = false
    }
  }, [sign])

  const overlay =
    phase !== 'done' &&
    createPortal(
      <div className="sign-intro" onClick={() => setPhase('done')}>
        <div className="sign-bg" ref={background} />
        <b ref={words}>
          <i style={hidden}>Zeliha</i>
          <i style={hidden}>Tuncel</i>
        </b>
      </div>,
      document.body,
    )
  return [overlay, phase === 'done']
}

const limit = (v) => Math.min(110, Math.max(74, Math.round(v)))

export default function Artboard() {
  const [scale, setScale] = useState(100)
  const [dragging, setDragging] = useState(false)
  const gesture = useRef(null)
  const stage = useRef(null)
  const word = useRef(null)
  const sign = useRef(null)
  const [intro, written] = useSignatureIntro(sign)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: stage, offset: ['start start', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0])
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '27%'])
  const rotate = useTransform(scrollYProgress, [0, 1], [0, -5])

  function start(e, dx, dy) {
    if (gesture.current || e.button !== 0) return
    e.currentTarget.setPointerCapture(e.pointerId)
    const { width, height } = stage.current.getBoundingClientRect()
    gesture.current = { x: e.clientX, y: e.clientY, dx, dy, scale, width, height, id: e.pointerId }
    setDragging(true)
  }
  function resize(e) {
    const drag = gesture.current
    if (!drag || e.pointerId !== drag.id) return
    const { dx, dy, width, height } = drag
    const delta = dx ? ((e.clientX - drag.x) * dx) / width : ((e.clientY - drag.y) * dy) / height
    const vertical = ((e.clientY - drag.y) * dy) / height
    setScale(
      limit(drag.scale + 200 * (dx && dy && Math.abs(vertical) > Math.abs(delta) ? vertical : delta)),
    )
  }
  function end(e) {
    if (e.pointerId !== gesture.current?.id) return
    gesture.current = null
    setDragging(false)
  }
  function keys(e) {
    const next = {
      ArrowDown: scale - 2,
      ArrowLeft: scale - 2,
      ArrowUp: scale + 2,
      ArrowRight: scale + 2,
      Home: 74,
      End: 110,
      Enter: 100,
      Escape: 100,
    }
    if (typeof next[e.key] === 'number') {
      e.preventDefault()
      setScale(limit(next[e.key]))
    }
  }
  return (
    <div className="stage" ref={stage}>
      <style>{css}</style>
      {intro}
      <FloatingTools />
      <TitleLens target={word} />
      <motion.div className="artboard" style={reduced ? {} : { opacity, y, rotate }}>
        <div
          className={'selection' + (dragging ? ' dragging' : '') + (scale > 101 ? ' enlarged' : '')}
          style={{ transform: 'scale(' + scale / 100 + ')' }}
        >
          <p className="discipline">
            Full-Stack Developer <span>&amp;</span> IT / Network
          </p>
          <h1 aria-label="Zeliha Tuncel — Portfolio">
            <span ref={word} aria-hidden="true" className="word">
              <span>
                Po<i>r</i>t
              </span>
              <span>f</span>
              <NetworkGlobe />
              <span>lio</span>
            </span>
          </h1>
          <p className="sign" ref={sign} style={{ visibility: written ? 'visible' : 'hidden' }}>
            Zeliha Tuncel
          </p>
          {handles.map(([dx, dy], i) => (
            <div
              key={i}
              className={'grip grip-' + i}
              style={{ left: 50 + dx * 50 + '%', top: 50 + dy * 50 + '%' }}
              {...(i === 4
                ? {
                    role: 'slider',
                    tabIndex: 0,
                    'aria-label': 'Resize portfolio title',
                    'aria-valuenow': scale,
                    'aria-valuetext': scale + '%',
                    'aria-valuemin': 74,
                    'aria-valuemax': 110,
                    onKeyDown: keys,
                  }
                : { 'aria-hidden': true })}
              title="Drag to resize · Double-click to reset"
              onPointerDown={(e) => start(e, dx, dy)}
              onPointerMove={resize}
              onLostPointerCapture={end}
              onDoubleClick={() => setScale(100)}
            >
              {i === 4 && (
                <span className="hint" aria-hidden="true">
                  <MousePointer2 strokeWidth={1.5} fill="white" />
                  <b>{dragging ? scale + '%' : say('Drag me')}</b>
                </span>
              )}
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}
