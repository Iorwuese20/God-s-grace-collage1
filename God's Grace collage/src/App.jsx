import Navbar from './components/Navbar/Navbar'
import Hero from "./components/hero/Hero";
import Programs from "./components/programs/programs";
import Title from "./components/title/title";
import About from "./components/About/About";
import Campus from "./components/campus/campus";
import Testimonials from "./components/Testimonials/Testimonials";
import Contact from "./components/contact/contact"


function App() {

  return (
    <>
      <Navbar />
      <Hero />
      <div className="container">
        <Title subTitle='OUR PROGRAMS' title='What We Offer' />
        <Programs />
        <About />
        <Title subTitle='Gallery' title='Campus photos' />
        <Campus />
        <Title subTitle='Testimonials' title='What Our Students Say' />
        <Testimonials />
        <Title subTitle='Contact Us' title='GET IN TOUCH' />
      </div>
      <Contact />

      <div className="footer">
        <p>Copyright © 2024 God's Grace College. All rights reserved.</p>
      </div>
      
    </>
    
  )
}



export default App
