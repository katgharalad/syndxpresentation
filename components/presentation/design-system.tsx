import React from 'react'
import { cn } from '@/lib/utils/cn'

interface SlideContainerProps {
  children: React.ReactNode
  className?: string
}

export function SlideContainer({ children, className }: SlideContainerProps) {
  return (
    <div className={cn("max-w-6xl mx-auto px-12", "pt-12 pb-8", className)}>
      {children}
    </div>
  )
}

interface SectionHeaderProps {
  title: string
  subtitle?: string
  eyebrow?: string
  className?: string
}

export function SectionHeader({ title, subtitle, eyebrow, className }: SectionHeaderProps) {
  return (
    <div className={cn("mb-8", className)}>
      {eyebrow && (
        <div className="text-xs font-medium text-blue-600 tracking-wide uppercase mb-2">
          {eyebrow}
        </div>
      )}
      <h1 className="text-[32px] font-light text-gray-900 mb-3 leading-tight tracking-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="text-sm text-gray-600 max-w-3xl leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  )
}

interface CardTitleProps {
  children: React.ReactNode
  className?: string
}

export function CardTitle({ children, className }: CardTitleProps) {
  return (
    <h3 className={cn("text-sm font-semibold text-gray-900 mb-3", className)}>
      {children}
    </h3>
  )
}

interface ModernCardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  clickable?: boolean
}

export function ModernCard({ children, className, hover, clickable }: ModernCardProps) {
  return (
    <div
      className={cn(
        "bg-gray-50 p-4",
        "transition-all duration-150",
        hover && "hover:bg-gray-100",
        clickable && "cursor-pointer",
        className
      )}
    >
      {children}
    </div>
  )
}

interface FeatureCardProps {
  title: string
  description?: string
  items?: string[]
  icon?: React.ReactNode
  className?: string
}

export function FeatureCard({ title, description, items, icon, className }: FeatureCardProps) {
  return (
    <ModernCard className={cn("h-full flex flex-col", className)}>
      {icon && <div className="mb-3 text-blue-600">{icon}</div>}
      <CardTitle>{title}</CardTitle>
      {description && (
        <p className="text-xs text-gray-600 mb-4 leading-relaxed">{description}</p>
      )}
      {items && items.length > 0 && (
        <ul className="space-y-2 mt-auto">
          {items.map((item, i) => (
            <li key={i} className="text-xs text-gray-700 flex items-start gap-2 leading-relaxed">
              <span className="text-blue-600 mt-1 flex-shrink-0">–</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      )}
    </ModernCard>
  )
}

interface DataTableProps {
  headers: string[]
  rows: (string | React.ReactNode)[][]
  className?: string
}

export function DataTable({ headers, rows, className }: DataTableProps) {
  return (
    <div className={cn("overflow-x-auto", className)}>
      <table className="w-full text-left">
        <thead>
          <tr className="border-b border-gray-300 bg-gray-100">
            {headers.map((header, i) => (
              <th key={i} className="py-3 px-4 text-xs font-semibold text-gray-900 uppercase tracking-wide">
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {rows.map((row, i) => (
            <tr key={i} className="hover:bg-gray-50 transition-colors">
              {row.map((cell, j) => (
                <td key={j} className="py-3 px-4 text-xs text-gray-700">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'blue' | 'green' | 'red' | 'purple' | 'teal'
  className?: string
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  const variants = {
    default: 'bg-gray-200 text-gray-800',
    blue: 'bg-blue-100 text-blue-800',
    green: 'bg-green-100 text-green-800',
    red: 'bg-red-100 text-red-800',
    purple: 'bg-purple-100 text-purple-800',
    teal: 'bg-teal-100 text-teal-800',
  }
  return (
    <span className={cn("inline-flex items-center px-2 py-0.5 text-xs font-medium", variants[variant], className)}>
      {children}
    </span>
  )
}

interface GridProps {
  children: React.ReactNode
  cols?: 2 | 3 | 4 | 6
  gap?: 'sm' | 'md' | 'lg'
  className?: string
}

export function Grid({ children, cols = 3, gap = 'md', className }: GridProps) {
  const gapClasses = { sm: 'gap-4', md: 'gap-6', lg: 'gap-8' }
  const colClasses = { 2: 'grid-cols-2', 3: 'grid-cols-3', 4: 'grid-cols-4', 6: 'grid-cols-6' }
  return (
    <div className={cn("grid", colClasses[cols], gapClasses[gap], className)}>
      {children}
    </div>
  )
}

interface StructuredListProps {
  items: { label: string; value: string | React.ReactNode }[]
  className?: string
}

export function StructuredList({ items, className }: StructuredListProps) {
  return (
    <div className={cn("divide-y divide-gray-200", className)}>
      {items.map((item, i) => (
        <div key={i} className="flex py-3">
          <div className="w-1/3 text-xs font-medium text-gray-900">{item.label}</div>
          <div className="w-2/3 text-xs text-gray-600">{item.value}</div>
        </div>
      ))}
    </div>
  )
}

interface StatTileProps {
  value: string
  label: string
  sublabel?: string
  className?: string
}

export function StatTile({ value, label, sublabel, className }: StatTileProps) {
  return (
    <ModernCard className={cn("text-center", className)}>
      <div className="text-2xl font-light text-gray-900 mb-1">{value}</div>
      <div className="text-xs font-medium text-gray-700">{label}</div>
      {sublabel && <div className="text-[10px] text-gray-500 mt-1">{sublabel}</div>}
    </ModernCard>
  )
}

interface ProgressStepsProps {
  steps: { label: string; sublabel?: string; complete?: boolean; current?: boolean }[]
  className?: string
}

export function ProgressSteps({ steps, className }: ProgressStepsProps) {
  return (
    <div className={cn("flex", className)}>
      {steps.map((step, i) => (
        <div key={i} className="flex-1 relative">
          <div className="flex items-center">
            <div
              className={cn(
                "w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium",
                step.complete ? "bg-blue-600 text-white" : step.current ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-600"
              )}
            >
              {step.complete ? "✓" : i + 1}
            </div>
            {i < steps.length - 1 && (
              <div className={cn("flex-1 h-0.5 mx-2", step.complete ? "bg-blue-600" : "bg-gray-200")} />
            )}
          </div>
          <div className="mt-2">
            <div className="text-xs font-medium text-gray-900">{step.label}</div>
            {step.sublabel && <div className="text-[10px] text-gray-500">{step.sublabel}</div>}
          </div>
        </div>
      ))}
    </div>
  )
}

interface NotificationProps {
  kind: 'info' | 'success' | 'warning' | 'error'
  title: string
  subtitle?: string
  className?: string
}

export function Notification({ kind, title, subtitle, className }: NotificationProps) {
  const kindStyles = {
    info: 'border-l-blue-600 bg-blue-50',
    success: 'border-l-green-600 bg-green-50',
    warning: 'border-l-yellow-500 bg-yellow-50',
    error: 'border-l-red-600 bg-red-50',
  }
  return (
    <div className={cn("border-l-4 p-4", kindStyles[kind], className)}>
      <div className="text-sm font-medium text-gray-900">{title}</div>
      {subtitle && <div className="text-xs text-gray-600 mt-1">{subtitle}</div>}
    </div>
  )
}

interface CarbonButtonProps {
  children: React.ReactNode
  kind?: 'primary' | 'secondary' | 'tertiary' | 'ghost'
  icon?: React.ReactNode
  className?: string
}

export function CarbonButton({ children, kind = 'primary', icon, className }: CarbonButtonProps) {
  const kindStyles = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700',
    secondary: 'bg-gray-800 text-white hover:bg-gray-900',
    tertiary: 'bg-transparent text-blue-600 border border-blue-600 hover:bg-blue-50',
    ghost: 'bg-transparent text-blue-600 hover:bg-gray-100',
  }
  return (
    <button className={cn("inline-flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors", kindStyles[kind], className)}>
      {children}
      {icon}
    </button>
  )
}

export function Divider({ className }: { className?: string }) {
  return <hr className={cn("border-gray-200 my-6", className)} />
}

interface FootnotesProps {
  notes: string[]
  className?: string
}

export function Footnotes({ notes, className }: FootnotesProps) {
  return (
    <div className={cn("mt-6 pt-4 border-t border-gray-200", className)}>
      {notes.map((note, i) => (
        <div key={i} className="text-[10px] text-gray-500 leading-relaxed">
          {note}
        </div>
      ))}
    </div>
  )
}
