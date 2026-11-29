import { useEffect, useRef, type CSSProperties } from "react"
import { contours } from "../data/contours.ts"

const MASK =
  "radial-gradient(ellipse 50% 50% at 50% 50%, rgba(0,0,0,0.35) 0%, #000 40%, rgba(0,0,0,0.7) 66%, transparent 100%)"

const style = (color: string) => ({ "--mask": MASK, color }) as CSSProperties

/** Animowane poziomice w tle hero. Rysuje się ~8 fps poza Reactem; stoi przy `prefers-reduced-motion`,
 *  gdy karta jest ukryta albo sekcja poza ekranem. */
export function ContourBackground() {
  const minorRef = useRef<HTMLPreElement>(null)
  const majorRef = useRef<HTMLPreElement>(null)

  useEffect(() => {
    const minorNode = minorRef.current
    const majorNode = majorRef.current
    if (!minorNode || !majorNode) return
    const minorText = minorNode.appendChild(document.createTextNode(""))
    const majorText = majorNode.appendChild(document.createTextNode(""))
    const draw = (t: number) => {
      const c = contours(t)
      minorText.nodeValue = c.minor
      majorText.nodeValue = c.major
    }
    draw(0)
    const cleanupText = () => {
      minorText.remove()
      majorText.remove()
    }
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return cleanupText

    let elapsed = 0
    let last = 0
    let timer: ReturnType<typeof setTimeout> | 0 = 0
    let onScreen = true
    const tick = () => {
      const now = performance.now()
      elapsed += Math.min(now - last, 500) / 1000
      last = now
      draw(elapsed)
      timer = setTimeout(tick, 125)
    }
    const sync = () => {
      const want = onScreen && !document.hidden
      if (want && !timer) {
        last = performance.now()
        timer = setTimeout(tick, 125)
      } else if (!want && timer) {
        clearTimeout(timer)
        timer = 0
      }
    }
    const io =
      typeof IntersectionObserver === "function"
        ? new IntersectionObserver((es) => {
            onScreen = es[es.length - 1]!.isIntersecting
            sync()
          })
        : null
    if (minorNode.parentElement) io?.observe(minorNode.parentElement)
    document.addEventListener("visibilitychange", sync)
    sync()
    return () => {
      if (timer) clearTimeout(timer)
      io?.disconnect()
      document.removeEventListener("visibilitychange", sync)
      cleanupText()
    }
  }, [])

  return (
    <div aria-hidden="true" className="jk-bg">
      <pre ref={minorRef} className="jk-contour" aria-hidden="true" style={style("#2A2A2F")} />
      <pre ref={majorRef} className="jk-contour" aria-hidden="true" style={style("#55555B")} />
    </div>
  )
}
