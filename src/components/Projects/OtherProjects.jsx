import { useCallback, useEffect, useRef, useState } from 'react'
import projects from '../../data/projects'
import OtherProjectCard from './OtherProjectCard'
import styles from './Projects.module.css'

const OtherProjects = ({ variant = 'home' }) => {
  const otherProjects = projects.filter((project) => !project.featured)
  const carouselRef = useRef(null)
  const touchResumeTimerRef = useRef(null)
  const interactionRef = useRef({ focus: false, hover: false, touch: false })
  const [canScrollBack, setCanScrollBack] = useState(false)
  const [canScrollForward, setCanScrollForward] = useState(true)
  const [autoplayCycle, setAutoplayCycle] = useState(0)
  const [isInteractionPaused, setIsInteractionPaused] = useState(false)
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  )

  const updateControls = useCallback(() => {
    const carousel = carouselRef.current
    if (!carousel) return

    const remainingScroll = carousel.scrollWidth - carousel.clientWidth - carousel.scrollLeft
    setCanScrollBack(carousel.scrollLeft > 2)
    setCanScrollForward(remainingScroll > 2)
  }, [])

  useEffect(() => {
    updateControls()
    window.addEventListener('resize', updateControls)
    return () => window.removeEventListener('resize', updateControls)
  }, [updateControls])

  useEffect(() => {
    const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handleMotionPreference = (event) => setPrefersReducedMotion(event.matches)

    motionPreference.addEventListener('change', handleMotionPreference)
    return () => motionPreference.removeEventListener('change', handleMotionPreference)
  }, [])

  useEffect(() => () => window.clearTimeout(touchResumeTimerRef.current), [])

  const scrollByCard = useCallback((direction) => {
    const carousel = carouselRef.current
    const cards = carousel ? Array.from(carousel.children) : []
    if (!carousel || cards.length === 0) return

    const firstCardOffset = cards[0].offsetLeft
    const currentIndex = cards.reduce((closestIndex, card, index) => {
      const cardPosition = card.offsetLeft - firstCardOffset
      const closestPosition = cards[closestIndex].offsetLeft - firstCardOffset

      return Math.abs(cardPosition - carousel.scrollLeft) < Math.abs(closestPosition - carousel.scrollLeft)
        ? index
        : closestIndex
    }, 0)
    const nextIndex = Math.min(Math.max(currentIndex + direction, 0), cards.length - 1)
    const nextPosition = cards[nextIndex].offsetLeft - firstCardOffset

    carousel.scrollTo({ left: nextPosition, behavior: 'smooth' })
  }, [])

  const advanceAutoplay = useCallback(() => {
    const carousel = carouselRef.current
    if (!carousel) return

    const remainingScroll = carousel.scrollWidth - carousel.clientWidth - carousel.scrollLeft
    if (remainingScroll <= 2) {
      carousel.scrollTo({ left: 0, behavior: 'smooth' })
      return
    }

    scrollByCard(1)
  }, [scrollByCard])

  useEffect(() => {
    if (prefersReducedMotion || isInteractionPaused) return undefined

    const autoplayTimer = window.setInterval(advanceAutoplay, 5000)
    return () => window.clearInterval(autoplayTimer)
  }, [advanceAutoplay, autoplayCycle, isInteractionPaused, prefersReducedMotion])

  const syncInteractionState = useCallback(() => {
    setIsInteractionPaused(Object.values(interactionRef.current).some(Boolean))
  }, [])

  const setInteraction = useCallback((interaction, isActive) => {
    interactionRef.current[interaction] = isActive
    syncInteractionState()
  }, [syncInteractionState])

  const handleManualScroll = (direction) => {
    scrollByCard(direction)
    setAutoplayCycle((cycle) => cycle + 1)
  }

  const handleTouchStart = () => {
    window.clearTimeout(touchResumeTimerRef.current)
    setInteraction('touch', true)
  }

  const handleTouchEnd = () => {
    window.clearTimeout(touchResumeTimerRef.current)
    touchResumeTimerRef.current = window.setTimeout(() => setInteraction('touch', false), 2500)
  }

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) {
      setInteraction('focus', false)
    }
  }

  return (
    <section
      className={`${styles.others} ${variant === 'page' ? styles.pageOthers : ''}`}
      aria-labelledby="other-projects-title"
    >
      <div className="container">
        <header className={styles.otherHeading}>
          <div className={styles.otherHeadingCopy}>
            <p className="eyebrow">Proyectos</p>
            <h2 id="other-projects-title">Otros proyectos</h2>
            <p>Una selección de productos, sitios web y experiencias digitales que he desarrollado y diseñado.</p>
          </div>
          <div className={styles.carouselControls} aria-label="Controles del carrusel">
            <button
              type="button"
              aria-label="Proyecto anterior"
              disabled={!canScrollBack}
              onClick={() => handleManualScroll(-1)}
            >
              <span aria-hidden="true">←</span>
            </button>
            <button
              type="button"
              aria-label="Proyecto siguiente"
              disabled={!canScrollForward}
              onClick={() => handleManualScroll(1)}
            >
              <span aria-hidden="true">→</span>
            </button>
          </div>
        </header>
        <div
          className={styles.carouselViewport}
          onMouseEnter={() => setInteraction('hover', true)}
          onMouseLeave={() => setInteraction('hover', false)}
          onFocusCapture={() => setInteraction('focus', true)}
          onBlurCapture={handleBlur}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchCancel={handleTouchEnd}
        >
          <div
            ref={carouselRef}
            className={styles.carouselTrack}
            role="region"
            aria-label="Otros proyectos"
            aria-live="off"
            tabIndex={0}
            onScroll={updateControls}
          >
            {otherProjects.map((project) => <OtherProjectCard key={project.id} project={project} />)}
          </div>
        </div>
      </div>
    </section>
  )
}

export default OtherProjects
