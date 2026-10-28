import About from '../../components/About/About'
import CertificationSection from '../../components/Certifications/CertificationSection'
import ContactCTA from '../../components/ContactCTA/ContactCTA'
import Hero from '../../components/Hero/Hero'
import OtherProjects from '../../components/Projects/OtherProjects'
import SelectedProjects from '../../components/Projects/SelectedProjects'
import Skills from '../../components/Skills/Skills'

const Home = () => (
  <>
    <Hero />
    <SelectedProjects variant="home" />
    <OtherProjects />
    <About />
    <Skills />
    <CertificationSection />
    <ContactCTA />
  </>
)

export default Home
