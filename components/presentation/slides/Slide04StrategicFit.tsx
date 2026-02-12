import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, DataTable } from '../design-system'

const mappingRows = [
  ['Reduce diagnostic heterogeneity, improve enrichment in neuropsychiatric/CNS trials', 'Baseline EEG feature extraction + biomarker reporting (interpretable)', 'Higher probability of detecting signal; faster go/no-go', 'Enrichment lift; effect size; sample size (modelled)'],
  ['Add objective PD/response readouts without changing primary endpoints', 'SynDx Clinical: biomarker shifts pre/post-dose', 'De-risk mechanism; dose selection; value from failed trials', 'Target engagement signal; biomarker delta vs placebo'],
  ['Strengthen device/digital evidence (migraine wearable; drug-device)', 'Structured reports + reference distributions', 'Better payer story; adoption; differentiated positioning', 'Responder variance; adherence + outcome correlation'],
  ['Scalable analytics governance', 'Investigational positioning; exploratory endpoint; context of use', 'Risk-managed path to regulatory acceptance', 'Auditability; reproducibility; pre-specified analysis compliance'],
]

export function Slide04StrategicFit() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Slide 4"
        title="Strategic fit: SynDx capabilities → Dr. Reddy's needs"
        subtitle="Prioritised bets: high-impact and feasible within 12 months"
      />
      <ModernCard className="mb-6 overflow-x-auto">
        <DataTable
          headers={['Dr. Reddy\'s need', 'SynDx capability', 'Commercial why', 'KPI enabled']}
          rows={mappingRows}
        />
      </ModernCard>
      {/* 2×2 quadrant chart: x = execution readiness (left→right), y = strategic impact (bottom→top).
          Report: "prioritise initiatives that are high-impact and feasible within 12 months".
          Data from report: Use-case 1 [0.70, 0.90], Use-case 2 [0.60, 0.80], Use-case 3 [0.75, 0.75] → all high impact, medium-high readiness = "Scale now". */}
      <div className="border border-gray-200 rounded-lg overflow-hidden">
        <div className="text-xs font-medium text-gray-700 bg-gray-100 px-3 py-2 border-b">
          Strategic fit vs execution readiness (first 12 months)
        </div>
        <div className="relative flex">
          {/* Y-axis label (strategic impact) */}
          <div className="flex flex-col justify-between py-4 pl-1 pr-2 text-[10px] text-gray-500 w-8 shrink-0">
            <span>Higher impact</span>
            <span className="text-gray-400">↑</span>
            <span>Lower impact</span>
          </div>
          {/* Quadrant grid: row 0 = top (high impact), row 1 = bottom (low impact); col 0 = left (low readiness), col 1 = right (high readiness) */}
          <div className="relative w-full h-56 grid grid-cols-2 grid-rows-2 border-l border-t border-gray-200">
            <div className="border-r border-b border-gray-200 p-2 flex flex-col items-center justify-center text-center bg-amber-50/50">
              <span className="text-[10px] font-medium text-amber-800">Strategic bets</span>
              <span className="text-[9px] text-amber-600 mt-0.5">High impact, lower readiness</span>
            </div>
            <div className="border-b border-gray-200 p-2 flex flex-col items-center justify-center text-center bg-blue-50/50">
              <span className="text-[10px] font-medium text-blue-800">Scale now</span>
              <span className="text-[9px] text-blue-600 mt-0.5">High impact, high readiness</span>
            </div>
            <div className="border-r border-gray-200 p-2 flex flex-col items-center justify-center text-center bg-gray-50">
              <span className="text-[10px] font-medium text-gray-500">Defer</span>
              <span className="text-[9px] text-gray-400 mt-0.5">Low impact, low readiness</span>
            </div>
            <div className="border-gray-200 p-2 flex flex-col items-center justify-center text-center bg-emerald-50/50">
              <span className="text-[10px] font-medium text-emerald-800">Quick wins</span>
              <span className="text-[9px] text-emerald-600 mt-0.5">Low impact, high readiness</span>
            </div>
            {/* Plotted points: [x = readiness 0–1, y = impact 0–1]. Position as left% (x), top% (1-y so high y = near top) */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute w-3 h-3 rounded-full bg-blue-600 border-2 border-white shadow" style={{ left: '70%', top: '10%' }} title="Use-case 1: Trial enrichment + PD EEG" />
              <div className="absolute w-3 h-3 rounded-full bg-blue-600 border-2 border-white shadow" style={{ left: '60%', top: '20%' }} title="Use-case 2: Objective pain biomarker" />
              <div className="absolute w-3 h-3 rounded-full bg-blue-600 border-2 border-white shadow" style={{ left: '75%', top: '25%' }} title="Use-case 3: Device/digital" />
            </div>
          </div>
        </div>
        <div className="flex justify-between px-4 py-1.5 bg-gray-50 border-t border-gray-200 text-[10px] text-gray-500">
          <span>Low execution readiness</span>
          <span>High execution readiness →</span>
        </div>
        <div className="bg-gray-50 px-3 py-2 border-t border-gray-200 flex flex-wrap gap-3 text-[10px]">
          <span><span className="inline-block w-2.5 h-2.5 rounded-full bg-blue-600 align-middle mr-1.5 border border-white shadow-sm" /> Use-case 1: Trial enrichment + PD EEG readouts</span>
          <span><span className="inline-block w-2.5 h-2.5 rounded-full bg-blue-600 align-middle mr-1.5 border border-white shadow-sm" /> Use-case 2: Objective pain biomarker</span>
          <span><span className="inline-block w-2.5 h-2.5 rounded-full bg-blue-600 align-middle mr-1.5 border border-white shadow-sm" /> Use-case 3: Device/digital (migraine/cannabis/CNS)</span>
        </div>
      </div>
    </SlideContainer>
  )
}
