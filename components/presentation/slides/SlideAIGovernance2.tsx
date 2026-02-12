import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, Badge, Notification, Footnotes } from '../design-system'
import { Shield, CheckCircle2, FileCheck, Users, Database, Lock, Cloud } from 'lucide-react'

const m2521Compliance = [
  { icon: FileCheck, title: 'Documentation', items: ['Capabilities & limitations published', 'Data sources fully disclosed', 'Known failure modes documented'] },
  { icon: Users, title: 'Human Oversight', items: ['Review gates before decisions', 'Manual fallback for edge cases', 'Analyst tool, not autonomous'] },
  { icon: Database, title: 'Audit & Testing', items: ['Complete logs of all actions', 'Quarterly performance audits', 'Accuracy tracking on hold-outs'] },
]

const fedRAMPRequirements = [
  { icon: Lock, title: 'Security Controls', items: ['FIPS 140-2 encryption', 'Multi-factor authentication', 'Continuous monitoring'] },
  { icon: Cloud, title: 'Cloud Authorization', items: ['FedRAMP Moderate baseline', 'Independent 3PAO assessment', 'ATO (Authority to Operate)'] },
  { icon: Shield, title: 'Data Protection', items: ['CUI handling procedures', 'Incident response plan', 'Annual security assessments'] },
]

const agencyExamples = [
  { agency: 'EPA', use: 'AI Compliance Plan (Nov 2025); OPERA chemical assessment tool' },
  { agency: 'USACE', use: 'Permit screening, wetlands classification from satellite imagery' },
  { agency: 'USDA/BLM', use: 'Habitat modeling, land-use forecasting (June 2025+ NEPA updates)' },
  { agency: 'DOE', use: 'Energy infrastructure permitting, grid impact modeling' },
]

export function SlideAIGovernance2() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Appendix A4b"
        title="OPEF: Built for Federal Compliance (M-25-21 + FedRAMP)"
        subtitle="Meeting federal requirements for high-impact AI and cloud security authorization"
      />
      <ModernCard className="mb-6 bg-blue-50/50 border-l-4 border-l-blue-600">
        <div className="text-sm font-medium text-gray-900 mb-2">Why This Matters</div>
        <div className="text-xs text-gray-700 leading-relaxed">
          Federal agencies require two critical certifications: <strong>OMB M-25-21</strong> for high-impact AI governance (documentation, testing, audit trails), and <strong>FedRAMP</strong> for cloud security authorization. OPEF is designed from inception to meet both.
        </div>
      </ModernCard>
      <Grid cols={2} gap="md" className="mb-6">
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-3">OMB M-25-21: AI Governance</div>
          <div className="space-y-3">
            {m2521Compliance.map((cat, i) => {
              const Icon = cat.icon
              return (
                <div key={i}>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-4 h-4 text-blue-600" />
                    <div className="text-[10px] font-medium text-gray-900">{cat.title}</div>
                  </div>
                  <ul className="space-y-1 pl-6">
                    {cat.items.map((item, j) => (
                      <li key={j} className="text-[10px] text-gray-600 flex items-start gap-1.5">
                        <span className="text-blue-600 mt-0.5">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </ModernCard>
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-3">FedRAMP: Cloud Security</div>
          <div className="space-y-3">
            {fedRAMPRequirements.map((cat, i) => {
              const Icon = cat.icon
              return (
                <div key={i}>
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-4 h-4 text-green-600" />
                    <div className="text-[10px] font-medium text-gray-900">{cat.title}</div>
                  </div>
                  <ul className="space-y-1 pl-6">
                    {cat.items.map((item, j) => (
                      <li key={j} className="text-[10px] text-gray-600 flex items-start gap-1.5">
                        <span className="text-green-600 mt-0.5">✓</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </ModernCard>
      </Grid>
      <ModernCard className="mb-4">
        <div className="flex items-center gap-2 mb-3">
          <CheckCircle2 className="w-4 h-4 text-green-600" />
          <div className="text-xs font-medium text-gray-900">Federal Agencies Already Using AI for Environmental Review</div>
        </div>
        <div className="grid grid-cols-2 gap-3">
          {agencyExamples.map((agency, i) => (
            <div key={i} className="flex items-start gap-2">
              <Badge variant="blue">{agency.agency}</Badge>
              <div className="text-[10px] text-gray-600 leading-tight">{agency.use}</div>
            </div>
          ))}
        </div>
      </ModernCard>
      <Notification kind="success" title="OPEF + Sphera: Dual-Certified for Federal Deployment" subtitle="OPEF's M-25-21 AI governance integrates with Sphera's FedRAMP-authorized infrastructure. Every AI recommendation is traceable, reviewable, auditable—and hosted in a secure, federally-authorized cloud environment." />
      <Footnotes notes={['M-25-21: OPEF classified as "high-impact" AI; human review gates ensure analyst tool positioning', 'FedRAMP: Targeting Moderate baseline; independent 3PAO assessment underway for ATO']} />
    </SlideContainer>
  )
}
