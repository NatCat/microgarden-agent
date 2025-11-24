import { useState } from 'react';
import { Sprout } from 'lucide-react';
import Button from './Button';

export default function Welcome() {
  const [started, setStarted] = useState(false);

  if (started) {
    window.location.href = '/balcony-details';
    return null;
  }

  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
      {/* App Logo/Icon */}
      <div className="mb-8 w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center">
        <Sprout className="w-10 h-10 text-primary" />
      </div>

      {/* App Name */}
      <h1 className="mb-3 text-center text-[2rem] tracking-tight text-foreground">
        Micro-Garden Planner
      </h1>

      {/* Subtitle */}
      <p className="mb-12 text-center text-muted-foreground max-w-[280px]">
        Plan your perfect balcony garden with AI.
      </p>

      {/* Plant Illustration */}
      <div className="mb-12 w-full max-w-[280px] aspect-square rounded-3xl overflow-hidden bg-secondary/50">
        <img
          src="https://images.unsplash.com/photo-1565306257414-bbc84fdaaade?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtaW5pbWFsJTIwcGxhbnQlMjBpbGx1c3RyYXRpb258ZW58MXx8fHwxNzYzODk0Njk3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Minimal plant illustration"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Start Planning Button */}
      <Button
        onClick={() => setStarted(true)}
        size="lg"
        className="w-full max-w-[280px] h-14 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
      >
        Start Planning
      </Button>
    </div>
  );
}
