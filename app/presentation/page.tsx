'use client'

import { useRef, useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { slides } from '@/components/presentation/slides'

export default function PresentationPage() {
  const containerRef = useRef<HTMLDivElement>(null)
  const [activeSlideIndex, setActiveSlideIndex] = useState(0)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const slideIndex = parseInt(entry.target.getAttribute('data-slide-index') || '0')
            setActiveSlideIndex(slideIndex)
          }
        })
      },
      { threshold: 0.5 }
    )

    const slideElements = document.querySelectorAll('[data-slide-index]')
    slideElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const scrollToSlide = (index: number) => {
    const element = document.querySelector(`[data-slide-index="${index}"]`)
    element?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const scrollToNext = () => {
    if (activeSlideIndex < slides.length - 1) {
      scrollToSlide(activeSlideIndex + 1)
    }
  }

  return (
    <div ref={containerRef} className="relative w-full overflow-y-auto overflow-x-hidden scroll-smooth snap-y snap-mandatory h-screen">
      <div className="fixed top-8 right-8 z-50">
        <div className="text-sm font-mono text-gray-400">
          {activeSlideIndex + 1} / {slides.length}
        </div>
      </div>

      {activeSlideIndex === 0 && (
        <button
          onClick={scrollToNext}
          className="fixed bottom-8 left-1/2 -translate-x-1/2 z-40 animate-bounce text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="Scroll to next slide"
        >
          <ChevronDown className="w-8 h-8" />
        </button>
      )}

      {slides.map((slide, index) => {
        const SlideComponent = slide.component
        const isDemo = slide.section === 'demo'
        const isAppendix = slide.section === 'appendix'

        return (
          <section
            key={slide.id}
            data-slide-index={index}
            className={cn(
              "min-h-screen w-full snap-start snap-always",
              "flex flex-col items-center justify-center",
              "relative overflow-hidden",
              isDemo ? "bg-purple-50/30" :
              isAppendix ? "bg-gray-50" :
              "bg-white"
            )}
          >
            <div className="absolute top-4 left-4 text-xs font-mono text-gray-400 hidden sm:block">
              {String(index + 1).padStart(2, '0')}
            </div>

            <div className="w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
              <div className="w-full">
                <SlideComponent />
              </div>
            </div>

            <div className="absolute bottom-4 left-4 right-4 text-center hidden sm:block">
              <p className="text-xs text-gray-400 truncate">
                {slide.title}
              </p>
            </div>
          </section>
        )
      })}
    </div>
  )
}
