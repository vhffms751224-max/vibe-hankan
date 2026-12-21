import '../styles/Footer.css'
import footerInfo from '../data/footerInfo.js'

// 모든 화면 맨 아래 footer: ① 상호·저작권 ② 고객센터 ③ 이용 안내
function Footer() {
  // 관리자 화면이 아직 없으므로 눌러도 이동하지 않게 막는다
  const handleAdminClick = (event) => {
    event.preventDefault()
  }

  return (
    <footer className="footer">
      <div className="footer__inner">
        <div className="footer__columns">
          <div className="footer__column">
            <p className="footer__shop">{footerInfo.shopName}</p>
            <p className="footer__text">{footerInfo.copyright}</p>
          </div>

          <div className="footer__column">
            <h2 className="footer__heading">고객센터</h2>
            <p className="footer__text">{footerInfo.phone}</p>
            <p className="footer__text">{footerInfo.hours}</p>
            <p className="footer__text">{footerInfo.email}</p>
          </div>

          <div className="footer__column">
            <h2 className="footer__heading">이용 안내</h2>
            {footerInfo.guides.map((guide) => (
              <p key={guide} className="footer__text">{guide}</p>
            ))}
          </div>
        </div>

        <div className="footer__bottom">
          <a href="#" className="footer__admin" onClick={handleAdminClick}>
            관리자
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
