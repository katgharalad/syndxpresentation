import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, Badge, DataTable, Notification, Footnotes } from '../design-system'

const threePillars = [
  { pillar: 'Innovation', meaning: 'Remove barriers to AI adoption; agencies must develop AI Strategies and identify high-impact use cases' },
  { pillar: 'Governance', meaning: 'Establish Chief AI Officer (CAO) roles, AI governance boards, risk management frameworks' },
  { pillar: 'Public Trust', meaning: 'Ensure transparency, document AI capabilities/limitations, maintain audit trails, prevent bias' },
]

const keyMandates = [
  { mandate: 'AI Strategy Development', deadline: 'October 2025', detail: 'Each CFO Act agency must develop formal AI Strategy including current/planned use cases, maturity assessment, infrastructure plans' },
  { mandate: 'Chief AI Officer & Governance Board', deadline: 'October 2025', detail: 'Agencies must appoint CAO and establish AI Governance Board; OMB chairs interagency Chief AI Officer Council' },
  { mandate: 'Risk Management (High-Impact AI)', deadline: 'Ongoing', detail: 'Document capabilities/limitations, data provenance, conduct ongoing testing, implement risk management throughout lifecycle' },
  { mandate: 'Data & Model Sharing', deadline: 'Ongoing', detail: 'Agencies must share custom-developed AI code, models, model weights to promote collaboration' },
]

const keyDocuments = [
  { doc: 'OMB M-25-21', date: 'April 3, 2025', title: 'Accelerating Federal Use of AI' },
  { doc: 'OMB M-25-22', date: 'April 2, 2025', title: 'Efficient AI Procurement' },
  { doc: 'EO 14179', date: 'Jan 23, 2025', title: 'Removing Barriers to AI Leadership' },
  { doc: 'OMB Unbiased AI', date: 'Dec 10, 2025', title: 'Preventing "Woke AI" in Procurement' },
]

export function SlideAIGovernance1() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Appendix A4a"
        title="OMB M-25-21: Federal AI Requirements & Three Pillars"
        subtitle="Federal agencies are required to integrate AI with strict governance, transparency, and risk management standards"
      />
      <Notification kind="info" title="Executive Summary" subtitle="OMB Memoranda M-25-21 (April 3, 2025) and M-25-22 (April 2, 2025) establish baseline for AI use and procurement across all federal agencies. Environmental agencies (EPA, USACE, BLM, DOI) have already issued AI compliance plans." className="mb-6" />
      <ModernCard className="mb-6">
        <div className="text-xs font-medium text-gray-900 mb-3">OMB M-25-21 Reference Document</div>
        <div className="relative w-full bg-gray-100 rounded" style={{ height: '400px' }}>
          <iframe
            src="https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf#page=1&view=FitH"
            className="w-full h-full rounded border border-gray-300"
            title="OMB M-25-21 PDF Document"
          />
        </div>
        <div className="mt-2 text-[10px] text-gray-500">
          <a href="https://www.whitehouse.gov/wp-content/uploads/2025/02/M-25-21-Accelerating-Federal-Use-of-AI-through-Innovation-Governance-and-Public-Trust.pdf" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
            Open full document ↗
          </a>
        </div>
      </ModernCard>
      <ModernCard className="mb-6">
        <div className="text-xs font-medium text-gray-900 mb-4">Three Pillars of M-25-21</div>
        <Grid cols={3} gap="sm">
          {threePillars.map((item, i) => (
            <div key={i} className="border-l-2 border-l-blue-600 pl-3">
              <div className="text-xs font-semibold text-gray-900 mb-1">{item.pillar}</div>
              <div className="text-[10px] text-gray-600 leading-relaxed">{item.meaning}</div>
            </div>
          ))}
        </Grid>
      </ModernCard>
      <ModernCard className="mb-6">
        <div className="text-xs font-medium text-gray-900 mb-3">Key Agency Mandates (180-day deadline from April 3, 2025)</div>
        <div className="space-y-3">
          {keyMandates.map((item, i) => (
            <div key={i} className="flex gap-4 border-b border-gray-100 pb-2 last:border-0">
              <Badge variant="blue">{item.deadline}</Badge>
              <div className="flex-1">
                <div className="text-xs font-medium text-gray-900 mb-1">{item.mandate}</div>
                <div className="text-[10px] text-gray-600">{item.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </ModernCard>
      <ModernCard>
        <div className="text-xs font-medium text-gray-900 mb-3">Key Reference Documents</div>
        <DataTable headers={['Document', 'Issue Date', 'Title']} rows={keyDocuments.map(doc => [doc.doc, doc.date, doc.title])} />
      </ModernCard>
      <Footnotes notes={['OMB M-25-21: Accelerating Federal Use of AI through Innovation, Governance, and Public Trust (April 3, 2025)', '180-day compliance deadline ≈ October 2025 for agency AI Strategies and Chief AI Officer appointments']} />
    </SlideContainer>
  )
}
