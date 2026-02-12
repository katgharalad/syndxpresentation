import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, Badge, DataTable } from '../design-system'
import { AppPreview } from '../AppPreview'

const kbRows = [
  ['Knowledge base', 'Curated NEPA precedents, guidance, and agency playbooks'],
  ['Evidence linking', 'Evidence items linked to facts, sections, and findings'],
  ['Article editor', 'Internal guidance captured as structured articles'],
  ['Cross-workspace surface', 'Evidence shows up in CX, Affected Env, Draft EIS'],
]

const aiRows = [
  ['Evidence & precedent chips', 'Insert citations and excerpts with one click'],
  ['Compliance checklist', 'Live view of CFR coverage and missing content'],
  ['Rewrite & scaffold cards', 'AI drafts with explicit rationale and sources'],
  ['Readiness dashboard', 'Section completeness, comments resolved, evidence linked'],
  ['Audit log export', 'Full trace of AI suggestions and human decisions'],
]

export function SlideKnowledgeBaseAndAI() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Demo 6"
        title="Knowledge Base + AI Assistant: From Guidance to Actionable Drafts"
        subtitle="How OPEF turns NEPA guidance, precedents, and evidence into repeatable, auditable assistance inside the Draft EIS editor."
      />
      <Grid cols={2} gap="md" className="mb-6">
        <ModernCard>
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs font-medium text-gray-900">Knowledge Base & Evidence</div>
            <Badge variant="blue">/knowledge-base</Badge>
          </div>
          <DataTable headers={['Capability', 'What it unlocks']} rows={kbRows} />
        </ModernCard>
        <ModernCard>
          <div className="flex items-center justify-between mb-3">
            <div className="text-xs font-medium text-gray-900">Draft EIS AI Assistant</div>
            <Badge variant="purple">/draft-eis (AI tools)</Badge>
          </div>
          <DataTable headers={['AI surface', 'Reviewer-safe behavior']} rows={aiRows} />
        </ModernCard>
      </Grid>
      <Grid cols={2} gap="md">
        <ModernCard>
          <div className="text-[10px] text-gray-500 mb-2">Knowledge Base & Evidence Preview</div>
          <AppPreview route="/knowledge-base" height="180px" scale={0.45} showBorder={false} />
        </ModernCard>
        <ModernCard>
          <div className="text-[10px] text-gray-500 mb-2">Draft EIS Editor with AI Assistant</div>
          <AppPreview route="/draft-eis" height="180px" scale={0.45} showBorder={false} />
        </ModernCard>
      </Grid>
    </SlideContainer>
  )
}
