import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import heroSlides from '../data/heroSlides.js'
import { getProductsPath } from '../data/productTabs.js'
import '../styles/HeroBanner.css'

// tabId 가 없는 슬라이드의 버튼을 누르면 이동할 위치 이름.
// 상품 목록 영역에 id="product-list" 가 붙어 있어 그곳으로 이동한다.
export const PRODUCT_LIST_ID = 'product-list'

// 슬라이드가 저절로 넘어가는 간격 (4초)
const AUTO_PLAY_MS = 4000
// 손가락을 이만큼(px) 이상 밀어야 넘어간다 (살짝 건드린 것은 무시)
const SWIPE_MIN_PX = 50
// 컴퓨터 설정의 '움직임 줄이기'
const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

// '움직임 줄이기'가 켜져 있는지 알려 준다. 설정을 바꾸면 바로 따라 바뀐다.
function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () => window.matchMedia(REDUCED_MOTION_QUERY).matches,
  )

  useEffect(() => {
    const media = window.matchMedia(REDUCED_MOTION_QUERY)
    const handleChange = () => setReduced(media.matches)
    media.addEventListener('change', handleChange)
    return () => media.removeEventListener('change', handleChange)
  }, [])

  return reduced
}

function HeroBanner() {
  const [current, setCurrent] = useState(0)
  const [isHovered, setIsHovered] = useState(false)
  const reducedMotion = useReducedMotion()
  const touchStartX = useRef(null)
  const total = heroSlides.length

  const goTo = (index) => setCurrent((index + total) % total)
  const goPrev = () => goTo(current - 1)
  const goNext = () => goTo(current + 1)

  // 4초마다 다음 장으로.
  // 마우스를 올려 두었거나 '움직임 줄이기'가 켜져 있으면 멈춘다.
  // 장이 바뀌면 그때부터 다시 4초를 센다.
  useEffect(() => {
    if (isHovered || reducedMotion) return undefined
    const timer = setTimeout(() => {
      setCurrent((current + 1) % total)
    }, AUTO_PLAY_MS)
    return () => clearTimeout(timer)
  }, [current, total, isHovered, reducedMotion])

  // 휴대폰 swipe: 손가락을 왼쪽으로 밀면 다음 장, 오른쪽으로 밀면 이전 장
  const handleTouchStart = (event) => {
    touchStartX.current = event.touches[0].clientX
  }

  const handleTouchEnd = (event) => {
    if (touchStartX.current === null) return
    const moved = event.changedTouches[0].clientX - touchStartX.current
    touchStartX.current = null
    if (moved <= -SWIPE_MIN_PX) goNext()
    if (moved >= SWIPE_MIN_PX) goPrev()
  }

  // tabId 가 없는 슬라이드(3번째): 메인의 상품 영역으로 내려간다.
  const handleClick = () => {
    const target = document.getElementById(PRODUCT_LIST_ID)
    if (target) {
      target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' })
    }
  }

  return (
    <section
      className="hero"
      aria-roledescription="carousel"
      aria-label="메인 배너"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {heroSlides.map((slide, index) => {
        // 배포 주소(base)에서도 이미지가 보이도록 BASE_URL 을 앞에 붙인다.
        const imageSrc = `${import.meta.env.BASE_URL}${slide.image}`
        const isActive = index === current

        return (
          <div
            key={slide.id}
            className={`hero__slide${isActive ? ' hero__slide--active' : ''}`}
            aria-roledescription="slide"
            aria-label={`${index + 1} / ${total}`}
            aria-hidden={!isActive}
          >
            <img className="hero__bg" src={imageSrc} alt="" />
            <div className="hero__inner">
              <h2 className="hero__title">{slide.title}</h2>
              <p className="hero__desc">{slide.desc}</p>
              {slide.tabId ? (
                <Link
                  to={getProductsPath(slide.tabId)}
                  className="hero__button"
                  tabIndex={isActive ? 0 : -1}
                >
                  {slide.button}
                </Link>
              ) : (
                <button
                  type="button"
                  className="hero__button"
                  onClick={handleClick}
                  tabIndex={isActive ? 0 : -1}
                >
                  {slide.button}
                </button>
              )}
            </div>
          </div>
        )
      })}

      <button type="button" className="hero__arrow hero__arrow--prev" onClick={goPrev} aria-label="이전 배너">
        ‹
      </button>
      <button type="button" className="hero__arrow hero__arrow--next" onClick={goNext} aria-label="다음 배너">
        ›
      </button>

      <div className="hero__dots">
        {heroSlides.map((slide, index) => (
          <button
            key={slide.id}
            type="button"
            className={`hero__dot${index === current ? ' hero__dot--active' : ''}`}
            onClick={() => goTo(index)}
            aria-label={`${index + 1}번째 배너 보기`}
            aria-current={index === current}
          />
        ))}
      </div>
    </section>
  )
}

export default HeroBanner
