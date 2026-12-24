// 실제 내는 가격: 할인가가 있으면 할인가, 없으면 정가
const getFinalPrice = (product) => product.salePrice ?? product.price
// 할인율 (0 ~ 1). 할인이 없으면 0
const getSaleRate = (product) => 1 - getFinalPrice(product) / product.price

// 상품 목록 화면의 정렬 4개
// compare : 두 상품의 순서를 정하는 규칙. 값이 같으면 기본순을 따른다
const productSorts = [
  { id: 'default', name: '기본순', compare: () => 0 },
  { id: 'price-low', name: '낮은 가격순', compare: (a, b) => getFinalPrice(a) - getFinalPrice(b) },
  { id: 'price-high', name: '높은 가격순', compare: (a, b) => getFinalPrice(b) - getFinalPrice(a) },
  { id: 'sale-rate', name: '할인율순', compare: (a, b) => getSaleRate(b) - getSaleRate(a) },
]

export default productSorts
