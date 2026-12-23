import Hero from '@/components/hero'
import About from '@/components/about'
import Experience from '@/components/experience'
import Projects from '@/components/projects'
import Skills from '@/components/skills'
import Certifications from '@/components/certifications'
import SiteHeader from '@/components/site-header'
import Footer from '@/components/footer'
import { portfolioContent } from '@/lib/portfolio-content'

export default function Home() {
  return (
    <>
      <a href="#main-content" className="skip-link">{portfolioContent.skipLink}</a>
      <SiteHeader />
      <main id="main-content" className="font-sans" tabIndex={-1}>
      <Hero />
      <About />
      <Experience />
      <Certifications />
      <Projects />
      <Skills />
      <Footer />
      </main>
    </>
  )
}
