import { FEATURES } from '../content'
import { useI18n } from '../i18n'
import { Block, SectionHeading } from './ui'

export default function Features() {
  const { t, kw } = useI18n()
  return (
    <section className="section" id="features">
      <div className="container">
        <SectionHeading
          title={t('怎么玩')}
          lead={t('规则和经典地产桌游差不多，但计费、容灾、故障和账单都照着真实的云来。')}
        />
        <div className="features">
          {FEATURES.map((f) => (
            <Block key={f.title} fill>
              <article className={`feature tone-${f.tone}`}>
                <h3>{kw(t(f.title))}</h3>
                <p>{kw(t(f.desc))}</p>
              </article>
            </Block>
          ))}
        </div>
      </div>
    </section>
  )
}
