// 상품 card 1개: 이미지, 상품명, 가격(할인가가 있으면 할인가, 없으면 정가)
// card 어디를 눌러도 onOpen 이 불린다 (상품명 버튼이 card 전체를 덮는다)
function ProductCard({ product, onOpen }) {
  // 배포 주소(base)에서도 이미지가 보이도록 BASE_URL 을 앞에 붙인다.
  const imageSrc = `${import.meta.env.BASE_URL}${product.image}`

  return (
    <article className="product-card">
      <img className="product-card__image" src={imageSrc} alt={product.name} />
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
      <p className="product-card__price">{(product.salePrice ?? product.price).toLocaleString('ko-KR')}원</p>
    </article>
  )
}

export default ProductCard
