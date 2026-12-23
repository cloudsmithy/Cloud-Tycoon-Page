import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Features from './components/Features'
import Showcase from './components/Showcase'
import Modes from './components/Modes'
import Expansions from './components/Expansions'
import Roles from './components/Roles'
import Learn from './components/Learn'
import Videos from './components/Videos'
import Events from './components/Events'
import AuthorNote from './components/AuthorNote'
import Changelog from './components/Changelog'
import Faq from './components/Faq'
import FinalCta from './components/FinalCta'
import Footer from './components/Footer'
import MobileCta from './components/MobileCta'
import { LightboxProvider } from './lib/lightbox'
import { VideoProvider } from './lib/video'
import { LangProvider, translate, type Lang } from './i18n'

export default function App({ lang }: { lang: Lang }) {
  // 带着小节锚点打开（比如刚切换完语言）时直接定位，不从页顶一路滚下来
  useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1))
    if (id) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' })
    document.documentElement.classList.add('is-ready')
  }, [])

  return (
    <LangProvider lang={lang}>
    <VideoProvider>
      <LightboxProvider>
      <a className="skip-link" href="#main">
        {translate(lang, '跳到正文')}
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Stats />
        <Features />
        <Showcase />
        <Modes />
        <Expansions />
        <Events />
        <Roles />
        <Learn />
        <Videos />
        <AuthorNote />
        <Changelog />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileCta />
      </LightboxProvider>
    </VideoProvider>
    </LangProvider>
  )
}
