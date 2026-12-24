import { Link } from 'react-router-dom'
import '../styles/CategoryShortcut.css'
import categories from '../data/categories.js'
import { getProductsPath } from '../data/productTabs.js'

// 상품 그림과 같은 모양의 단순한 SVG 아이콘 (외부 아이콘 서비스 사용 안 함)
const icons = {
  storage: (
    <g fill="none" stroke="#6f8f7a" strokeWidth="8" strokeLinecap="round">
      <rect x="130" y="130" width="140" height="90" rx="12" />
      <line x1="130" y1="160" x2="270" y2="160" />
      <line x1="175" y1="160" x2="175" y2="220" strokeWidth="6" />
      <line x1="225" y1="160" x2="225" y2="220" strokeWidth="6" />
      <path d="M160 130 Q200 90 240 130" />
    </g>
  ),
  kitchen: (
    <g fill="none" stroke="#b9845a" strokeWidth="8" strokeLinecap="round">
      <rect x="145" y="115" width="90" height="105" rx="14" />
      <path d="M235 140 h15 a20 20 0 0 1 0 40 h-15" />
      <path d="M170 95 q-8 -12 0 -24 M200 95 q-8 -12 0 -24" strokeWidth="6" />
    </g>
  ),
  bath: (
    <g fill="none" stroke="#5f86a8" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M200 100 C200 100 150 160 150 190 a50 50 0 0 0 100 0 C250 160 200 100 200 100 z" />
      <path d="M180 195 a20 20 0 0 0 20 20" strokeWidth="6" />
    </g>
  ),
  stationery: (
    <g fill="none" stroke="#8a74a8" strokeWidth="8" strokeLinejoin="round" transform="rotate(-35 200 170)">
      <rect x="180" y="90" width="40" height="130" rx="6" />
      <path d="M180 220 L200 255 L220 220" />
      <line x1="180" y1="115" x2="220" y2="115" strokeWidth="6" />
    </g>
  ),
}

// 카테고리 바로가기: 누르면 상품 목록 화면의 그 카테고리 tab 으로 이동한다.
function CategoryShortcut() {
  return (
    <section className="category-shortcut" aria-label="카테고리 바로가기">
      <ul className="category-shortcut__list">
        {categories.map((category) => (
          <li key={category.id}>
            <Link to={getProductsPath(category.id)} className="category-shortcut__item">
              <span className="category-shortcut__circle" style={{ backgroundColor: category.color }}>
                <svg viewBox="100 60 200 210" width="40" height="40" aria-hidden="true">
                  {icons[category.icon]}
                </svg>
              </span>
              <span className="category-shortcut__name">{category.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CategoryShortcut
