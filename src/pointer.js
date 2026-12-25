// Shared between the wallpaper and the tour, so the dots react to the ghost cursor too.
export const ghost = { x: 0, y: 0, on: false }
export const ripple = (x, y) => window.dispatchEvent(new CustomEvent('ripple', { detail: { x, y } }))
export const wake = () => window.dispatchEvent(new Event('wake-dots'))
export const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches
