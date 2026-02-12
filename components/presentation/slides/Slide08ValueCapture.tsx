import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, DataTable, Grid } from '../design-system'

const commercialModels = [
  ['Pilot licence + per-subject analytics fee', 'Fixed pilot fee + per completed EEG session', 'First programme', 'Simple; aligns to delivery', 'Clear deliverables & acceptance criteria'],
  ['Portfolio licence (multi-programme)', 'Annual licence + volume tiers', 'Scale across trials/geographies', 'Predictable; encourages reuse', 'Governance maturity'],
  ['Co-development + revenue share', 'Lower upfront; shared upside on commercial measurement product', 'Device/digital adjacencies', 'Aligns incentives; partnership signal', 'Crisp IP and commercial rights'],
]

const phases = [
  { phase: 'Phase 1 (Pilot)', desc: 'EEG as exploratory endpoint; feasibility, reliability, preliminary association with outcomes.' },
  { phase: 'Phase 2 (Scale)', desc: 'Standardise SOPs, analytics pipelines, joint data model across geographies.' },
  { phase: 'Phase 3 (Optional)', desc: 'If strategic: defined context of use; consider formal biomarker qualification (LOI → Qualification Plan → Full Package).' },
]

export function Slide08ValueCapture() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Slide 8"
        title="Value capture and commercial model: pilot-to-scale, IP, data governance"
        subtitle="Three options (not mutually exclusive); regulatory risk allocation: SynDx investigational, sponsor owns trial compliance and claims"
      />
      <ModernCard className="mb-4 overflow-x-auto">
        <div className="text-xs font-medium text-gray-900 mb-2">Commercial structure</div>
        <DataTable
          headers={['Model', 'How money moves', 'Best for', 'Pros', 'Watch-outs']}
          rows={commercialModels}
        />
      </ModernCard>
      <Grid cols={3} gap="sm">
        {phases.map((p, i) => (
          <ModernCard key={i}>
            <div className="text-xs font-semibold text-gray-900 mb-1">{p.phase}</div>
            <div className="text-[10px] text-gray-600">{p.desc}</div>
          </ModernCard>
        ))}
      </Grid>
      <div className="mt-4 p-3 bg-gray-50 rounded text-xs text-gray-700">
        <strong>IP:</strong> SynDx retains IP in platform/pipelines/feature methods; Dr. Reddy's in compounds, protocols, trial data. Joint biomarker definitions via joint IP annex. <strong>Data:</strong> DPDP Act (India), GDPR-style where applicable; consent and lawful processing.
      </div>
    </SlideContainer>
  )
}
