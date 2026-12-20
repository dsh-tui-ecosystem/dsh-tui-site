import { useEffect, useRef } from 'react'
import SectionHead from '../components/SectionHead'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import { ARCH_PIPE, ARCH_POINTS, strings, useLang, useT } from '../i18n'

const PIPE = ARCH_PIPE
const POINTS = ARCH_POINTS

/** 滚动驱动链路点亮：面板在视口里走过的进度映射到「点亮到第几个节点」，
 *  连续值经 exp(-k·dt) 滤波再取整，滚动反向时链路同步倒退熄灭（可逆 scrub）。
 *  SSR / 无 JS / reduced-motion：节点不带 data-flow，保持全亮的静态设计。 */
function usePipeFlow() {
  const ref = useRef<HTMLOListElement | null>(null)

  useEffect(() => {
    const root = ref.current
    if (!root) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const nodes = [...root.querySelectorAll<HTMLElement>('[data-node]')]
    const arrows = [...root.querySelectorAll<HTMLElement>('[data-arrow]')]
    if (nodes.length === 0) return

    let raf = 0
    let cur = -1      // 滤波后的连续点亮数，-1 = 尚未初始化
    let applied = -1  // 已写进 DOM 的整数

    const target = () => {
      const r = root.getBoundingClientRect()
      const vh = window.innerHeight
      // 面板顶走到视口 82% 处开始点，面板底走过视口 45% 处点满
      const p = (vh * 0.82 - r.top) / (r.height + vh * 0.37)
      return Math.min(1, Math.max(0, p)) * nodes.length
    }
    const apply = (n: number) => {
      nodes.forEach((el, i) => { el.dataset.flow = i < n ? 'on' : 'wait' })
      arrows.forEach((el, i) => { el.dataset.flow = i < n - 1 ? 'on' : 'wait' })
    }
    let last = 0
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (cur < 0) cur = target() // 首帧直接到位，不做无谓追逐
      const t = target()
      cur += (t - cur) * (1 - Math.exp(-10 * dt))
      const n = Math.round(cur)
      if (n !== applied) {
        applied = n
        apply(n)
      }
      raf = Math.abs(t - cur) > 0.01 ? requestAnimationFrame(tick) : 0
    }
    const wake = () => {
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }
    wake()
    window.addEventListener('scroll', wake, { passive: true })
    window.addEventListener('resize', wake)
    return () => {
      window.removeEventListener('scroll', wake)
      window.removeEventListener('resize', wake)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return ref
}

export default function Arch() {
  const lang = useLang()
  const t = useT()
  const pipeRef = usePipeFlow()
  return (
    <section id="arch" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-page">
        <SectionHead
          title={t(strings['arch.title'])}
          desc={t(strings['arch.desc'])}
        />

        {/* 链路图：一条有序的链，所以用 <ol>，读屏能报出"9 项、第 3 项"。 */}
        <Reveal>
          <div className="apple-card p-6 sm:p-7">
            <ol ref={pipeRef} className="font-mono2 flex flex-wrap items-center gap-y-2.5 text-[12px]">
              {PIPE.map((p, i) => (
                <li key={p.zh} className="flex items-center">
                  {i > 0 && (
                    <Icon name="arrow-right" size={13} className="pipe-arrow mx-2 shrink-0 text-faint" data-arrow />
                  )}
                  <span
                    data-node
                    className={`pipe-node rounded-xl border px-3.5 py-2 ${
                      i === 2
                        ? 'border-[var(--mist)] bg-[var(--mist-wash)] font-medium text-mist3'
                        : i === PIPE.length - 1
                          ? 'border-[var(--mist-solid)] bg-[var(--mist-solid)] font-semibold text-white shadow-sm'
                          : 'border-[var(--surface-border)] bg-[var(--pill-bg)] text-dim'
                    }`}
                  >
                    {p[lang]}
                  </span>
                </li>
              ))}
            </ol>
            <p className="font-mono2 mt-5 text-[11.5px] leading-relaxed text-faint">
              {t(strings['arch.pipeNote'])}
            </p>
          </div>
        </Reveal>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {POINTS.map((p, i) => (
            <Reveal key={p.t.zh} delay={i * 60} variant="pop">
              <div className="apple-card apple-card-hover h-full p-6">
                <h3 className="flex items-center gap-2 text-[15.5px] font-bold tracking-[-0.01em] text-head">
                  <span aria-hidden="true" className="h-2 w-2 shrink-0 rounded-full bg-[var(--mist)]" />
                  {p.t[lang]}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.85] text-dim">{p.d[lang]}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
