import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import productTabs, { getProductsPath } from '../data/productTabs.js'
import { useWishlist } from './useWishlist.js'
import '../styles/Header.css'

// docs/brief.md 7번 GNB 기준 메뉴
// 유틸 메뉴는 아직 화면이 없어서 링크 대신 버튼으로 두고, 눌러도 이동하지 않는다.
const utilMenus = ['로그인', '회원가입', '마이페이지', '고객센터']
// 카테고리 메뉴는 상품 목록 화면의 tab 과 같은 목록이고, 누르면 그 tab 으로 이동한다.
// '1,000원 코너'는 상품 목록 화면의 tab '전체' + 가격대 '1,000원' 으로 이동한다.
const THOUSAND_WON_MENU = '1,000원 코너'
const THOUSAND_WON_PATH = getProductsPath('all', '1000')

// 외부 아이콘 서비스 없이 직접 그린 간단한 SVG 아이콘
function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <circle cx="11" cy="11" r="6.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <line x1="16" y1="16" x2="20.5" y2="20.5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function HeartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  )
}

function CartIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path
        d="M3 4h2.5l2 11h10l2-8H7"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="9" cy="19" r="1.5" fill="currentColor" />
      <circle cx="16" cy="19" r="1.5" fill="currentColor" />
    </svg>
  )
}

function MenuIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
      <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  )
}

function Header() {
  // 찜한 상품 목록 (하트 아이콘 옆 숫자)
  const { wishIds } = useWishlist()
  // 검색 아이콘이 갈 곳: 이미 상품 목록이면 고른 tab 그대로, 아니면 '전체'
  const { pathname, search } = useLocation()
  const searchPath = pathname === '/products' ? { pathname, search } : '/products'

  // 스크롤을 조금이라도 내렸는지 (내렸으면 아래쪽 그림자)
  const [isScrolled, setIsScrolled] = useState(false)
  // 휴대폰 메뉴(drawer)가 열렸는지
  const [isDrawerOpen, setIsDrawerOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0)
    }
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  // drawer 가 열려 있는 동안 뒤 화면이 스크롤되지 않게 한다
  useEffect(() => {
    document.body.style.overflow = isDrawerOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isDrawerOpen])

  const openDrawer = () => setIsDrawerOpen(true)
  const closeDrawer = () => setIsDrawerOpen(false)

  return (
    <header className={isScrolled ? 'header header--scrolled' : 'header'}>
      {/* 위 작은 줄: 유틸 메뉴 */}
      <div className="header__util">
        <div className="header__inner header__inner--util">
          <ul className="header__util-list">
            {utilMenus.map((menu) => (
              <li key={menu}>
                <button type="button" className="header__util-menu">
                  {menu}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 메인 줄: 로고 / 카테고리 메뉴 / 아이콘 */}
      <div className="header__inner header__inner--main">
        {/* 로고: 메인으로 이동. 이미 메인이면 맨 위로 올라간다 */}
        <Link to="/" className="header__logo" onClick={() => window.scrollTo(0, 0)}>
          한칸살림
        </Link>

        <nav className="header__nav" aria-label="카테고리 메뉴">
          {productTabs.map((tab) => (
            <Link key={tab.id} to={getProductsPath(tab.id)} className="header__menu">
              {tab.name}
            </Link>
          ))}
          <Link to={THOUSAND_WON_PATH} className="header__menu">
            {THOUSAND_WON_MENU}
          </Link>
        </nav>

        <div className="header__icons">
          {/* focusSearch: 상품 목록 화면의 검색창에 바로 초점을 준다 */}
          <Link to={searchPath} state={{ focusSearch: true }} className="header__icon" aria-label="검색">
            <SearchIcon />
          </Link>
          <button type="button" className="header__icon" aria-label={`찜 ${wishIds.length}개`}>
            <HeartIcon />
            <span className="header__count">{wishIds.length}</span>
          </button>
          <button type="button" className="header__icon" aria-label="장바구니 0개">
            <CartIcon />
            <span className="header__count">0</span>
          </button>
          {/* 태블릿·휴대폰(900px 이하)에서만 보이는 햄버거 버튼 */}
          <button
            type="button"
            className="header__icon header__hamburger"
            aria-label="메뉴 열기"
            aria-expanded={isDrawerOpen}
            onClick={openDrawer}
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      {/* 휴대폰 메뉴: 뒤 배경을 누르면 닫힌다 */}
      <div
        className={isDrawerOpen ? 'header__backdrop is-open' : 'header__backdrop'}
        onClick={closeDrawer}
        aria-hidden="true"
      />
      <aside
        className={isDrawerOpen ? 'header__drawer is-open' : 'header__drawer'}
        aria-label="전체 메뉴"
        aria-hidden={!isDrawerOpen}
      >
        <div className="header__drawer-top">
          <button type="button" className="header__icon" aria-label="메뉴 닫기" onClick={closeDrawer}>
            <CloseIcon />
          </button>
        </div>

        {/* 위: 카테고리 메뉴 (누르면 메뉴가 닫히고 그 tab 으로 이동한다) */}
        <nav className="header__drawer-nav" aria-label="카테고리 메뉴">
          {productTabs.map((tab) => (
            <Link
              key={tab.id}
              to={getProductsPath(tab.id)}
              className="header__drawer-menu"
              onClick={closeDrawer}
            >
              {tab.name}
            </Link>
          ))}
          <Link to={THOUSAND_WON_PATH} className="header__drawer-menu" onClick={closeDrawer}>
            {THOUSAND_WON_MENU}
          </Link>
        </nav>

        {/* 아래: 유틸 메뉴 */}
        <ul className="header__drawer-util">
          {utilMenus.map((menu) => (
            <li key={menu}>
              <button type="button" className="header__util-menu" onClick={closeDrawer}>
                {menu}
              </button>
            </li>
          ))}
        </ul>
      </aside>
    </header>
  )
}

export default Header
