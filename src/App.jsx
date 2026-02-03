import { useState, useEffect } from 'react'
import Confetti from 'react-confetti'
import './App.css'

// Generate random positions for background hearts once
const generateBackgroundHearts = () => {
  return [...Array(15)].map(() => ({
    left: Math.random() * 100,
    top: Math.random() * 100,
    animationDelay: Math.random() * 5,
    fontSize: 20 + Math.random() * 40,
  }))
}

const BACKGROUND_HEARTS = generateBackgroundHearts()

function App() {
  const [accepted, setAccepted] = useState(false)
  const [noCount, setNoCount] = useState(0)
  const [noButtonPosition, setNoButtonPosition] = useState({ x: 0, y: 0 })
  const [windowSize, setWindowSize] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  })

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      })
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  const handleYesClick = () => {
    setAccepted(true)
  }

  const handleNoMouseEnter = () => {
    // Move the button to a random position when mouse gets near
    // Use dynamic offsets based on viewport size for better responsiveness
    const buttonWidth = 200
    const buttonHeight = 100
    const offsetX = Math.min(buttonWidth, window.innerWidth * 0.2)
    const offsetY = Math.min(buttonHeight, window.innerHeight * 0.15)
    
    const maxX = Math.max(0, window.innerWidth - offsetX)
    const maxY = Math.max(0, window.innerHeight - offsetY)
    const randomX = Math.floor(Math.random() * maxX)
    const randomY = Math.floor(Math.random() * maxY)
    
    setNoButtonPosition({ x: randomX, y: randomY })
    setNoCount(prev => prev + 1)
  }

  const getNoButtonText = () => {
    if (noCount === 0) return "NIE 💔"
    if (noCount === 1) return "Jesteś pewien? 🥺"
    if (noCount === 2) return "Naprawdę? 😢"
    if (noCount === 3) return "Pomyśl jeszcze raz! 😭"
    if (noCount >= 4) return "Serio?! 😤"
    return "NIE 💔"
  }

  const getYesButtonScale = () => {
    return 1 + (noCount * 0.2)
  }

  if (accepted) {
    return (
      <div className="app celebration">
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          recycle={false}
          numberOfPieces={500}
        />
        <div className="celebration-content">
          <h1 className="celebration-title">Yaaay! 🎉💕</h1>
          <p className="celebration-message">
            Wiedziałem, że się zgodzisz! ❤️
          </p>
          <div className="celebration-gif">
            <img 
              src="https://media.giphy.com/media/MDJ9IbxxvDUQM/giphy.gif" 
              alt="Celebration cat"
              className="gif"
            />
          </div>
          <div className="hearts-container">
            {"❤️💕💖💗💓💝💘".split('').map((heart, i) => (
              <span key={i} className="floating-heart" style={{ animationDelay: `${i * 0.2}s` }}>
                {heart}
              </span>
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <div className="background-hearts">
        {BACKGROUND_HEARTS.map((heart, i) => (
          <span key={i} className="bg-heart" style={{ 
            left: `${heart.left}%`,
            top: `${heart.top}%`,
            animationDelay: `${heart.animationDelay}s`,
            fontSize: `${heart.fontSize}px`
          }}>
            ❤️
          </span>
        ))}
      </div>
      
      <div className="content">
        <h1 className="title">Czy zostaniesz moją walentynką? 💝</h1>
        <p className="subtitle">Will you be my Valentine?</p>
        
        {noCount >= 4 && (
          <div className="easter-egg">
            <img 
              src="https://media.giphy.com/media/L95W4wv8nnb9K/giphy.gif" 
              alt="Why must you hurt me this way"
              className="meme"
            />
            <p className="meme-text">Dlaczego tak mnie ranisz? 😭</p>
          </div>
        )}
        
        <div className="buttons-container">
          <button 
            className="yes-button"
            onClick={handleYesClick}
            style={{
              transform: `scale(${getYesButtonScale()})`,
            }}
          >
            TAK ❤️
          </button>
          
          <button 
            className="no-button"
            onMouseEnter={handleNoMouseEnter}
            onClick={handleNoMouseEnter}
            style={{
              position: noCount > 0 ? 'fixed' : 'relative',
              left: noCount > 0 ? `${noButtonPosition.x}px` : 'auto',
              top: noCount > 0 ? `${noButtonPosition.y}px` : 'auto',
            }}
          >
            {getNoButtonText()}
          </button>
        </div>
      </div>
    </div>
  )
}

export default App
