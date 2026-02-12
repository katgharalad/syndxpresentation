import React from 'react'
import { SlideContainer, SectionHeader, FeatureCard, Grid, StatTile, ModernCard, Footnotes } from '../design-system'
import { AppPreview } from '../AppPreview'
import { Search, FileText, BarChart3, MessageSquare } from 'lucide-react'

const capabilities = [
  { title: 'CATEX Screening Engine', icon: <Search className="w-5 h-5" />, items: ['Encodes agency-specific CEs and adopted/joint CEs', 'Flags extraordinary circumstances (ESA, wetlands, historic sites, EJ, tribal lands)', 'Outputs defensible CE vs EA vs EIS recommendation'] },
  { title: 'AI-Powered EA/EIS Drafting', icon: <FileText className="w-5 h-5" />, items: ['Templates aligned with current CEQ regulations', 'Auto-drafts purpose, affected environment, consequences, climate/EJ', 'Embeds explicit citations and data sources for auditability'] },
  { title: 'Alternatives Scoring Engine', icon: <BarChart3 className="w-5 h-5" />, items: ['Scores alternatives on impact, cost, schedule risk, mitigation burden', 'Produces transparent matrices for EA/EIS chapters', 'Supports multi-criteria decision analysis (MCDA) with weighted factors'] },
  { title: 'Public Engagement Manager', icon: <MessageSquare className="w-5 h-5" />, items: ['Tracks public and government engagement: notices, comment periods', 'Clusters comment themes and assists drafting responses', 'Maintains administrative record for litigation'] },
]

export function SlideOPEFCapabilities() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Slide 4"
        title="OPEF: Phase-2-Native NEPA Intelligence on Top of Sphera"
        subtitle="OPEF completes the front-end NEPA intelligence covering stages 1–4"
      />
      <Grid cols={4} gap="sm" className="mb-6">
        {capabilities.map((cap, i) => (
          <FeatureCard key={i} title={cap.title} icon={cap.icon} items={cap.items} />
        ))}
      </Grid>
      <Grid cols={4} gap="sm" className="mb-6">
        <StatTile value="30–60%" label="Faster drafting" sublabel="Via automation" />
        <StatTile value="40–60%" label="Cost reduction" sublabel="Document-heavy tasks" />
        <StatTile value="$39M/yr" label="Potential savings" sublabel="At 220 EIS/year" />
        <StatTile value="100%" label="Auditability" sublabel="Traceable citations" />
      </Grid>
      <ModernCard className="p-3">
        <div className="text-xs font-medium text-gray-900 mb-3">Platform Preview</div>
        <div className="grid grid-cols-3 gap-4">
          <div>
            <div className="text-[10px] text-gray-500 mb-2">CATEX Registry</div>
            <AppPreview route="/cx" height="160px" scale={0.35} showBorder={false} />
          </div>
          <div>
            <div className="text-[10px] text-gray-500 mb-2">EIS Editor</div>
            <AppPreview route="/draft-eis" height="160px" scale={0.35} showBorder={false} />
          </div>
          <div>
            <div className="text-[10px] text-gray-500 mb-2">Comment Manager</div>
            <AppPreview route="/public-comments" height="160px" scale={0.35} showBorder={false} />
          </div>
        </div>
      </ModernCard>
      <Footnotes notes={['Modeled ranges based on pilot interviews and CEQ-reported averages. Not guarantees.', 'Savings calculation: 220 EISs × $800K consulting × 20-25% automation = $35-44M/year']} />
    </SlideContainer>
  )
}
