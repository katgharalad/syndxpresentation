import React from 'react'
import { SlideContainer, SectionHeader, ModernCard, Grid, StatTile, Badge, DataTable } from '../design-system'
import { AppPreview } from '../AppPreview'

const healthTiles = [
  { label: 'Risk Flags', value: '1 elevated', note: 'Instant view of red/yellow items' },
  { label: 'Upcoming Deadlines', value: '3 this month', note: 'Deadline-driven workflow' },
  { label: 'CX Determinations', value: '4 open / 2 approved', note: 'Pipeline at a glance' },
  { label: 'Avg Time in Review', value: '12 days', note: 'Trend line vs. 15d baseline' },
  { label: 'Evidence Items', value: '87 linked', note: 'Traceability to record' },
  { label: 'Team Members', value: '8 active', note: 'Who is working on what' },
]

const openItemsRows = [
  ['Inbox-style table', 'Determinations, tasks, and review items in one place'],
  ['Role-specific views', '"My items" vs "All project items"'],
  ['Quick filters', 'Risk, due this week, overdue, status chips'],
]

const contextRows = [
  ['Project identity', 'Name, NEPA class, location, federal nexus'],
  ['Agencies & team', 'Lead/cooperating agencies, link to Team & Roles'],
  ['Location', 'Embedded map preview + link to full Locations view'],
  ['Key dates', 'Start, last updated, target decision'],
]

export function SlideProjectOverview() {
  return (
    <SlideContainer>
      <SectionHeader
        eyebrow="Demo 4"
        title="Single Pane of Glass: Project Overview Command Center"
        subtitle="One screen that answers: What is this project, where are we in NEPA, what needs attention, and who is doing what?"
      />
      <Grid cols={3} gap="md" className="mb-6">
        {healthTiles.map((tile, i) => (
          <StatTile key={i} value={tile.value} label={tile.label} sublabel={tile.note} />
        ))}
      </Grid>
      <Grid cols={2} gap="md" className="mb-6">
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-3">Inbox for NEPA Work</div>
          <DataTable headers={['Feature', 'What it enables']} rows={openItemsRows} />
        </ModernCard>
        <ModernCard>
          <div className="text-xs font-medium text-gray-900 mb-3">Context Without Leaving the Screen</div>
          <DataTable headers={['Panel', 'Contents']} rows={contextRows} />
        </ModernCard>
      </Grid>
      <ModernCard className="p-3 bg-gray-50">
        <div className="flex items-center justify-between mb-3">
          <div className="text-xs font-medium text-gray-900">Live Project Overview Preview</div>
          <Badge variant="blue">/ (root) Project Overview</Badge>
        </div>
        <AppPreview route="/" height="190px" scale={0.5} showBorder={false} />
      </ModernCard>
    </SlideContainer>
  )
}
