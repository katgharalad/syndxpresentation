import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, Notification } from '../design-system'
import { Network, TrendingUp, FileCheck, Shield, BarChart3, Database, Zap, Target } from 'lucide-react'

const platformCapabilities = [
  { title: 'Living Defensibility Graph', icon: <Network className="w-5 h-5" />, description: 'Every statement traceable to sources, AOI (Area of Interest), methods, reviewers, and version history' },
  { title: 'Predictive NEPA', icon: <TrendingUp className="w-5 h-5" />, description: 'Identify likely review failures (missing evidence, weak significance logic, alternatives gaps) before agencies do' },
  { title: 'Autopilot Drafting with Receipts', icon: <FileCheck className="w-5 h-5" />, description: 'AI generates defensible text with citations, confidence scores, and explicit trace logic—no "black box" prose' },
  { title: 'Commitment Accountability', icon: <Shield className="w-5 h-5" />, description: 'Mitigation commitments become trackable obligations with evidence + performance monitoring, creating audit-ready trails' },
  { title: 'Benchmark Engine', icon: <BarChart3 className="w-5 h-5" />, description: 'Compare projects by agency, geography, and project type to forecast timelines, comment hotspots, and risk' },
]

const moatPoints = [
  { icon: <Database className="w-4 h-4 text-purple-600" />, text: 'Proprietary NEPA training corpus: labeled examples of what passed review, what failed, why, and how experts resolved issues' },
  { icon: <Zap className="w-4 h-4 text-blue-600" />, text: 'Structured data capture creates network effects: more projects = better predictions = stronger defensibility' },
  { icon: <Target className="w-4 h-4 text-green-600" />, text: 'First-mover advantage in NEPA intelligence—competitors lack the labeled dataset and domain expertise' },
]

export function SlideFutureVision() {
  return (
    <SlideContainer>
      <SectionHeader eyebrow="Future Vision" title="From NEPA Drafting Tool → NEPA Defensibility Operating System" subtitle="Because we capture structured 'claim → evidence → decision → mitigation → outcome' data as teams work, we can predict, prevent, and prove NEPA quality at scale." />
      <div className="mb-6">
        <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-4">What the Platform Becomes</div>
        <Grid cols={3} gap="md">
          {platformCapabilities.map((cap, i) => (
            <ModernCard key={i} className="p-4">
              <div className="flex items-start gap-3 mb-2">
                <div className="text-blue-600 flex-shrink-0 mt-0.5">{cap.icon}</div>
                <div className="flex-1">
                  <div className="text-sm font-semibold text-gray-900 mb-1.5">{cap.title}</div>
                  <div className="text-xs text-gray-700 leading-relaxed">{cap.description}</div>
                </div>
              </div>
            </ModernCard>
          ))}
        </Grid>
      </div>
      <Grid cols={2} gap="md" className="mb-6">
        <ModernCard className="p-4 border-l-4 border-l-purple-600">
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">Why This Is a Moat</div>
          <div className="space-y-3">
            {moatPoints.map((point, i) => (
              <div key={i} className="flex items-start gap-3">
                <div className="flex-shrink-0 mt-0.5">{point.icon}</div>
                <div className="text-xs text-gray-700 leading-relaxed flex-1">{point.text}</div>
              </div>
            ))}
          </div>
        </ModernCard>
        <ModernCard className="p-4 bg-blue-50/60 border-l-4 border-l-blue-600">
          <div className="text-xs font-medium text-gray-500 uppercase tracking-wide mb-3">Bottom-Line Outcome</div>
          <div className="space-y-3">
            {['Faster cycles', 'Fewer surprises', 'Stronger administrative records', 'Lower litigation risk—by design'].map((item, i) => (
              <div key={i} className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-600 mt-1.5 flex-shrink-0" />
                <div className="text-xs text-gray-900 font-medium">{item}</div>
              </div>
            ))}
          </div>
        </ModernCard>
      </Grid>
      <Notification kind="info" title="The Data Advantage" subtitle="Every project that uses OPEF strengthens the platform's predictive models and defensibility intelligence—creating a compounding competitive advantage." />
    </SlideContainer>
  )
}
