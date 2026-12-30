'use client'

import { useEffect, useRef, useState } from 'react'

export default function CustomCursor() {
  const dotRef = useRef(null)
  const ringRef = useRef(null)
  const labelRef = useRef(null)
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const isFinePointer = window.matchMedia?.('(hover: hover) and (pointer: fine)').matches
    const reducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!isFinePointer || reducedMotion) return

    setEnabled(true)
    document.documentElement.classList.add('custom-cursor-active')

    const mouse = { x: -100, y: -100 }
    const ring = { x: -100, y: -100 }
    let visible = false
    let pressed = false
    let mode = 'default' // 'default' | 'interactive' | 'drag' | 'text'
    let rafId = 0

    const applyVisualState = () => {
      const dotEl = dotRef.current
      const ringEl = ringRef.current
      const labelEl = labelRef.current
      if (!dotEl || !ringEl || !labelEl) return

      if (!visible || mode === 'text') {
        dotEl.style.opacity = '0'
        ringEl.style.opacity = '0'
        return
      }

      if (mode === 'drag') {
        dotEl.style.opacity = '0'
        ringEl.style.opacity = '1'
        ringEl.dataset.mode = pressed ? 'dragging' : 'drag'
        labelEl.textContent = pressed ? '••••' : 'DRAG'
        labelEl.style.opacity = '1'
      } else if (mode === 'interactive') {
        dotEl.style.opacity = '1'
        ringEl.style.opacity = '1'
        ringEl.dataset.mode = pressed ? 'press' : 'interactive'
        labelEl.style.opacity = '0'
      } else {
        dotEl.style.opacity = '1'
        ringEl.style.opacity = '1'
        ringEl.dataset.mode = pressed ? 'press' : 'default'
        labelEl.style.opacity = '0'
      }
    }

    const detectMode = (target) => {
      if (!(target instanceof Element)) return 'default'
      if (target.closest('input, textarea, select, [contenteditable="true"]')) return 'text'
      if (target.closest('canvas')) return 'drag'
      if (target.closest('a, button, [role="button"], .card-3d')) return 'interactive'
      return 'default'
    }

    const onMouseMove = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (!visible) {
        ring.x = mouse.x
        ring.y = mouse.y
        visible = true
      }
      const nextMode = detectMode(e.target)
      if (nextMode !== mode) {
        mode = nextMode
      }
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${mouse.x}px, ${mouse.y}px, 0) translate(-50%, -50%)`
      }
      applyVisualState()
    }

    const onMouseDown = () => {
      pressed = true
      applyVisualState()
    }

    const onMouseUp = () => {
      pressed = false
      applyVisualState()
    }

    const onMouseLeave = () => {
      visible = false
      applyVisualState()
    }

    const onMouseEnter = () => {
      visible = true
      applyVisualState()
    }

    const tick = () => {
      rafId = window.requestAnimationFrame(tick)
      ring.x += (mouse.x - ring.x) * 0.16
      ring.y += (mouse.y - ring.y) * 0.16

      const ringEl = ringRef.current
      if (ringEl) {
        let scale = 1
        if (mode === 'interactive') scale = pressed ? 1.35 : 1.7
        else if (mode === 'drag') scale = pressed ? 1.4 : 1.85
        else if (pressed) scale = 0.85

        ringEl.style.transform = `translate3d(${ring.x}px, ${ring.y}px, 0) translate(-50%, -50%) scale(${scale})`
      }
    }

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)
    document.addEventListener('mouseleave', onMouseLeave)
    document.addEventListener('mouseenter', onMouseEnter)
    rafId = window.requestAnimationFrame(tick)

    return () => {
      window.cancelAnimationFrame(rafId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
      document.removeEventListener('mouseleave', onMouseLeave)
      document.removeEventListener('mouseenter', onMouseEnter)
      document.documentElement.classList.remove('custom-cursor-active')
    }
  }, [])

  if (!enabled) return null

  return (
    <>
      {/* Inner Dot (zero-lag accurate pointer) */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[9999] h-2 w-2 rounded-full bg-sky-600 opacity-0 transition-opacity duration-150 dark:bg-sky-400"
        style={{ willChange: 'transform, opacity' }}
      />

      {/* Outer Trailing Ring (smooth lerp inertia + context-aware states) */}
      <div
        ref={ringRef}
        aria-hidden="true"
        data-mode="default"
        className="custom-cursor-ring pointer-events-none fixed left-0 top-0 z-[9998] flex h-9 w-9 items-center justify-center rounded-full border border-sky-500/60 opacity-0 transition-[opacity,background-color,border-color,box-shadow] duration-200 dark:border-sky-400/50"
        style={{ willChange: 'transform, opacity' }}
      >
        <span
          ref={labelRef}
          className="text-[6px] font-bold tracking-[0.14em] text-sky-700 opacity-0 transition-opacity duration-150 dark:text-sky-200"
        >
          DRAG
        </span>
      </div>
    </>
  )
}
