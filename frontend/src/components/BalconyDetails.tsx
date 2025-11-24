import { useState, useRef } from 'react';
import { Upload } from 'lucide-react';
import Button from './Button';
import StepList from './StepList';

export default function BalconyDetails() {
  const [width, setWidth] = useState('');
  const [depth, setDepth] = useState('');
  const [orientation, setOrientation] = useState('');
  const [sunExposure, setSunExposure] = useState(6);
  const [photo, setPhoto] = useState<File | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const steps = ['Details', 'Plants', 'Planning', 'Results'];
  const currentStep = 1;

  const getSunlightCategory = (hours: number): string => {
    if (hours >= 6) return 'full';
    if (hours >= 3) return 'partial';
    return 'shade';
  };

  const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
      setPhoto(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const handleNext = () => {
    if (!width || !depth || !orientation) {
      alert('Please fill in all required fields');
      return;
    }
    
    const sunlight = getSunlightCategory(sunExposure);
    const balconyData = {
      width,
      depth,
      length: depth,
      orientation,
      sunlight,
      sunExposure,
      photo: photoPreview,
    };
    
    localStorage.setItem('balconyDetails', JSON.stringify(balconyData));
    window.location.href = '/plants-preferences';
  };

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden px-6 py-8">
      {/* Header - Fixed */}
      <div className="flex-shrink-0 mb-8">
        <h2 className="text-center text-[1.75rem] mb-2">Tell me about your space</h2>
      </div>
      
      {/* Step List - Fixed */}
      <div className="flex-shrink-0 mb-6">
        <StepList currentStep={currentStep} steps={steps} />
      </div>

      {/* Form Content - Scrollable */}
      <div className="flex-1 overflow-y-auto space-y-6 min-h-0">
        {/* Dimensions */}
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label htmlFor="width" className="block text-sm font-medium text-foreground">
              Width (m)
            </label>
            <input
              id="width"
              type="number"
              placeholder="2.5"
              value={width}
              onChange={(e) => setWidth(e.target.value)}
              className="w-full h-12 px-4 border border-border rounded-2xl bg-input-background focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition-all"
              required
            />
          </div>
          <div className="space-y-2">
            <label htmlFor="depth" className="block text-sm font-medium text-foreground">
              Depth (m)
            </label>
            <input
              id="depth"
              type="number"
              placeholder="1.2"
              value={depth}
              onChange={(e) => setDepth(e.target.value)}
              className="w-full h-12 px-4 border border-border rounded-2xl bg-input-background focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition-all"
              required
            />
          </div>
        </div>

        {/* Orientation */}
        <div className="space-y-2">
          <label htmlFor="orientation" className="block text-sm font-medium text-foreground">
            Orientation
          </label>
          <select
            id="orientation"
            value={orientation}
            onChange={(e) => setOrientation(e.target.value)}
            className="w-full h-12 px-4 border border-border rounded-2xl bg-input-background focus:ring-2 focus:ring-ring focus:border-transparent outline-none transition-all"
            required
          >
            <option value="">Select direction</option>
            <option value="north">North</option>
            <option value="south">South</option>
            <option value="east">East</option>
            <option value="west">West</option>
            <option value="northeast">Northeast</option>
            <option value="northwest">Northwest</option>
            <option value="southeast">Southeast</option>
            <option value="southwest">Southwest</option>
          </select>
        </div>

        {/* Sun Exposure Slider */}
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <label className="block text-sm font-medium text-foreground">
              Sun exposure
            </label>
            <span className="text-sm text-muted-foreground">{sunExposure} hours/day</span>
          </div>
          <div className="py-2">
            <input
              type="range"
              min="0"
              max="8"
              step="0.5"
              value={sunExposure}
              onChange={(e) => setSunExposure(parseFloat(e.target.value))}
              className="w-full h-2 bg-muted rounded-full appearance-none cursor-pointer"
              style={{
                background: `linear-gradient(to right, rgb(90, 143, 95) 0%, rgb(90, 143, 95) ${(sunExposure / 8) * 100}%, rgb(232, 243, 234) ${(sunExposure / 8) * 100}%, rgb(232, 243, 234) 100%)`,
              }}
            />
            <style>{`
              input[type="range"]::-webkit-slider-thumb {
                appearance: none;
                width: 20px;
                height: 20px;
                border-radius: 50%;
                background: rgb(90, 143, 95);
                cursor: pointer;
                border: 2px solid white;
                box-shadow: 0 2px 4px rgba(0,0,0,0.2);
              }
              input[type="range"]::-moz-range-thumb {
                width: 20px;
                height: 20px;
                border-radius: 50%;
                background: rgb(90, 143, 95);
                cursor: pointer;
                border: 2px solid white;
                box-shadow: 0 2px 4px rgba(0,0,0,0.2);
              }
            `}</style>
          </div>
          <div className="flex justify-between text-[0.875rem] text-muted-foreground">
            <span>Shade</span>
            <span>Full sun</span>
          </div>
        </div>

        {/* Optional Photo Upload */}
        <div className="space-y-2 pb-4">
          <label className="block text-sm font-medium text-foreground">
            Photo (optional)
          </label>
          <div
            className="border-2 border-dashed border-border rounded-2xl p-6 flex flex-col items-center justify-center gap-2 bg-secondary/30 hover:bg-secondary/50 transition-colors cursor-pointer"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handlePhotoChange}
              className="hidden"
            />
            {photoPreview ? (
              <div className="w-full">
                <img
                  src={photoPreview}
                  alt="Preview"
                  className="w-full max-h-48 object-cover rounded-2xl mb-2"
                />
                <p className="text-sm text-muted-foreground truncate">{photo?.name}</p>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPhoto(null);
                    setPhotoPreview(null);
                    if (fileInputRef.current) {
                      fileInputRef.current.value = '';
                    }
                  }}
                  className="mt-2 text-sm text-red-600 hover:text-red-700"
                >
                  Remove photo
                </button>
              </div>
            ) : (
              <>
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                  <Upload className="w-5 h-5 text-primary" />
                </div>
                <p className="text-muted-foreground">Upload a photo of your balcony</p>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Footer Buttons - Fixed at bottom */}
      <div className="flex-shrink-0 pt-6 space-y-3">
        <Button
          size="lg"
          className="w-full"
          onClick={handleNext}
        >
          Next
        </Button>
        <Button
          size="lg"
          variant="ghost"
          className="w-full text-muted-foreground"
          onClick={() => window.location.href = '/'}
        >
          Back
        </Button>
      </div>
    </div>
  );
}
