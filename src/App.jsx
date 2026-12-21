import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Footer from './components/Footer.jsx'

function App() {
  return (
    <>
      <Routes>
        <Route index element={<Home />} />
      </Routes>
      {/* 어떤 화면이든 맨 아래에 footer 가 나온다 */}
      <Footer />
    </>
  )
}

export default App
