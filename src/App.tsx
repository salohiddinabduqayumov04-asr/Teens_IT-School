import { MotionConfig } from 'framer-motion'
import { EnrollmentModal } from './components/EnrollmentModal'
import { Navbar } from './components/Navbar'
import { PageLoader } from './components/PageLoader'
import { SettingsModal } from './components/SettingsModal'
import { BackToTop, ScrollProgress } from './components/ScrollUtilities'
import { EnrollmentProvider } from './contexts/EnrollmentContext'
import { SettingsProvider, useSettings } from './contexts/SettingsContext'
import { About } from './sections/About'
import { Contact } from './sections/Contact'
import { Courses } from './sections/Courses'
import { EnrollBanner } from './sections/EnrollBanner'
import { Footer } from './sections/Footer'
import { Hero } from './sections/Hero'
import { Teachers } from './sections/Teachers'
import { TechMarquee } from './sections/TechMarquee'

function Site() {
  const { animations } = useSettings()

  return (
    <MotionConfig reducedMotion={animations ? 'user' : 'always'}>
      <a href="#main" className="skip-link">
        Asosiy kontentga o‘tish
      </a>

      <div className="site-backdrop" aria-hidden="true">
        <span className="site-aurora site-aurora--one" />
        <span className="site-aurora site-aurora--two" />
        <span className="site-aurora site-aurora--three" />
        <span className="site-grain" />
      </div>

      <PageLoader />
      <ScrollProgress />
      <Navbar />

      <main id="main">
        <Hero />
        <TechMarquee />
        <About />
        <Courses />
        <Teachers />
        <EnrollBanner />
        <Contact />
      </main>

      <Footer />
      <BackToTop />
      <SettingsModal />
      <EnrollmentModal />
    </MotionConfig>
  )
}

export default function App() {
  return (
    <SettingsProvider>
      <EnrollmentProvider>
        <Site />
      </EnrollmentProvider>
    </SettingsProvider>
  )
}
