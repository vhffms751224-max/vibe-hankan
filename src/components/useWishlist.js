import { createContext, useContext } from 'react'

// 찜 목록을 모든 화면이 함께 쓰는 통로 (값은 WishlistProvider 가 넣어 준다)
export const WishlistContext = createContext(null)

// 찜 목록이 필요한 부품에서 부른다: const { wishIds, toggleWish } = useWishlist()
export function useWishlist() {
  return useContext(WishlistContext)
}
