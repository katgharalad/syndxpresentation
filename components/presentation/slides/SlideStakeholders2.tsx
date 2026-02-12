import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, Footnotes } from '../design-system'
import { Briefcase, Leaf, Droplet, Bird, Handshake, FileText, AlertCircle, User, FileCheck, Ruler, HardHat, Zap, Users, MessageSquare } from 'lucide-react'

const consultantTypes = [
  { type: 'General Environmental', icon: Briefcase, role: 'Prepare EA/EIS; conduct impact analysis; write chapters; manage studies' },
  { type: 'Air Quality & Climate', icon: Leaf, role: 'Model emissions, GHG, NAAQS compliance' },
  { type: 'Water & Wetlands', icon: Droplet, role: 'Surface/groundwater impacts, wetland delineation, CWA compliance' },
  { type: 'Species & Cultural', icon: Bird, role: 'T&E species surveys, archaeological surveys, ESA §7, Section 106 NHPA' },
]

const tribalConsultation = [
  { icon: Handshake, title: 'Government-to-Government Consultation', description: 'Formal tribal consultation with sovereign status (not public participation)' },
  { icon: FileText, title: 'Cultural Resource & Section 106', description: 'Identify sacred sites, burial grounds; conduct NHPA consultation' },
  { icon: AlertCircle, title: 'Project Authority', description: 'May demand monitoring, mitigation, modifications; no deadline obligations' },
  { icon: User, title: 'THPO Leadership', description: 'Tribal Historic Preservation Officers lead cultural coordination' },
]

const privateParties = [
  { role: 'Project Sponsor/Applicant', icon: FileCheck, responsibility: 'Proposes action; funds NEPA process; implements mitigation' },
  { role: 'EPC/Engineering Firms', icon: Ruler, responsibility: 'Designs project; provides technical data; manages compliance' },
  { role: 'Construction Contractors', icon: HardHat, responsibility: 'Implements project; follows mitigation requirements; reports incidents' },
  { role: 'Utilities & Developers', icon: Zap, responsibility: 'Infrastructure development; federal grant applications; permitting' },
]

const publicStakeholders = [
  { group: 'General Public', icon: Users, rights: 'Access documents; comment during review periods; attend hearings; may litigate' },
  { group: 'Environmental NGOs', icon: Leaf, rights: 'Submit technical comments; propose alternatives; monitor compliance; file lawsuits' },
  { group: 'Community-Based Orgs', icon: MessageSquare, rights: 'Represent EJ communities; demand equitable mitigation; community benefits' },
  { group: 'Individual Citizens', icon: Users, rights: 'Comment on impacts; attend meetings; challenge NEPA documents' },
]

export function SlideStakeholders2() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Appendix A5b"
        title="Consultants, Tribes, Private Parties & Public Stakeholders"
        subtitle="The complete ecosystem of NEPA participants beyond federal agencies"
      />
      <Grid cols={2} gap="md" className="mb-6">
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-3">Environmental Consulting Firms (15-20+ specialists per EIS)</div>
          <div className="space-y-2">
            {consultantTypes.map((consultant, i) => {
              const Icon = consultant.icon
              return (
                <div key={i} className="border-b border-gray-100 pb-2 last:border-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4 text-purple-600" />
                    <div className="text-[10px] font-medium text-gray-900">{consultant.type}</div>
                  </div>
                  <div className="text-[10px] text-gray-600 pl-6">{consultant.role}</div>
                </div>
              )
            })}
          </div>
        </ModernCard>
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-3">Tribal Governments & Indigenous Nations</div>
          <div className="space-y-2">
            {tribalConsultation.map((item, i) => {
              const Icon = item.icon
              return (
                <div key={i} className="border-b border-gray-100 pb-2 last:border-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4 text-orange-600" />
                    <div className="text-[10px] font-medium text-gray-900">{item.title}</div>
                  </div>
                  <div className="text-[10px] text-gray-600 pl-6">{item.description}</div>
                </div>
              )
            })}
          </div>
        </ModernCard>
      </Grid>
      <Grid cols={2} gap="md" className="mb-6">
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-3">Private Parties</div>
          <div className="space-y-2">
            {privateParties.map((party, i) => {
              const Icon = party.icon
              return (
                <div key={i} className="border-b border-gray-100 pb-2 last:border-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4 text-gray-600" />
                    <div className="text-[10px] font-medium text-gray-900">{party.role}</div>
                  </div>
                  <div className="text-[10px] text-gray-600 pl-6">{party.responsibility}</div>
                </div>
              )
            })}
          </div>
        </ModernCard>
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-3">Public & Civil Society</div>
          <div className="space-y-2">
            {publicStakeholders.map((stakeholder, i) => {
              const Icon = stakeholder.icon
              return (
                <div key={i} className="border-b border-gray-100 pb-2 last:border-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Icon className="w-4 h-4 text-green-600" />
                    <div className="text-[10px] font-medium text-gray-900">{stakeholder.group}</div>
                  </div>
                  <div className="text-[10px] text-gray-600 pl-6">{stakeholder.rights}</div>
                </div>
              )
            })}
          </div>
        </ModernCard>
      </Grid>
      <Footnotes notes={['Typical EIS involves 15-20+ distinct stakeholder groups and specialist consultants', 'Tribal consultation is government-to-government; tribes are not bound by federal timelines', 'Environmental NGOs are the most common source of NEPA litigation']} />
    </SlideContainer>
  )
}
