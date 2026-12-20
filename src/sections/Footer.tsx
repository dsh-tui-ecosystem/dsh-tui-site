import PixelWhale from '../components/PixelWhale'
import DeepyMark from '../components/DeepyMark'
import CommandLine from '../components/CommandLine'
import { FOOTER_GROUPS, strings, useLang, useT } from '../i18n'

const INSTALL = 'npm install -g @deepseek-ai/dsh @deepseek-harness-tui/dsh-tui'

const LINK_GROUPS = FOOTER_GROUPS


export default function Footer() {
  const lang = useLang()
  const t = useT()
  return (
    <footer className="border-t" style={{ borderColor: 'var(--surface-border)' }}>
      {/* CTA */}
      <div className="relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--glow-1) 0%, transparent 70%)' }}
        />
        <div className="relative mx-auto flex max-w-6xl flex-col items-stretch px-page py-20 text-start sm:items-center sm:py-24 sm:text-center">
          <PixelWhale className="h-auto w-[108px] sm:mx-auto" />
          <h2 className="mt-7 text-[28px] font-bold tracking-[-0.025em] text-head sm:text-[36px]">
            {t(strings['footer.cta.title'])}
          </h2>
          <p className="mt-2.5 text-[14.5px] text-dim">{t(strings['footer.cta.sub'])}</p>
          <CommandLine command={INSTALL} className="mt-8 w-full max-w-xl text-start" />
        </div>
      </div>

      {/* links */}
      <div className="border-t" style={{ borderColor: 'var(--surface-border)', background: 'var(--bg-2-glass)' }}>
        <div className="mx-auto grid max-w-6xl gap-10 px-page py-14 sm:grid-cols-2 lg:grid-cols-[1.35fr_repeat(4,1fr)]">
          <div>
            <div className="flex items-center gap-2.5">
              <DeepyMark className="h-5 w-[31px]" />
              <span className="font-mono2 text-[14.5px] font-bold text-head">
                <span className="text-mist">dsh</span>-TUI
              </span>
            </div>
            <p className="mt-3.5 max-w-xs text-[13px] leading-[1.85] text-faint">
              {t(strings['footer.brand'])}
            </p>
          </div>
          {LINK_GROUPS.map((g) => (
            <div key={g.name.zh}>
              <div className="font-mono2 mb-3.5 text-[11px] font-semibold tracking-[0.16em] text-faint">
                {g.name[lang]}
              </div>
              <ul className="space-y-2.5">
                {g.links.map((l) => (
                  <li key={l.label.zh}>
                    <a
                      href={l.href}
                      {...(l.href.startsWith('#') ? {} : { target: '_blank', rel: 'noreferrer' })}
                      className="text-[13.5px] text-dim transition-colors hover:text-mist3"
                    >
                      {l.label[lang]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t" style={{ borderColor: 'var(--surface-border)' }}>
          <div className="font-mono2 mx-auto flex max-w-6xl flex-col gap-2 px-page py-5 text-[11.5px] text-faint sm:flex-row sm:items-center sm:justify-between">
            <span>© 2026 DSH-TUI Team</span>
          </div>
        </div>
      </div>
    </footer>
  )
}