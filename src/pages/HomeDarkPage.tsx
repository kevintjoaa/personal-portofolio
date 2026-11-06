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

export default function HomeDarkPage() {
  useEffect(() => {
    document.body.classList.add('dark-mode')
    window.scrollTo(0, 0)
    return () => {
      document.body.classList.remove('dark-mode')
    }
  }, [])

  return (
    <div className="home-dark-page">
      <Navbar dark={true} />
      <Hero dark={true} />
      <About dark={true} />
      <Services dark={true} />
      <Portfolio dark={true} />
      <SkillsResume dark={true} />
      <Partners dark={true} />
      <Testimonials dark={true} />
      <Pricing dark={true} />
      <FAQContact dark={true} />
      <Footer dark={true} />
    </div>
  )
}
