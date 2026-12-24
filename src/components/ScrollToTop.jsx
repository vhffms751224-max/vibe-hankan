import { useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

// 화면이나 tab 이 바뀌면 맨 위부터 보이게 한다 (화면에 그리는 것은 없다)
function ScrollToTop() {
  const { pathname, search } = useLocation()

  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname, search])

  return null
}

export default ScrollToTop
