import { ArrowUpRight } from 'lucide-react'
import { AUTHOR_NOTE, PARTNERS, img } from '../content'
import { useI18n } from '../i18n'
import { Block, ZhOnly } from './ui'

export default function AuthorNote() {
  const { t, kw } = useI18n()
  return (
    <section className="section section--soft" id="story">
      <div className="container">
        <Block>
          <figure className="story">
            <div className="story__side">
              <h2>{t('作者寄语')}</h2>
              <span className="story__faces" aria-hidden="true">
                {PARTNERS.map((p) => (
                  <img key={p.name} src={img(p.img)} width={p.width} height={p.height} alt="" loading="lazy" decoding="async" />
                ))}
              </span>
            </div>
            <div className="story__body">
              <blockquote className="story__quote">
                {AUTHOR_NOTE.paragraphs.map((p) => (
                  <p key={p.slice(0, 12)}>{kw(t(p))}</p>
                ))}
              </blockquote>
              <figcaption className="story__sign">{kw(t(AUTHOR_NOTE.signature))}</figcaption>
              <a className="story__more" href={AUTHOR_NOTE.href} target="_blank" rel="noopener noreferrer">
                {t('阅读完整的作者寄语')}
                <ZhOnly />
                <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            </div>
          </figure>
        </Block>
      </div>
    </section>
  )
}
