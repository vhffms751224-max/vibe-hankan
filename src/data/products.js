// 가상 상품 데이터 (상품 정보는 이 파일 한 곳에서만 고친다)
// id        : 이미지 파일 이름과 같다 → 이미지는 public/images/products/{id}.png
// price     : 정가 (가상 가격. 실제로 파는 값은 컨셉대로 1,000~5,000원)
// salePrice : 할인가. 할인이 없으면 null
// desc      : 상세 설명 한 줄
// stock     : 재고 개수. 0 이면 품절
// isNew     : 신상품이면 true → 'NEW' 뱃지
// isBest    : 베스트면 true → 'BEST' 뱃지
const productList = [
  // 수납
  { id: 'storage-basket', name: '수납 바구니', category: '수납', price: 2000, salePrice: null, stock: 24, isNew: false, isBest: false,
    desc: '책상 위 자잘한 물건을 한 번에 담아 두는 가벼운 바구니예요.' },
  { id: 'drawer-organizer', name: '서랍 정리함', category: '수납', price: 3000, salePrice: null, stock: 15, isNew: false, isBest: true,
    desc: '칸을 나눠 서랍 속 양말·속옷·충전기를 깔끔하게 정리해요.' },
  { id: 'folding-box', name: '접이식 수납함', category: '수납', price: 7000, salePrice: 5000, stock: 8, isNew: false, isBest: false,
    desc: '안 쓸 때는 납작하게 접어 두는 자취방 맞춤 수납함이에요.' },
  { id: 'hangers', name: '옷걸이 10개', category: '수납', price: 3000, salePrice: 2000, stock: 17, isNew: false, isBest: false,
    desc: '미끄럼 방지 홈이 있어 니트도 흘러내리지 않는 옷걸이 10개 묶음이에요.' },
  { id: 'pouch', name: '정리 파우치', category: '수납', price: 1000, salePrice: null, stock: 22, isNew: false, isBest: false,
    desc: '충전기·화장품·상비약을 가방 속에서 따로 챙기는 파우치예요.' },
  { id: 'cable-clip', name: '케이블 클립', category: '수납', price: 1000, salePrice: null, stock: 30, isNew: true, isBest: false,
    desc: '책상 모서리에 붙여 충전 선이 바닥으로 떨어지지 않게 잡아 줘요.' },

  // 주방
  { id: 'mug', name: '머그컵', category: '주방', price: 3000, salePrice: null, stock: 18, isNew: false, isBest: false,
    desc: '아침 커피부터 저녁 차까지, 손에 쏙 들어오는 기본 머그컵이에요.' },
  { id: 'spatula', name: '실리콘 주걱', category: '주방', price: 2000, salePrice: null, stock: 21, isNew: false, isBest: false,
    desc: '코팅 팬을 긁지 않는 실리콘 주걱, 볶음밥 한 끼에 딱이에요.' },
  { id: 'food-container', name: '밀폐용기 3종', category: '주방', price: 6000, salePrice: 5000, stock: 12, isNew: false, isBest: true,
    desc: '남은 반찬과 소분한 밥을 크기별로 담는 밀폐용기 3개 세트예요.' },
  { id: 'scrubber', name: '수세미 3개', category: '주방', price: 1000, salePrice: null, stock: 28, isNew: false, isBest: false,
    desc: '거품이 잘 나는 수세미 3개, 떨어질 때쯤 천 원으로 다시 채워요.' },
  { id: 'measuring-spoon', name: '계량스푼', category: '주방', price: 2000, salePrice: null, stock: 9, isNew: true, isBest: false,
    desc: '레시피대로 간 맞추기 쉬운 계량스푼 세트예요.' },
  { id: 'glass-cup', name: '유리컵 2개', category: '주방', price: 3000, salePrice: null, stock: 6, isNew: false, isBest: false,
    desc: '물도 주스도 잘 어울리는 투명한 유리컵 2개 세트예요.' },

  // 욕실
  { id: 'toothbrush-holder', name: '칫솔꽂이', category: '욕실', price: 2000, salePrice: null, stock: 14, isNew: false, isBest: false,
    desc: '물 빠짐 구멍이 있어 칫솔을 위생적으로 세워 두는 칫솔꽂이예요.' },
  { id: 'shower-ball', name: '샤워볼', category: '욕실', price: 1000, salePrice: null, stock: 27, isNew: false, isBest: false,
    desc: '적은 바디워시로도 거품이 풍성한 부드러운 샤워볼이에요.' },
  { id: 'towel', name: '극세사 수건', category: '욕실', price: 4000, salePrice: 3000, stock: 20, isNew: false, isBest: true,
    desc: '물기를 빠르게 흡수하고 금방 마르는 극세사 수건이에요.' },
  { id: 'bath-mat', name: '규조토 발매트', category: '욕실', price: 5000, salePrice: null, stock: 0, isNew: false, isBest: false,
    desc: '샤워 후 발 물기를 금방 말려 주는 규조토 발매트예요.' },
  { id: 'dispenser', name: '디스펜서 용기', category: '욕실', price: 2000, salePrice: null, stock: 11, isNew: false, isBest: false,
    desc: '리필 세제나 핸드워시를 옮겨 담아 욕실을 깔끔하게 맞춰요.' },
  { id: 'non-slip-mat', name: '미끄럼방지 매트', category: '욕실', price: 3000, salePrice: null, stock: 7, isNew: false, isBest: false,
    desc: '젖은 욕실 바닥에서도 미끄러지지 않게 잡아 주는 매트예요.' },

  // 문구
  { id: 'spring-note', name: '스프링 노트', category: '문구', price: 1000, salePrice: null, stock: 29, isNew: false, isBest: false,
    desc: '할 일·가계부·메모를 한 권에 적는 가벼운 스프링 노트예요.' },
  { id: 'gel-pen', name: '젤펜 3색', category: '문구', price: 2000, salePrice: null, stock: 19, isNew: false, isBest: false,
    desc: '부드럽게 써지는 검정·파랑·빨강 젤펜 3자루 세트예요.' },
  { id: 'sticky-notes', name: '포스트잇 세트', category: '문구', price: 1000, salePrice: null, stock: 26, isNew: false, isBest: false,
    desc: '냉장고·모니터에 붙여 두는 장보기·할 일 메모용 세트예요.' },
  { id: 'desk-calendar', name: '탁상 달력', category: '문구', price: 4000, salePrice: 3000, stock: 16, isNew: false, isBest: false,
    desc: '월세 날·공과금 날을 적어 두기 좋은 작은 탁상 달력이에요.' },
  { id: 'pencil-holder', name: '연필꽂이', category: '문구', price: 2000, salePrice: null, stock: 13, isNew: false, isBest: false,
    desc: '펜·가위·자를 한곳에 세워 책상 위를 넓게 쓰게 해 줘요.' },
  { id: 'masking-tape', name: '마스킹테이프 5종', category: '문구', price: 3000, salePrice: null, stock: 3, isNew: true, isBest: false,
    desc: '라벨 붙이기·다이어리 꾸미기에 쓰는 마스킹테이프 5가지 색이에요.' },
]

// image 는 public/images 안의 파일 경로 (앞에 / 없이 적는다)
// 화면에서 앞에 BASE_URL 을 붙여 배포 주소에서도 보이게 한다.
const products = productList.map((product) => ({
  ...product,
  image: `images/products/${product.id}.png`,
}))

export default products
