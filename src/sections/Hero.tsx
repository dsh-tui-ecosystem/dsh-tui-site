import { useEffect, useRef } from 'react'
import TerminalDemo from '../components/TerminalDemo'
import HeroWhaleGirl from '../components/HeroWhaleGirl'
import CommandLine from '../components/CommandLine'
import Icon from '../components/Icon'
import BrandIcon from '../components/BrandIcon'
import { HERO_BADGES, strings, useLang, useT } from '../i18n'

const INSTALL = 'npm install -g @deepseek-ai/dsh @deepseek-harness-tui/dsh-tui'

const BADGES = HERO_BADGES

/** 支持的平台。标识来自 Bootstrap Icons，仅用于说明兼容性。 */
const PLATFORMS = [
  { icon: 'windows', label: 'Windows' },
  { icon: 'apple', label: 'macOS' },
  { icon: 'tux', label: 'Linux' },
] as const

export default function Hero() {
  const lang = useLang()
  const t = useT()
  const heroRef = useRef<HTMLElement | null>(null)

  /* 星点/鲸鱼指针视差：指针位置归一化到 [-1,1]，经 exp(-k·dt) 滤波
     （帧率无关，k=5）写成 --px/--py，深度由各元素自己的 --d 声明。
     滤波沉淀后循环自动休眠，指针再动时唤醒。reduced-motion / 触屏不启动。 */
  useEffect(() => {
    const el = heroRef.current
    if (!el) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (matchMedia('(hover: none)').matches) return
    let raf = 0
    let tx = 0, ty = 0, cx = 0, cy = 0
    let last = 0
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      const f = 1 - Math.exp(-5 * dt)
      cx += (tx - cx) * f
      cy += (ty - cy) * f
      el.style.setProperty('--px', cx.toFixed(4))
      el.style.setProperty('--py', cy.toFixed(4))
      raf = Math.abs(tx - cx) + Math.abs(ty - cy) > 0.002 ? requestAnimationFrame(tick) : 0
    }
    const onMove = (e: PointerEvent) => {
      const r = el.getBoundingClientRect()
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2
      if (!raf) {
        last = performance.now()
        raf = requestAnimationFrame(tick)
      }
    }
    el.addEventListener('pointermove', onMove)
    return () => {
      el.removeEventListener('pointermove', onMove)
      if (raf) cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section id="top" ref={heroRef} className="relative overflow-hidden pt-[61px]">
      {/* 星点 */}
      {[
        { l: '8%', t: '22%', d: '0s', z: 1.6 }, { l: '16%', t: '58%', d: '0.8s', z: 0.8 },
        { l: '46%', t: '14%', d: '1.6s', z: 1.2 }, { l: '88%', t: '20%', d: '0.4s', z: 1.8 },
        { l: '78%', t: '66%', d: '2s', z: 0.7 }, { l: '60%', t: '8%', d: '1.1s', z: 1.0 },
      ].map((s, i) => (
        <span
          key={i}
          className="parallax-star pointer-events-none absolute h-1 w-1"
          style={{
            left: s.l, top: s.t, background: 'var(--mist-2)',
            animation: `twinkle 3s ease-in-out ${s.d} infinite`,
            ['--d' as never]: s.z,
          }}
        />
      ))}

      <div className="relative mx-auto grid max-w-6xl grid-cols-1 gap-12 px-page pb-20 pt-14 lg:grid-cols-[1.02fr_1fr] lg:items-center lg:gap-10 lg:pt-20">
        {/* left */}
        <div>
          <div className="enter mb-7 flex flex-wrap gap-2" style={{ ['--enter-d' as never]: '40ms' }}>
            {BADGES.map((b) => (
              <span
                key={b.k.zh}
                className="font-mono2 rounded-full border px-3 py-1 text-[11px] text-dim shadow-sm"
                style={{ background: 'var(--badge-bg)', borderColor: 'var(--surface-border)' }}
              >
                <span className="text-mist2 font-medium">{b.k[lang]}</span>
                <span className="mx-1.5 text-faint">·</span>
                {b.v[lang]}
              </span>
            ))}
          </div>

          <div className="enter flex items-end gap-4 sm:gap-7" style={{ ['--enter-d' as never]: '120ms' }}>
            <div className="parallax-whale relative shrink-0">
              <HeroWhaleGirl />
              <span
                className="pointer-events-none absolute h-1.5 w-1.5"
                style={{ left: '-8%', top: '8%', background: 'var(--mist-2)', animation: 'twinkle 2.4s ease-in-out infinite' }}
              />
              <span
                className="pointer-events-none absolute h-1 w-1"
                style={{ right: '-6%', top: '22%', background: 'var(--mist-2)', animation: 'twinkle 2.4s ease-in-out 0.8s infinite' }}
              />
              <span
                className="pointer-events-none absolute h-1 w-1"
                style={{ left: '4%', bottom: '-4%', background: 'var(--mist-2)', animation: 'twinkle 2.4s ease-in-out 1.5s infinite' }}
              />
            </div>
            {/* 品牌字不能断行（连字符在 CSS 里是断点，会被断成 dsh- / TUI），
                但 nowrap 之后字号就必须是流体的：lg 断点在 1024px 生效，
                而左栏此时只有 ~281px 可用，固定 84px 会直接顶出去被右侧面板盖住。
                clamp 让它随视口连续缩放，两头都不失控。 */}
            <h1 className="font-mono2 min-w-0 whitespace-nowrap text-[44px] font-extrabold leading-[0.95] tracking-tight sm:text-[76px] lg:text-[clamp(56px,6.1vw,84px)]">
              <span className="wordmark-accent">dsh</span>
              <span className="wordmark-ink">-TUI</span>
            </h1>
          </div>

          <p className="enter mt-6 max-w-xl text-[16.5px] leading-relaxed text-head sm:text-lg" style={{ ['--enter-d' as never]: '200ms' }}>
            {lang === 'zh' ? (
              <>
                Claude Code 风格的全屏终端交互，
                <br />
                为 <span className="text-mist3 font-semibold">DeepSeek Harness</span>
                <br className="sm:hidden" />
                {' '}补上没有 TUI 的那一块拼图。
              </>
            ) : (
              <>
                Claude Code-style fullscreen terminal interaction,
                <br />
                the missing TUI piece for
                <br className="sm:hidden" />
                {' '}<span className="text-mist3 font-semibold">DeepSeek Harness</span>.
              </>
            )}
          </p>
          <p className="enter mt-4 max-w-xl text-[14px] leading-[1.9] text-dim" style={{ ['--enter-d' as never]: '260ms' }}>
            {lang === 'zh' ? (
              <>
                像素鲸鱼顶栏、实时工作状态行、思考流式展开、
                <span className="whitespace-nowrap">终端图片预览（Sixel / Kitty）</span>、
                <span className="whitespace-nowrap">双击 Esc</span>
                {' '}时间回溯、蓝白上下文进度条 + TPS 仪表。零核心改动，纯插件挂载 ——
                <span className="whitespace-nowrap">装上即用，卸了不留补丁。</span>
              </>
            ) : (
              t(strings['hero.desc'])
            )}
          </p>
          <p className="enter mt-3 max-w-xl text-[12.5px] leading-[1.8] text-faint" style={{ ['--enter-d' as never]: '300ms' }}>
            {t(strings['hero.aliases'])}
          </p>

          <div className="enter" style={{ ['--enter-d' as never]: '360ms' }}>
            <CommandLine command={INSTALL} className="mt-8" />
          </div>

          <div className="enter mt-6 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap min-[420px]:items-center" style={{ ['--enter-d' as never]: '420ms' }}>
            <a
              href="/downloads/dsh-tui-setup.zip"
              className="btn-press btn-shine flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[var(--mist-solid)] px-5 py-2.5 text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[var(--mist-solid-hover)] min-[420px]:w-auto"
            >
              <Icon name="download" size={15} weight={2} />
              {t(strings['hero.cta.bundle'])}
            </a>
            <a
              href="#install"
              className="btn-press group flex w-full items-center justify-center gap-1.5 whitespace-nowrap rounded-full border px-5 py-2.5 text-[14px] text-dim transition-colors hover:border-[var(--mist)] hover:text-mist3 min-[420px]:w-auto"
              style={{ background: 'var(--surface)', borderColor: 'var(--surface-border)' }}
            >
              {t(strings['hero.cta.start'])}
              <Icon name="arrow-right" size={14} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#showcase"
              className="btn-press flex w-full items-center justify-center whitespace-nowrap rounded-full border px-5 py-2.5 text-[14px] text-dim transition-colors hover:border-[var(--mist)] hover:text-mist3 min-[420px]:w-auto"
              style={{ background: 'var(--surface)', borderColor: 'var(--surface-border)' }}
            >
              {t(strings['hero.cta.showcase'])}
            </a>
          </div>
          <div className="enter mt-5 flex flex-wrap items-center gap-x-5 gap-y-2" style={{ ['--enter-d' as never]: '470ms' }}>
            {PLATFORMS.map((p) => (
              <span key={p.label} className="font-mono2 flex items-center gap-1.5 text-[12px] text-dim">
                <BrandIcon name={p.icon} size={13} />
                {p.label}
              </span>
            ))}
          </div>
          <div className="enter font-mono2 mt-2.5 text-[11.5px] text-faint" style={{ ['--enter-d' as never]: '500ms' }}>Node ^24.22.3 / ≥26.13.1 · pnpm 10+</div>
        </div>

        {/* right: live terminal。enter-r 负责入场，terminal-tilt 负责指针倾斜，
            必须分两层：animation 填充期间会压住同元素的 transform。 */}
        <div className="enter-r relative" style={{ ['--enter-d' as never]: '320ms' }}>
          <div className="terminal-tilt">
            <TerminalDemo />
          </div>
          <p className="font-mono2 mt-3 text-start text-[11px] text-faint sm:text-center">
            {t(strings['hero.demoNote'])}
          </p>
        </div>
      </div>
    </section>
  )
}