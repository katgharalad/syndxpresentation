import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, Badge, ProgressSteps, Notification } from '../design-system'
import { AppPreview } from '../AppPreview'

const demoSteps = [
  { label: 'Project Intake', sublabel: 'Parse description', complete: true },
  { label: 'CATEX Classification', sublabel: 'Match agency CEs', complete: true },
  { label: 'EC Check', sublabel: 'Spatial overlay', current: true },
  { label: 'Output', sublabel: 'Recommendation' },
]

const ecFlags = [
  { flag: 'Threatened species habitat', detail: 'Within 10 miles of corridor', severity: 'high' },
  { flag: 'Historic district', detail: 'Intersected by the route', severity: 'high' },
  { flag: 'Tribal trust lands', detail: 'Adjacent to route', severity: 'medium' },
]

export function SlideDemoCATEX() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Demo 1"
        title="Automated CATEX Screening: From Project Intake to EA/EIS Decision"
        subtitle="Real scenario: 15-mile transmission line upgrade in western corridor with environmental sensitivities"
      />
      <ModernCard className="mb-6 bg-blue-50/50 border-l-4 border-l-blue-600">
        <div className="text-xs font-medium text-gray-900 mb-2">What's Happening Here</div>
        <div className="text-xs text-gray-700 leading-relaxed">
          Before starting a federal project, agencies must decide: Do we need a full environmental review (EA or EIS), or can we use a "Categorical Exclusion" (shortcut for low-impact projects)? OPEF automates this decision by checking the project against thousands of regulations and using AI to scan maps for sensitive areas.
        </div>
      </ModernCard>
      <ProgressSteps steps={demoSteps} className="mb-8" />
      <Grid cols={2} gap="md" className="mb-6">
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-3">Project Details</div>
          <div className="space-y-2 text-xs text-gray-600">
            <div><span className="font-medium text-gray-900">Type:</span> Transmission line upgrade (partial rebuild)</div>
            <div><span className="font-medium text-gray-900">Length:</span> 15 miles in existing corridor</div>
            <div><span className="font-medium text-gray-900">Location:</span> Western state (BLM/FERC jurisdiction)</div>
          </div>
          <div className="mt-4 pt-4 border-t border-gray-200">
            <div className="text-xs font-medium text-gray-900 mb-2">Extraordinary Circumstances Detected</div>
            <div className="space-y-2">
              {ecFlags.map((ec, i) => (
                <div key={i} className="flex items-start gap-2">
                  <Badge variant={ec.severity === 'high' ? 'red' : 'purple'}>{ec.severity}</Badge>
                  <div>
                    <div className="text-xs font-medium text-gray-900">{ec.flag}</div>
                    <div className="text-[10px] text-gray-500">{ec.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </ModernCard>
        <div>
          <ModernCard className="mb-4">
            <div className="text-xs font-medium text-gray-900 mb-2">Live Platform View</div>
            <AppPreview route="/cx" height="200px" scale={0.4} showBorder={false} />
          </ModernCard>
        </div>
      </Grid>
      <Notification kind="warning" title="AI Recommendation: Categorical Exclusion Not Applicable → Proceed to Environmental Assessment" subtitle="Multiple high-severity EC triggers require formal environmental review. System automatically generates consultation checklists." />
    </SlideContainer>
  )
}
