import { ChevronRight, Layers, Play } from 'lucide-react'
import { VIDEOS, img } from '../content'
import { useI18n } from '../i18n'
import { useVideo } from '../lib/video'
import { Block, SectionHeading, ZhOnly } from './ui'

export default function Videos() {
  const { t, tf, kw } = useI18n()
  const openVideo = useVideo()
  const trailer = VIDEOS.trailer

  return (
    <section className="section" id="videos">
      <div className="container">
        <SectionHeading
          title={t('宣传片和玩法讲解')}
          lead={t('宣传片 3 分 25 秒，从序章「韩叔的出师考」讲起。想直接学规则，看 5 分钟的玩法讲解。')}
        />

        <div className="videos">
          <Block>
            <div className="poster-card">
              <button
                type="button"
                className="poster"
                onClick={() => openVideo(trailer)}
                aria-label={tf('播放{0}，时长 {1}', t(trailer.title), trailer.duration)}
              >
                <img
                  src={img('cover.webp')}
                  width={1600}
                  height={900}
                  loading="lazy"
                  decoding="async"
                  alt={t('云上大亨宣传片封面：四位卡通角色在云服务棋盘上争夺 User Group 冠军奖杯')}
                />
                <span className="poster__play" aria-hidden="true">
                  <Play size={30} fill="currentColor" />
                </span>
              </button>
              <div className="poster-card__meta">
                <div>
                  <b>
                    {kw(t(trailer.title))}
                    <ZhOnly />
                  </b>
                  <span>{kw(t(trailer.note ?? ''))}</span>
                </div>
                <span className="duration">{trailer.duration}</span>
              </div>
            </div>
          </Block>

          <div className="video-list">
            {[VIDEOS.teaser, VIDEOS.guide].map((v) => (
              <Block key={v.id} fill>
                <button type="button" className="video-item" onClick={() => openVideo(v)}>
                  <Play size={18} fill="currentColor" aria-hidden="true" />
                  <span className="video-item__text">
                    <b>
                      {kw(t(v.title))}
                      <ZhOnly />
                    </b>
                    <small>{kw(t(v.note ?? ''))}</small>
                  </span>
                  <span className="duration">{v.duration}</span>
                </button>
              </Block>
            ))}
            <Block fill>
              <a className="video-item" href="#modes">
                <Layers size={18} aria-hidden="true" />
                <span className="video-item__text">
                  <b>
                    {t('6 个模式的玩法讲解')}
                    <ZhOnly />
                  </b>
                  <small>{t('每个一两分钟，挑一个最对胃口的')}</small>
                </span>
                <ChevronRight size={18} aria-hidden="true" className="video-item__chev" />
              </a>
            </Block>
          </div>
        </div>
      </div>
    </section>
  )
}
