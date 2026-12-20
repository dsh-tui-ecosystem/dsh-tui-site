import SectionHead from '../components/SectionHead'
import Reveal from '../components/Reveal'
import CommandLine from '../components/CommandLine'
import Icon from '../components/Icon'
import BrandIcon from '../components/BrandIcon'
import { INSTALL_STEPS, strings, useLang, useT } from '../i18n'

const STEPS = INSTALL_STEPS

export default function Install() {
  const lang = useLang()
  const t = useT()
  return (
    <section id="install" className="py-24 sm:py-28" style={{ background: 'var(--bg-2-glass)' }}>
      <div className="mx-auto max-w-6xl px-page">
        <SectionHead
          title={t(strings['install.title'])}
          desc={t(strings['install.desc'])}
        />

        {/* 整合包安装（新手推荐） */}
        <Reveal delay={40}>
          <div
            className="apple-card mb-6 flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:p-7"
            style={{ borderColor: 'var(--surface-border-hover)' }}
          >
            <div className="min-w-0">
              <div className="mb-2 flex flex-col items-start gap-2 sm:flex-row sm:flex-wrap sm:items-center">
                <span
                  className="font-mono2 rounded-full border border-[var(--mist)]/40 px-2.5 py-0.5 text-[10.5px] font-semibold tracking-wide text-mist2"
                  style={{ background: 'var(--mist-wash)' }}
                >
                  NEW
                </span>
                <h3 className="text-[18px] font-bold leading-snug tracking-[-0.015em] text-head">
                  {t(strings['bundle.title'])}
                </h3>
              </div>
              <p className="max-w-2xl text-[13.5px] leading-[1.8] text-dim">{t(strings['bundle.desc'])}</p>
              <p className="font-mono2 mt-2 text-[11.5px] text-faint">{t(strings['bundle.note'])}</p>
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {[
                  { no: '1', txt: t(strings['bundle.step1']) },
                  { no: '2', txt: t(strings['bundle.step2']) },
                  { no: '3', txt: t(strings['bundle.step3']) },
                ].map((s) => (
                  <span
                    key={s.no}
                    className="font-mono2 flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11.5px] text-mist3"
                    style={{ background: 'var(--pill-bg)', borderColor: 'var(--surface-border)' }}
                  >
                    <span className="flex h-4 w-4 items-center justify-center rounded-full bg-[var(--mist-solid)] text-[9.5px] font-bold text-white">
                      {s.no}
                    </span>
                    {s.txt}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex shrink-0 flex-col items-stretch gap-2.5 sm:items-end">
              <a
                href="/downloads/dsh-tui-setup.zip"
                className="btn-press btn-shine whitespace-nowrap rounded-full bg-[var(--mist-solid)] px-6 py-3 text-center text-[14px] font-semibold text-white shadow-sm transition-colors hover:bg-[var(--mist-solid-hover)]"
              >
                {t(strings['bundle.download'])}
              </a>
              <a
                href="https://github.com/ccch1mneyyy/dsh-TUI/releases/latest/download/dsh-tui-setup.zip"
                target="_blank"
                rel="noreferrer"
                className="font-mono2 inline-flex items-center justify-center gap-1.5 text-center text-[11.5px] text-faint transition-colors hover:text-mist3 sm:justify-end"
              >
                <BrandIcon name="github" size={12} className="shrink-0" />
                {t(strings['bundle.mirror'])}
                <Icon name="arrow-up-right" size={11} className="shrink-0" />
              </a>
            </div>
          </div>
        </Reveal>

        <div className="grid gap-4 sm:gap-5 lg:grid-cols-3">
          {STEPS.map((s, i) => (
            <Reveal key={s.no} delay={i * 80} variant="pop">
              <div className="apple-card apple-card-hover flex h-full flex-col p-6">
                <div className="font-mono2 mb-4 flex items-center gap-3">
                  <span
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--mist)]/40 text-[13px] font-bold text-mist2"
                    style={{ background: 'var(--mist-wash)' }}
                  >
                    {s.no}
                  </span>
                  <span className="text-[15.5px] font-bold text-head">{s.title[lang]}</span>
                </div>
                <CommandLine command={s.cmd} tone="inset" />
                <p className="mt-3.5 text-[12.5px] leading-[1.75] text-faint">{s.note[lang]}</p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={160} className="mt-6">
          <div className="apple-card font-mono2 flex flex-col gap-2 px-6 py-4 text-[12px] text-dim sm:flex-row sm:flex-wrap sm:items-center sm:gap-5">
            <span className="text-mist2 font-semibold">{t(strings['install.alt.label'])}</span>
            <code className="text-mist3">sh install.sh</code>
            <span className="text-faint">{t(strings['install.alt.or'])}</span>
            <code className="break-words text-mist3">dsh plugin --profile dsh-tui add @deepseek-harness-tui/dsh-tui</code>
            <span className="text-faint">{t(strings['install.alt.or'])}</span>
            <a
              href="https://github.com/ccch1mneyyy/dsh-TUI/blob/main/docs/vscode.md"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-mist3 transition-colors hover:text-mist2"
            >
              {t(strings['install.alt.vscode'])}
              <Icon name="arrow-up-right" size={11} />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
