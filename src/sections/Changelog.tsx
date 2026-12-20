import { useState } from 'react'
import SectionHead from '../components/SectionHead'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import BrandIcon from '../components/BrandIcon'
import { CHANGELOG_ENTRIES, strings, useLang, useT } from '../i18n'

const ENTRIES = CHANGELOG_ENTRIES
const INITIAL_COUNT = 5
const RELEASES = 'https://github.com/ccch1mneyyy/dsh-TUI/releases'

/** 更新动态：默认展示最新 5 个版本，历史版本按需展开，保持页面节奏轻盈。
 *  条目事实来自仓库 Release Notes 与 npm 发布记录。 */
export default function Changelog() {
  const lang = useLang()
  const t = useT()
  const [expanded, setExpanded] = useState(false)

  const visible = expanded ? ENTRIES : ENTRIES.slice(0, INITIAL_COUNT)
  const hiddenCount = ENTRIES.length - INITIAL_COUNT

  return (
    <section id="changelog" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-page">
        <SectionHead
          title={t(strings['changelog.title'])}
          desc={t(strings['changelog.desc'])}
        />

        <ol className="space-y-3.5">
          {visible.map((e, i) => {
            const isLatest = i === 0
            return (
              <Reveal key={e.version} as="li" variant="pop" delay={Math.min(i, 5) * 55}>
                <div
                  className={`apple-card apple-card-hover group flex flex-col gap-2.5 p-5 sm:flex-row sm:items-baseline sm:gap-8 sm:p-6 ${
                    isLatest ? 'ring-1 ring-[var(--mist)]/30' : ''
                  }`}
                >
                  <div className="font-mono2 flex shrink-0 items-center gap-2.5 sm:w-56">
                    <span
                      className={`h-2 w-2 shrink-0 rounded-full ${
                        isLatest ? 'bg-[var(--mist)]' : 'bg-[var(--line)]'
                      }`}
                      aria-hidden="true"
                    />
                    <span className="text-[14px] font-bold text-mist3">{e.version}</span>
                    <span className="tnum text-[11.5px] text-faint">{e.date}</span>
                    {isLatest && (
                      <span
                        className="rounded-full border border-[var(--mist)]/40 px-2 py-0.5 text-[10px] font-semibold tracking-wide text-mist2"
                        style={{ background: 'var(--mist-wash)' }}
                      >
                        LATEST
                      </span>
                    )}
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-[15.5px] font-bold tracking-[-0.01em] text-head transition-colors group-hover:text-mist3">
                      {e.title[lang]}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.85] text-dim">{e.desc[lang]}</p>
                  </div>
                </div>
              </Reveal>
            )
          })}
        </ol>

        <Reveal delay={100} className="mt-7 flex flex-wrap items-center gap-4">
          {hiddenCount > 0 && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="btn-press inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-[12.5px] font-medium text-head shadow-sm transition-colors hover:border-[var(--mist)] hover:text-mist3"
              style={{ background: 'var(--surface)', borderColor: 'var(--surface-border)' }}
            >
              <Icon
                name="chevron-down"
                size={14}
                className={`transition-transform duration-200 ${expanded ? 'rotate-180' : ''}`}
              />
              {expanded
                ? t(strings['changelog.collapse'])
                : t(strings['changelog.expand']).replace('{n}', String(hiddenCount))}
            </button>
          )}
          <a
            href={RELEASES}
            target="_blank"
            rel="noreferrer"
            className="group font-mono2 inline-flex items-center gap-1.5 text-[12.5px] text-mist2 transition-colors hover:text-mist3"
          >
            <BrandIcon name="github" size={14} />
            {t(strings['changelog.more'])}
            <Icon name="arrow-up-right" size={12} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </Reveal>
      </div>
    </section>
  )
}
