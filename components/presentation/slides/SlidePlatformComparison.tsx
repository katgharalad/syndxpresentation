import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, DataTable, Grid, Notification } from '../design-system'
import { TrendingUp, RefreshCw, Shield, Users, Search, FileEdit, GitCompare, Target, MessageSquare, Database, Calculator, Zap, CheckCircle } from 'lucide-react'

const integrationTable = [
  [<div key="1" className="flex items-center gap-2"><Search className="w-4 h-4 text-blue-600 flex-shrink-0" /><span>CATEX AI flagging & routing</span></div>, <div key="1b" className="flex items-center gap-2"><Database className="w-4 h-4 text-gray-600 flex-shrink-0" /><span>Compliance DB / Regulatory Content</span></div>, <div key="1c" className="flex items-center gap-2"><Zap className="w-4 h-4 text-green-600 flex-shrink-0" /><span>Faster, consistent screening, lower litigation risk</span></div>],
  [<div key="2" className="flex items-center gap-2"><FileEdit className="w-4 h-4 text-blue-600 flex-shrink-0" /><span>EA/EIS templates & drafting</span></div>, <div key="2b" className="flex items-center gap-2"><Calculator className="w-4 h-4 text-gray-600 flex-shrink-0" /><span>Environmental Accounting</span></div>, <div key="2c" className="flex items-center gap-2"><Zap className="w-4 h-4 text-green-600 flex-shrink-0" /><span>Data-backed, 50%+ faster impact narratives</span></div>],
  [<div key="3" className="flex items-center gap-2"><GitCompare className="w-4 h-4 text-blue-600 flex-shrink-0" /><span>Alternatives scoring & rationale</span></div>, <div key="3b" className="flex items-center gap-2"><Database className="w-4 h-4 text-gray-600 flex-shrink-0" /><span>Permit and obligation records</span></div>, <div key="3c" className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" /><span>Transparent, traceable decision logic</span></div>],
  [<div key="4" className="flex items-center gap-2"><Target className="w-4 h-4 text-blue-600 flex-shrink-0" /><span>Mitigation & M&M plan design</span></div>, <div key="4b" className="flex items-center gap-2"><Shield className="w-4 h-4 text-gray-600 flex-shrink-0" /><span>Control of Work / PtW</span></div>, <div key="4c" className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-green-600 flex-shrink-0" /><span>Mitigations automatically enforced in field</span></div>],
  [<div key="5" className="flex items-center gap-2"><MessageSquare className="w-4 h-4 text-blue-600 flex-shrink-0" /><span>Comment & consultation tracking</span></div>, <div key="5b" className="flex items-center gap-2"><Users className="w-4 h-4 text-gray-600 flex-shrink-0" /><span>Stakeholder / Compliance modules</span></div>, <div key="5c" className="flex items-center gap-2"><Shield className="w-4 h-4 text-green-600 flex-shrink-0" /><span>Stronger regulator trust and defensible processes</span></div>],
]

const strategicValue = [
  { icon: TrendingUp, text: 'Captures projects upstream, at the NEPA decision stage' },
  { icon: RefreshCw, text: 'Closes the loop from environmental review through field enforcement and performance monitoring' },
  { icon: Shield, text: "Strengthens Sphera's ESG and litigation posture" },
  { icon: Users, text: 'Enables a consultant-led channel for federal/infrastructure clients' },
]

export function SlidePlatformComparison() {
  return (
    <SlideContainer>
      <SectionHeader eyebrow="Slide 5" title="OPEF + Sphera: The NEPA-to-Operations Control Loop" subtitle="Integration strategy and strategic value to Sphera" />
      <ModernCard className="mb-6">
        <DataTable headers={['OPEF Capability', 'Sphera System', 'Combined Benefit']} rows={integrationTable} />
      </ModernCard>
      <Grid cols={2} gap="md" className="mb-6">
        <ModernCard>
          <div className="text-sm font-medium text-gray-900 mb-4">Strategic Value to Sphera</div>
          <div className="space-y-3">
            {strategicValue.map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="flex items-start gap-3">
                  <Icon className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div className="text-xs text-gray-700">{item.text}</div>
                </div>
              )
            })}
          </div>
        </ModernCard>
        <ModernCard>
          <div className="text-sm font-medium text-gray-900 mb-4">Pilot Proposal</div>
          <div className="space-y-3">
            {[1, 2, 3].map((n) => (
              <div key={n} className="flex items-start gap-3">
                <div className="w-6 h-6 bg-blue-600 text-white flex items-center justify-center text-xs font-medium flex-shrink-0">{n}</div>
                <div className="text-xs text-gray-700">
                  {n === 1 && '6-month pilot with federal agency (USACE, EPA region, DOI bureau)'}
                  {n === 2 && '5–10 real projects across CATEX, EA, and at least one EIS'}
                  {n === 3 && "Co-branded SaaS model: OPEF provides NEPA intelligence; Sphera provides operational backbone"}
                </div>
              </div>
            ))}
          </div>
        </ModernCard>
      </Grid>
      <Notification kind="info" title="End-to-End NEPA Assurance" subtitle="Together, we create the first truly closed NEPA-to-operations loop rather than a one-off paperwork exercise." />
    </SlideContainer>
  )
}
