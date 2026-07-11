'use client'

import { SpiralAnimation } from "@/components/ui/spiral-animation"
import { useState, useEffect, useRef } from 'react'

interface SpiralDemoProps {
  onEnter?: () => void;
}

const SpiralDemo = ({ onEnter }: SpiralDemoProps) => {
  const [startVisible, setStartVisible] = useState(false)
  const buttonRef = useRef<HTMLButtonElement>(null)
  
  // Keep onEnter stable and up-to-date in a ref to avoid closure issues
  const onEnterRef = useRef(onEnter)
  useEffect(() => {
    onEnterRef.current = onEnter
  }, [onEnter])

  const handleEnterClick = () => {
    if (onEnterRef.current) {
      onEnterRef.current()
    } else {
      window.location.href = "https://xubh.top/"
    }
  }
  
  // Fade in the start button after animation loads
  useEffect(() => {
    const timer = setTimeout(() => {
      setStartVisible(true)
    }, 2000)
    
    return () => clearTimeout(timer)
  }, [])

  // Auto-focus the button once it becomes visible or mounts
  useEffect(() => {
    if (startVisible && buttonRef.current) {
      buttonRef.current.focus()
    }
  }, [startVisible])

  // Listen for the physical 'Enter' keypress on both window and document
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Enter') {
        event.preventDefault()
        handleEnterClick()
      }
    };
    
    window.addEventListener('keydown', handleKeyDown, true)
    document.addEventListener('keydown', handleKeyDown, true)
    
    // Attempt to focus the button immediately
    if (buttonRef.current) {
      buttonRef.current.focus()
    }

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true)
      document.removeEventListener('keydown', handleKeyDown, true)
    }
  }, [])

  // Clicking anywhere on the screen refocuses the button to capture keypresses
  const handleBackgroundClick = () => {
    if (buttonRef.current) {
      buttonRef.current.focus()
    }
  }
  
  return (
    <div 
      onClick={handleBackgroundClick}
      className="fixed inset-0 w-full h-full overflow-hidden bg-black z-[9999] cursor-pointer"
    >
      {/* Spiral Animation */}
      <div className="absolute inset-0">
        <SpiralAnimation />
      </div>
      
      {/* Simple Elegant Text Button with Pulsing Effect */}
      <div 
        className={`
          absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-10
          transition-all duration-1000 ease-out
          ${startVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}
        `}
      >
        <button 
          ref={buttonRef}
          autoFocus
          onClick={(e) => {
            e.stopPropagation();
            handleEnterClick();
          }}
          className="
            text-white text-2xl tracking-[0.2em] uppercase font-extralight
            transition-all duration-700
            hover:tracking-[0.3em] animate-pulse
            bg-transparent border-none outline-none cursor-pointer
            focus:outline-none focus:ring-0
          "
        >
          Enter
        </button>
      </div>
    </div>
  )
}

export { SpiralDemo }

