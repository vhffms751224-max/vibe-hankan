import '../styles/ProductList.css'
import products from '../data/products.js'
import ProductCard from './ProductCard.jsx'
import { PRODUCT_LIST_ID } from './HeroBanner.jsx'

// 상품 card 6개를 grid 로 보여 주는 영역 (hero 버튼이 이 id 로 이동한다)
function ProductList() {
  return (
    <section id={PRODUCT_LIST_ID} className="product-list">
      <div className="product-list__inner">
        <h2 className="product-list__title">한칸살림 상품</h2>
        <div className="product-list__grid">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default ProductList
