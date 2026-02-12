import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, Badge, Notification } from '../design-system'
import { Calendar, AlertTriangle, Shield } from 'lucide-react'

const regulatoryChanges = [
  { year: '2020', change: 'Revisions narrowing cumulative/indirect effects' },
  { year: '2021-22', change: '"Phase 1" rulemakings and legal challenges' },
  { year: '2023', change: '"Phase 2" rulemakings with expanded scope' },
  { year: '2024', change: 'Interim rules and implementation memos' },
  { year: '2025', change: 'Ongoing agency procedure updates and CE list revisions' },
]

export function SlideRegulatoryFlux() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Appendix A2"
        title="NEPA Regulatory Flux – Opportunity for a Software 'Stability Layer'"
        subtitle="From 2020 onward, CEQ NEPA rules and guidance have changed multiple times"
      />
      <ModernCard className="mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-4 h-4 text-blue-600" />
          <div className="text-xs font-medium text-gray-900">Regulatory Timeline</div>
        </div>
        <div className="space-y-3">
          {regulatoryChanges.map((item, i) => (
            <div key={i} className="flex items-start gap-4 py-2 border-b border-gray-100 last:border-0">
              <Badge variant="blue">{item.year}</Badge>
              <div className="text-xs text-gray-700">{item.change}</div>
            </div>
          ))}
        </div>
      </ModernCard>
      <Grid cols={2} gap="md" className="mb-6">
        <ModernCard>
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-red-600" />
            <div className="text-xs font-medium text-gray-900">The Problem</div>
          </div>
          <div className="text-xs text-gray-600 leading-relaxed">
            Agencies are updating, rescinding, and re-issuing their own NEPA procedures and CE lists. Result: <span className="font-medium text-gray-900">Uncertainty and inconsistency</span> across agencies, regions, and projects.
          </div>
        </ModernCard>
        <ModernCard>
          <div className="flex items-center gap-2 mb-3">
            <Shield className="w-5 h-5 text-green-600" />
            <div className="text-xs font-medium text-gray-900">The Solution</div>
          </div>
          <div className="text-xs text-gray-600 leading-relaxed">
            OPEF + Sphera act as a <span className="font-medium text-gray-900">stability layer</span>, encoding current requirements and quickly updating logic when CEQ or agency rules change.
          </div>
        </ModernCard>
      </Grid>
      <Notification kind="success" title="Protection Against Regulatory Risk" subtitle="This protects both agencies and private sponsors from relying on outdated templates or interpretations." />
    </SlideContainer>
  )
}
