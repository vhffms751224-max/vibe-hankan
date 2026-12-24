import '../styles/ProductList.css'
import products from '../data/products.js'
import ProductGrid from './ProductGrid.jsx'
import { PRODUCT_LIST_ID } from './HeroBanner.jsx'

// 메인의 상품 영역 (hero 3번째 버튼이 이 id 로 이동한다)
function ProductList() {
  return (
    <section id={PRODUCT_LIST_ID} className="product-list">
      <div className="product-list__inner">
        <h2 className="product-list__title">한칸살림 상품</h2>
        <ProductGrid products={products} />
      </div>
    </section>
  )
}

export default ProductList
