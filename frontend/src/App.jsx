import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import AboutSection from './components/AboutSection'
import Milestones from './components/Milestones'
import OurCompany from './components/OurCompany'
import OurPackages from './components/OurPackages'
import OurHotels from './components/OurHotels'
import HolidayPackages from './components/HolidayPackages'

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Services />
      <AboutSection />
      {/* <OurPackages /> */}
      {/* <OurHotels /> */}
      {/* <HolidayPackages /> */}
      <Milestones />
      <OurCompany />
    </>
  )
}

export default App
