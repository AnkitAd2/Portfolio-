import React from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Navbar/Hero/Hero'
import About from './Components/About/About'
import Services from './Components/Services/Services'
import Footer from './Components/Portfolio/Footer'

const App = () => {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Services />
      <Footer />
    </div>
  )
}

export default App