import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid } from '../design-system'
import { Shield, AlertTriangle, FileCheck, Cpu, DollarSign } from 'lucide-react'

const risks = [
  { icon: Shield, title: 'Data privacy and cross-border governance', risk: 'Clinical data and EEG are sensitive; cross-border processing raises compliance, consent, security.', mitigation: 'Data minimisation; de-identification; explicit consent; DPAs aligned to DPDP Act and applicable regimes; processor obligations (fidelity, audit, breach).' },
  { icon: AlertTriangle, title: 'Regulatory and claims risk', risk: 'Over-claiming biomarker (diagnostic/surrogate) undermines credibility and increases regulatory exposure.', mitigation: 'SynDx stays investigational/research use; exploratory endpoint only; document context of use; pursue qualification only if evidence and strategy justify.' },
  { icon: FileCheck, title: 'Clinical adoption and workflow', risk: 'Sites do not collect consistent EEG; artefact rates rise; clinicians distrust black-box models.', mitigation: 'Short protocol (5–10 min); SOPs; training; central QC; interpretable reporting (SynDx positioning).' },
  { icon: Cpu, title: 'Technical generalisability', risk: 'Models trained in one setting do not generalise across sites, devices, or populations.', mitigation: 'Multi-site design; device-harmonisation; site-level covariates; prospective external validation in scale gates; treat early targets as hypotheses.' },
  { icon: DollarSign, title: 'Commercial risk', risk: 'Pilot generates interesting science but does not change decisions.', mitigation: 'Define decision-linked KPIs up front (enrichment effect, go/no-go certainty); require scale-case business plan before expanding.' },
]

export function Slide11Risks() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Slide 11"
        title="Risks and mitigations"
        subtitle="Biggest risk in biomarker programmes is governance and over-claiming—mitigation: investigational endpoint, pre-specified analysis, decision-linked KPIs"
      />
      <div className="space-y-3">
        {risks.map((r, i) => {
          const Icon = r.icon
          return (
            <ModernCard key={i} className="border-l-4 border-l-amber-500">
              <div className="flex items-start gap-3">
                <Icon className="w-4 h-4 text-amber-600 mt-0.5 flex-shrink-0" />
                <div className="flex-1">
                  <div className="text-xs font-semibold text-gray-900 mb-1">{r.title}</div>
                  <div className="text-[10px] text-gray-600 mb-1"><strong>Risk:</strong> {r.risk}</div>
                  <div className="text-[10px] text-gray-700"><strong>Mitigation:</strong> {r.mitigation}</div>
                </div>
              </div>
            </ModernCard>
          )
        })}
      </div>
    </SlideContainer>
  )
}
