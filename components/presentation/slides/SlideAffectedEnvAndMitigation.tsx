import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, Badge, DataTable } from '../design-system'
import { AppPreview } from '../AppPreview'

const affectedEnvRows = [
  ['Topic/subtopic tree', 'Scoping-aligned navigation of resources & impacts'],
  ['Facts workspace', 'Structured factual record with evidence links'],
  ['Draft workspace', 'AI-assisted narrative tied back to facts'],
  ['Gap checks', 'Automated gap list by topic and severity'],
  ['Topic checks', 'Preflight QA before moving downstream'],
]

const mitigationRows = [
  ['Mitigation registry', 'Central list of commitments by project & alternative'],
  ['Status tracking', 'Planned vs. implemented vs. verified'],
  ['Linkage to impacts', 'Each mitigation tied to specific impact findings'],
  ['Export to Sphera', 'Commitments become enforceable obligations'],
]

export function SlideAffectedEnvAndMitigation() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Demo 5"
        title="From Affected Environment to Enforceable Mitigation"
        subtitle="How OPEF structures the factual record and turns findings into trackable mitigation that Sphera can enforce in operations."
      />
      <Grid cols={2} gap="md" className="mb-6">
        <ModernCard>
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs font-medium text-gray-900">Affected Environment Workspace</div>
            <Badge variant="purple">/affected-environment</Badge>
          </div>
          <DataTable headers={['Capability', 'Why it matters']} rows={affectedEnvRows} />
        </ModernCard>
        <ModernCard>
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs font-medium text-gray-900">Mitigation Tracking</div>
            <Badge variant="green">/mitigation-tracking</Badge>
          </div>
          <DataTable headers={['Capability', 'Why it matters']} rows={mitigationRows} />
        </ModernCard>
      </Grid>
      <Grid cols={2} gap="md">
        <ModernCard>
          <div className="text-[10px] text-gray-500 mb-2">Affected Environment Workspace Preview</div>
          <AppPreview route="/affected-environment/baseline" height="180px" scale={0.45} showBorder={false} />
        </ModernCard>
        <ModernCard>
          <div className="text-[10px] text-gray-500 mb-2">Mitigation Registry Preview</div>
          <AppPreview route="/mitigation-tracking" height="180px" scale={0.45} showBorder={false} />
        </ModernCard>
      </Grid>
    </SlideContainer>
  )
}
