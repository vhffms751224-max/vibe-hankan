import { useCallback, useRef, useState } from 'react'
import '../styles/ProductList.css'
import ProductCard from './ProductCard.jsx'
import ProductModal from './ProductModal.jsx'

// 상품 card grid + 상세 modal (메인과 상품 목록 화면이 같이 쓴다)
// card 를 누르면 상품 상세 modal 이 열린다.
function ProductGrid({ products }) {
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
    <>
      <div className="product-list__grid">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} onOpen={openModal} />
        ))}
      </div>

      {selectedProduct && <ProductModal product={selectedProduct} onClose={closeModal} />}
    </>
  )
}

export default ProductGrid
