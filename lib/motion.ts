"use client"

import { useEffect, useRef, useState, useSyncExternalStore, type RefObject } from "react"

export const SPRING_EASE = "cubic-bezier(0.22, 1, 0.36, 1)"
export const SPRING_POP = "cubic-bezier(0.34, 1.38, 0.64, 1)"

/**
 * Triggers subtle device haptic feedback where supported by the browser.
 */
export function triggerHaptic(durationMs = 8) {
  if (typeof navigator !== "undefined" && typeof navigator.vibrate === "function") {
    try {
      navigator.vibrate(durationMs)
    } catch {
      // Ignore platforms that reject programmatic vibration
    }
  }
}

const REDUCED_MOTION_QUERY = "(prefers-reduced-motion: reduce)"

function subscribeReducedMotion(callback: () => void) {
  if (typeof window === "undefined") return () => {}
  const media = window.matchMedia(REDUCED_MOTION_QUERY)
  media.addEventListener("change", callback)
  return () => media.removeEventListener("change", callback)
}

function getReducedMotionSnapshot() {
  if (typeof window === "undefined") return false
  return window.matchMedia(REDUCED_MOTION_QUERY).matches
}

export function usePrefersReducedMotion(): boolean {
  return useSyncExternalStore(
    subscribeReducedMotion,
    getReducedMotionSnapshot,
    () => false
  )
}

/**
 * Triggers once when an element enters the scroll container viewport.
 */
export function useInViewOnce<T extends HTMLElement>(
  rootRef?: RefObject<HTMLElement | null>,
  threshold = 0.14
): [RefObject<T | null>, boolean] {
  const ref = useRef<T | null>(null)
  const reducedMotion = usePrefersReducedMotion()
  const [hasEntered, setHasEntered] = useState(false)

  useEffect(() => {
    if (reducedMotion || hasEntered) return
    const node = ref.current
    if (!node) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true)
          observer.disconnect()
        }
      },
      {
        root: rootRef?.current ?? null,
        threshold,
      }
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [rootRef, threshold, reducedMotion, hasEntered])

  return [ref, reducedMotion || hasEntered]
}

/**
 * Smoothly interpolates an integer from 0 (or prior value) to target via rAF.
 */
export function useAnimatedNumber(
  target: number,
  active: boolean,
  durationMs = 320
): number {
  const reducedMotion = usePrefersReducedMotion()
  const [value, setValue] = useState(0)
  const prevTargetRef = useRef(0)

  useEffect(() => {
    if (!active) return
    if (reducedMotion) {
      prevTargetRef.current = target
      return
    }

    const from = prevTargetRef.current
    if (from === target) return

    let frameId = 0
    const startTime = performance.now()

    const tick = (now: number) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / durationMs, 1)
      const eased = 1 - Math.pow(1 - progress, 3)
      const next = Math.round(from + (target - from) * eased)
      setValue(next)

      if (progress < 1) {
        frameId = requestAnimationFrame(tick)
      } else {
        prevTargetRef.current = target
      }
    }

    frameId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frameId)
  }, [target, active, durationMs, reducedMotion])

  if (!active) return 0
  return reducedMotion ? target : value
}
