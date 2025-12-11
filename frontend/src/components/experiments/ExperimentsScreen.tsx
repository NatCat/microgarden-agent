import { useState } from 'react';
import Card from '../shared/Card';
import SegmentedControl from '../shared/SegmentedControl';
import TabBar from '../shared/TabBar';

// Demo data
const activeExperiments = [
  {
    id: 1,
    title: 'Move basil to partial shade',
    description: 'Compare growth for 7 days',
    progress: { current: 3, total: 7 },
    status: 'Running',
  },
  {
    id: 2,
    title: 'Weekly watering schedule test',
    description: 'Test 2x vs 3x weekly watering for mint',
    progress: { current: 8, total: 14 },
    status: 'Running',
  },
  {
    id: 3,
    title: 'Rosemary pot rotation',
    description: 'Rotate 90° weekly to balance sun exposure',
    progress: { current: 12, total: 21 },
    status: 'Running',
  },
  {
    id: 4,
    title: 'Companion planting test',
    description: 'Plant thyme next to rosemary for pest control',
    progress: null,
    status: 'Pending',
  },
];

const beforeAfterResults = [
  {
    id: 1,
    beforeImage: '🪴',
    afterImage: '🌿',
    title: "Your basil looks so full and bright now — amazing improvement!",
    description: "Result of your Sunlight Positioning Test — Growth +25%",
    status: 'Completed',
  },
];

function ActiveView() {
  return (
    <div className="space-y-4">
      {activeExperiments.map((experiment) => (
        <Card key={experiment.id}>
          <div className="flex items-start justify-between mb-2">
            <div className="flex-1">
              <h3 className="font-semibold text-foreground mb-1">{experiment.title}</h3>
              <p className="text-sm text-foreground-secondary">{experiment.description}</p>
            </div>
            <span className="px-2 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
              {experiment.status}
            </span>
          </div>
          {experiment.progress && (
            <div className="mt-3">
              <div className="flex items-center justify-between text-xs text-foreground-secondary mb-1">
                <span>Progress</span>
                <span className="text-primary font-medium">
                  Day {experiment.progress.current} of {experiment.progress.total}
                </span>
              </div>
              <div className="h-2 bg-background-secondary rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary rounded-full transition-all"
                  style={{ width: `${(experiment.progress.current / experiment.progress.total) * 100}%` }}
                />
              </div>
            </div>
          )}
        </Card>
      ))}
    </div>
  );
}

function BeforeAfterView() {
  return (
    <div className="space-y-4">
      {beforeAfterResults.map((result) => (
        <Card key={result.id}>
          {/* Before & After Images */}
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div className="aspect-square bg-background-secondary rounded-2xl flex items-center justify-center text-6xl">
              {result.beforeImage}
            </div>
            <div className="aspect-square bg-background-secondary rounded-2xl flex items-center justify-center text-6xl relative">
              {result.afterImage}
              <button className="absolute top-2 right-2 text-foreground-secondary hover:text-foreground">
                ↗
              </button>
            </div>
          </div>
          
          {/* Labels */}
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-foreground-secondary">BEFORE</span>
            <span className="text-xs font-medium text-foreground-secondary">AFTER</span>
          </div>

          {/* Title */}
          <h3 className="font-semibold text-foreground mb-2">{result.title}</h3>
          
          {/* Description */}
          <p className="text-sm text-foreground-secondary mb-3">{result.description}</p>
          
          {/* Status */}
          <div className="flex items-center justify-between">
            <span className="px-2 py-1 rounded-full text-xs font-medium bg-success/10 text-success">
              {result.status}
            </span>
            <button className="text-foreground-secondary hover:text-foreground">
              Share
            </button>
          </div>
        </Card>
      ))}
    </div>
  );
}

export default function ExperimentsScreen() {
  const [activeTab, setActiveTab] = useState<'active' | 'before-after'>('active');

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden">
      <div className="flex-1 overflow-y-auto px-6 py-8 pb-24">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-1">Experiments</h1>
          <p className="text-sm text-foreground-secondary">Try ideas and track results</p>
        </div>

        {/* Tab Switcher */}
        <div className="mb-6">
          <SegmentedControl
            segments={[
              { id: 'active', label: 'Active' },
              { id: 'before-after', label: 'Before & After' },
            ]}
            activeSegment={activeTab}
            onSegmentChange={(id) => setActiveTab(id as 'active' | 'before-after')}
          />
        </div>

        {/* Content */}
        {activeTab === 'active' ? <ActiveView /> : <BeforeAfterView />}
      </div>

      {/* Tab Bar */}
      <TabBar currentTab="experiments" />
    </div>
  );
}

