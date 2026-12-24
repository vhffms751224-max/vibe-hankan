// 실제 내는 가격: 할인가가 있으면 할인가, 없으면 정가
export const getFinalPrice = (product) => product.salePrice ?? product.price

// 상품 목록 화면의 가격대 버튼 5개
// id    : 주소에 남는 이름 (예: #/products?price=1000)
// match : 이 가격대에 보여 줄 상품인지 고르는 조건
const productPrices = [
  { id: 'all', name: '전체', match: () => true },
  ...[1000, 2000, 3000, 5000].map((price) => ({
    id: String(price),
    name: `${price.toLocaleString('ko-KR')}원`,
    match: (product) => getFinalPrice(product) === price,
  })),
]

export default productPrices
