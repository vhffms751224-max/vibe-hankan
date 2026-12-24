import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import '../styles/ProductTabs.css'

// 카테고리 tab 과 가격대 버튼이 같이 쓰는 부품. 누르면 주소가 바뀌고, 주소에 맞는 상품만 보인다.
// items: 버튼 목록 / activeId: 고른 것 / getPath: 눌렀을 때 갈 주소 / label: 화면 낭독기용 이름
function ProductTabs({ items, activeId, getPath, label }) {
  const listRef = useRef(null)

  // 휴대폰에서 고른 버튼이 화면 밖에 있으면 가운데로 밀어 보여 준다
  useEffect(() => {
    const list = listRef.current
    const active = list.querySelector('[aria-current]')
    list.scrollLeft = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2
  }, [activeId])

  return (
    <nav ref={listRef} className="product-tabs" aria-label={label}>
      {items.map((tab) => (
        <Link
          key={tab.id}
          to={getPath(tab.id)}
          className={`product-tabs__tab${tab.id === activeId ? ' product-tabs__tab--active' : ''}`}
          aria-current={tab.id === activeId ? 'true' : undefined}
        >
          {tab.name}
        </Link>
      ))}
    </nav>
  )
}

export default ProductTabs
