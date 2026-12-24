import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import '../styles/ProductTabs.css'
import productTabs, { getProductsPath } from '../data/productTabs.js'

// 카테고리 tab. 누르면 주소가 바뀌고, 주소에 맞는 상품만 보인다.
function ProductTabs({ activeId }) {
  const listRef = useRef(null)

  // 휴대폰에서 고른 tab 이 화면 밖에 있으면 가운데로 밀어 보여 준다
  useEffect(() => {
    const list = listRef.current
    const active = list.querySelector('[aria-current]')
    list.scrollLeft = active.offsetLeft - (list.clientWidth - active.offsetWidth) / 2
  }, [activeId])

  return (
    <nav ref={listRef} className="product-tabs" aria-label="상품 카테고리">
      {productTabs.map((tab) => (
        <Link
          key={tab.id}
          to={getProductsPath(tab.id)}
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
