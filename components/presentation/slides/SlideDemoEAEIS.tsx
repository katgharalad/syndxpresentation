import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, DataTable, Badge, Notification } from '../design-system'
import { AppPreview } from '../AppPreview'

const alternatives = [
  ['No Action', '0%', '0%', 'None', <Badge key="1" variant="green">2</Badge>],
  ['Alt 2: Full 100-acre', '+30%', '+25%', 'High', <Badge key="2" variant="red">4</Badge>],
  ['Alt 3: 70-acre reduced', '+18%', '+15%', 'Medium', <Badge key="3" variant="blue">1</Badge>],
  ['Alt 4: Off-site 8mi', '+22%', '+20%', 'Medium-High', <Badge key="4" variant="purple">3</Badge>],
]

const draftSections = ['Purpose and Need', 'Alternatives', 'Environmental Consequences', 'Climate/EJ', 'Mitigation']

export function SlideDemoEAEIS() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Demo 2"
        title="EA Draft Generation and Alternative Comparison"
        subtitle="Scenario: Industrial facility expansion (100-acre manufacturing expansion), EA with potential EIS escalation"
      />
      <ModernCard className="mb-6 bg-purple-50/50 border-l-4 border-l-purple-600">
        <div className="text-xs font-medium text-gray-900 mb-2">What's Happening Here</div>
        <div className="text-xs text-gray-700 leading-relaxed">
          Environmental documents require comparing multiple project options (alternatives) and predicting their impacts. OPEF pulls real operational data from Sphera, calculates what each alternative would add, scores them on environmental impact and cost, then auto-generates draft sections of the EA/EIS document.
        </div>
      </ModernCard>
      <Grid cols={2} gap="md" className="mb-6">
        <div>
          <ModernCard className="mb-4">
            <div className="text-xs font-medium text-gray-900 mb-3">1. Baseline Data Pull</div>
            <div className="text-xs text-gray-600 mb-2">OPEF connects to Sphera Environmental Accounting to pull current emissions, water discharges, and waste tonnages.</div>
            <div className="flex gap-2">
              <Badge variant="teal">Emissions</Badge>
              <Badge variant="teal">Water</Badge>
              <Badge variant="teal">Waste</Badge>
            </div>
          </ModernCard>
          <ModernCard>
            <div className="text-xs font-medium text-gray-900 mb-3">4. Draft EA Sections Generated</div>
            <div className="grid grid-cols-2 gap-2">
              {draftSections.map((section, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-gray-700">
                  <span className="text-blue-600">✓</span>
                  {section}
                </div>
              ))}
            </div>
            <div className="mt-3 text-[10px] text-gray-500">Analysts can edit directly; citations and assumptions are visible</div>
          </ModernCard>
        </div>
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-3">3. Impact & Score Table</div>
          <DataTable headers={['Alternative', 'Emissions', 'Water Use', 'Mitigation', 'Score']} rows={alternatives} />
          <div className="mt-3 text-[10px] text-gray-500">Score: 1 = best option, 4 = worst option</div>
        </ModernCard>
      </Grid>
      <ModernCard className="p-3 mb-4">
        <div className="text-xs font-medium text-gray-900 mb-2">EA/EIS Editor Preview</div>
        <AppPreview route="/draft-eis" height="180px" scale={0.45} showBorder={false} />
      </ModernCard>
      <Notification kind="success" title="Sphera Integration" subtitle="Selected alternative's mitigation commitments feed into Sphera's Compliance and Permit-to-Work modules as enforceable obligations." />
    </SlideContainer>
  )
}
