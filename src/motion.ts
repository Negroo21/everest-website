/** Shared motion values for consistent, restrained transitions across the site. */
export const MOTION = {
  duration: { instant: 0, micro: 0.16, standard: 0.28, reveal: 0.82, hero: 0.88 },
  ease: { premium: [0.22, 1, 0.36, 1] as const },
  distance: { reveal: 18, hero: 16, route: 6 },
  stagger: { cards: 0.09, navigation: 0.035 },
} as const

export function transition(reduced: boolean | null | undefined, duration: number, delay = 0) {
  return { duration: reduced ? MOTION.duration.instant : duration, delay: reduced ? 0 : delay, ease: MOTION.ease.premium }
}
