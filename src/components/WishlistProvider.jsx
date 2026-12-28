import { useEffect, useState } from 'react'
import products from '../data/products.js'
import { WishlistContext } from './useWishlist.js'

// 찜한 상품 id 목록을 브라우저(Local storage)에 기억할 때 쓰는 이름
const STORAGE_KEY = 'wishlist'

// 저장소가 막혀 있거나 저장된 값이 잘못되어도 화면이 멈추지 않게 try 로 감싼다
function readWishlist() {
  try {
    const savedIds = JSON.parse(localStorage.getItem(STORAGE_KEY)) ?? []
    // 지금 있는 상품만 남긴다 (없어진 상품이 숫자에 섞이지 않게)
    return products.map((product) => product.id).filter((id) => savedIds.includes(id))
  } catch {
    return []
  }
}

// 모든 화면이 같은 찜 목록을 쓰게 해 주는 부품 (App 전체를 감싼다)
function WishlistProvider({ children }) {
  const [wishIds, setWishIds] = useState(readWishlist)

  // 찜 목록이 바뀔 때마다 저장한다
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(wishIds))
    } catch {
      // 저장하지 못해도 새로고침 전까지는 그대로 쓸 수 있다
    }
  }, [wishIds])

  // 찜하지 않은 상품이면 넣고, 이미 찜한 상품이면 뺀다
  const toggleWish = (id) => {
    setWishIds((ids) => (ids.includes(id) ? ids.filter((wishId) => wishId !== id) : [...ids, id]))
  }

  return <WishlistContext value={{ wishIds, toggleWish }}>{children}</WishlistContext>
}

export default WishlistProvider
