import { useState, useEffect, useCallback } from 'react'

export const useAnimation = () => {
  const [isAnimating, setIsAnimating] = useState(true)
  const [currentDance, setCurrentDance] = useState('bounce')
  const [animationSpeed, setAnimationSpeed] = useState(1)

  const danceStyles = [
    'bounce',
    'rotate',
    'shake',
    'swing',
    'pulse',
    'flip'
  ]

  const toggleAnimation = useCallback(() => {
    setIsAnimating(prev => !prev)
  }, [])

  const changeDance = useCallback(() => {
    const currentIndex = danceStyles.indexOf(currentDance)
    const nextIndex = (currentIndex + 1) % danceStyles.length
    setCurrentDance(danceStyles[nextIndex])
  }, [currentDance, danceStyles])

  const setSpecificDance = useCallback((danceName) => {
    if (danceStyles.includes(danceName)) {
      setCurrentDance(danceName)
    }
  }, [danceStyles])

  const changeSpeed = useCallback((speed) => {
    if (speed >= 0.5 && speed <= 3) {
      setAnimationSpeed(speed)
    }
  }, [])

  const resetAnimation = useCallback(() => {
    setIsAnimating(true)
    setCurrentDance('bounce')
    setAnimationSpeed(1)
  }, [])

  useEffect(() => {
    const interval = setInterval(() => {
      if (isAnimating) {
        changeDance()
      }
    }, 3000 / animationSpeed)

    return () => clearInterval(interval)
  }, [isAnimating, changeDance, animationSpeed])

  return {
    isAnimating,
    currentDance,
    animationSpeed,
    danceStyles,
    toggleAnimation,
    changeDance,
    setSpecificDance,
    changeSpeed,
    resetAnimation
  }
}