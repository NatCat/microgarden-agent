import { useState, useMemo } from 'react';
import { Search, Leaf, Carrot, Flower, Sparkles } from 'lucide-react';
import Button from './Button';
import StepList from './StepList';

export default function PlantsPreferences() {
  const [selectedPlants, setSelectedPlants] = useState<string[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSeeds, setSelectedSeeds] = useState<string[]>([]);
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null);
  
  const popularPlants = ['Basil', 'Mint', 'Lavender', 'Tomatoes'];
  const availableSeeds = ['Sunflower seeds', 'Cherry tomato seeds'];

  const styleOptions = [
    { id: 'herbs', name: 'Herbs', icon: Leaf },
    { id: 'vegetables', name: 'Vegetables', icon: Carrot },
    { id: 'flowers', name: 'Flowers', icon: Flower },
    { id: 'mixed', name: 'Mixed', icon: Sparkles },
  ];

  const steps = ['Details', 'Plants', 'Planning', 'Results'];
  const currentStep = 2;

  const togglePlant = (plant: string) => {
    setSelectedPlants(prev =>
      prev.includes(plant)
        ? prev.filter(p => p !== plant)
        : [...prev, plant]
    );
  };

  const toggleSeed = (seed: string) => {
    setSelectedSeeds(prev =>
      prev.includes(seed)
        ? prev.filter(s => s !== seed)
        : [...prev, seed]
    );
    const plantName = seed.replace(' seeds', '');
    if (!selectedSeeds.includes(seed)) {
      if (!selectedPlants.includes(plantName)) {
        setSelectedPlants(prev => [...prev, plantName]);
      }
    }
  };

  const handleStyleSelect = (styleId: string) => {
    if (selectedStyle === styleId) {
      setSelectedStyle(null);
    } else {
      setSelectedStyle(styleId);
      const stylePlants: Record<string, string[]> = {
        herbs: ['Basil', 'Mint', 'Lavender', 'Rosemary', 'Thyme'],
        vegetables: ['Tomatoes', 'Lettuce', 'Spinach', 'Peppers', 'Cucumber'],
        flowers: ['Marigolds', 'Sunflower', 'Lavender'],
        mixed: ['Tomatoes', 'Basil', 'Lettuce', 'Marigolds'],
      };
      const plantsToAdd = stylePlants[styleId] || [];
      setSelectedPlants(prev => [...new Set([...prev, ...plantsToAdd])]);
    }
  };

  const handleNext = () => {
    if (selectedPlants.length === 0) {
      alert('Please select at least one plant');
      return;
    }
    localStorage.setItem('plants', JSON.stringify(selectedPlants));
    if (selectedSeeds.length > 0) {
      localStorage.setItem('seeds', JSON.stringify(selectedSeeds));
    }
    if (selectedStyle) {
      localStorage.setItem('stylePreference', selectedStyle);
    }
    window.location.href = '/agent-progress';
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden px-6 py-8">
      {/* Header - Fixed */}
      <div className="flex-shrink-0 mb-6">
        <h2 className="text-center text-[1.75rem] mb-2">What do you want to grow?</h2>
      </div>
      
      {/* Step List - Fixed */}
      <div className="flex-shrink-0 mb-6">
        <StepList currentStep={currentStep} steps={steps} />
      </div>

      {/* Form Content - Scrollable */}
      <div className="flex-1 overflow-y-auto space-y-6 min-h-0 pb-4">
        {/* Search Field */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search plants..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 h-12 border border-border rounded-2xl bg-input-background focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition-all"
          />
        </div>

        {/* Plant Chips */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Popular choices</label>
          <div className="flex flex-wrap gap-2">
            {popularPlants.map(plant => (
              <button
                key={plant}
                onClick={() => togglePlant(plant)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  selectedPlants.includes(plant)
                    ? 'bg-primary text-primary-foreground hover:bg-primary/90'
                    : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
                }`}
              >
                {plant}
              </button>
            ))}
          </div>
        </div>

        {/* Seeds Section */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">I already have seeds</label>
          <div className="bg-secondary/50 rounded-2xl p-4 space-y-2">
            {availableSeeds.map((seed, index) => (
              <div
                key={index}
                className="flex items-center gap-3 p-3 bg-card rounded-xl cursor-pointer"
                onClick={() => toggleSeed(seed)}
              >
                <div className={`w-2 h-2 rounded-full ${
                  selectedSeeds.includes(seed) ? 'bg-primary' : 'bg-muted'
                }`} />
                <span className="text-foreground">{seed}</span>
                <input
                  type="checkbox"
                  checked={selectedSeeds.includes(seed)}
                  onChange={() => toggleSeed(seed)}
                  className="hidden"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Style Preferences */}
        <div>
          <label className="block text-sm font-medium text-foreground mb-3">Style preference</label>
          <div className="grid grid-cols-2 gap-3">
            {styleOptions.map(option => {
              const Icon = option.icon;
              return (
                <button
                  key={option.id}
                  onClick={() => handleStyleSelect(option.id)}
                  className={`p-4 rounded-2xl border-2 transition-all ${
                    selectedStyle === option.id
                      ? 'border-primary bg-primary/5'
                      : 'border-border bg-card hover:border-primary/30'
                  }`}
                >
                  <Icon
                    className={`w-6 h-6 mb-2 mx-auto ${
                      selectedStyle === option.id
                        ? 'text-primary'
                        : 'text-muted-foreground'
                    }`}
                  />
                  <p
                    className={`text-center text-sm ${
                      selectedStyle === option.id
                        ? 'text-foreground'
                        : 'text-muted-foreground'
                    }`}
                  >
                    {option.name}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Footer Buttons - Fixed at bottom */}
      <div className="flex-shrink-0 pt-6 space-y-3">
        <Button
          size="lg"
          className="w-full"
          onClick={handleNext}
          disabled={selectedPlants.length === 0}
        >
          Generate Plan
        </Button>
        <Button
          size="lg"
          variant="ghost"
          className="w-full text-muted-foreground"
          onClick={() => window.location.href = '/balcony-details'}
        >
          Back
        </Button>
      </div>
    </div>
  );
}
