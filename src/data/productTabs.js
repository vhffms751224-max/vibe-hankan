import categories from './categories.js'

// 상품 목록 화면의 tab 7개 (GNB 카테고리 메뉴도 같은 목록을 쓴다)
// id    : 주소에 남는 이름 (예: #/products?tab=storage)
// match : 이 tab 에 보여 줄 상품인지 고르는 조건
const productTabs = [
  { id: 'all', name: '전체', match: () => true },
  ...categories.map((category) => ({
    id: category.id,
    name: category.name,
    match: (product) => product.category === category.name,
  })),
  { id: 'best', name: '베스트', match: (product) => product.isBest },
  { id: 'new', name: '신상품', match: (product) => product.isNew },
]

// tab 과 가격대가 선택된 상품 목록 화면의 주소. '전체'는 주소에 적지 않는다.
// 예: /products, /products?tab=kitchen, /products?tab=kitchen&price=2000
export const getProductsPath = (tabId, priceId = 'all') => {
  const params = new URLSearchParams()
  if (tabId !== 'all') params.set('tab', tabId)
  if (priceId !== 'all') params.set('price', priceId)
  const search = params.toString()
  return search ? `/products?${search}` : '/products'
}

export default productTabs
