import WishButton from './WishButton.jsx'

const formatPrice = (value) => `${value.toLocaleString('ko-KR')}원`

// 상품 card 1개: 이미지, 상품명, 가격(할인가가 있으면 정가 줄긋기 + 할인가 + 할인율, 없으면 정가만)
// 찜(하트) 버튼 말고는 card 어디를 눌러도 onOpen 이 불린다 (상품명 버튼이 card 전체를 덮는다)
function ProductCard({ product, onOpen }) {
  // 배포 주소(base)에서도 이미지가 보이도록 BASE_URL 을 앞에 붙인다.
  const imageSrc = `${import.meta.env.BASE_URL}${product.image}`

  const hasSale = product.salePrice !== null && product.salePrice < product.price
  // 할인율(%): 소수점은 반올림
  const saleRate = hasSale ? Math.round((1 - product.salePrice / product.price) * 100) : 0

  return (
    <article className="product-card">
      <div className="product-card__image-wrap">
        <img className="product-card__image" src={imageSrc} alt={product.name} />
        <WishButton product={product} />
      </div>
      <h3 className="product-card__name">
        {/* 눌렀던 버튼을 함께 넘겨서, modal 이 닫히면 이 card 로 초점을 돌려준다 */}
        <button
          type="button"
          className="product-card__button"
          onClick={(event) => onOpen(product, event.currentTarget)}
          aria-haspopup="dialog"
        >
          {product.name}
        </button>
      </h3>
      <p className="product-card__price">
        {hasSale ? (
          <>
            <del className="product-card__price-original">{formatPrice(product.price)}</del>{' '}
            <span className="product-card__price-final">{formatPrice(product.salePrice)}</span>{' '}
            <span className="product-card__price-rate">{saleRate}%</span>
          </>
        ) : (
          formatPrice(product.price)
        )}
      </p>
    </article>
  )
}

export default ProductCard
