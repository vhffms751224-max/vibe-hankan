import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Products from './pages/Products.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'
import TopBanner from './components/TopBanner.jsx'
import WishlistProvider from './components/WishlistProvider.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <WishlistProvider>
      <ScrollToTop />
      {/* 어떤 화면이든 GNB 위에 띠배너가 나온다 */}
      <TopBanner />
      <Routes>
        <Route index element={<Home />} />
        <Route path="products" element={<Products />} />
      </Routes>
      {/* 어떤 화면이든 맨 아래에 footer 가 나온다 */}
      <Footer />
    </WishlistProvider>
  )
}

export default App
