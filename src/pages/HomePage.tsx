import { useEffect } from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import About from '../components/About'
import Services from '../components/Services'
import Portfolio from '../components/Portfolio'
import SkillsResume from '../components/SkillsResume'
import Partners from '../components/Partners'
import Testimonials from '../components/Testimonials'
import Pricing from '../components/Pricing'
import FAQContact from '../components/FAQContact'
import Footer from '../components/Footer'

export default function HomePage() {
  useEffect(() => {
    document.body.classList.remove('dark-mode')
    window.scrollTo(0, 0)
  }, [])

  return (
    <div className="home-page">
      <Navbar dark={false} />
      <Hero dark={false} />
      <About dark={false} />
      <Services dark={false} />
      <Portfolio dark={false} />
      <SkillsResume dark={false} />
      <Partners dark={false} />
      <Testimonials dark={false} />
      <Pricing dark={false} />
      <FAQContact dark={false} />
      <Footer dark={false} />
    </div>
  )
}
