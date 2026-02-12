/**
 * SynDx–Dr. Reddy's Partnership Presentation
 * 12-slide CEO deck. Edit this file to reorder or add slides.
 */

import React from 'react'
import { Slide01Title } from './Slide01Title'
import { Slide02SynDxOverview } from './Slide02SynDxOverview'
import { Slide03DrReddysOverview } from './Slide03DrReddysOverview'
import { Slide04StrategicFit } from './Slide04StrategicFit'
import { Slide05UseCaseTrialEnrichment } from './Slide05UseCaseTrialEnrichment'
import { Slide06UseCasePain } from './Slide06UseCasePain'
import { Slide07UseCaseDeviceDigital } from './Slide07UseCaseDeviceDigital'
import { Slide08ValueCapture } from './Slide08ValueCapture'
import { Slide09Roadmap } from './Slide09Roadmap'
import { Slide10Evidence } from './Slide10Evidence'
import { Slide11Risks } from './Slide11Risks'
import { Slide12NextSteps } from './Slide12NextSteps'

export interface SlideConfig {
  id: number
  title: string
  section?: 'main' | 'demo' | 'appendix'
  component: React.ComponentType
}

export const slides: SlideConfig[] = [
  { id: 1, title: 'SynDx–Dr. Reddy\'s Partnership', section: 'main', component: Slide01Title },
  { id: 2, title: 'SynDx overview: investigational EEG measurement', section: 'main', component: Slide02SynDxOverview },
  { id: 3, title: 'Dr. Reddy\'s: global scale and CNS adjacency', section: 'main', component: Slide03DrReddysOverview },
  { id: 4, title: 'Strategic fit: capability → need mapping', section: 'main', component: Slide04StrategicFit },
  { id: 5, title: 'Use case 1: Trial enrichment + PD EEG readouts', section: 'demo', component: Slide05UseCaseTrialEnrichment },
  { id: 6, title: 'Use case 2: Objective CNS measurement for pain', section: 'demo', component: Slide06UseCasePain },
  { id: 7, title: 'Use case 3: Device/digital optimisation', section: 'demo', component: Slide07UseCaseDeviceDigital },
  { id: 8, title: 'Value capture and commercial model', section: 'main', component: Slide08ValueCapture },
  { id: 9, title: 'Implementation roadmap and timeline', section: 'main', component: Slide09Roadmap },
  { id: 10, title: 'Evidence and validation', section: 'main', component: Slide10Evidence },
  { id: 11, title: 'Risks and mitigations', section: 'main', component: Slide11Risks },
  { id: 12, title: 'The ask and next steps', section: 'main', component: Slide12NextSteps },
]
