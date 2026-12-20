import SectionHead from '../components/SectionHead'
import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import { GUIDE_CARDS, strings, useLang, useT } from '../i18n'

const GUIDES = GUIDE_CARDS

export default function Guides() {
  const lang = useLang()
  const t = useT()
  return (
    <section id="guides" className="py-24 sm:py-28" style={{ background: 'var(--bg-2-glass)' }}>
      <div className="mx-auto max-w-6xl px-page">
        <SectionHead
          title={t(strings['guides.title'])}
          desc={t(strings['guides.desc'])}
        />
        <div className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
          {GUIDES.map((guide, i) => (
            <Reveal key={guide.href} delay={i * 60} variant="pop">
              <a
                href={guide.href}
                className="apple-card apple-card-hover group relative flex h-full flex-col p-6"
              >
                <span
                  aria-hidden="true"
                  className="font-mono2 absolute right-5 top-5 rounded-full border px-2.5 py-0.5 text-[10.5px] font-medium text-faint transition-colors group-hover:border-[var(--mist)]/40 group-hover:text-mist2"
                  style={{ background: 'var(--pill-bg)', borderColor: 'var(--surface-border)' }}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="pr-12 text-[16.5px] font-bold tracking-[-0.015em] text-head transition-colors group-hover:text-mist3">
                  {guide.title[lang]}
                </h3>
                <p className="mt-2.5 text-[13px] leading-[1.8] text-dim [text-wrap:pretty]">{guide.desc[lang]}</p>
                <span className="font-mono2 mt-auto inline-flex items-center gap-1.5 pt-5 text-[12px] font-medium text-mist2">
                  {t(strings['guides.more'])}
                  <Icon name="arrow-right" size={13} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
