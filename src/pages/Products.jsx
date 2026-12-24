import { useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import Header from '../components/Header.jsx'
import ProductGrid from '../components/ProductGrid.jsx'
import ProductSearch from '../components/ProductSearch.jsx'
import ProductTabs from '../components/ProductTabs.jsx'
import products from '../data/products.js'
import productSorts from '../data/productSorts.js'
import productPrices from '../data/productPrices.js'
import productTabs, { getProductsPath } from '../data/productTabs.js'
import '../styles/Products.css'

// 상품 목록 화면 (#/products)
// 고른 tab 과 가격대는 주소(?tab=...&price=...)에 있어서 새로고침해도 그대로다.
function Products() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  // 고른 정렬과 검색어. tab 을 바꿔도 이 화면에 있는 동안 유지된다
  const [sortId, setSortId] = useState('default')
  const [query, setQuery] = useState('')
  // 주소에 tab, 가격대가 없거나 모르는 이름이면 '전체'
  const activeTab = productTabs.find((tab) => tab.id === searchParams.get('tab')) ?? productTabs[0]
  const activePrice =
    productPrices.find((price) => price.id === searchParams.get('price')) ?? productPrices[0]
  const activeSort = productSorts.find((sort) => sort.id === sortId)
  // 앞뒤 빈칸과 영문 대소문자는 구분하지 않는다
  const keyword = query.trim()
  const tabProducts = products.filter(activeTab.match)
  // filter 가 새 배열을 만들기 때문에 원래 상품 데이터의 순서는 바뀌지 않는다
  const visibleProducts = tabProducts
    .filter(activePrice.match)
    .filter((product) => product.name.toLowerCase().includes(keyword.toLowerCase()))
    .sort(activeSort.compare)

  // 조건 지우기: tab, 검색, 가격대를 처음으로 (정렬은 그대로)
  const handleReset = () => {
    setQuery('')
    navigate(getProductsPath('all'))
  }

  // 상품이 없을 때 안내 문구
  let emptyMessage = '준비 중인 상품입니다.' // tab 자체에 상품이 없을 때
  if (tabProducts.length > 0) {
    emptyMessage =
      activePrice.id === 'all' ? '검색 결과가 없습니다' : '조건에 맞는 상품이 없습니다'
  }

  return (
    <>
      <Header />
      <main className="products-page">
        <h1 className="products-page__title">전체 상품</h1>
        <ProductTabs
          items={productTabs}
          activeId={activeTab.id}
          getPath={(tabId) => getProductsPath(tabId, activePrice.id)}
          label="상품 카테고리"
        />
        <div className="products-page__filters">
          <ProductSearch value={query} onChange={setQuery} />
          <ProductTabs
            items={productPrices}
            activeId={activePrice.id}
            getPath={(priceId) => getProductsPath(activeTab.id, priceId)}
            label="가격대"
          />
        </div>
        <div className="products-page__bar">
          <p className="products-page__count" role="status">
            {activeTab.name}
            {keyword && `, ${keyword}`} {visibleProducts.length}개
          </p>
          <select
            className="products-page__sort"
            aria-label="정렬"
            value={sortId}
            onChange={(event) => setSortId(event.target.value)}
          >
            {productSorts.map((sort) => (
              <option key={sort.id} value={sort.id}>
                {sort.name}
              </option>
            ))}
          </select>
        </div>
        {visibleProducts.length > 0 ? (
          // key: tab 이나 가격대가 바뀌면 열려 있던 상세 modal 도 닫힌다
          <ProductGrid key={`${activeTab.id}-${activePrice.id}`} products={visibleProducts} />
        ) : (
          <div className="products-page__empty">
            <p className="products-page__empty-text">{emptyMessage}</p>
            {activePrice.id !== 'all' && (
              <button type="button" className="products-page__reset" onClick={handleReset}>
                조건 지우기
              </button>
            )}
          </div>
        )}
      </main>
    </>
  )
}

export default Products
