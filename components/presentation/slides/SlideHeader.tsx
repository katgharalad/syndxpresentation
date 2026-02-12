import React from 'react'

interface SlideHeaderProps {
  title: string
  subtitle?: string
  className?: string
}

export function SlideHeader({ title, subtitle, className }: SlideHeaderProps) {
  return (
    <div className={className}>
      <h2 className="text-4xl font-semibold mb-2 text-slate-900">{title}</h2>
      <div className="h-0.5 w-32 bg-slate-400 mb-6" />
      {subtitle && <p className="text-lg text-slate-700 mb-6">{subtitle}</p>}
    </div>
  )
}
