import React, { useEffect } from 'react'
import Navbar from './Components/Navbar/Navbar'
import Footer from './Components/Footer/Footer'
import Home from './Pages/Home/Home'

const App = () => {
  useEffect(() => {
    if (window && window.AOS && typeof window.AOS.init === 'function') {
      window.AOS.init({ duration: 800, easing: 'ease-in-out', once: true })
    }
  }, [])

  return (
    <>
      <Navbar />
      <Home />
      <Footer />
    </>
  )
}

export default App
