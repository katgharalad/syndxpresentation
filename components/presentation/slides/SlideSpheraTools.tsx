import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, DataTable } from '../design-system'
import { ClipboardList, Calculator, SearchCheck, ShieldCheck } from 'lucide-react'

const spheraModules = [
  { title: 'Operational / Compliance Management', icon: ClipboardList, items: ['Tracks permits, regulatory obligations, and reporting deadlines across air, water, waste, and safety', 'Manages the lifecycle of conditions that emerge from EA/EIS decisions and RODs'] },
  { title: 'Environmental Accounting', icon: Calculator, items: ['Captures emissions, discharges, and waste; compares actuals to permitted limits', 'Provides quantitative data for NEPA baseline, impact, and mitigation performance sections'] },
  { title: 'Audit & Inspection', icon: SearchCheck, items: ['Documents inspections, non-conformances, and corrective actions', 'Creates a defensible record for agencies and courts'] },
  { title: 'Permit-to-Work / Control of Work', icon: ShieldCheck, items: ['Enforces safety and environmental conditions before work starts on site', 'Ensures NEPA mitigation and monitoring requirements are embedded into work authorizations'] },
]

const nepaAlignment = [
  { element: 'Permit conditions & deadlines', module: 'Compliance / Operational Compliance', role: 'Tracks obligations from ROD, permits' },
  { element: 'Emissions & discharges', module: 'Environmental Accounting', role: 'Quantifies baseline and project impacts' },
  { element: 'Field implementation', module: 'Permit-to-Work / Control of Work', role: 'Blocks work until conditions satisfied' },
  { element: 'Inspections and monitoring', module: 'Audit & Inspection', role: 'Documents performance & corrective actions' },
]

export function SlideSpheraTools() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Slide 3"
        title="Sphera's Platform Powers NEPA Enforcement and Ongoing Compliance"
        subtitle="Sphera already owns the back-end of NEPA with comprehensive operational and compliance modules"
      />
      <Grid cols={2} gap="sm" className="mb-6">
        {spheraModules.map((module, i) => {
          const Icon = module.icon
          return (
            <ModernCard key={i}>
              <div className="flex items-start gap-2 mb-3">
                <Icon className="w-5 h-5 text-gray-800 mt-0.5 flex-shrink-0" />
                <div className="text-sm font-medium text-gray-900">{module.title}</div>
              </div>
              <ul className="space-y-2 pl-7">
                {module.items.map((item, j) => (
                  <li key={j} className="text-xs text-gray-600 leading-relaxed">{item}</li>
                ))}
              </ul>
            </ModernCard>
          )
        })}
      </Grid>
      <ModernCard>
        <div className="text-xs font-medium text-gray-900 mb-3">NEPA Alignment</div>
        <DataTable headers={['NEPA Stage Element', 'Sphera Module', 'Role']} rows={nepaAlignment.map(row => [row.element, row.module, row.role])} />
      </ModernCard>
    </SlideContainer>
  )
}
