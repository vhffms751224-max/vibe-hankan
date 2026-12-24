// 가상 상품 데이터 (상품 정보는 이 파일 한 곳에서만 고친다)
// id        : 이미지 파일 이름과 같다 → 지금은 임시 그림 public/images/temp/{id}.svg
// price     : 정가 (컨셉: 1,000~5,000원 생활잡화의 가상 가격)
// salePrice : 할인가. 할인이 없으면 null
// desc      : 상세 설명 한 줄
// stock     : 재고 개수. 0 이면 품절
// isNew     : 신상품이면 true → 'NEW' 뱃지
// isBest    : 베스트면 true → 'BEST' 뱃지
const productList = [
  // 수납
  { id: 'wall-hooks', name: '벽걸이 후크 4개', category: '수납', price: 1000, salePrice: null, stock: 28, isNew: false, isBest: true,
    desc: '문 뒤나 벽에 붙여 가방과 모자를 걸어 두는 후크 4개 묶음이에요.' },
  { id: 'slim-tray', name: '틈새 수납 트레이', category: '수납', price: 2000, salePrice: null, stock: 16, isNew: true, isBest: false,
    desc: '냉장고 옆이나 서랍 틈에 쏙 들어가는 좁고 긴 트레이예요.' },
  { id: 'vacuum-bag', name: '옷 압축팩 3장', category: '수납', price: 3000, salePrice: 2000, stock: 12, isNew: false, isBest: false,
    desc: '두꺼운 겨울옷 부피를 줄여 옷장 자리를 넓혀 주는 압축팩 3장이에요.' },
  { id: 'shoe-rack', name: '신발 정리대 2개', category: '수납', price: 3000, salePrice: null, stock: 9, isNew: false, isBest: false,
    desc: '신발을 위아래로 겹쳐 좁은 현관을 넓게 쓰는 정리대 2개예요.' },
  { id: 'underwear-organizer', name: '속옷 정리함', category: '수납', price: 5000, salePrice: null, stock: 7, isNew: false, isBest: false,
    desc: '속옷과 양말을 칸칸이 나눠 담아 아침에 바로 꺼내 입어요.' },
  { id: 'laundry-basket', name: '접이식 빨래 바구니', category: '수납', price: 5000, salePrice: null, stock: 5, isNew: false, isBest: false,
    desc: '빨래하는 날만 펼쳐 쓰고 평소엔 접어 세워 두는 바구니예요.' },

  // 주방
  { id: 'dishcloth', name: '행주 5장', category: '주방', price: 1000, salePrice: null, stock: 30, isNew: false, isBest: true,
    desc: '설거지 뒤 물기를 닦고 식탁도 훔치는 넉넉한 행주 5장이에요.' },
  { id: 'pot-stand', name: '냄비 받침', category: '주방', price: 1000, salePrice: null, stock: 25, isNew: false, isBest: false,
    desc: '라면 냄비를 식탁에 바로 올려도 걱정 없는 받침이에요.' },
  { id: 'tongs', name: '조리 집게', category: '주방', price: 2000, salePrice: null, stock: 18, isNew: false, isBest: false,
    desc: '고기 굽기부터 면 건지기까지 한 손으로 하는 조리 집게예요.' },
  { id: 'cutlery-set', name: '1인 수저 세트', category: '주방', price: 2000, salePrice: null, stock: 21, isNew: false, isBest: false,
    desc: '내 것 한 벌만 단출하게 갖추는 숟가락과 젓가락 세트예요.' },
  { id: 'cutting-board', name: '미니 도마', category: '주방', price: 3000, salePrice: null, stock: 14, isNew: true, isBest: false,
    desc: '좁은 싱크대에서도 과일과 채소를 가볍게 써는 작은 도마예요.' },
  { id: 'microwave-steamer', name: '전자레인지 찜기', category: '주방', price: 5000, salePrice: 3000, stock: 6, isNew: false, isBest: false,
    desc: '채소와 만두를 불 없이 전자레인지로 간편하게 쪄 먹어요.' },

  // 욕실
  { id: 'soap-dish', name: '비누 받침', category: '욕실', price: 1000, salePrice: null, stock: 23, isNew: false, isBest: false,
    desc: '물이 아래로 빠져 비누가 쉽게 무르지 않는 받침이에요.' },
  { id: 'rinse-cup', name: '양치컵', category: '욕실', price: 1000, salePrice: null, stock: 27, isNew: false, isBest: false,
    desc: '세면대 한쪽에 가볍게 올려 두고 쓰는 기본 양치컵이에요.' },
  { id: 'bathroom-brush', name: '욕실 청소솔', category: '욕실', price: 2000, salePrice: null, stock: 15, isNew: false, isBest: false,
    desc: '타일 사이와 세면대 물때를 쓱쓱 닦아 내는 청소솔이에요.' },
  { id: 'laundry-net', name: '세탁망 3종', category: '욕실', price: 3000, salePrice: 2000, stock: 19, isNew: false, isBest: true,
    desc: '속옷·니트·양말을 나눠 넣고 돌리는 크기별 세탁망 3개예요.' },
  { id: 'toilet-brush', name: '변기솔 세트', category: '욕실', price: 3000, salePrice: null, stock: 10, isNew: false, isBest: false,
    desc: '솔과 받침이 한 세트라 욕실 구석에 깔끔하게 세워 둬요.' },
  { id: 'suction-shelf', name: '흡착 선반', category: '욕실', price: 5000, salePrice: 3000, stock: 4, isNew: false, isBest: false,
    desc: '못 없이 벽에 붙여 샴푸와 바디워시를 올려 두는 선반이에요.' },

  // 문구
  { id: 'memo-pad', name: '떡메모지', category: '문구', price: 1000, salePrice: null, stock: 29, isNew: false, isBest: false,
    desc: '장보기 목록과 할 일을 적고 한 장씩 뜯어 쓰는 메모지예요.' },
  { id: 'clear-file', name: '투명 파일 5장', category: '문구', price: 1000, salePrice: null, stock: 26, isNew: false, isBest: false,
    desc: '계약서와 고지서를 종류별로 끼워 두는 투명 파일 5장이에요.' },
  { id: 'highlighter', name: '형광펜 4색', category: '문구', price: 2000, salePrice: null, stock: 17, isNew: false, isBest: false,
    desc: '중요한 날짜와 메모를 색깔별로 표시하는 형광펜 4색 세트예요.' },
  { id: 'scissors', name: '사무용 가위', category: '문구', price: 2000, salePrice: null, stock: 13, isNew: false, isBest: false,
    desc: '택배 상자부터 종이까지 집에 하나쯤 꼭 필요한 가위예요.' },
  { id: 'weekly-planner', name: '주간 플래너', category: '문구', price: 3000, salePrice: 2000, stock: 11, isNew: false, isBest: false,
    desc: '일주일 약속과 지출을 한눈에 보며 적는 플래너예요.' },
  { id: 'desk-mat', name: '데스크 매트', category: '문구', price: 5000, salePrice: null, stock: 3, isNew: true, isBest: false,
    desc: '책상 긁힘을 막고 노트북과 마우스를 편하게 쓰는 매트예요.' },
]

// image 는 public/images 안의 파일 경로 (앞에 / 없이 적는다)
// 진짜 사진을 public/images/products/{id}.png 로 모두 넣으면 아래 경로를 바꾼다.
// 화면에서 앞에 BASE_URL 을 붙여 배포 주소에서도 보이게 한다.
const products = productList.map((product) => ({
  ...product,
  image: `images/temp/${product.id}.svg`,
}))

export default products
