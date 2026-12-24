import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <ScrollToTop />
      <Routes>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
      </Routes>
      {/* 어떤 화면이든 맨 아래에 footer 가 나온다 */}
      <Footer />
    </>
  )
}

export default App
