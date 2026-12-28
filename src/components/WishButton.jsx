import { useWishlist } from './useWishlist.js'
import '../styles/WishButton.css'

// 상품 card 이미지 오른쪽 아래의 찜(하트) 버튼
// card 의 상품명 버튼 안이 아니라 그 위에 따로 있어서, 눌러도 상세 modal 이 열리지 않는다.
function WishButton({ product }) {
  const { wishIds, toggleWish } = useWishlist()
  const isWished = wishIds.includes(product.id)

  return (
    <button
      type="button"
      className={isWished ? 'wish-button is-wished' : 'wish-button'}
      aria-label={`${product.name} 찜`}
      aria-pressed={isWished}
      onClick={() => toggleWish(product.id)}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
        <path
          d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"
          fill={isWished ? 'currentColor' : 'none'}
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
      </svg>
    </button>
  )
}

export default WishButton
