import '../styles/UsageGuide.css'
import guideSteps from '../data/guideSteps.js'

// 이용 안내: 골라 담기 > 결제하기 > 받아보기 3단계
function UsageGuide() {
  return (
    <section className="usage-guide">
      <div className="usage-guide__inner">
        <h2 className="usage-guide__title">이용 안내</h2>
        <ol className="usage-guide__steps">
          {guideSteps.map((step) => (
            <li key={step.id} className="usage-guide__step">
              <span className="usage-guide__number">{step.id}</span>
              <h3 className="usage-guide__step-title">{step.title}</h3>
              <p className="usage-guide__desc">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

export default UsageGuide
