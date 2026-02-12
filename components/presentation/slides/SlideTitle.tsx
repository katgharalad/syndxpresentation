import React from 'react'
import { SlideContainer, Badge } from '../design-system'

export function SlideTitle() {
  return (
    <SlideContainer>
      <div className="flex flex-col items-center justify-center min-h-[70vh] text-center">
        <Badge variant="blue" className="mb-6">
          Strategic Partnership
        </Badge>
        <h1 className="text-[40px] font-light text-gray-900 leading-tight tracking-tight mb-4">
          Closing the NEPA-to-Operations Gap
        </h1>
        <h2 className="text-xl font-light text-gray-700 max-w-2xl leading-relaxed mb-6">
          Integrating OPEF's NEPA Intelligence with Sphera's Operational Compliance Platform
        </h2>
        <p className="text-sm text-gray-600 mb-8">
          A Strategic Partnership for End-to-End Environmental Assurance
        </p>
        <div className="text-xs text-gray-500 mb-12">
          Presented to: <span className="font-medium text-gray-900">Philippe Guillard, Sphera</span>
        </div>
        <div className="flex items-center gap-4 mt-8">
          <div className="px-6 py-4 bg-blue-600 text-white">
            <div className="text-[10px] uppercase tracking-wider opacity-80 mb-1">OPEF</div>
            <div className="text-sm font-medium">NEPA Intelligence</div>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-8 h-0.5 bg-gray-300" />
            <div className="text-xs text-gray-500">Data & Obligations</div>
            <div className="w-8 h-0.5 bg-gray-300" />
          </div>
          <div className="px-6 py-4 bg-gray-800 text-white">
            <div className="text-[10px] uppercase tracking-wider opacity-80 mb-1">SPHERA</div>
            <div className="text-sm font-medium">Operations & Compliance</div>
          </div>
        </div>
      </div>
    </SlideContainer>
  )
}
