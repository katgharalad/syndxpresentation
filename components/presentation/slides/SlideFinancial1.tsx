import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, DataTable, StatTile, Notification } from '../design-system'

const annualVolume = [
  ['Categorical Exclusions (CATEX)', '3,500', '90.4%'],
  ['Environmental Assessments (EA)', '150', '3.9%'],
  ['Environmental Impact Statements (EIS)', '220', '5.7%'],
  ['TOTAL', '3,870', '100%'],
]

const medianCosts = [
  ['CATEX', '$15,000', '$5,000', '$30,000'],
  ['EA', '$250,000', '$100,000', '$500,000'],
  ['EIS', '$800,000', '$400,000', '$2,000,000'],
]

const spendingScenarios = [
  ['Conservative (Median)', '$52.5M', '$37.5M', '$176M', '$266M'],
  ['Mid-Range (75th %ile)', '$70M', '$45M', '$220M', '$335M'],
  ['High (Upper Quartile)', '$105M', '$75M', '$440M', '$620M'],
]

export function SlideFinancial1() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Appendix A3a"
        title="Federal NEPA Baseline Volume & Total Annual Spending"
        subtitle="Comprehensive financial analysis of the federal NEPA market (2024-2025 estimates)"
      />
      <Grid cols={2} gap="md" className="mb-6">
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-3">Annual NEPA Actions (2024–2025)</div>
          <DataTable headers={['Action Type', 'Annual Count', '% of Total']} rows={annualVolume} />
        </ModernCard>
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-3">Median Cost per Action</div>
          <DataTable headers={['Action Type', 'Median Cost', 'Low', 'High']} rows={medianCosts} />
        </ModernCard>
      </Grid>
      <ModernCard className="mb-6">
        <div className="text-xs font-medium text-gray-900 mb-3">Total Annual Federal NEPA Spending (Scenario Analysis)</div>
        <DataTable headers={['Scenario', 'CATEX', 'EA', 'EIS', 'TOTAL']} rows={spendingScenarios} />
      </ModernCard>
      <Grid cols={4} gap="sm" className="mb-6">
        <StatTile value="$335M" label="Mid-Range Annual Spend" sublabel="Primary estimate" />
        <StatTile value="65%" label="EIS Share" sublabel="Of total NEPA spend" />
        <StatTile value="3,870" label="Annual Actions" sublabel="All NEPA types" />
        <StatTile value="220" label="EIS per year" sublabel="Highest value target" />
      </Grid>
      <Notification kind="info" title="Key Insight" subtitle="Federal NEPA spending is estimated at $300–350M annually, with EIS accounting for roughly 65% of total spend despite being only 5.7% of actions by volume." />
    </SlideContainer>
  )
}
