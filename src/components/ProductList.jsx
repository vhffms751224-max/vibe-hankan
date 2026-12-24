import { useCallback, useRef, useState } from 'react'
import '../styles/ProductList.css'
import products from '../data/products.js'
import ProductCard from './ProductCard.jsx'
import ProductModal from './ProductModal.jsx'
import { PRODUCT_LIST_ID } from './HeroBanner.jsx'

// 상품 card 를 grid 로 보여 주는 영역 (hero 버튼이 이 id 로 이동한다)
// card 를 누르면 상품 상세 modal 이 열린다.
function ProductList() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  // modal 을 열었던 card 의 버튼 (닫히면 여기로 초점을 돌려준다)
  const openerRef = useRef(null)

  const openModal = (product, opener) => {
    openerRef.current = opener
    setSelectedProduct(product)
  }

  const closeModal = useCallback(() => {
    setSelectedProduct(null)
    openerRef.current?.focus()
  }, [])

  return (
    <section id={PRODUCT_LIST_ID} className="product-list">
      <div className="product-list__inner">
        <h2 className="product-list__title">한칸살림 상품</h2>
        <div className="product-list__grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} onOpen={openModal} />
          ))}
        </div>
      </div>

      {selectedProduct && <ProductModal product={selectedProduct} onClose={closeModal} />}
    </section>
  )
}

export default ProductList
