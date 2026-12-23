import { useState } from 'react'
import { ArrowUpRight, CirclePlay } from 'lucide-react'
import { MODES, WIN_CONDITIONS, WIN_NOTE, linksFor } from '../content'
import { useI18n } from '../i18n'
import { handleTabKeys } from '../lib/hooks'
import { useVideo } from '../lib/video'
import { Block, SectionHeading } from './ui'

const DEFAULT_MODE = MODES.findIndex((m) => m.id === 'standard')

export default function Modes() {
  const { t, tf, kw, lang } = useI18n()
  const L = linksFor(lang)
  const [index, setIndex] = useState(DEFAULT_MODE)
  const openVideo = useVideo()
  const mode = MODES[index]

  return (
    <section className="section" id="modes">
      <div className="container">
        <SectionHeading
          title={t('6 种模式')}
          lead={t('默认打满 15 轮按估值排名，约 20 分钟一局。每个模式都配了一段一两分钟的玩法讲解。')}
        />

        <Block>
          <div className="modes">
            <div className="modes__list" role="tablist" aria-label={t('游戏模式')} aria-orientation="vertical">
              {MODES.map((m, i) => {
                const TabIcon = m.icon
                return (
                  <button
                    key={m.id}
                    type="button"
                    role="tab"
                    id={`mode-tab-${m.id}`}
                    aria-selected={i === index}
                    aria-controls="mode-panel"
                    tabIndex={i === index ? 0 : -1}
                    className="mode-tab"
                    onClick={() => setIndex(i)}
                    onKeyDown={(e) => handleTabKeys(e, i, MODES.length, setIndex)}
                  >
                    <TabIcon size={20} aria-hidden="true" />
                    <span className="mode-tab__text">
                      <b>{t(m.name)}</b>
                      <small>{t(m.tag)}</small>
                    </span>
                  </button>
                )
              })}
            </div>

            <div
              className={`mode-panel tone-${mode.tone}`}
              role="tabpanel"
              id="mode-panel"
              aria-labelledby={`mode-tab-${mode.id}`}
            >
              <div className="mode-panel__head">
                <div>
                  <h3>{t(mode.name)}</h3>
                  <span className="mode-badge">{t(mode.tag)}</span>
                </div>
              </div>
              <p className="mode-panel__desc">{kw(t(mode.desc))}</p>
              <dl className="facts">
                <div className="fact">
                  <dt>{t('时长')}</dt>
                  <dd>{kw(t(mode.pace))}</dd>
                </div>
                <div className="fact">
                  <dt>{t('适合')}</dt>
                  <dd>{kw(t(mode.fit))}</dd>
                </div>
                <div className="fact">
                  <dt>{t('规则复杂度')}</dt>
                  <dd>
                    <span className="meter" role="img" aria-label={`${mode.level} / 5`}>
                      {[1, 2, 3, 4, 5].map((n) => (
                        <i key={n} className={n <= mode.level ? 'is-on' : undefined} />
                      ))}
                    </span>
                  </dd>
                </div>
              </dl>
              <div className="mode-panel__actions">
                <button type="button" className="btn btn--primary" onClick={() => openVideo(mode.video)}>
                  <CirclePlay size={18} aria-hidden="true" />
                  {tf('看{0}讲解', t(mode.name))}
                  <span className="btn__meta btn__meta--on-primary">
                    {mode.video.duration}
                    {lang !== 'zh' && ` · ${t('中文')}`}
                  </span>
                </button>
                <a className="btn btn--secondary" href={L.play} target="_blank" rel="noopener noreferrer">
                  {t('开一局试试')}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </Block>

        <div className="wins">
          {WIN_CONDITIONS.map((w) => {
            return (
              <Block key={w.title} fill>
                <div className="win">
                  <div>
                    <h4>{t(w.title)}</h4>
                    <p>{kw(t(w.desc))}</p>
                  </div>
                </div>
              </Block>
            )
          })}
        </div>
        <p className="wins__note">{kw(t(WIN_NOTE))}</p>
      </div>
    </section>
  )
}
