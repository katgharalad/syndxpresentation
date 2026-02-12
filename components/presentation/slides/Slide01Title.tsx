import React from 'react'
import { SlideContainer, Badge } from '../design-system'

export function Slide01Title() {
  return (
    <SlideContainer>
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
        <Badge variant="blue" className="mb-6">
          CEO-to-CEO Partnership Proposal
        </Badge>
        <h1 className="text-[40px] font-light text-gray-900 leading-tight tracking-tight mb-4">
          SynDx–Dr. Reddy's Partnership
        </h1>
        <h2 className="text-xl font-light text-gray-700 max-w-2xl leading-relaxed mb-6">
          Making CNS trials more objective, faster, and more bankable
        </h2>
        <p className="text-sm text-gray-600 mb-8">
          EEG-based neurophysiological measurement as an investigational endpoint for patient stratification, pharmacodynamic readouts, and differentiated evidence
        </p>
        <div className="flex items-center gap-6 mt-8">
          <div className="px-6 py-4 bg-blue-600 text-white">
            <div className="text-[10px] uppercase tracking-wider opacity-80 mb-1">SynDx</div>
            <div className="text-sm font-medium">Measurement layer for mental health</div>
          </div>
          <div className="text-xs text-gray-500">+</div>
          <div className="px-6 py-4 bg-gray-800 text-white">
            <div className="text-[10px] uppercase tracking-wider opacity-80 mb-1">Dr. Reddy's</div>
            <div className="text-sm font-medium">Global pharma · trials · distribution</div>
          </div>
        </div>
      </div>
    </SlideContainer>
  )
}
