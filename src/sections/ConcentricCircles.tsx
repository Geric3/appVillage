import { useEffect, useRef } from 'react'
import gsap from 'gsap'

const circlePaths = [
  'M0-200.5c110.5,0,200.5,89.8,200.5,200.5S110.7,200.5,0,200.5-200.5,110.7-200.5,0-89.8-200.5,0-200.5z',
  'M0-281c155.2,0,281,125.8,281,281S155.2,281,0,281-281,155.2-281,0-125.8-281,0-281z',
  'M0-344.5c190.2,0,344.5,154.3,344.5,344.5S190.2,689,0,689-689,534.7-689,344.5-154.3-344.5,0-344.5z',
  'M0-397c217.9,0,397,175.1,397,397S217.9,794,0,794-794,614.9-794,397-175.1-397,0-397z',
  'M0-450.5c248.7,0,450.5,201.8,450.5,450.5S248.7,450.5,0,450.5-450.5,248.7-450.5,0-201.8-450.5,0-450.5z',
]

const strokeColors = [
  'var(--color-stroke-1)',
  'var(--color-stroke-2)',
  'var(--color-stroke-3)',
  'var(--color-stroke-4)',
  'var(--color-stroke-5)',
]

export default function ConcentricCircles() {
  const svgRef = useRef<SVGSVGElement>(null)
  const hasAnimated = useRef(false)

  useEffect(() => {
    if (hasAnimated.current) return
    hasAnimated.current = true

    const paths = svgRef.current?.querySelectorAll('path')
    if (!paths || paths.length === 0) return

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReducedMotion) {
      paths.forEach((path) => {
        path.style.opacity = '1'
        path.style.strokeDashoffset = '0'
      })
      return
    }

    const tl = gsap.timeline({ defaults: { ease: 'power2.inOut' } })

    tl.fromTo(
      paths,
      { scale: 0.9, transformOrigin: '50% 50%' },
      { scale: 1, duration: 2.5, ease: 'power2.out' },
      0
    )

    tl.to(
      paths,
      {
        strokeDashoffset: 0,
        duration: 2.5,
        ease: 'power2.inOut',
        stagger: { each: 0.1, from: 'end' },
      },
      0
    )
  }, [])

  return (
    <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-0">
      <svg
        ref={svgRef}
        viewBox="-500 -500 1000 1000"
        className="w-[min(80vw,80vh)] overflow-visible"
        aria-hidden="true"
      >
        {circlePaths.map((d, i) => (
          <path
            key={i}
            d={d}
            fill="none"
            stroke={strokeColors[i]}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{
              opacity: 0,
              strokeDasharray: 3200,
              strokeDashoffset: 3200,
              willChange: 'transform, opacity',
            }}
          />
        ))}
      </svg>
    </div>
  )
}
