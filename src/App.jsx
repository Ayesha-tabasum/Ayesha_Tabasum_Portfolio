
import './App.css'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import Projects from './pages/Projects/Projects'
import About from './pages/About/About'
import Home from './pages/Home/Home'
import Skills from './pages/Skills/Skills'
import Contact from './pages/Contact/Contact'

import { Route,Routes } from 'react-router-dom'

function App() {


  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/skills" element={<Skills />} />

        <Route path="/projects" element={<Projects />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      <Footer />


    </>
  )
}

export default App
