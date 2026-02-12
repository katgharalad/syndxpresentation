import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, DataTable, StatTile, Notification, Footnotes } from '../design-system'

const eisCostStructure = [
  ['External Consulting (drafting, integration)', '$400K', '50.0%'],
  ['Technical Studies (specialists, data)', '$200K', '25.0%'],
  ['Agency Staff Time', '$100K', '12.5%'],
  ['Public Engagement & Comments', '$50K', '6.2%'],
  ['Printing & Distribution', '$30K', '3.8%'],
  ['Other/Contingency', '$20K', '2.5%'],
  ['TOTAL', '$800K', '100%'],
]

const opefEISImpact = [
  ['External Consulting', '40–50% reduction', '$160–200K'],
  ['Technical Studies', '5–10% reduction', '$10–20K'],
  ['Agency Staff Time', '15–25% reduction', '$15–25K'],
  ['Public Engagement', '20–30% reduction', '$10–15K'],
  ['Total Per-EIS Savings', '', '$195–260K'],
]

const timelineReduction = [
  ['CATEX', '2 months', '1.4 months', '0.6 months', '30%'],
  ['EA', '12 months', '9 months', '3 months', '25%'],
  ['EIS', '36 months', '28.8 months', '7.2 months', '20%'],
]

export function SlideFinancial3() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Appendix A3c"
        title="EIS Cost Breakdown & Timeline Benefits"
        subtitle="Detailed per-EIS savings and indirect value of timeline acceleration"
      />
      <Grid cols={2} gap="md" className="mb-6">
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-3">Typical EIS Cost Structure ($800K Total)</div>
          <DataTable headers={['Cost Category', 'Amount', '% of Total']} rows={eisCostStructure} />
        </ModernCard>
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-3">OPEF Impact on EIS Costs (Mid-Range)</div>
          <DataTable headers={['Category', 'Reduction', 'Savings']} rows={opefEISImpact} />
        </ModernCard>
      </Grid>
      <Grid cols={4} gap="sm" className="mb-6">
        <StatTile value="$220K" label="Per-EIS Savings" sublabel="Mid-range estimate" />
        <StatTile value="$48.4M" label="Annual System Savings" sublabel="220 EIS × $220K" />
        <StatTile value="7.2 months" label="EIS Time Saved" sublabel="20% faster" />
        <StatTile value="$50-100M" label="Timeline Value" sublabel="Cumulative annual" />
      </Grid>
      <ModernCard className="mb-4">
        <div className="text-xs font-medium text-gray-900 mb-3">Timeline Reduction by NEPA Type</div>
        <DataTable headers={['NEPA Type', 'Current', 'With OPEF', 'Time Saved', '% Reduction']} rows={timelineReduction} />
      </ModernCard>
      <Notification kind="info" title="Indirect Value of Timeline Acceleration" subtitle="7-month earlier construction start on $1B infrastructure project: $5–15M value (financing, opportunity cost, job creation). Estimated cumulative annual value: $50–100M if all 220 EIS/year get acceleration benefit." />
      <Footnotes notes={['EIS approval typically gates project financing and permitting; timeline reduction has compounding benefits', 'Timeline estimates based on CEQ-reported averages and modeled drafting speedups']} />
    </SlideContainer>
  )
}
