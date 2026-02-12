import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, Notification } from '../design-system'

const effectSizeData = [
  { name: 'MMN (SCZ)', value: 0.95, fill: 'bg-blue-600' },
  { name: '40Hz ASSR power (SCZ)', value: 0.58, fill: 'bg-blue-500' },
  { name: 'FAA (MDD)', value: 0.01, fill: 'bg-blue-300' },
]

const aucData = [
  { name: 'Meta-analysis A', value: 0.91, fill: 'bg-emerald-600' },
  { name: 'Meta-analysis B', value: 0.85, fill: 'bg-emerald-500' },
]

const effectSizeMax = 1.2
const aucMin = 0.5
const aucMax = 1

function BarChartBlock({
  data,
  valueMax,
  valueMin = 0,
}: {
  data: { name: string; value: number; fill: string }[]
  valueMax: number
  valueMin?: number
}) {
  const range = valueMax - valueMin
  return (
    <div className="space-y-3">
      {data.map((item, i) => (
        <div key={i}>
          <div className="flex justify-between text-[10px] text-gray-700 mb-1">
            <span>{item.name}</span>
            <span className="font-mono">{item.value.toFixed(2)}</span>
          </div>
          <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full ${item.fill} transition-all duration-500`}
              style={{ width: `${((item.value - valueMin) / range) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

export function Slide10Evidence() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Slide 10"
        title="Evidence and validation: what the science supports, what we validate together"
        subtitle="EEG biomarker group-difference magnitude (meta-analytic effect sizes); EEG prediction of antidepressant response (meta-analytic AUC)"
      />
      <Grid cols={2} gap="md" className="mb-4">
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-3">Chart A: Effect size magnitude (|g| or |d|)</div>
          <div className="h-48 py-2">
            <BarChartBlock data={effectSizeData} valueMax={effectSizeMax} />
          </div>
          <div className="text-[10px] text-gray-500 mt-1">Sources: MMN SCZ Hedges g ≈ 0.95; 40Hz ASSR g ≈ −0.58; FAA MDD near-zero diagnostic effect.</div>
        </ModernCard>
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-3">Chart B: Antidepressant response prediction (AUC)</div>
          <div className="h-48 py-2">
            <BarChartBlock data={aucData} valueMax={aucMax} valueMin={aucMin} />
          </div>
          <div className="text-[10px] text-gray-500 mt-1">Meta-analytic AUC ~0.85–0.91; lack of external validation—gap joint validation closes.</div>
        </ModernCard>
      </Grid>
      <Notification kind="info" title="Validation plan" subtitle="Pre-register context of use; define analytic validity and operational acceptance criteria; then evaluate associations with clinical outcomes. Qualified biomarkers tied to evidence in stated context (FDA)." />
    </SlideContainer>
  )
}
