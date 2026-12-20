import Icon from '../components/Icon'
import Reveal from '../components/Reveal'
import SectionHead from '../components/SectionHead'
import { FAQ_ITEMS, strings, useLang, useT } from '../i18n'

const FAQS = FAQ_ITEMS

export default function Faq() {
  const lang = useLang()
  const t = useT()
  return (
    <section id="faq" className="py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-page">
        <SectionHead
          title={t(strings['faq.title'])}
          desc={t(strings['faq.desc'])}
        />

        {/* 单列：问答是纵向阅读的列表。 */}
        <Reveal>
          <div className="apple-card divide-y divide-[var(--line-soft)] overflow-hidden">
            {FAQS.map((item) => (
              <details key={item.question.zh} className="faq-item group">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 px-6 py-5 transition-colors hover:bg-[var(--panel-2)]/70 [&::-webkit-details-marker]:hidden">
                  <span className="text-[15.5px] font-semibold tracking-[-0.01em] text-head">
                    {item.question[lang]}
                  </span>
                  <span
                    className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border text-mist transition-colors group-hover:border-[var(--mist)]/40"
                    style={{ background: 'var(--pill-bg)', borderColor: 'var(--surface-border)' }}
                  >
                    <Icon
                      name="chevron-down"
                      size={15}
                      weight={2}
                      className="transition-transform duration-200 ease-out group-open:-rotate-180"
                    />
                  </span>
                </summary>
                {/* 答案单独收窄：保持舒适阅读行长 */}
                <p className="faq-answer max-w-3xl px-6 pb-6 text-[14px] leading-[1.9] text-dim">
                  {item.answer[lang]}
                </p>
              </details>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  )
}
