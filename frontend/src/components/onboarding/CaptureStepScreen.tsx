import { ArrowRight, ArrowLeft, ArrowUp } from 'lucide-react';

interface CaptureStepScreenProps {
  step?: number;
}

export default function CaptureStepScreen({ step: initialStep = 1 }: CaptureStepScreenProps) {
  // Use the step from the prop (passed from Astro which reads from URL)
  // But also read from URL on client-side as a fallback to ensure it's correct
  let step = initialStep;
  
  if (typeof window !== 'undefined') {
    const params = new URLSearchParams(window.location.search);
    const urlStep = params.get('step');
    if (urlStep) {
      const parsed = parseInt(urlStep, 10);
      if (!isNaN(parsed) && parsed >= 1 && parsed <= 3) {
        step = parsed;
      }
    }
  }

  const maxSteps = 3;

  const stepConfig = {
    1: {
      title: 'Take a photo of the right side of your balcony',
      instruction: 'Point camera right',
      icon: ArrowRight,
      hint: 'Try to capture the full right side including railing and walls.',
      isOptional: false,
    },
    2: {
      title: 'Now take a photo of the left side of your balcony',
      instruction: 'Point camera left',
      icon: ArrowLeft,
      hint: 'Include the full left side to help us understand your space better.',
      isOptional: false,
    },
    3: {
      title: 'If possible, take a photo straight ahead',
      instruction: 'Point camera forward',
      icon: ArrowUp,
      hint: 'Optional but improves layout accuracy.',
      isOptional: true,
    },
  };

  const config = stepConfig[step as keyof typeof stepConfig];
  const IconComponent = config.icon;

  const handleNext = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    if (step < maxSteps) {
      const nextStep = step + 1;
      window.location.href = `/onboarding/capture-step?step=${nextStep}`;
    } else {
      window.location.href = '/home';
    }
  };

  const handleRetake = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    // Reset current step - in a real app, this would reset the camera/photo
  };

  const handleSkip = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.location.href = '/home';
  };

  return (
    <div className="flex-1 flex flex-col px-6 py-8">
      {/* Step Indicator - Top Left, light gray */}
      <div className="mb-3 text-sm text-foreground-tertiary text-left">
        {config.isOptional ? `Step ${step} of ${maxSteps} (Optional)` : `Step ${step} of ${maxSteps}`}
      </div>

      {/* Title - Large, bold, black */}
      <h1 className="mb-8 text-3xl font-bold text-foreground">
        {config.title}
      </h1>

      {/* Camera Preview Area - Large light beige background, rounded corners */}
      <div className="flex-1 bg-background-secondary rounded-3xl mb-4 relative overflow-hidden flex items-center justify-center min-h-[400px] max-h-[500px]">
        {/* Instruction Card - White rounded card, centered horizontally, slightly above vertical center */}
        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 bg-card rounded-xl px-4 py-3 shadow-md flex items-center gap-2">
          <IconComponent className="w-5 h-5 text-[#6B906B]" strokeWidth={2} />
          <span className="font-medium text-foreground text-base">{config.instruction}</span>
        </div>
      </div>

      {/* Hint Bar - Light beige rounded bar below preview */}
      <div className="bg-background-secondary rounded-xl px-4 py-3 mb-6">
        <p className="text-sm text-foreground-secondary text-center">
          {config.hint}
        </p>
      </div>

      {/* Action Buttons - At bottom */}
      <div className="flex gap-3 mt-auto">
        {step === maxSteps && config.isOptional ? (
          <>
            <button
              type="button"
              onClick={handleSkip}
              className="flex-1 h-12 bg-card border-2 border-border text-foreground font-medium rounded-xl hover:bg-background-secondary transition-colors"
            >
              Skip
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="flex-1 h-12 bg-[#6B906B] text-white font-medium rounded-xl shadow-md hover:opacity-90 transition-opacity"
            >
              Next
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={handleRetake}
              className="flex-1 h-12 bg-card border-2 border-border text-foreground font-medium rounded-xl hover:bg-background-secondary transition-colors"
            >
              Retake
            </button>
            <button
              type="button"
              onClick={handleNext}
              className="flex-1 h-12 bg-[#6B906B] text-white font-medium rounded-xl shadow-md hover:opacity-90 transition-opacity"
            >
              Next
            </button>
          </>
        )}
      </div>
    </div>
  );
}
