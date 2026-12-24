import { useSearchParams } from 'react-router-dom'
import Header from '../components/Header.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import ProductTabs from '../components/ProductTabs.jsx'
import products from '../data/products.js'
import productTabs from '../data/productTabs.js'
import '../styles/Products.css'

// 상품 목록 화면 (#/products)
// 고른 tab 은 주소(?tab=...)에 있어서 새로고침해도 그대로다.
function Products() {
  const [searchParams] = useSearchParams()
  // 주소에 tab 이 없거나 모르는 이름이면 '전체'
  const activeTab = productTabs.find((tab) => tab.id === searchParams.get('tab')) ?? productTabs[0]
  const visibleProducts = products.filter(activeTab.match)

  return (
    <>
      <Header />
      <main className="products-page">
        <h1 className="products-page__title">전체 상품</h1>
        <ProductTabs activeId={activeTab.id} />
        <p className="products-page__count" role="status">
          {activeTab.name} {visibleProducts.length}개
        </p>
        {visibleProducts.length > 0 ? (
          // key: tab 이 바뀌면 열려 있던 상세 modal 도 닫힌다
          <ProductGrid key={activeTab.id} products={visibleProducts} />
        ) : (
          <p className="products-page__empty">준비 중인 상품입니다.</p>
        )}
      </main>
    </>
  )
}

export default Products
