import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import '../styles/ProductModal.css'

// 키보드 Tab 으로 이동할 수 있는 것들 (modal 안에서만 돌게 할 때 쓴다)
const FOCUSABLE = 'button, a[href], input, select, textarea, [tabindex]:not([tabindex="-1"])'

const formatPrice = (value) => `${value.toLocaleString('ko-KR')}원`

// 상품 상세 modal (화면 위에 떠 있는 창, 뒤는 어두운 overlay)
// product: 보여 줄 상품 / onClose: 닫을 때 부르는 함수
function ProductModal({ product, onClose }) {
  const modalRef = useRef(null)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    // 1) 열리면 X 버튼에 키보드 초점
    closeButtonRef.current?.focus()

    // 2) 뒤쪽 화면 스크롤 막기 (스크롤바가 사라지며 화면이 옆으로 밀리지 않게 그 폭만큼 채운다)
    const { body, documentElement } = document
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth
    const prevOverflow = body.style.overflow
    const prevPaddingRight = body.style.paddingRight
    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`

    // 3) Esc 로 닫기 + Tab 이 modal 밖으로 나가지 않게 하기
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
        return
      }
      if (event.key !== 'Tab' || !modalRef.current) return

      const items = modalRef.current.querySelectorAll(FOCUSABLE)
      const first = items[0]
      const last = items[items.length - 1]
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault()
        first.focus()
      }
    }
    document.addEventListener('keydown', handleKeyDown)

    // 닫히면 모두 원래대로
    return () => {
      body.style.overflow = prevOverflow
      body.style.paddingRight = prevPaddingRight
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  // 어두운 배경(overlay)을 눌렀을 때만 닫는다 (modal 안을 누른 것은 무시)
  const handleOverlayClick = (event) => {
    if (event.target === event.currentTarget) onClose()
  }

  // 배포 주소(base)에서도 이미지가 보이도록 BASE_URL 을 앞에 붙인다.
  const imageSrc = `${import.meta.env.BASE_URL}${product.image}`
  const isSoldOut = product.stock === 0
  const hasSale = product.salePrice !== null && product.salePrice < product.price
  const titleId = `product-modal-title-${product.id}`

  // body 바로 아래에 그려서 다른 영역 위에 확실히 뜨게 한다.
  return createPortal(
    <div className="product-modal__overlay" onClick={handleOverlayClick}>
      <div
        ref={modalRef}
        className="product-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
      >
        <button
          ref={closeButtonRef}
          type="button"
          className="product-modal__close"
          onClick={onClose}
          aria-label="상품 상세 닫기"
        >
          ×
        </button>

        {/* 내용이 길면 이 안에서만 스크롤 */}
        <div className="product-modal__body">
          <div className="product-modal__image-wrap">
            <img className="product-modal__image" src={imageSrc} alt={product.name} />
            <div className="product-modal__badges">
              {product.isNew && <span className="product-modal__badge product-modal__badge--new">NEW</span>}
              {product.isBest && <span className="product-modal__badge product-modal__badge--best">BEST</span>}
              {isSoldOut && <span className="product-modal__badge product-modal__badge--soldout">품절</span>}
            </div>
          </div>

          <div className="product-modal__info">
            <p className="product-modal__category">{product.category}</p>
            <h2 id={titleId} className="product-modal__name">{product.name}</h2>

            <div className="product-modal__price">
              {hasSale ? (
                <>
                  <del className="product-modal__price-original">{formatPrice(product.price)}</del>
                  <strong className="product-modal__price-final">{formatPrice(product.salePrice)}</strong>
                </>
              ) : (
                <strong className="product-modal__price-final">{formatPrice(product.price)}</strong>
              )}
            </div>

            <p className="product-modal__desc">{product.desc}</p>

            <p className={`product-modal__stock${isSoldOut ? ' product-modal__stock--soldout' : ''}`}>
              재고 {isSoldOut ? '품절' : `${product.stock}개`}
            </p>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}

export default ProductModal
