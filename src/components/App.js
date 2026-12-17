import Navbar from './Navbar.js'
import Footer from './Footer.js'
import Home from './Home.js'
import About from './About.js'
import ServicesPage from './ServicesPage.js'
import Stories from './Stories.js'
import StoryDetail from './StoryDetail.js'
import Contact from './Contact.js'
import PageTitle from './PageTitle.js'
import {BrowserRouter as Router, Route, Routes} from 'react-router-dom';
import { useEffect } from 'react'
import Appointment from './Appointment.js'

function App() {
  useEffect(() => {
    (async () => {
        // Dynamically load Isotope
        const PureCounter = (await import('@srexi/purecounterjs')).default;
        new PureCounter();
    })();
}, []);
  return (
    <>
    <Router>
      <Navbar/>
      <PageTitle />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="home" element={<Home/>} />
        <Route path="about" element={<About/>}/>
        <Route path="services" element={<ServicesPage/>}/>
        <Route path="stories" element={<Stories/>}/>
        <Route path="stories/:slug" element={<StoryDetail/>}/>
        <Route path="contact" element={<Contact/>} />
        <Route path="appointment" element={<Appointment/>} />
      </Routes>
    </Router>
    <Footer/>
    </>

  );
}

export default App;
