import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, Badge } from '../design-system'
import { Brain, Zap, BarChart3, FileCheck } from 'lucide-react'

const pipelineSteps = [
  'Resting EEG (5–10 min)',
  'Artefact removal',
  'Frequency isolation',
  'Feature computation (asymmetry, power, connectivity)',
  'Comparison to reference distributions',
  'Structured biomarker report',
]

const priorities = [
  { icon: FileCheck, text: 'Validation in pilots' },
  { icon: BarChart3, text: 'Expansion of biomarker modules beyond frontal alpha asymmetry' },
  { icon: Zap, text: 'Robust trial integrations: biomarker shifts and target engagement' },
]

export function Slide02SynDxOverview() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Slide 2"
        title="SynDx: investigational EEG measurement, built for interpretability and trials"
        subtitle="A measurement layer for mental health—translating EEG structure (rhythm, asymmetry, network) into quantitative, interpretable features"
      />
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-3">
          <Brain className="w-5 h-5 text-blue-600" />
          <div className="text-xs font-medium text-gray-900">Pipeline: EEG in → SynDx Engine → structured biomarker report</div>
        </div>
        <div className="flex flex-wrap gap-2">
          {pipelineSteps.map((step, i) => (
            <span key={i} className="text-xs text-gray-700 bg-gray-100 px-2 py-1 rounded">
              {i + 1}. {step}
            </span>
          ))}
        </div>
      </div>
      <ModernCard className="mb-4 bg-amber-50 border-l-4 border-l-amber-500">
        <div className="text-xs font-medium text-gray-900 mb-1">Regulatory positioning</div>
        <p className="text-xs text-gray-700">
          Software is <strong>investigational</strong>, not FDA-cleared, and does not diagnose or treat any condition. One engine, two deployments: research/clinical pilots + clinical deployment as companion measurement for pharmaceutical trials.
        </p>
      </ModernCard>
      <Grid cols={3} gap="sm">
        {priorities.map((item, i) => {
          const Icon = item.icon
          return (
            <ModernCard key={i}>
              <Icon className="w-4 h-4 text-blue-600 mb-2" />
              <div className="text-xs text-gray-700">{item.text}</div>
            </ModernCard>
          )
        })}
      </Grid>
      <div className="mt-4 text-[10px] text-gray-500 text-center">Interpretable features—auditable, comparable to reference distributions, embeddable in trial workflows without changing clinical endpoints on day one.</div>
    </SlideContainer>
  )
}
