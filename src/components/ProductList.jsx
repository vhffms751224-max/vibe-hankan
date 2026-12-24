import '../styles/ProductList.css'
import products from '../data/products.js'
import ProductGrid from './ProductGrid.jsx'

// 메인의 상품 영역
function ProductList() {
  return (
    <section className="product-list">
      <div className="product-list__inner">
        <h2 className="product-list__title">한칸살림 상품</h2>
        <ProductGrid products={products} />
      </div>
    </section>
  )
}

export default ProductList
