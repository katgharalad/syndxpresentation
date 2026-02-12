import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Notification, Footnotes } from '../design-system'
import { FileX, Calendar, Shuffle, Database as DatabaseIcon, Link, FileSearch, ArrowRight, CheckCircle2 } from 'lucide-react'

const challengeSolutions = [
  { challenge: 'Document fragmentation', challengeIcon: FileX, challengeDetail: 'Each consultant works in silos; no unified baseline data', solution: 'Unified baseline', solutionDetail: 'All stakeholders access same environmental data (Sphera Environmental Accounting)' },
  { challenge: 'Consultation tracking failures', challengeIcon: Calendar, challengeDetail: 'Deadline misses for tribal, agency, public engagement', solution: 'Consultation tracking', solutionDetail: 'OPEF + Sphera flag all consultation deadlines, track responses' },
  { challenge: 'Inconsistency', challengeIcon: Shuffle, challengeDetail: 'Same logic not applied across projects; decisions appear arbitrary', solution: 'Consistency', solutionDetail: 'OPEF applies standardized logic across projects, regions, agencies' },
  { challenge: 'Data quality issues', challengeIcon: DatabaseIcon, challengeDetail: 'Baseline environmental data duplicated, inconsistent across studies', solution: 'Data integration', solutionDetail: 'All specialist reports imported into single document structure' },
  { challenge: 'Mitigation disconnect', challengeIcon: Link, challengeDetail: "EA/EIS mitigations don't flow into Permit-to-Work and monitoring", solution: 'Mitigation linkage', solutionDetail: 'EA/EIS mitigations automatically translate to Sphera Permit-to-Work conditions' },
  { challenge: 'Audit trail gaps', challengeIcon: FileSearch, challengeDetail: 'Difficult to reconstruct decision logic for litigation or appeals', solution: 'Audit trail', solutionDetail: 'Complete record of every decision, consultation, and data source' },
]

export function SlideStakeholders3() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Appendix A5c"
        title="Coordination Challenges → OPEF Solutions"
        subtitle="How OPEF + Sphera addresses stakeholder coordination challenges across the NEPA lifecycle"
      />
      <div className="space-y-3 mb-6">
        {challengeSolutions.map((item, i) => {
          const ChallengeIcon = item.challengeIcon
          return (
            <ModernCard key={i} className="p-4">
              <div className="grid grid-cols-[1fr_auto_1fr] gap-4 items-start">
                <div className="flex items-start gap-3">
                  <ChallengeIcon className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-xs font-medium text-gray-900 mb-1">{item.challenge}</div>
                    <div className="text-[10px] text-gray-600">{item.challengeDetail}</div>
                  </div>
                </div>
                <div className="flex items-center h-full pt-1">
                  <ArrowRight className="w-5 h-5 text-blue-600 flex-shrink-0" />
                </div>
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <div className="text-xs font-medium text-gray-900 mb-1">{item.solution}</div>
                    <div className="text-[10px] text-gray-600">{item.solutionDetail}</div>
                  </div>
                </div>
              </div>
            </ModernCard>
          )
        })}
      </div>
      <Notification kind="success" title="Value Proposition Summary" subtitle="Lead agencies waste 30–40% of time on stakeholder coordination. OPEF + Sphera unifies 15-20+ stakeholder groups around a single source of truth, eliminates consultation tracking failures, and ensures EA/EIS mitigations flow directly into Permit-to-Work enforcement." />
      <Footnotes notes={['Coordination gaps are the primary cause of NEPA timeline delays (60% miss statutory targets)', 'Mitigation disconnect is the #1 compliance failure in post-NEPA implementation', 'OPEF + Sphera is the first platform to close the NEPA-to-Operations loop end-to-end']} />
    </SlideContainer>
  )
}
