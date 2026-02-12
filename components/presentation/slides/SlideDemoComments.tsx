import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, Badge, DataTable, Notification } from '../design-system'
import { AppPreview } from '../AppPreview'

const commentThemes = [
  { theme: 'Noise Impacts', count: 47, status: 'Addressed' },
  { theme: 'Air Quality', count: 38, status: 'In Progress' },
  { theme: 'Environmental Justice', count: 31, status: 'Needs Analysis' },
  { theme: 'Wetlands', count: 24, status: 'Addressed' },
  { theme: 'Displacement', count: 19, status: 'In Progress' },
  { theme: 'Safety', count: 15, status: 'Addressed' },
]

const milestones = [
  ['Comment Period End', 'Dec 15, 2024', <Badge key="1" variant="red">5 days</Badge>],
  ['Agency Consultation', 'Jan 10, 2025', <Badge key="2" variant="green">On Track</Badge>],
  ['Final EIS', 'Mar 15, 2025', <Badge key="3" variant="green">On Track</Badge>],
  ['ROD Target', 'Apr 30, 2025', <Badge key="4" variant="purple">At Risk</Badge>],
]

export function SlideDemoComments() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Demo 3"
        title="Public Comment Manager & NEPA Compliance Dashboard"
        subtitle="Scenario: Draft EIS for a major highway widening project in public review"
      />
      <ModernCard className="mb-6 bg-green-50/50 border-l-4 border-l-green-600">
        <div className="text-xs font-medium text-gray-900 mb-2">What's Happening Here</div>
        <div className="text-xs text-gray-700 leading-relaxed">
          Major projects require public comment periods where anyone can submit concerns. OPEF uses AI to automatically cluster similar comments into themes, track which ones have been addressed, and help draft responses. Combined with Sphera, it creates a complete audit trail.
        </div>
      </ModernCard>
      <Grid cols={2} gap="md" className="mb-6">
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-3">Comment Themes & Status</div>
          <div className="space-y-2">
            {commentThemes.map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
                <div className="flex items-center gap-3">
                  <div className="text-xs font-medium text-gray-900">{item.theme}</div>
                  <Badge variant="default">{item.count} comments</Badge>
                </div>
                <Badge variant={item.status === 'Addressed' ? 'green' : item.status === 'In Progress' ? 'blue' : 'red'}>{item.status}</Badge>
              </div>
            ))}
          </div>
        </ModernCard>
        <div>
          <ModernCard className="mb-4">
            <div className="text-xs font-medium text-gray-900 mb-3">NEPA Milestones</div>
            <DataTable headers={['Milestone', 'Date', 'Status']} rows={milestones} />
          </ModernCard>
          <ModernCard>
            <div className="text-xs font-medium text-gray-900 mb-2">Comment Manager Preview</div>
            <AppPreview route="/public-comments" height="140px" scale={0.4} showBorder={false} />
          </ModernCard>
        </div>
      </Grid>
      <Notification kind="info" title="Litigation-Ready Record" subtitle="Combined OPEF + Sphera stack retains full comment log, responses, supporting studies, and implementation status for defensible administrative record." />
    </SlideContainer>
  )
}
