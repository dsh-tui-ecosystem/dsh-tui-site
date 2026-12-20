import { useEffect, useState } from 'react'
import SectionHead from '../components/SectionHead'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import { useTheme } from '../lib/theme'
import { SHOWCASE_SHOTS, strings, useLang, useT, type ShowcaseShot } from '../i18n'

const SHOTS = SHOWCASE_SHOTS

export default function Showcase() {
  const lang = useLang()
  const t = useT()
  const theme = useTheme()
  const [activeId, setActiveId] = useState<string>(SHOTS[0].id)
  const [zoomed, setZoomed] = useState(false)

  // /en/ 页面下相对资源需要回退一级
  const fix = (p: string) => (lang === 'en' ? p.replaceAll('./', '../') : p)
  const shotSrc = (shot: ShowcaseShot) =>
    fix(`./shots/readme-${shot.fileBase}-${lang}-${theme}.webp`)

  const current = SHOTS.find((s) => s.id === activeId) ?? SHOTS[0]

  useEffect(() => {
    if (!zoomed) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [zoomed])

  return (
    <section id="showcase" className="py-24 sm:py-28" style={{ background: 'var(--bg-2-glass)' }}>
      <div className="mx-auto max-w-6xl px-page">
        <SectionHead
          title={t(strings['showcase.title'])}
          desc={t(strings['showcase.desc'])}
        />

        {/* 分段胶囊切换条 + 当前主题渲染态提示 */}
        <Reveal>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div
              role="tablist"
              aria-label={t(strings['showcase.title'])}
              className="apple-segment inline-flex max-w-full flex-nowrap items-center gap-0.5 overflow-x-auto sm:gap-1"
            >
              {SHOTS.map((s) => {
                const isActive = s.id === current.id
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    data-active={isActive}
                    onClick={() => setActiveId(s.id)}
                    className={`apple-segment-btn btn-press shrink-0 cursor-pointer whitespace-nowrap px-3 py-1.5 text-[12px] font-medium sm:px-4 sm:text-[13px] ${
                      isActive ? 'text-head' : 'text-dim hover:text-head'
                    }`}
                  >
                    {s.tab[lang]}
                  </button>
                )
              })}
            </div>
            <span
              className="font-mono2 hidden items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] text-faint sm:inline-flex"
              style={{ background: 'var(--surface)', borderColor: 'var(--surface-border)' }}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--mist)]" aria-hidden="true" />
              {t(theme === 'dark' ? strings['showcase.mode.dark'] : strings['showcase.mode.light'])}
            </span>
          </div>
        </Reveal>

        {/* 主展台：全宽无裁剪展示 README 实机高清渲染 */}
        <Reveal delay={60}>
          <figure className="apple-stage overflow-hidden">
            <button
              type="button"
              onClick={() => setZoomed(true)}
              aria-label={`${current.title[lang]} · ${t(strings['showcase.zoom'])}`}
              className="group relative block w-full cursor-zoom-in overflow-hidden text-start"
            >
              <picture>
                <source type="image/webp" srcSet={shotSrc(current)} />
                <img
                  key={`${current.id}-${lang}-${theme}`}
                  src={shotSrc(current)}
                  alt={current.alt[lang]}
                  width={current.width}
                  height={current.height}
                  decoding="async"
                  className="block h-auto w-full transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                />
              </picture>
              <span
                className="font-mono2 pointer-events-none absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium text-head opacity-0 shadow-sm backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100"
                style={{ background: 'var(--surface-strong)', borderColor: 'var(--surface-border)' }}
              >
                <Icon name="maximize" size={12} />
                {t(strings['showcase.zoom'])}
              </span>
            </button>

            <figcaption
              className="flex flex-col gap-3 border-t px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:gap-6"
              style={{ borderColor: 'var(--surface-border)' }}
            >
              <div className="min-w-0">
                <h3 className="text-[16.5px] font-bold tracking-[-0.015em] text-head">
                  {current.title[lang]}
                </h3>
                <p className="mt-1 max-w-3xl text-[13px] leading-[1.8] text-dim">
                  {current.desc[lang]}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomed(true)}
                className="btn-press font-mono2 inline-flex shrink-0 items-center gap-1.5 self-start rounded-full border px-3.5 py-1.5 text-[11.5px] font-medium text-dim transition-colors hover:border-[var(--mist)] hover:text-mist3 sm:self-center"
                style={{ background: 'var(--pill-bg)', borderColor: 'var(--surface-border)' }}
              >
                <Icon name="maximize" size={12} />
                {t(strings['showcase.zoom'])}
              </button>
            </figcaption>
          </figure>
        </Reveal>

        {/* 四联缩略图预览带：一眼看清全部 4 张高清渲染，点击无缝切主画面 */}
        <Reveal delay={110} className="mt-5">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {SHOTS.map((s) => {
              const isActive = s.id === current.id
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setActiveId(s.id)}
                  aria-pressed={isActive}
                  className={`apple-card btn-press group flex flex-col overflow-hidden p-2 text-start transition-all ${
                    isActive
                      ? 'ring-2 ring-[var(--mist)] ring-offset-2 ring-offset-[var(--bg)]'
                      : 'opacity-80 hover:opacity-100'
                  }`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[var(--bg-2)]">
                    <picture>
                      <source type="image/webp" srcSet={shotSrc(s)} />
                      <img
                        src={shotSrc(s)}
                        alt={s.alt[lang]}
                        width={s.width}
                        height={s.height}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </picture>
                  </div>
                  <div className="px-1.5 pb-1 pt-2.5">
                    <div className={`text-[12.5px] font-semibold ${isActive ? 'text-mist3' : 'text-head'}`}>
                      {s.tab[lang]}
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* 官方收录 */}
        <Reveal delay={140} className="mt-8">
          <div className="apple-card relative grid gap-6 overflow-visible p-6 sm:p-7 md:grid-cols-[1fr_256px] md:items-center">
            <div>
              <h3 className="text-[19px] font-bold leading-snug tracking-[-0.015em] text-head">
                {t(strings['showcase.featured.title'])}
              </h3>
              <p className="mt-2 max-w-xl text-[13.5px] leading-[1.85] text-dim">
                {t(strings['showcase.featured.desc'])}
              </p>
            </div>
            <a
              href="https://github.com/ccch1mneyyy/dsh-TUI#-官方收录"
              target="_blank"
              rel="noreferrer"
              className="wechat-preview btn-press rounded-xl"
            >
              <picture>
                <source type="image/avif" srcSet={fix('./shots/wechat-official-480.avif')} />
                <source type="image/webp" srcSet={fix('./shots/wechat-official-480.webp')} />
                <img
                  src={fix('./shots/wechat-official.png')}
                  alt={t(strings['showcase.featured.alt'])}
                  loading="lazy"
                  decoding="async"
                  width="1870"
                  height="1438"
                  className="img-outline w-full rounded-xl"
                />
              </picture>
              <span className="wechat-pop" aria-hidden="true">
                <img
                  src={fix('./shots/wechat-official.png')}
                  alt=""
                  width="1870"
                  height="1438"
                  className="img-outline"
                />
              </span>
            </a>
          </div>
        </Reveal>
      </div>

      {/* 全屏灯箱 */}
      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={current.title[lang]}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setZoomed(false)}
        >
          <div
            className="relative max-h-[92vh] max-w-6xl overflow-hidden rounded-2xl border border-white/15 bg-[var(--panel)] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setZoomed(false)}
              aria-label={t(strings['showcase.close'])}
              className="btn-press absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-black/60 text-white backdrop-blur-md transition-colors hover:bg-black/80"
            >
              <Icon name="x" size={16} weight={2} />
            </button>
            <img
              src={shotSrc(current)}
              alt={current.alt[lang]}
              className="block max-h-[82vh] w-auto max-w-full object-contain"
            />
            <div className="border-t border-[var(--surface-border)] px-5 py-3.5 text-[13px] text-dim">
              <span className="font-semibold text-head">{current.title[lang]}</span>
              <span className="mx-2 text-faint">·</span>
              {current.desc[lang]}
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
