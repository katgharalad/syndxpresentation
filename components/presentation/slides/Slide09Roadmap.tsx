import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Badge } from '../design-system'

const timeline = [
  { section: 'Foundations', items: [
    { label: 'NDA + commercial term sheet', start: 0, width: 7 },
    { label: 'Data Processing Agreement + DTA', start: 7, width: 10 },
    { label: 'Joint Steering Committee formed', start: 7, width: 3 },
  ]},
  { section: 'Pilot design', items: [
    { label: 'Select use-case + protocol concept', start: 21, width: 10 },
    { label: 'Statistical Analysis Plan (pre-spec)', start: 31, width: 10 },
    { label: 'EEG operational SOPs + site training', start: 31, width: 14 },
  ]},
  { section: 'Ethics and regulatory', items: [
    { label: 'Ethics submissions (IEC/IRB)', start: 56, width: 22 },
    { label: 'Data privacy + consent language', start: 56, width: 22 },
  ]},
  { section: 'Execution', items: [
    { label: 'Site activation + first patient in', start: 84, width: 15 },
    { label: 'Pilot recruitment + data collection', start: 99, width: 60 },
    { label: 'Interim quality review (data)', start: 99, width: 30 },
  ]},
  { section: 'Analysis and scale decision', items: [
    { label: 'Final analysis + biomarker report', start: 168, width: 22 },
    { label: 'Scale decision (Go/No-Go)', start: 190, width: 7 },
    { label: 'Scale plan (multi-programme rollout)', start: 197, width: 15 },
  ]},
]

const totalWeeks = 212
const milestones = [
  'M1: Signed governance + data agreements',
  'M2: Ethics approval(s) + sites trained',
  'M3: Interim data quality gate',
  'M4: Final report + scale decision',
]

export function Slide09Roadmap() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Slide 9"
        title="Implementation roadmap and timeline"
        subtitle="Pilot-to-scale roadmap (indicative, starting Q1 2026); aligned to India NDCTR ethics and global biomarker context-of-use discipline"
      />
      <div className="mb-4">
        <div className="flex justify-between text-[10px] text-gray-500 mb-1">
          <span>Feb 2026</span>
          <span>Mar</span>
          <span>Apr</span>
          <span>May</span>
          <span>Jun</span>
          <span>Jul</span>
          <span>Aug</span>
          <span>Sep</span>
          <span>Oct</span>
          <span>Nov</span>
        </div>
        <div className="relative h-[280px] border border-gray-200 rounded-lg overflow-hidden">
          {timeline.map((block, si) => (
            <div key={si} className="border-b border-gray-100 last:border-0">
              <div className="text-[10px] font-medium text-gray-700 bg-gray-50 px-2 py-1 w-36 shrink-0">{block.section}</div>
              <div className="flex flex-col gap-0.5 py-1 px-2">
                {block.items.map((item, ii) => (
                  <div key={ii} className="flex items-center gap-2">
                    <div className="w-32 text-[10px] text-gray-700 truncate shrink-0">{item.label}</div>
                    <div className="flex-1 h-5 bg-gray-100 rounded relative overflow-hidden">
                      <div
                        className="absolute h-full bg-blue-500 rounded"
                        style={{ left: `${(item.start / totalWeeks) * 100}%`, width: `${(item.width / totalWeeks) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="flex flex-wrap gap-2">
        {milestones.map((m, i) => (
          <Badge key={i} variant="blue">{m}</Badge>
        ))}
      </div>
    </SlideContainer>
  )
}
