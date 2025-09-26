import React from 'react'
import '../styles/animation-controls.css'

const AnimationControls = ({
  isAnimating,
  currentDance,
  animationSpeed,
  danceStyles,
  toggleAnimation,
  setSpecificDance,
  changeSpeed,
  resetAnimation
}) => {
  return (
    <div className="animation-controls">
      <div className="main-controls">
        <button onClick={toggleAnimation} className="control-btn primary">
          {isAnimating ? '⏸️ 정지' : '▶️ 시작'}
        </button>
        <button onClick={resetAnimation} className="control-btn secondary">
          🔄 리셋
        </button>
      </div>

      <div className="dance-selector">
        <h3>춤 선택</h3>
        <div className="dance-buttons">
          {danceStyles.map((dance) => (
            <button
              key={dance}
              onClick={() => setSpecificDance(dance)}
              className={`dance-btn ${currentDance === dance ? 'active' : ''}`}
              disabled={!isAnimating}
            >
              {getDanceEmoji(dance)} {getDanceName(dance)}
            </button>
          ))}
        </div>
      </div>

      <div className="speed-control">
        <h3>애니메이션 속도</h3>
        <div className="speed-slider-container">
          <span className="speed-label">느림</span>
          <input
            type="range"
            min="0.5"
            max="3"
            step="0.1"
            value={animationSpeed}
            onChange={(e) => changeSpeed(parseFloat(e.target.value))}
            className="speed-slider"
            disabled={!isAnimating}
          />
          <span className="speed-label">빠름</span>
        </div>
        <div className="speed-value">
          속도: {animationSpeed.toFixed(1)}x
        </div>
      </div>

      <div className="current-status">
        <div className="status-item">
          <span className="status-label">상태:</span>
          <span className={`status-value ${isAnimating ? 'animating' : 'stopped'}`}>
            {isAnimating ? '춤추는 중' : '정지됨'}
          </span>
        </div>
        <div className="status-item">
          <span className="status-label">현재 춤:</span>
          <span className="status-value">
            {getDanceEmoji(currentDance)} {getDanceName(currentDance)}
          </span>
        </div>
      </div>
    </div>
  )
}

const getDanceEmoji = (dance) => {
  const emojiMap = {
    bounce: '⬆️',
    rotate: '🔄',
    shake: '🔄',
    swing: '↔️',
    pulse: '💗',
    flip: '🔃'
  }
  return emojiMap[dance] || '💃'
}

const getDanceName = (dance) => {
  const nameMap = {
    bounce: '바운스',
    rotate: '회전',
    shake: '흔들기',
    swing: '스윙',
    pulse: '펄스',
    flip: '뒤집기'
  }
  return nameMap[dance] || dance
}

export default AnimationControls