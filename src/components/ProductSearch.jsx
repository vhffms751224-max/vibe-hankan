import { useEffect, useRef } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import '../styles/ProductSearch.css'

// 상품 검색창. 입력할 때마다 onChange 로 글자를 넘긴다.
function ProductSearch({ value, onChange }) {
  const inputRef = useRef(null)
  const location = useLocation()
  const navigate = useNavigate()
  const shouldFocus = location.state?.focusSearch === true

  // GNB 검색 아이콘으로 왔으면 바로 입력할 수 있게 초점을 준다.
  // 끝나면 표시를 지워서, 새로고침했을 때 또 초점이 가지 않게 한다.
  useEffect(() => {
    if (!shouldFocus) return
    window.scrollTo(0, 0)
    inputRef.current.focus({ preventScroll: true })
    navigate({ pathname: location.pathname, search: location.search }, { replace: true, state: null })
  }, [shouldFocus, location.pathname, location.search, navigate])

  const handleClear = () => {
    onChange('')
    inputRef.current.focus()
  }

  return (
    <div className="product-search">
      <input
        ref={inputRef}
        type="text"
        className="product-search__input"
        placeholder="상품명을 입력하세요"
        aria-label="상품 검색"
        autoComplete="off"
        enterKeyHint="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value !== '' && (
        <button
          type="button"
          className="product-search__clear"
          aria-label="검색어 지우기"
          onClick={handleClear}
        >
          ×
        </button>
      )}
    </div>
  )
}

export default ProductSearch
