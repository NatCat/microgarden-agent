import Button from '../shared/Button';
import Card from '../shared/Card';
import GardenSeedlingIcon from '../icons/GardenSeedlingIcon';

const benefits = [
  'Unlimited insights',
  'Unlimited AI chat',
  'Unlimited Before/After',
  'Unlimited experiments',
  'Full journal history',
];

export default function PaywallScreen() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
      {/* Icon */}
      <div className="mb-6 w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
        <GardenSeedlingIcon className="text-primary" size={40} />
      </div>

      {/* Title */}
      <h1 className="mb-4 text-3xl font-bold text-center text-foreground">
        Unlock Full Garden Access
      </h1>

      {/* Subtitle */}
      <p className="mb-8 text-center text-base text-foreground-secondary">
        Unlimited insights, unlimited history, unlimited AI guidance.
      </p>

      {/* Price Card */}
      <Card className="w-full mb-8 text-center">
        <div className="text-4xl font-bold text-foreground mb-1">4.9€</div>
        <div className="text-sm text-foreground-secondary">/ month</div>
        <div className="mt-2 text-xs text-foreground-tertiary">Cancel anytime</div>
      </Card>

      {/* Benefits List */}
      <div className="w-full mb-8 space-y-3">
        {benefits.map((benefit, index) => (
          <div key={index} className="flex items-center gap-3">
            <div className="w-5 h-5 rounded-full bg-success/20 flex items-center justify-center flex-shrink-0">
              <span className="text-success text-xs">✓</span>
            </div>
            <span className="text-base text-foreground">{benefit}</span>
          </div>
        ))}
      </div>

      {/* CTA Button */}
      <Button
        onClick={() => {
          // Handle premium subscription
          alert('Premium subscription flow - to be implemented');
        }}
        size="lg"
        className="w-full mb-4"
      >
        Start Premium
      </Button>

      {/* Secondary Action */}
      <button
        onClick={() => window.history.back()}
        className="text-sm text-foreground-tertiary hover:text-foreground-secondary transition-colors"
      >
        Continue with Free version
      </button>
    </div>
  );
}

