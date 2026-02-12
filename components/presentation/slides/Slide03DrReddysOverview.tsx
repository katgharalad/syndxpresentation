import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, StatTile, Badge } from '../design-system'
import { Globe, FlaskConical, Cpu } from 'lucide-react'

const markets = ['USA', 'India', 'Russia & CIS', 'China', 'Brazil', 'Europe']
const rndFocus = ['Complex generics', 'Biosimilars', 'Peptides', 'Novel biologics']

export function Slide03DrReddysOverview() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Slide 3"
        title="Dr. Reddy's: global scale, partnership muscle, and CNS adjacency"
        subtitle="Headquartered in Hyderabad, established 1984 · Purpose: Good Health Can't Wait"
      />
      <Grid cols={4} gap="sm" className="mb-6">
        <StatTile value="₹325.5B" label="FY25 consolidated revenue" sublabel="17% YoY growth" />
        <StatTile value="Global" label="Generics + PSAI" sublabel="Main contributors" />
        <StatTile value="505(b)(2)" label="US filings" sublabel="NDAs, pending generics" />
        <StatTile value="CNS" label="Pain · devices · cannabis" sublabel="Europe footprint" />
      </Grid>
      <Grid cols={2} gap="md" className="mb-6">
        <ModernCard>
          <div className="flex items-center gap-2 mb-3">
            <Globe className="w-4 h-4 text-blue-600" />
            <div className="text-xs font-medium text-gray-900">Major markets</div>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {markets.map((m, i) => (
              <Badge key={i} variant="blue">{m}</Badge>
            ))}
          </div>
        </ModernCard>
        <ModernCard>
          <div className="flex items-center gap-2 mb-3">
            <FlaskConical className="w-4 h-4 text-blue-600" />
            <div className="text-xs font-medium text-gray-900">R&D focus</div>
          </div>
          <div className="text-xs text-gray-600">{rndFocus.join(' · ')}</div>
        </ModernCard>
      </Grid>
      <ModernCard className="bg-blue-50/50 border-l-4 border-l-blue-600">
        <div className="flex items-center gap-2 mb-2">
          <Cpu className="w-4 h-4 text-blue-600" />
          <div className="text-xs font-medium text-gray-900">CNS adjacency & device/digital</div>
        </div>
        <p className="text-xs text-gray-700 leading-relaxed">
          Europe: drug-free migraine wearable (Nerivio), German subsidiary for medical cannabis—addressing unmet needs in pain management and CNS. Strategic collaborations in ALS and novel molecules. Migraine wearable launched in India (2023).
        </p>
      </ModernCard>
    </SlideContainer>
  )
}
