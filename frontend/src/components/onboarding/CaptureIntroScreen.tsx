import { Camera, User } from 'lucide-react';

export default function CaptureIntroScreen() {
  return (
    <div className="flex-1 flex flex-col px-6 py-8">
      {/* Title */}
      <h1 className="mb-3 text-3xl font-bold text-foreground">
        Let's capture your balcony
      </h1>

      {/* Description */}
      <p className="mb-6 text-base text-foreground-secondary">
        Two quick photos to help me understand your space.
      </p>

      {/* Instructions */}
      <p className="mb-12 text-sm text-foreground-secondary">
        Stand in your doorway and turn your camera to each side.
      </p>

      {/* Flow Diagram */}
      <div className="flex items-center justify-center mb-12">
        <div className="flex items-center gap-2 w-full max-w-[280px] relative">
          {/* Left Camera */}
          <div className="flex flex-col items-center flex-shrink-0">
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-foreground-tertiary bg-background-secondary flex items-center justify-center mb-2">
              <Camera className="w-6 h-6 text-foreground-secondary" strokeWidth={1.5} />
            </div>
            <span className="text-xs text-foreground-secondary">Left</span>
          </div>

          {/* Dashed Line Left */}
          <div className="flex-1 h-0.5 border-t-2 border-dashed border-foreground-tertiary"></div>

          {/* You Circle - Center, Dark Green */}
          <div className="flex flex-col items-center flex-shrink-0">
            <div className="w-12 h-12 rounded-full bg-[#6B906B] flex items-center justify-center mb-2">
              <User className="w-5 h-5 text-white" strokeWidth={2} />
            </div>
            <span className="text-xs text-foreground-secondary">You</span>
          </div>

          {/* Dashed Line Right */}
          <div className="flex-1 h-0.5 border-t-2 border-dashed border-foreground-tertiary"></div>

          {/* Right Camera */}
          <div className="flex flex-col items-center flex-shrink-0">
            <div className="w-16 h-16 rounded-full border-2 border-dashed border-foreground-tertiary bg-background-secondary flex items-center justify-center mb-2">
              <Camera className="w-6 h-6 text-foreground-secondary" strokeWidth={1.5} />
            </div>
            <span className="text-xs text-foreground-secondary">Right</span>
          </div>
        </div>
      </div>

      {/* CTA Button */}
      <div className="mt-auto space-y-3">
        <button
          onClick={() => window.location.href = '/onboarding/capture-step?step=1'}
          className="w-full h-14 bg-[#6B906B] text-white font-medium rounded-xl shadow-md hover:opacity-90 transition-opacity flex items-center justify-center gap-2"
        >
          <Camera className="w-5 h-5" strokeWidth={2} />
          <span>Scan my balcony</span>
        </button>
        
        <button
          onClick={() => window.location.href = '/home'}
          className="w-full text-sm text-foreground-tertiary hover:text-foreground-secondary transition-colors"
        >
          Skip for now
        </button>
      </div>
    </div>
  );
}
