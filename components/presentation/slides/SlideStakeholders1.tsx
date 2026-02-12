import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, Notification } from '../design-system'
import { Building2, Users, Shield, Truck, Waves, Zap, Trees } from 'lucide-react'

const topLeadAgencies = [
  { sector: 'Transportation', agency: 'FHWA / FTA', icon: Truck },
  { sector: 'Water Projects', agency: 'USACE', icon: Waves },
  { sector: 'Energy', agency: 'DOE / FERC', icon: Zap },
  { sector: 'Federal Lands', agency: 'BLM / USFS', icon: Trees },
]

const keyRoles = [
  { icon: Building2, title: 'Lead Agency', description: 'Manages the entire NEPA process and makes final decision (FONSI/ROD)' },
  { icon: Users, title: 'Cooperating Agencies', description: 'Provide technical expertise (e.g., USFWS for species, EPA for water quality)' },
  { icon: Shield, title: 'CEQ Oversight', description: 'Sets federal NEPA regulations and AI governance requirements' },
]

export function SlideStakeholders1() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Appendix A5a"
        title="Who's Who in Federal NEPA: Agencies & Their Roles"
        subtitle="Understanding the key players in environmental review decision-making"
      />
      <ModernCard className="mb-6 bg-blue-50/50 border-l-4 border-l-blue-600">
        <div className="text-xs font-medium text-gray-900 mb-2">Key Concept</div>
        <div className="text-xs text-gray-700 leading-relaxed">
          Every federal project has a <strong>Lead Agency</strong> (e.g., FHWA for highways, USACE for dams) that manages the NEPA process. They coordinate with <strong>Cooperating Agencies</strong> (e.g., Fish & Wildlife for endangered species, EPA for water quality). The <strong>Council on Environmental Quality (CEQ)</strong> sets the rules everyone follows, including new AI requirements.
        </div>
      </ModernCard>
      <ModernCard className="mb-6">
        <div className="text-xs font-medium text-gray-900 mb-4">Top Federal Lead Agencies by Sector</div>
        <Grid cols={4} gap="sm">
          {topLeadAgencies.map((item, i) => {
            const Icon = item.icon
            return (
              <div key={i} className="text-center p-3 bg-gray-50 rounded">
                <div className="flex justify-center mb-2">
                  <Icon className="w-8 h-8 text-blue-600" />
                </div>
                <div className="text-[10px] font-medium text-gray-900 mb-1">{item.sector}</div>
                <div className="text-[9px] text-gray-600">{item.agency}</div>
              </div>
            )
          })}
        </Grid>
      </ModernCard>
      <Grid cols={3} gap="sm" className="mb-4">
        {keyRoles.map((item, i) => {
          const Icon = item.icon
          return (
            <ModernCard key={i}>
              <div className="flex items-center gap-2 mb-2">
                <Icon className="w-4 h-4 text-blue-600" />
                <div className="text-xs font-medium text-gray-900">{item.title}</div>
              </div>
              <div className="text-[10px] text-gray-600 leading-relaxed">{item.description}</div>
            </ModernCard>
          )
        })}
      </Grid>
      <Notification kind="info" title="Why This Matters for OPEF" subtitle="OPEF serves all these agencies by standardizing the NEPA process. A highway project (FHWA lead) and a dam project (USACE lead) use the same OPEF tools for CATEX screening, EA drafting, and public comment management—reducing duplication and ensuring consistent compliance." />
    </SlideContainer>
  )
}
