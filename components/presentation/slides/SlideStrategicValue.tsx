import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, DataTable, StatTile, Footnotes } from '../design-system'
import { TrendingUp, Clock, FileCheck } from 'lucide-react'

const marketDynamics = [
  { icon: TrendingUp, text: 'U.S. environmental consulting and compliance services represent a multi-billion-dollar annual market; a significant fraction is tied to NEPA, impact assessment, and permitting.' },
  { icon: Clock, text: 'Federal infrastructure and energy initiatives are under pressure to shorten timelines without weakening analysis.' },
  { icon: FileCheck, text: 'Agencies and sponsors are actively seeking tools that standardize NEPA, reduce consultant reliance, and provide clear, auditable records.' },
]

const marketTable = [
  ['NEPA-related spend', 'Low-single-digit billions USD/year'],
  ['Core EA/EIS workflows', '~200–300 EISs + thousands of EAs/year'],
  ['Targetable SAM', 'NEPA EA/EIS + complex CE workflows'],
  ['OPEF SOM (goal)', '~50 agencies/firms × $2M ARR ≈ $100M ARR'],
]

export function SlideStrategicValue() {
  return (
    <SlideContainer>
      <SectionHeader eyebrow="Appendix A1" title="Market Context – Why NEPA Automation Matters" />
      <Grid cols={2} gap="md" className="mb-6">
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-4">Market Dynamics</div>
          <div className="space-y-3">
            {marketDynamics.map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="flex items-start gap-3">
                  <Icon className="w-4 h-4 text-blue-600 mt-1 flex-shrink-0" />
                  <div className="text-xs text-gray-600 leading-relaxed">{item.text}</div>
                </div>
              )
            })}
          </div>
        </ModernCard>
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-4">TAM/SAM/SOM Estimates</div>
          <DataTable headers={['Metric', 'Range / Assumption']} rows={marketTable} />
        </ModernCard>
      </Grid>
      <Grid cols={3} gap="sm" className="mb-6">
        <StatTile value="$2.5B+" label="Environmental consulting TAM" sublabel="NEPA portion" />
        <StatTile value="220+" label="EISs per year" sublabel="Federal agencies" />
        <StatTile value="$100M" label="OPEF target ARR" sublabel="50 clients by 2028" />
      </Grid>
      <Footnotes notes={['Market estimates based on CEQ/NAEP/IBISWorld analysis of U.S. environmental consulting market.', 'EIS count from CEQ annual NEPA reports; actual varies by year and administration priorities.']} />
    </SlideContainer>
  )
}
