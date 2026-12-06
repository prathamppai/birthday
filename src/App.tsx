import { useEffect, useState, type CSSProperties, type ChangeEvent } from 'react'
import './App.css'

type Stage = 'welcome' | 'ready' | 'cutting' | 'celebrating'
type ConfettiShape = 'square' | 'circle' | 'triangle'

type ConfettiParticle = {
  id: number
  left: number
  delay: number
  duration: number
  color: string
  shape: ConfettiShape
}

const confettiColors = ['#e8799f', '#b69add', '#e7bd69', '#e98e72', '#91bca5', '#f2d18a']
const confettiShapes: ConfettiShape[] = ['square', 'circle', 'triangle']

function App() {
  const [name, setName] = useState('Nishanth')
  const [stage, setStage] = useState<Stage>('welcome')
  const [confetti, setConfetti] = useState<ConfettiParticle[]>([])
  const displayName = name.trim() || 'Nishanth'

  useEffect(() => {
    if (stage !== 'cutting') return

    const timer = window.setTimeout(() => setStage('celebrating'), 1250)
    return () => window.clearTimeout(timer)
  }, [stage])

  const handleNameChange = (event: ChangeEvent<HTMLInputElement>) => {
    setName(event.target.value)
  }

  const handleEnterCelebration = () => {
    setStage('ready')
  }

  const handleCut = () => {
    const particles = Array.from({ length: 72 }, (_, id) => ({
      id,
      left: Math.random() * 100,
      delay: Math.random() * 0.45,
      duration: 2.4 + Math.random() * 2.2,
      color: confettiColors[Math.floor(Math.random() * confettiColors.length)],
      shape: confettiShapes[Math.floor(Math.random() * confettiShapes.length)],
    }))

    setConfetti(particles)
    setStage('cutting')
  }

  const handleCakeClick = () => {
    if (stage === 'ready') {
      handleCut()
    }
  }

  const handleReplay = () => {
    setConfetti([])
    setStage('welcome')
  }

  return (
    <div className="birthday-page">
      <div className="paper-grain" aria-hidden="true" />
      <div className="corner-sparkle sparkle-one" aria-hidden="true">✦</div>
      <div className="corner-sparkle sparkle-two" aria-hidden="true">✧</div>
      <header className="site-header">
        <a className="wordmark" href="#top" aria-label="A little celebration, home">
          <span className="wordmark-mark" aria-hidden="true">✳</span>
          <span>A LITTLE CELEBRATION</span>
        </a>
        <p className="header-note">A day to make a wish</p>
      </header>

      <main id="top" className={`invitation invitation-${stage}`}>
        <section className="invitation-copy" aria-labelledby="page-title">
          <p className="eyebrow"><span /> A VERY SPECIAL DAY <span /></p>
          {stage === 'welcome' && (
            <div className="copy-content" key="welcome">
              <h1 id="page-title">A little more<br />wonderful, <em>today.</em></h1>
              <p className="intro-text">The candles are glowing and something lovely is waiting. Let’s make this birthday one to remember.</p>
              <div className="name-field">
                <label htmlFor="birthday-name">This little celebration is for</label>
                <input
                  id="birthday-name"
                  value={name}
                  onChange={handleNameChange}
                  maxLength={32}
                  autoComplete="off"
                  aria-label="Birthday person's name"
                />
              </div>
              <button className="primary-button" onClick={handleEnterCelebration} type="button">
                <span>ENTER CELEBRATION</span><span className="button-arrow" aria-hidden="true">↗</span>
              </button>
              <p className="tiny-note">Made with a little extra love</p>
            </div>
          )}

          {stage === 'ready' && (
            <div className="copy-content" key="ready">
              <h1 id="page-title">For you,<br /><em>{displayName}.</em></h1>
              <p className="intro-text">A wish, a candlelight glow, and a cake made for sharing. Ready for the sweetest part?</p>
              <div className="ready-name"><span className="ready-star" aria-hidden="true">✦</span> Today is all yours</div>
              <p className="knife-instruction"><span aria-hidden="true">⌁</span> CLICK ON THE CAKE TO CUT</p>
              <p className="tiny-note">Go on, make a wish</p>
            </div>
          )}

          {(stage === 'cutting' || stage === 'celebrating') && (
            <div className="copy-content celebration-copy" key="celebration">
              <p className="celebration-kicker">A WISH FOR YOU</p>
              <h1 id="page-title">Happy birthday,<br /><em>{displayName}!</em></h1>
              <p className="intro-text">May this next trip around the sun bring you the kind of joy that stays long after the candles are out.</p>
              {stage === 'celebrating' && (
                <button className="secondary-button" onClick={handleReplay} type="button">
                  <span aria-hidden="true">↺</span> REPLAY
                </button>
              )}
            </div>
          )}
        </section>

        <section className="cake-stage" aria-label="Birthday cake celebration">
          <div className="stage-label"><span className="label-rule" /> A CAKE FOR THE OCCASION <span className="label-rule" /></div>
          <div
            className={`cake-display cake-${stage}`}
            role="group"
            aria-label={`${stage === 'cutting' || stage === 'celebrating' ? 'Cut' : 'Three-tier'} birthday cake with five lit candles`}
            onClick={handleCakeClick}
          >
            <div className="cake-halo" aria-hidden="true" />
            <div className="cake-shadow" aria-hidden="true" />
            <div className="cake-whole"><CakeStructure /></div>
            <div className="cake-half cake-half-left" aria-hidden="true"><CakeStructure /></div>
            <div className="cake-half cake-half-right" aria-hidden="true"><CakeStructure /></div>
            <div className="cake-cut-glow" aria-hidden="true" />
          </div>

          {stage === 'cutting' && <p className="cut-caption" aria-live="polite">A little slice of birthday magic…</p>}
          {stage === 'ready' && <p className="swipe-hint"><span aria-hidden="true">⌁</span> CLICK ON THE CAKE TO CUT <span aria-hidden="true">⌁</span></p>}
          {stage === 'celebrating' && (
            <div className="birthday-seal" aria-live="polite">
              <span className="seal-sparkle" aria-hidden="true">✦</span>
              <span>HAPPY BIRTHDAY, {displayName.toUpperCase()}!</span>
              <span className="seal-sparkle" aria-hidden="true">✦</span>
            </div>
          )}
          {confetti.length > 0 && <Confetti particles={confetti} />}
          <p className="cake-caption">three tiers of something sweet <span>·</span> baked just for you</p>
          <div className="stage-footnote"><span>✧</span> {stage === 'celebrating' ? 'A new year, beautifully yours' : 'Save room for a wish'} <span>✧</span></div>
        </section>
      </main>

      <footer className="site-footer">
        <span>WITH LOVE, ALWAYS</span>
        <span className="footer-flourish" aria-hidden="true">❧</span>
        <span>{displayName.toUpperCase()}’S BIRTHDAY</span>
      </footer>
    </div>
  )
}

function CakeStructure() {
  return (
    <div className="cake-structure">
      <div className="candle-row" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((candle) => <Candle key={candle} index={candle} />)}
      </div>
      <CakeTier tier="top" />
      <CakeTier tier="middle" />
      <CakeTier tier="base" />
      <div className="cake-plate" aria-hidden="true"><span /></div>
    </div>
  )
}

function CakeTier({ tier }: { tier: 'top' | 'middle' | 'base' }) {
  return (
    <div className={`cake-tier tier-${tier}`}>
      <div className="frosting-cap" />
      <div className="frosting-drips"><i /><i /><i /><i /><i /><i /><i /></div>
      <div className="tier-piping" />
      <div className="tier-pearls"><i /><i /><i /><i /><i /><i /><i /><i /><i /></div>
      <div className="tier-fruit"><i /><i /><i /></div>
    </div>
  )
}

function Candle({ index }: { index: number }) {
  return (
    <span className={`candle candle-${index + 1}`}>
      <span className="candle-flame"><i /></span>
      <span className="candle-wick" />
      <span className="candle-body"><i /><i /><i /></span>
    </span>
  )
}

function Confetti({ particles }: { particles: ConfettiParticle[] }) {
  return (
    <div className="confetti-field" aria-hidden="true">
      {particles.map((particle) => {
        const style = {
          left: `${particle.left}%`,
          animationDelay: `${particle.delay}s`,
          animationDuration: `${particle.duration}s`,
          '--confetti-color': particle.color,
        } as CSSProperties

        return <span key={particle.id} className={`confetti confetti-${particle.shape}`} style={style} />
      })}
    </div>
  )
}

export default App