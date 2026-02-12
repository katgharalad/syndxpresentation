import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, FeatureCard } from '../design-system'
import { FileCheck, Download, AlertCircle, CheckCircle2, FileText, Scale, History } from 'lucide-react'

const reviewCapabilities = [
  { title: 'Comment Resolution Tracking', icon: <CheckCircle2 className="w-5 h-5" />, description: 'Track every public comment response with evidence linkage and justification chains' },
  { title: 'Mitigation Commitment Register', icon: <Scale className="w-5 h-5" />, description: 'Extract all commitments from FEIS and convert into trackable obligations for ROD' },
  { title: 'Consistency Checker', icon: <AlertCircle className="w-5 h-5" />, description: 'Flag discrepancies between Draft EIS, FEIS, and ROD mitigation language' },
  { title: 'ROD Builder', icon: <FileText className="w-5 h-5" />, description: 'Generate Record of Decision with automated mitigation tables and enforceability clauses' },
]

const exportFormats = [
  { label: '508-Compliant PDF', detail: 'Accessible document with proper tagging and structure' },
  { label: 'Word (Track Changes)', detail: 'Editable format showing all amendments and revisions' },
  { label: 'Mitigation Matrix (Excel)', detail: 'Spreadsheet of all commitments with monitoring requirements' },
  { label: 'Admin Record Package', detail: 'Complete audit trail with evidence, decisions, and responses' },
]

export function SlideFinalEISAndROD() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Final EIS & ROD"
        title="From Final EIS to Enforceable Record of Decision"
        subtitle="Close the loop: turn public comments and final analysis into a defensible ROD with trackable commitments"
      />
      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4 text-gray-700">QA & Amendment Tracking</h3>
        <Grid cols={2} gap="md">
          {reviewCapabilities.map((capability, i) => (
            <FeatureCard
              key={i}
              icon={capability.icon}
              title={capability.title}
              description={capability.description}
            />
          ))}
        </Grid>
      </div>
      <ModernCard>
        <div className="flex items-start gap-4">
          <div className="p-3 bg-blue-100 rounded-lg">
            <Download className="w-6 h-6 text-blue-600" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-lg mb-3">Multi-Format Export</h3>
            <div className="grid grid-cols-2 gap-3">
              {exportFormats.map((format, i) => (
                <div key={i} className="p-3 bg-white rounded border border-gray-200">
                  <div className="font-medium text-sm mb-1">{format.label}</div>
                  <div className="text-xs text-gray-600">{format.detail}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </ModernCard>
      <div className="mt-6 p-4 bg-gradient-to-r from-green-50 to-blue-50 rounded-lg border border-green-200">
        <div className="flex items-center gap-3">
          <History className="w-5 h-5 text-green-600 flex-shrink-0" />
          <div className="text-sm">
            <span className="font-semibold">Post-Approval Continuity:</span> ROD commitments automatically become mitigation tracking obligations—no manual re-entry, no gaps.
          </div>
        </div>
      </div>
    </SlideContainer>
  )
}
