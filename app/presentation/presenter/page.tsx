'use client'

import React, { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { ChevronLeft, ChevronRight, Clock, MousePointer2 } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { slides } from '@/components/presentation/slides'

export default function PresenterView() {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [startTime] = useState(Date.now())
  const [elapsedTime, setElapsedTime] = useState(0)
  const [pointerEnabled, setPointerEnabled] = useState(false)
  const [isDragging, setIsDragging] = useState(false)
  const [joystickPos, setJoystickPos] = useState({ x: 0, y: 0 })
  const joystickRef = React.useRef<HTMLDivElement>(null)
  const cursorPosRef = React.useRef({ x: 50, y: 50 })
  const joystickPosRef = React.useRef({ x: 0, y: 0 })
  const animationRef = React.useRef<number | null>(null)

  useEffect(() => {
    const channel = new BroadcastChannel('presentation-sync')
    channel.onmessage = (event) => {
      if (event.data.type === 'SLIDE_CHANGE') {
        setCurrentSlide(event.data.slideIndex)
      }
    }
    return () => channel.close()
  }, [])

  const goToSlide = (index: number) => {
    if (index >= 0 && index < slides.length) {
      setCurrentSlide(index)
      const channel = new BroadcastChannel('presentation-sync')
      channel.postMessage({ type: 'SLIDE_CHANGE', slideIndex: index })
      channel.close()
    }
  }

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) goToSlide(currentSlide + 1)
  }

  const prevSlide = () => {
    if (currentSlide > 0) goToSlide(currentSlide - 1)
  }

  useEffect(() => {
    const interval = setInterval(() => {
      setElapsedTime(Date.now() - startTime)
    }, 1000)
    return () => clearInterval(interval)
  }, [startTime])

  const formatTime = (ms: number) => {
    const seconds = Math.floor(ms / 1000)
    const minutes = Math.floor(seconds / 60)
    const hours = Math.floor(minutes / 60)
    if (hours > 0) {
      return `${hours}:${String(minutes % 60).padStart(2, '0')}:${String(seconds % 60).padStart(2, '0')}`
    }
    return `${minutes}:${String(seconds % 60).padStart(2, '0')}`
  }

  useEffect(() => {
    if (!pointerEnabled) {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
      return
    }
    let lastTime = performance.now()
    const animate = (currentTime: number) => {
      const deltaTime = (currentTime - lastTime) / 1000
      lastTime = currentTime
      const joyX = joystickPosRef.current.x
      const joyY = joystickPosRef.current.y
      if (Math.abs(joyX) > 1 || Math.abs(joyY) > 1) {
        const maxRadius = 50
        const speed = 80
        const velocityX = (joyX / maxRadius) * speed * deltaTime
        const velocityY = (joyY / maxRadius) * speed * deltaTime
        cursorPosRef.current = {
          x: Math.max(0, Math.min(100, cursorPosRef.current.x + velocityX)),
          y: Math.max(0, Math.min(100, cursorPosRef.current.y + velocityY)),
        }
        const channel = new BroadcastChannel('presentation-sync')
        channel.postMessage({
          type: 'CURSOR_MOVE',
          x: cursorPosRef.current.x,
          y: cursorPosRef.current.y,
          visible: true,
        })
        channel.close()
      }
      animationRef.current = requestAnimationFrame(animate)
    }
    animationRef.current = requestAnimationFrame(animate)
    return () => {
      if (animationRef.current) cancelAnimationFrame(animationRef.current)
    }
  }, [pointerEnabled])

  const handleJoystickStart = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleJoystickMove = (e: MouseEvent | TouchEvent) => {
    if (!isDragging || !joystickRef.current) return
    e.preventDefault()
    const rect = joystickRef.current.getBoundingClientRect()
    const centerX = rect.left + rect.width / 2
    const centerY = rect.top + rect.height / 2
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY
    let offsetX = clientX - centerX
    let offsetY = clientY - centerY
    const maxRadius = 50
    const distance = Math.sqrt(offsetX * offsetX + offsetY * offsetY)
    if (distance > maxRadius) {
      offsetX = (offsetX / distance) * maxRadius
      offsetY = (offsetY / distance) * maxRadius
    }
    setJoystickPos({ x: offsetX, y: offsetY })
    joystickPosRef.current = { x: offsetX, y: offsetY }
  }

  const handleJoystickEnd = () => {
    setIsDragging(false)
    setJoystickPos({ x: 0, y: 0 })
    joystickPosRef.current = { x: 0, y: 0 }
  }

  useEffect(() => {
    if (isDragging) {
      const moveHandler = (e: MouseEvent | TouchEvent) => handleJoystickMove(e)
      const endHandler = () => handleJoystickEnd()
      window.addEventListener('mousemove', moveHandler)
      window.addEventListener('mouseup', endHandler)
      window.addEventListener('touchmove', moveHandler, { passive: false })
      window.addEventListener('touchend', endHandler)
      return () => {
        window.removeEventListener('mousemove', moveHandler)
        window.removeEventListener('mouseup', endHandler)
        window.removeEventListener('touchmove', moveHandler)
        window.removeEventListener('touchend', endHandler)
      }
    }
  }, [isDragging])

  const togglePointer = () => {
    const newState = !pointerEnabled
    setPointerEnabled(newState)
    if (newState) {
      cursorPosRef.current = { x: 50, y: 50 }
      joystickPosRef.current = { x: 0, y: 0 }
      setJoystickPos({ x: 0, y: 0 })
      const channel = new BroadcastChannel('presentation-sync')
      channel.postMessage({ type: 'CURSOR_MOVE', x: 50, y: 50, visible: true })
      channel.close()
    } else {
      const channel = new BroadcastChannel('presentation-sync')
      channel.postMessage({ type: 'CURSOR_HIDE' })
      channel.close()
    }
  }

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault()
        nextSlide()
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault()
        prevSlide()
      } else if (e.key === 'c' || e.key === 'C') {
        e.preventDefault()
        togglePointer()
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [currentSlide, pointerEnabled])

  const currentSlideConfig = slides[currentSlide]
  const nextSlideConfig = slides[currentSlide + 1]
  const CurrentSlideComponent = currentSlideConfig?.component
  const NextSlideComponent = nextSlideConfig?.component

  return (
    <div className="fixed inset-0 z-[9999] bg-gray-900 flex flex-col overflow-hidden">
      <div className="bg-gray-800 border-b border-gray-700 p-4 relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-white font-semibold">Presenter View</h1>
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <Clock className="h-4 w-4" />
              <span className="font-mono">{formatTime(elapsedTime)}</span>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-white font-mono text-sm">
              Slide {currentSlide + 1} / {slides.length}
            </span>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={togglePointer}
                className={cn(
                  "bg-gray-700 border-gray-600 text-white hover:bg-gray-600",
                  pointerEnabled && "bg-red-600 border-red-500 hover:bg-red-700"
                )}
                title="Toggle Remote Pointer (C)"
              >
                <MousePointer2 className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={prevSlide} disabled={currentSlide === 0} className="bg-gray-700 border-gray-600 text-white hover:bg-gray-600 disabled:opacity-30">
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button variant="outline" size="sm" onClick={nextSlide} disabled={currentSlide === slides.length - 1} className="bg-gray-700 border-gray-600 text-white hover:bg-gray-600 disabled:opacity-30">
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-1 overflow-hidden grid grid-cols-3 gap-4 p-4 relative z-10">
        <div className="col-span-2 flex flex-col gap-4">
          <div className="flex-1 bg-white rounded-lg shadow-xl overflow-hidden relative">
            {pointerEnabled && (
              <div className="absolute top-2 left-2 z-20 bg-red-600 text-white text-xs px-2 py-1 rounded flex items-center gap-1.5 shadow-lg">
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" />
                <span className="font-medium">Joystick Active</span>
              </div>
            )}
            <div className="h-full overflow-auto">
              {CurrentSlideComponent && (
                <div className="transform scale-[0.7] origin-top-left w-[142.85%] h-[142.85%]">
                  <CurrentSlideComponent />
                </div>
              )}
            </div>
          </div>
          <div className="flex items-center gap-2">
            {slides.map((slide, index) => {
              const isDemo = slide.section === 'demo'
              const isAppendix = slide.section === 'appendix'
              return (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={cn(
                    "h-2 flex-1 rounded transition-all duration-150",
                    index === currentSlide ? "bg-blue-500" : cn("hover:bg-gray-400", isDemo ? "bg-purple-400" : isAppendix ? "bg-gray-500" : "bg-gray-600")
                  )}
                  title={`${index + 1}: ${slide.title}`}
                />
              )
            })}
          </div>
        </div>
        <div className="flex flex-col gap-4">
          {pointerEnabled && (
            <div className="bg-gray-800 rounded-lg p-4">
              <h3 className="text-white text-xs font-semibold mb-3 flex items-center gap-2">
                <MousePointer2 className="h-3 w-3" />
                Joystick Control
              </h3>
              <div className="flex items-center justify-center">
                <div
                  ref={joystickRef}
                  className="relative w-32 h-32 bg-gray-700 rounded-full border-2 border-gray-600 shadow-inner"
                  onMouseDown={handleJoystickStart}
                  onTouchStart={handleJoystickStart}
                >
                  <div className="absolute top-1/2 left-1/2 w-2 h-2 bg-gray-500 rounded-full -translate-x-1/2 -translate-y-1/2" />
                  <div className="absolute top-1/2 left-0 right-0 h-px bg-gray-600" />
                  <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gray-600" />
                  <div
                    className={cn("absolute w-12 h-12 bg-red-500 rounded-full border-2 border-white shadow-lg transition-all", isDragging ? "scale-110" : "scale-100")}
                    style={{
                      left: '50%',
                      top: '50%',
                      transform: `translate(calc(-50% + ${joystickPos.x}px), calc(-50% + ${joystickPos.y}px))`,
                      cursor: 'grab',
                    }}
                  >
                    <div className="absolute inset-2 bg-gradient-to-br from-red-400 to-red-600 rounded-full" />
                  </div>
                </div>
              </div>
              <p className="text-gray-400 text-[10px] text-center mt-2">Drag to move pointer • Release to stop</p>
            </div>
          )}
          <div className="h-48 bg-gray-800 rounded-lg p-3">
            <h3 className="text-white text-xs font-semibold mb-2">Next Slide</h3>
            {nextSlideConfig ? (
              <div className="bg-white rounded overflow-hidden h-[calc(100%-28px)]">
                <div className="transform scale-[0.25] origin-top-left w-[400%] h-[400%]">
                  {NextSlideComponent && <NextSlideComponent />}
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-[calc(100%-28px)] text-gray-500 text-sm">Last slide</div>
            )}
            {nextSlideConfig && <p className="text-gray-400 text-[10px] mt-1 truncate">{nextSlideConfig.title}</p>}
          </div>
        </div>
      </div>
      <div className="bg-gray-800 border-t border-gray-700 px-4 py-2 relative z-10">
        <div className="flex items-center justify-between text-xs text-gray-400">
          <div>
            <span className="font-semibold text-white">{currentSlideConfig?.title}</span>
            <span className="mx-2">•</span>
            <span className="capitalize">{currentSlideConfig?.section || 'main'} section</span>
          </div>
          <div className="flex items-center gap-4">
            <span>← → navigate</span>
            <span>SPACE next</span>
            <span>C pointer</span>
          </div>
        </div>
      </div>
    </div>
  )
}
