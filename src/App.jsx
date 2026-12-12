import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Designs from './pages/Designs.jsx'
import DesignDetail from './pages/DesignDetail.jsx'
import Collections from './pages/Collections.jsx'
import Studio from './pages/Studio.jsx'
import MoodboardPage from './pages/MoodboardPage.jsx'
import NotFound from './pages/NotFound.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/designs" element={<Designs />} />
          <Route path="/designs/:id" element={<DesignDetail />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/studio" element={<Studio />} />
          <Route path="/moodboard" element={<MoodboardPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
