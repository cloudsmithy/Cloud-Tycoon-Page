import { ArrowUpRight } from 'lucide-react'
import { LATEST_UPDATE, LINKS, RELEASE } from '../content'
import { useI18n } from '../i18n'
import { ZhOnly } from './ui'

export default function Changelog() {
  const { t, kw } = useI18n()
  return (
    <section className="section section--strip" id="updates">
      <div className="container updates">
        <h2>{t('更新记录')}</h2>
        <p>
          <b>
            {RELEASE.version} · {t(LATEST_UPDATE.round)}
          </b>
          <span>{LATEST_UPDATE.date}</span>
          <br />
          {kw(t(LATEST_UPDATE.title))}
        </p>
        <a className="btn btn--secondary" href={LINKS.changelog} target="_blank" rel="noopener noreferrer">
          {t('查看完整更新说明')}
          <ZhOnly />
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  )
}
