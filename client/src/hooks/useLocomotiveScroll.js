import { useEffect, useRef } from 'react'
import LocomotiveScroll from 'locomotive-scroll'
import 'locomotive-scroll/dist/locomotive-scroll.css'

/**
 * Initializes Locomotive Scroll (built on Lenis) for the current page.
 * Elements opt into parallax with `data-scroll` + `data-scroll-speed="0.2"`.
 */
export function useLocomotiveScroll(active = true) {
  const instanceRef = useRef(null)

  useEffect(() => {
    if (!active) return undefined
    const scroll = new LocomotiveScroll({
      lenisOptions: {
        duration: 1.05,
        smoothWheel: true,
        wheelMultiplier: 1,
        touchMultiplier: 1.4,
      },
    })
    instanceRef.current = scroll

    return () => {
      scroll.destroy()
      instanceRef.current = null
    }
  }, [active])

  return instanceRef
}
