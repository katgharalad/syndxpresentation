'use client'

import { useState } from 'react'
import { cn } from '@/lib/utils/cn'
import Link from 'next/link'

interface AppPreviewProps {
  route?: string
  height?: string
  scale?: number
  className?: string
  showBorder?: boolean
  title?: string
}

export function AppPreview({
  route = '/draft-eis',
  height = '600px',
  scale = 0.7,
  className,
  showBorder = true,
  title
}: AppPreviewProps) {
  const [isHovered, setIsHovered] = useState(false)

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-white group",
        showBorder && "border-2 border-slate-300 shadow-lg",
        className
      )}
      style={{ height }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="h-full flex flex-col">
        <div className="border-b border-slate-200 bg-slate-50 px-4 py-2 flex items-center justify-between">
          <div className="text-xs font-semibold text-slate-700">
            {title || route.replace('/', '').replace(/-/g, ' ')}
          </div>
          <div className="flex gap-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
            <div className="w-1.5 h-1.5 rounded-full bg-slate-300" />
          </div>
        </div>
        <div className="flex-1 flex bg-white">
          {route.includes('draft-eis') ? (
            <>
              <div className="w-48 border-r border-slate-200 bg-slate-50 p-3">
                <div className="space-y-1.5">
                  {['Cover Sheet', 'Summary', 'Purpose & Need', 'Alternatives', 'Affected Environment'].map((item, i) => (
                    <div key={i} className={cn("h-5 bg-slate-200 rounded text-xs flex items-center px-2", i === 0 && "bg-slate-300 font-medium")}>
                      <span className="text-[10px] text-slate-600 truncate">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex-1 p-4">
                <div className="space-y-3">
                  <div className="h-6 bg-slate-200 rounded w-2/3" />
                  <div className="space-y-2">
                    <div className="h-3 bg-slate-200 rounded w-full" />
                    <div className="h-3 bg-slate-200 rounded w-5/6" />
                    <div className="h-3 bg-slate-200 rounded w-4/6" />
                  </div>
                  <div className="mt-4 p-3 bg-blue-50 border-l-2 border-blue-400 rounded">
                    <div className="text-[10px] text-blue-700">Inline comment</div>
                  </div>
                  <div className="space-y-2 mt-4">
                    <div className="h-3 bg-slate-200 rounded w-full" />
                    <div className="h-3 bg-slate-200 rounded w-3/4" />
                  </div>
                </div>
              </div>
              <div className="w-64 border-l border-slate-200 bg-slate-50 p-3">
                <div className="space-y-3">
                  <div className="bg-white border border-slate-200 rounded p-2">
                    <div className="text-[10px] font-semibold text-slate-900 mb-1">Compliance Score</div>
                    <div className="text-xs text-slate-600">85% Complete</div>
                  </div>
                  <div className="bg-white border border-slate-200 rounded p-2">
                    <div className="text-[10px] font-semibold text-slate-900 mb-1">AI Suggestions</div>
                    <div className="text-[10px] text-slate-600">• Add precedent reference</div>
                    <div className="text-[10px] text-slate-600">• Verify page count</div>
                  </div>
                </div>
              </div>
            </>
          ) : route.includes('cx') ? (
            <div className="flex-1 p-4">
              <div className="border border-slate-200 rounded">
                <div className="bg-slate-100 border-b border-slate-200 px-3 py-2 flex gap-4 text-[10px] font-semibold text-slate-700">
                  <div className="w-24">ID</div>
                  <div className="flex-1">Action</div>
                  <div className="w-20">Status</div>
                  <div className="w-24">Date</div>
                </div>
                {[
                  { id: 'CX-001', action: 'Routine maintenance', status: 'Approved', date: '2024-01-15' },
                  { id: 'CX-002', action: 'Minor facility upgrade', status: 'Review', date: '2024-01-20' },
                ].map((row, i) => (
                  <div key={i} className="border-b border-slate-100 px-3 py-2 flex gap-4 text-[10px] text-slate-600">
                    <div className="w-24">{row.id}</div>
                    <div className="flex-1">{row.action}</div>
                    <div className="w-20">{row.status}</div>
                    <div className="w-24">{row.date}</div>
                  </div>
                ))}
              </div>
            </div>
          ) : route.includes('impact-assessment') ? (
            <div className="flex-1 p-4">
              <div className="border border-slate-200 rounded overflow-hidden">
                <div className="bg-slate-100 border-b border-slate-200 px-2 py-1.5 text-[10px] font-semibold text-slate-700">
                  Alternatives × Resource Areas
                </div>
                <div className="grid grid-cols-4 gap-px bg-slate-200">
                  <div className="bg-white p-1.5 text-[9px] font-semibold text-slate-700">Resource</div>
                  <div className="bg-white p-1.5 text-[9px] font-semibold text-slate-700">Alt A</div>
                  <div className="bg-white p-1.5 text-[9px] font-semibold text-slate-700">Alt B</div>
                  <div className="bg-white p-1.5 text-[9px] font-semibold text-slate-700">No Action</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 p-4">
              <div className="space-y-3">
                <div className="h-6 bg-slate-200 rounded w-3/4" />
                <div className="space-y-2">
                  <div className="h-4 bg-slate-200 rounded w-full" />
                  <div className="h-4 bg-slate-200 rounded w-5/6" />
                  <div className="h-4 bg-slate-200 rounded w-4/6" />
                </div>
                <div className="mt-4 h-32 bg-slate-100 rounded border border-slate-200" />
              </div>
            </div>
          )}
        </div>
      </div>
      {isHovered && (
        <div className="absolute inset-0 flex items-center justify-center bg-white/90 backdrop-blur-sm">
          <Link
            href={route}
            target="_blank"
            className="px-4 py-2 bg-slate-900 text-white text-sm font-semibold rounded hover:bg-slate-800 transition-colors"
            onClick={(e) => e.stopPropagation()}
          >
            Open {title || route.replace('/', '')} →
          </Link>
        </div>
      )}
    </div>
  )
}
