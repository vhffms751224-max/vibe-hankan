// hero 슬라이드 3장 (컨셉: 자취·1인 가구가 휴대폰으로 빠르게 골라 담는 생활잡화점)
// tabId : 버튼을 누르면 열릴 상품 목록 tab (data/productTabs.js 의 id)
// priceId : 함께 고를 가격대 (data/productPrices.js 의 id). 없으면 '전체'
// image 는 public/images 안의 파일 경로 (앞에 / 없이 적는다)
const heroSlides = [
  {
    id: 1,
    title: '천 원부터 채우는 내 방',
    desc: '1,000~5,000원 생활잡화를 휴대폰으로 빠르게 골라 담아요.',
    button: '상품 보러가기',
    tabId: 'all',
    image: 'images/hero/hero-1.png',
  },
  {
    id: 2,
    title: '이번 주 신상 왔어요',
    desc: '퇴근길에 슬쩍 구경하고, 마음에 들면 가볍게 담아 가요.',
    button: '신상 구경하기',
    tabId: 'new',
    image: 'images/hero/hero-2.png',
  },
  {
    id: 3,
    title: '천 원이면 충분해요',
    desc: '떨어진 생활용품, 천 원짜리로 알뜰하게 채워요.',
    button: '1,000원 코너 가기',
    tabId: 'all',
    priceId: '1000',
    image: 'images/hero/hero-3.png',
  },
]

export default heroSlides
