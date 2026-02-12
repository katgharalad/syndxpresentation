import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, DataTable, Notification } from '../design-system'
import { Smartphone, BarChart3 } from 'lucide-react'

const kpiRows = [
  ['Adoption', '% patients completing EEG module', '70–90%', 'Months 3–9'],
  ['Signal', 'Biomarker shift aligned to clinical improvement', 'Pre-specify; small–moderate', 'Months 6–12'],
  ['Commercial utility', 'Lift in persistence/adherence (measured cohort)', '5–15% (hypothetical)', 'Months 9–12'],
  ['Scale readiness', 'Integration into programme workflows', 'Turnkey SOPs + training', 'Months 9–12'],
]

export function Slide07UseCaseDeviceDigital() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Slide 7 · Use case 3"
        title="Measurement-driven optimisation for device/digital and drug–device combinations"
        subtitle="Migraine wearable, medical cannabis, drug-device combos—mechanistic plausibility and responder identification where objective biomarkers strengthen the story"
      />
      <Grid cols={2} gap="md" className="mb-4">
        <ModernCard>
          <div className="flex items-center gap-2 mb-2">
            <Smartphone className="w-4 h-4 text-blue-600" />
            <div className="text-xs font-medium text-gray-900">SynDx solution</div>
          </div>
          <ul className="text-xs text-gray-700 space-y-1">
            <li>1) Identify baseline neurophysiological subtypes likely to respond to device/digital intervention.</li>
            <li>2) Quantify pre/post biomarker shifts as objective engagement/response readout.</li>
          </ul>
        </ModernCard>
        <ModernCard>
          <div className="flex items-center gap-2 mb-2">
            <BarChart3 className="w-4 h-4 text-green-600" />
            <div className="text-xs font-medium text-gray-900">Dr. Reddy's role</div>
          </div>
          <p className="text-xs text-gray-700">Access to device/digital programmes (migraine device channels, EU footprint, patient programmes); recruitment and distribution; design of pragmatic RWE study alongside trials.</p>
        </ModernCard>
      </Grid>
      <ModernCard className="mb-4">
        <div className="text-xs font-medium text-gray-900 mb-2">KPIs and timeline</div>
        <DataTable headers={['KPI group', 'KPI', 'Target', 'Timeline']} rows={kpiRows} />
      </ModernCard>
      <Notification kind="info" title="Expected outcomes" subtitle="Improved responder targeting, adherence prediction, evidence package for physician confidence and payer discussions—within investigational/exploratory positioning." />
    </SlideContainer>
  )
}
