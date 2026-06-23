import { Routes, Route } from 'react-router'
import Navbar from './sections/Navbar'
import Footer from './sections/Footer'
import Home from './pages/Home'
import Gallery from './pages/Gallery'
import Culture from './pages/Culture'
import History from './pages/History'
import Chiefdom from './pages/Chiefdom'
import Contact from './pages/Contact'
import Login from './pages/Login'

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/culture" element={<Culture />} />
          <Route path="/history" element={<History />} />
          <Route path="/chiefdom" element={<Chiefdom />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App
