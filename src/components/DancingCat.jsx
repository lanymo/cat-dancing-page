import React from 'react'
import catImage from '../assets/images/cat.svg'
import { useAnimation } from '../hooks/useAnimation'
import AnimationControls from './AnimationControls'
import '../styles/dancing-cat.css'

const DancingCat = () => {
  const {
    isAnimating,
    currentDance,
    animationSpeed,
    danceStyles,
    toggleAnimation,
    changeDance,
    setSpecificDance,
    changeSpeed,
    resetAnimation
  } = useAnimation()

  return (
    <div className="dancing-cat-container">
      <div
        className={`cat-wrapper ${isAnimating ? currentDance : ''}`}
        onClick={toggleAnimation}
        style={{
          animationDuration: isAnimating ? `${2 / animationSpeed}s` : 'initial'
        }}
      >
        <img src={catImage} alt="Dancing Cat" className="cat-image" />
        <div className="click-hint">
          {isAnimating ? '클릭하면 멈춤' : '클릭하면 춤춤'}
        </div>
      </div>

      <AnimationControls
        isAnimating={isAnimating}
        currentDance={currentDance}
        animationSpeed={animationSpeed}
        danceStyles={danceStyles}
        toggleAnimation={toggleAnimation}
        setSpecificDance={setSpecificDance}
        changeSpeed={changeSpeed}
        resetAnimation={resetAnimation}
      />
    </div>
  )
}

export default DancingCat