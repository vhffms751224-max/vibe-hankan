import '../styles/Header.css'

// docs/brief.md 7번 GNB 기준 메뉴
// 아직 화면이 없어서 링크 대신 버튼으로 두고, 눌러도 이동하지 않는다.
const utilMenus = ['로그인', '회원가입', '마이페이지', '고객센터']
const categoryMenus = ['전체', '수납', '주방', '욕실', '문구', '베스트', '신상품', '1,000원 코너']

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

function Header() {
  return (
    <header className="header">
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
        <span className="header__logo">한칸살림</span>

        <nav className="header__nav" aria-label="카테고리 메뉴">
          {categoryMenus.map((menu) => (
            <button key={menu} type="button" className="header__menu">
              {menu}
            </button>
          ))}
        </nav>

        <div className="header__icons">
          <button type="button" className="header__icon" aria-label="검색">
            <SearchIcon />
          </button>
          <button type="button" className="header__icon" aria-label="찜 0개">
            <HeartIcon />
            <span className="header__count">0</span>
          </button>
          <button type="button" className="header__icon" aria-label="장바구니 0개">
            <CartIcon />
            <span className="header__count">0</span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
