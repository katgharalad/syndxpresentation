import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, DataTable, Notification, Badge } from '../design-system'
import { Target, FlaskConical, FileCheck } from 'lucide-react'

const kpiRows = [
  ['Feasibility', '% usable EEG sessions', '85–95% (hypothesis)', 'Months 1–3 set-up; 3–9 execution', '3–6 sites; 60–150 pts; 1 PM, 1 clin scientist, 1–2 data scientists'],
  ['Signal', 'Biomarker test–retest reliability', 'ICC ~0.6–0.85 (feature-dependent)', 'Months 6–10', 'Published reliability as sanity check'],
  ['Predictive value', 'AUC / correlation with outcome', '0.70–0.85 AUC (hypothetical target)', 'Months 9–12', 'Benchmarked to meta-analytic AUCs'],
  ['Decision impact', 'Go/no-go influence', 'Documented protocol decision changes', 'Month 12', 'Steering committee sign-off'],
]

export function Slide05UseCaseTrialEnrichment() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Slide 5 · Use case 1"
        title="Trial enrichment and pharmacodynamic EEG readouts for mood/cognition"
        subtitle="Add 5–10 min resting EEG at baseline and follow-ups; use as exploratory endpoints for stratification, PD readouts, responder signatures"
      />
      <Grid cols={2} gap="md" className="mb-4">
        <ModernCard className="border-l-4 border-l-blue-600">
          <div className="flex items-center gap-2 mb-2">
            <Target className="w-4 h-4 text-blue-600" />
            <div className="text-xs font-medium text-gray-900">Problem</div>
          </div>
          <p className="text-xs text-gray-700">Psychiatric trials fail at high rates: diagnostic heterogeneity, subjective endpoints, high placebo response. Digital biomarkers in a regulator-credible context can address these.</p>
        </ModernCard>
        <ModernCard className="border-l-4 border-l-green-600">
          <div className="flex items-center gap-2 mb-2">
            <FlaskConical className="w-4 h-4 text-green-600" />
            <div className="text-xs font-medium text-gray-900">Evidence anchor</div>
          </div>
          <p className="text-xs text-gray-700">EEG prediction of antidepressant response: meta-analytic AUC ~0.85–0.91 (limited external validation—why industrial validation partnership is valuable).</p>
        </ModernCard>
      </Grid>
      <ModernCard className="mb-4">
        <div className="text-xs font-medium text-gray-900 mb-2">KPIs, timeline, resources (planning assumptions)</div>
        <DataTable
          headers={['Category', 'KPI', 'Success threshold', 'Timeline', 'Resources']}
          rows={kpiRows}
        />
      </ModernCard>
      <div className="flex items-center justify-between">
        <Notification kind="info" title="Dr. Reddy's role" subtitle="Select 1 programme; protocol + sites; trial data access (baseline, outcomes, concomitant meds) under DPA." />
        <div className="text-right">
          <Badge variant="purple">Indicative budget</Badge>
          <div className="text-xs font-medium text-gray-900 mt-1">US$300k–US$900k</div>
          <div className="text-[10px] text-gray-500">Sites, hardware, follow-up scope</div>
        </div>
      </div>
    </SlideContainer>
  )
}
