import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, StatTile, Badge } from '../design-system'
import { ClipboardCheck, Database, GitCompare, FileEdit, Users, Activity } from 'lucide-react'

const nepaStages = [
  { num: 1, label: 'Project Eligibility & Scoping', detail: 'CATEX vs EA vs EIS', owner: 'OPEF', icon: ClipboardCheck },
  { num: 2, label: 'Environmental Baseline & Impact', detail: 'Data collection and analysis', owner: 'OPEF', icon: Database },
  { num: 3, label: 'Alternatives Evaluation', detail: 'Compare and rank options', owner: 'OPEF', icon: GitCompare },
  { num: 4, label: 'Drafting EA/EIS', detail: 'Technical reports and narratives', owner: 'OPEF', icon: FileEdit },
  { num: 5, label: 'Regulatory Consultation', detail: 'Public/Government engagement', owner: 'SPHERA', icon: Users },
  { num: 6, label: 'Mitigation & Monitoring', detail: 'Adaptive management', owner: 'SPHERA', icon: Activity },
]

const ceqUpdates = [
  'Climate change and GHG as core considerations',
  'Environmental justice (EJ) and distributional impacts',
  'Indirect and cumulative effects under new guidance',
  'Expanded categorical exclusions (CEs) and cross-agency adoption',
  'Earlier, more structured public engagement',
]

export function SlideNEPAOverview() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Slide 2"
        title="The Modern NEPA Lifecycle Under Evolving CEQ Rules"
        subtitle="NEPA is a staged federal environmental review process with recent emphasis on climate, EJ, and streamlined timelines"
      />
      <div className="grid grid-cols-6 gap-2 mb-8">
        {nepaStages.map((stage) => {
          const Icon = stage.icon
          return (
            <ModernCard key={stage.num} className={stage.owner === 'OPEF' ? 'border-t-2 border-t-blue-600' : 'border-t-2 border-t-gray-800'}>
              <div className="flex items-center justify-between mb-2">
                <div className="text-[10px] text-gray-500">{stage.num}</div>
                <Icon className={`w-4 h-4 ${stage.owner === 'OPEF' ? 'text-blue-600' : 'text-gray-700'}`} />
              </div>
              <div className="text-xs font-medium text-gray-900 mb-1">{stage.label}</div>
              <div className="text-[10px] text-gray-600 mb-2">{stage.detail}</div>
              <Badge variant={stage.owner === 'OPEF' ? 'blue' : 'default'}>{stage.owner}</Badge>
            </ModernCard>
          )
        })}
      </div>
      <Grid cols={4} gap="sm" className="mb-8">
        <StatTile value="3–7 yrs" label="Typical EIS completion" sublabel="Despite reforms" />
        <StatTile value="$1M+" label="Median EIS costs" sublabel="Including consulting" />
        <StatTile value="95%+" label="Categorical Exclusions" sublabel="Of all NEPA actions" />
        <StatTile value="~60%" label="Miss time targets" sublabel="Major reviews" />
      </Grid>
      <ModernCard>
        <div className="text-xs font-medium text-gray-900 mb-3">Recent CEQ Rulemakings Emphasize:</div>
        <div className="grid grid-cols-3 gap-2">
          {ceqUpdates.map((update, i) => (
            <div key={i} className="flex items-start gap-2 text-xs text-gray-700">
              <span className="text-blue-600">–</span>
              <span>{update}</span>
            </div>
          ))}
        </div>
      </ModernCard>
    </SlideContainer>
  )
}
