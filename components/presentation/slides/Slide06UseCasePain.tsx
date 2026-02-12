import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, DataTable, Notification } from '../design-system'
import { Activity, Stethoscope } from 'lucide-react'

const kpiRows = [
  ['Data quality', 'Artefact rejection / session pass rate', '80–95% (hypothesis)', '0–3 months', 'Included'],
  ['Biomarker sensitivity', 'Pain vs no-pain or dose-response monotonicity', 'Pre-specify minimal detectable effect', '4–9 months', 'US$250k–US$800k'],
  ['Clinical linkage', 'Correlation with PROs and functional outcomes', 'Pre-specify thresholds', '6–12 months', 'Included'],
  ['Operational', 'Added per-visit time', '≤15 min net', 'Pilot months 3–9', 'Included'],
]

export function Slide06UseCasePain() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Slide 6 · Use case 2"
        title="Objective CNS measurement for pain programmes"
        subtitle="Pain trials rely on self-report; EEG is one of the most used neurological modalities for objective pain assessment (spectral, band-power)"
      />
      <Grid cols={2} gap="md" className="mb-4">
        <ModernCard>
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-blue-600" />
            <div className="text-xs font-medium text-gray-900">SynDx solution</div>
          </div>
          <p className="text-xs text-gray-700">Pain-relevant EEG feature set (resting ± evoked), interpretable markers (band power, connectivity), repeatable reporting. Framed as monitoring / PD-response biomarker candidate, not diagnostic.</p>
        </ModernCard>
        <ModernCard>
          <div className="flex items-center gap-2 mb-2">
            <Stethoscope className="w-4 h-4 text-green-600" />
            <div className="text-xs font-medium text-gray-900">Dr. Reddy's role</div>
          </div>
          <p className="text-xs text-gray-700">Programme context, access to pain datasets (trial or RWE), clinical ops; domain expertise on pain phenotypes and product pathways (pharma and/or medical cannabis in Europe).</p>
        </ModernCard>
      </Grid>
      <ModernCard className="mb-4">
        <div className="text-xs font-medium text-gray-900 mb-2">KPIs, timeline, indicative budget</div>
        <DataTable headers={['Element', 'KPI', 'Target', 'Timeline', 'Budget']} rows={kpiRows} />
      </ModernCard>
      <Notification kind="success" title="Expected outcome" subtitle="Validated objective adjunct endpoint: better assay sensitivity, dose-response understanding, stronger payer/HTA narratives (evidence enhancer, not stand-alone claim)." />
    </SlideContainer>
  )
}
