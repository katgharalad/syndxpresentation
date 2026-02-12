import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, CarbonButton } from '../design-system'
import { ArrowRight } from 'lucide-react'

const nextSteps = [
  { num: 1, title: 'Introduction', detail: 'Introduce this concept to Sphera product and partnerships leadership' },
  { num: 2, title: 'Architecture', detail: 'Align on architecture and integration points (data, APIs, UI)' },
  { num: 3, title: 'Pilot Design', detail: 'Co-design a 6-month NEPA pilot with measurable KPIs' },
]

const keyMessages = [
  'OPEF turns NEPA from a disconnected paperwork exercise into a data-driven, auditable process that feeds directly into Sphera',
  'Sphera ensures that NEPA decisions live on in operations: in permits, controls, and long-term monitoring',
  'Together, we can deliver the first truly end-to-end NEPA-to-operations platform',
]

export function SlideCollaboration() {
  return (
    <SlideContainer>
      <SectionHeader title="Let's Build the Future of NEPA-to-Operations Together" />
      <ModernCard className="mb-6">
        <div className="space-y-4">
          {keyMessages.map((msg, i) => (
            <div key={i} className="flex items-start gap-3">
              <span className="text-blue-600 text-sm">–</span>
              <div className="text-sm text-gray-700 leading-relaxed">{msg}</div>
            </div>
          ))}
        </div>
      </ModernCard>
      <Grid cols={3} gap="md" className="mb-8">
        {nextSteps.map((step) => (
          <ModernCard key={step.num}>
            <div className="w-8 h-8 bg-blue-600 text-white flex items-center justify-center text-sm font-medium mb-3">{step.num}</div>
            <div className="text-sm font-medium text-gray-900 mb-2">{step.title}</div>
            <div className="text-xs text-gray-600">{step.detail}</div>
          </ModernCard>
        ))}
      </Grid>
      <div className="text-center mb-8">
        <CarbonButton kind="primary" icon={<ArrowRight className="w-4 h-4" />}>
          Ready to co-create the NEPA intelligence layer for Sphera's platform
        </CarbonButton>
      </div>
      <div className="text-center text-xs text-gray-500">
        Contact: [Your Name] – [Title] – [Email] – [Phone]
      </div>
    </SlideContainer>
  )
}
