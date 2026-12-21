import '../styles/HeroBanner.css'

// 버튼을 누르면 이동할 위치 이름.
// 다음에 만들 상품 목록 영역에 id="product-list" 를 붙이면 그곳으로 이동한다.
export const PRODUCT_LIST_ID = 'product-list'

// 배포 주소(base)에서도 이미지가 보이도록 BASE_URL 을 앞에 붙인다.
const heroImage = `${import.meta.env.BASE_URL}images/temp/hero-1.svg`

function HeroBanner() {
  const handleClick = () => {
    const target = document.getElementById(PRODUCT_LIST_ID)
    // 아직 목록이 없으면 아무 일도 하지 않는다.
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero" style={{ backgroundImage: `url(${heroImage})` }}>
      <div className="hero__inner">
        <h2 className="hero__title">천 원부터 채우는 내 방</h2>
        <p className="hero__desc">
          자취·1인 가구를 위한 1,000~5,000원 생활잡화, 퇴근길에 빠르게 골라 담아요.
        </p>
        <button type="button" className="hero__button" onClick={handleClick}>
          상품 보러 가기
        </button>
      </div>
    </section>
  )
}

export default HeroBanner
