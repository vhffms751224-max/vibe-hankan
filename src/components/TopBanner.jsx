import { useState } from 'react'
import '../styles/TopBanner.css'

// 띠배너를 닫았다는 것을 브라우저(Session storage)에 기억할 때 쓰는 이름
const STORAGE_KEY = 'topBannerClosed'

// 브라우저 설정으로 저장소가 막혀 있어도 화면이 멈추지 않게 try 로 감싼다
function readClosed() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === 'true'
  } catch {
    return false
  }
}

function saveClosed() {
  try {
    sessionStorage.setItem(STORAGE_KEY, 'true')
  } catch {
    // 저장하지 못해도 이번 화면에서는 그대로 닫힌다
  }
}

function TopBanner() {
  // 처음에는 보이고, 이미 닫은 적이 있으면 처음부터 숨긴다
  const [isClosed, setIsClosed] = useState(readClosed)

  const handleClose = () => {
    saveClosed()
    setIsClosed(true)
  }

  if (isClosed) return null

  return (
    <aside className="top-banner" aria-label="혜택 안내">
      <p className="top-banner__text">첫 주문 배송비 무료</p>
      <button type="button" className="top-banner__close" aria-label="띠배너 닫기" onClick={handleClose}>
        <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      </button>
    </aside>
  )
}

export default TopBanner
