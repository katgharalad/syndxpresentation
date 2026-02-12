import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, DataTable, StatTile, Notification, Footnotes } from '../design-system'

const savingsScenarios = [
  ['Conservative (Low Automation)', '40%', '30%', '25%', '$21M', '$11.2M', '$44M', '$76.2M'],
  ['Mid-Range (Moderate)', '50%', '40%', '35%', '$26.2M', '$15M', '$61.6M', '$102.8M'],
  ['High (High Automation)', '60%', '50%', '40%', '$31.5M', '$18.8M', '$70.4M', '$120.7M'],
]

const assumptions = [
  'CATEX: 40–60% automation via rule-based screening, extraordinary circumstances detection, auto-generated documentation',
  'EA: 30–50% automation via template-driven drafting, baseline data assembly, alternatives scaffolding',
  'EIS: 25–40% automation via outline generation, section scaffolding, data integration, cumulative effects modeling',
  "All scenarios assume human review gates remain in place (OPEF is analyst's tool, not autonomous decision-maker)",
]

export function SlideFinancial2() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Appendix A3b"
        title="OPEF Impact: Projected Cost & Time Reductions"
        subtitle="Conservative to high automation scenarios across NEPA document types"
      />
      <Grid cols={4} gap="sm" className="mb-6">
        <StatTile value="30-60%" label="Faster NEPA Completion" sublabel="Document-dependent" />
        <StatTile value="$76-121M" label="Annual Cost Reduction" sublabel="Federal spending" />
        <StatTile value="40-60%" label="CATEX Automation" sublabel="Rule-based screening" />
        <StatTile value="25-40%" label="EIS Automation" sublabel="High-complexity docs" />
      </Grid>
      <ModernCard className="mb-6">
        <div className="text-xs font-medium text-gray-900 mb-3">Annual Savings by NEPA Type and Automation Level</div>
        <DataTable headers={['Scenario', 'CATEX %', 'EA %', 'EIS %', 'CATEX $', 'EA $', 'EIS $', 'Total']} rows={savingsScenarios} />
      </ModernCard>
      <ModernCard className="mb-4">
        <div className="text-xs font-medium text-gray-900 mb-3">Automation Assumptions</div>
        <div className="space-y-2">
          {assumptions.map((item, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-gray-700">
              <span className="text-blue-600">–</span>
              <span>{item}</span>
            </div>
          ))}
        </div>
      </ModernCard>
      <Notification kind="success" title="Key Insight" subtitle="Even conservative automation assumptions (20-40% across NEPA types) yield $76.2M in annual savings. Mid-range scenario delivers $102.8M/year in direct cost reduction." />
      <Footnotes notes={['Automation percentages represent reduction in external consulting and agency staff time, not elimination of human oversight', 'Calculations based on $335M mid-range annual federal NEPA spending baseline']} />
    </SlideContainer>
  )
}
