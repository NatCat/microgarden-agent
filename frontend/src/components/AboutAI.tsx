import Button from './Button';
import Card from './Card';

export default function AboutAI() {
  return (
    <div className="min-h-screen bg-background px-4 py-8 max-w-md mx-auto pb-24">
      {/* Header */}
      <div className="text-center mb-8">
        <div className="text-5xl mb-3">🌱</div>
        <h1 className="text-2xl font-medium text-foreground">
          About this AI
        </h1>
      </div>

      {/* Powered by Open Source AI Card */}
      <Card className="mb-4">
        <div className="flex items-start gap-3 mb-4">
          <div className="bg-primary/10 text-primary w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-xs font-medium">
            i
          </div>
          <h2 className="text-lg font-medium text-foreground">
            Powered by Open Source AI
          </h2>
        </div>
        <p className="text-muted-foreground mb-4">
          This micro-garden planner uses a free and local large language model (LLM) to analyze your space and generate personalized planting recommendations.
        </p>
        <div className="space-y-2">
          <div className="flex justify-between items-center py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Model</span>
            <span className="text-sm font-medium text-foreground">Llama 3.3</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Privacy</span>
            <span className="text-sm font-medium text-foreground">100% Cloud-based</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-muted-foreground">Data Storage</span>
            <span className="text-sm font-medium text-foreground">Server Only</span>
          </div>
        </div>
      </Card>

      {/* What makes it special Card */}
      <Card className="mb-6">
        <h2 className="text-lg font-medium text-foreground mb-4">
          What makes it special
        </h2>
        <ul className="space-y-3 text-muted-foreground">
          <li className="flex items-start">
            <span className="text-primary mr-2 mt-1">✓</span>
            <div>
              <h3 className="font-medium text-foreground">Smart Layout Planning</h3>
              <p className="text-sm text-muted-foreground">Optimized pot placement for maximum growth</p>
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-primary mr-2 mt-1">✓</span>
            <div>
              <h3 className="font-medium text-foreground">Personalized Care Calendar</h3>
              <p className="text-sm text-muted-foreground">Tailored watering and care schedule</p>
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-primary mr-2 mt-1">✓</span>
            <div>
              <h3 className="font-medium text-foreground">Plant Compatibility Analysis</h3>
              <p className="text-sm text-muted-foreground">Ensures plants thrive together</p>
            </div>
          </li>
          <li className="flex items-start">
            <span className="text-primary mr-2 mt-1">✓</span>
            <div>
              <h3 className="font-medium text-foreground">Sunlight Optimization</h3>
              <p className="text-sm text-muted-foreground">Best placement based on balcony orientation</p>
            </div>
          </li>
        </ul>
      </Card>

      {/* Version */}
      <div className="text-center text-sm text-muted-foreground mb-6">
        Version 1.0
      </div>

      {/* Restart Planning Button */}
      <div className="fixed bottom-0 left-0 right-0 bg-card border-t border-border p-4">
        <div className="max-w-md mx-auto">
          <Button
            onClick={() => window.location.href = '/'}
            className="w-full"
            size="lg"
          >
            Restart Planning
          </Button>
        </div>
      </div>
    </div>
  );
}
