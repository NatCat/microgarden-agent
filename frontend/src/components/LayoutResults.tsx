import { useState, useEffect } from 'react';
import Button from './Button';

interface PlantPosition {
  plant: string;
  position: string;
  potSize: string;
  color: string;
  x: number;
  y: number;
}

const getPotSizeLabel = (size: string): string => {
  const sizes: Record<string, string> = {
    small: '20cm diameter',
    medium: '25cm diameter',
    large: '35cm diameter',
  };
  return sizes[size] || '35cm diameter';
};

const getPositionLabel = (position: string): string => {
  const positions: Record<string, string> = {
    'back-left': 'Back left corner',
    'back-center': 'Back center',
    'back-right': 'Back right corner',
    'middle-left': 'Middle left',
    'middle-center': 'Center',
    'middle-right': 'Middle right',
    'front-left': 'Front left corner',
    'front-center': 'Front center',
    'front-right': 'Front right corner',
  };
  return positions[position] || position;
};

export default function LayoutResults() {
  const [plan, setPlan] = useState<any>(null);

  useEffect(() => {
    const savedPlan = localStorage.getItem('gardenPlan');
    if (savedPlan) {
      setPlan(JSON.parse(savedPlan));
    } else {
      window.location.href = '/';
    }
  }, []);

  if (!plan) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-muted-foreground">Loading...</div>
      </div>
    );
  }

  const pots = plan.layout?.pots || [];
  const plantPositions: PlantPosition[] = pots.map((pot: any, index: number) => ({
    plant: pot.plant,
    position: pot.position,
    potSize: getPotSizeLabel(pot.size || 'medium'),
    color: 'bg-primary',
    x: pot.coordinates?.x || 0,
    y: pot.coordinates?.y || 0,
  }));

  const handlePreview = () => {
    const balconyDetails = JSON.parse(localStorage.getItem('balconyDetails') || '{}');
    alert(`Preview:\nWidth: ${balconyDetails.width || 'N/A'}m\nDepth: ${balconyDetails.depth || 'N/A'}m\nPlants: ${pots.length}`);
  };

  // Calculate grid positions for top-down view
  const getGridPosition = (position: string) => {
    const positions: Record<string, { row: number; col: number }> = {
      'back-left': { row: 0, col: 0 },
      'back-center': { row: 0, col: 1 },
      'back-right': { row: 0, col: 2 },
      'middle-left': { row: 1, col: 0 },
      'middle-center': { row: 1, col: 1 },
      'middle-right': { row: 1, col: 2 },
      'front-left': { row: 2, col: 0 },
      'front-center': { row: 2, col: 1 },
      'front-right': { row: 2, col: 2 },
    };
    return positions[position] || { row: 1, col: 1 };
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden px-6 py-8">
      {/* Header - Fixed */}
      <div className="flex-shrink-0 mb-6">
        <h1 className="text-center text-[1.75rem] font-medium text-foreground">
          Your balcony layout
        </h1>
      </div>

      {/* Preview Badge - Fixed */}
      <div className="flex-shrink-0 mb-6">
        <button
          onClick={handlePreview}
          className="bg-secondary text-muted-foreground px-3 py-1 rounded-full text-xs font-medium hover:bg-secondary/80 transition-colors"
        >
          Preview
        </button>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto min-h-0 space-y-6 pb-4">
        {/* Top-down View */}
        <div>
          <div className="bg-secondary rounded-2xl p-6 mb-3" style={{ aspectRatio: '4/3', minHeight: '200px' }}>
            <div className="h-full w-full grid grid-cols-3 grid-rows-3 gap-3">
              {Array.from({ length: 9 }).map((_, idx) => {
                const row = Math.floor(idx / 3);
                const col = idx % 3;
                const plant = plantPositions.find((p) => {
                  const gridPos = getGridPosition(p.position);
                  return gridPos.row === row && gridPos.col === col;
                });
                
                if (plant) {
                  return (
                    <div
                      key={idx}
                      className="bg-secondary rounded-xl flex items-center justify-center"
                    >
                      <div className="w-5 h-5 rounded-full bg-primary" />
                    </div>
                  );
                }
                return <div key={idx} className="bg-transparent" />;
              })}
            </div>
          </div>
          <p className="text-sm text-muted-foreground text-center">
            Top-down view of your balcony
          </p>
        </div>

        {/* Plant Cards */}
        <div className="space-y-3">
          {plantPositions.map((plant, index) => (
            <div key={index} className="bg-card rounded-2xl border border-border p-4">
              <div className="flex items-start gap-4">
                {/* Plant Icon */}
                <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
                  <div className="w-6 h-6 rounded-full bg-primary" />
                </div>
                
                {/* Plant Info */}
                <div className="flex-1">
                  <h3 className="font-semibold text-foreground mb-2 text-base">{plant.plant}</h3>
                  <div className="flex items-center text-sm text-muted-foreground mb-1">
                    <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    {getPositionLabel(plant.position)}
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Pot: {plant.potSize}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer Button - Fixed at bottom */}
      <div className="flex-shrink-0 pt-6">
        <Button
          onClick={() => window.location.href = '/care-calendar'}
          className="w-full"
          size="lg"
        >
          View Care Calendar
        </Button>
      </div>
    </div>
  );
}
