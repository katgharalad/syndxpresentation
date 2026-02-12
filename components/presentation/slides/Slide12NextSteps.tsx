import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, CarbonButton } from '../design-system'
import { CheckCircle2, ArrowRight } from 'lucide-react'

const asksFromDrReddys = [
  'Name an executive sponsor and cross-functional owner (clinical + R&D + data governance).',
  'Select Pilot Programme 1 within 30 days (neuropsychiatry/cognition, pain/CNS, or device/digital).',
  'Provide governed access to relevant trial/programme data (protocol, outcomes, baseline) under DPA/DTA.',
  'Approve indicative pilot budget envelope and timeline (placeholder pending scope).',
]

const offersFromSynDx = [
  'Deliver implementation-ready EEG + analytics SOP package (training, QC, reporting templates).',
  'Co-author pre-specified analysis plan and context-of-use statement for the pilot.',
  'Provide scale blueprint: how Pilot 1 becomes a reusable platform across programmes.',
]

export function Slide12NextSteps() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Slide 12"
        title="The ask and next steps: concrete decisions and governance"
        subtitle="Joint Steering Committee (JSC), monthly cadence; Gate A (feasibility/data quality), Gate B (scale decision)"
      />
      <Grid cols={2} gap="md" className="mb-6">
        <ModernCard className="border-l-4 border-l-blue-600">
          <div className="text-xs font-semibold text-gray-900 mb-3">Concrete asks (from Dr. Reddy's)</div>
          <ul className="space-y-2">
            {asksFromDrReddys.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                <span className="text-blue-600 font-bold">{i + 1}.</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </ModernCard>
        <ModernCard className="border-l-4 border-l-green-600">
          <div className="text-xs font-semibold text-gray-900 mb-3">Concrete offers (from SynDx)</div>
          <ul className="space-y-2">
            {offersFromSynDx.map((item, i) => (
              <li key={i} className="flex items-start gap-2 text-xs text-gray-700">
                <CheckCircle2 className="w-3.5 h-3.5 text-green-600 flex-shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </ModernCard>
      </Grid>
      <ModernCard className="bg-blue-50/50 mb-6">
        <div className="text-xs font-medium text-gray-900 mb-2">Decision points</div>
        <p className="text-xs text-gray-700">
          Gate A (after site activation + early data): feasibility and data quality → continue/adjust. Gate B (after analysis): scale decision → stop / extend / scale to portfolio licence.
        </p>
      </ModernCard>
      <div className="text-center">
        <CarbonButton kind="primary" icon={<ArrowRight className="w-4 h-4" />}>
          Co-develop a measurement advantage that lowers programme risk and creates differentiated evidence in CNS-adjacent categories
        </CarbonButton>
        <p className="text-xs text-gray-500 mt-3">The ask today is not “buy software.” It’s “co-develop” with one pilot, then make it a repeatable capability.</p>
      </div>
    </SlideContainer>
  )
}
