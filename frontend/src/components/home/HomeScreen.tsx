import { Camera, Sprout, ArrowRight, ChevronRight, Leaf, Circle, BookOpen, FlaskConical } from 'lucide-react';
import Card from '../shared/Card';
import TabBar from '../shared/TabBar';

// Demo data
const insights = [
  {
    id: 1,
    icon: Sprout,
    iconBg: 'bg-[#d1fae5]', // Light green (tagMint)
    text: "Your basil is getting strong morning sun — perfect for herbs 🌱",
  },
  {
    id: 2,
    icon: ArrowRight,
    iconBg: 'bg-[#fef3c7]', // Light yellow (tagVine)
    text: "Move trumpet vine 12cm right for better light exposure",
  },
];

const plants = [
  {
    id: 1,
    name: 'Mint',
    size: 'Pot 40 cm',
    status: 'Thriving',
    tagColor: 'bg-[#d1fae5]', // Light green (tagMint)
    tagIconColor: 'text-[#6B906B]', // Dark green for icon
    image: '🌿', // Placeholder - in real app would be actual image URL
  },
  {
    id: 2,
    name: 'Rosemary',
    size: 'Pot 30 cm',
    status: 'Healthy',
    tagColor: 'bg-[#e9d5ff]', // Light purple (tagRosemary)
    tagIconColor: 'text-purple-600', // Purple for icon
    image: '🌿', // Placeholder
  },
  {
    id: 3,
    name: 'Trumpet Vine',
    size: '25 cm long',
    status: 'Needs light',
    tagColor: 'bg-[#fef3c7]', // Light yellow (tagVine)
    tagIconColor: 'text-yellow-600', // Yellow for icon
    image: '🌿', // Placeholder
  },
];

const tasks = [
  {
    id: 1,
    title: 'Water mint and rosemary',
    time: 'Due at 9:00 AM',
  },
  {
    id: 2,
    title: 'Adjust trumpet vine position',
    time: 'When convenient',
  },
];

export default function HomeScreen() {
  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background relative">
      <div className="flex-1 overflow-y-auto px-6 py-8 pb-20">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-1">
            Your Micro-Garden
          </h1>
          <p className="text-sm text-foreground-secondary">
            3 plants · Last updated 2 hours ago
          </p>
        </div>

        {/* Live View Card */}
        <Card
          onClick={() => window.location.href = '/live-view'}
          className="mb-6 flex items-center justify-between cursor-pointer hover:shadow-lg transition-shadow"
        >
          <div className="flex items-center gap-4">
            {/* Dark green circular icon with white camera */}
            <div className="w-14 h-14 rounded-full bg-[#6B906B] flex items-center justify-center flex-shrink-0">
              <Camera className="w-7 h-7 text-white" strokeWidth={2} />
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground mb-1">Live View</h3>
              <p className="text-sm text-foreground-secondary">See real-time layout & AR suggestions</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-foreground-tertiary flex-shrink-0" />
        </Card>

        {/* Today's Insights */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Today's Insights</h2>
          <div className="space-y-3">
            {insights.map((insight) => {
              const IconComponent = insight.icon;
              return (
                <Card key={insight.id} className="flex items-start gap-3">
                  <div className={`w-10 h-10 rounded-full ${insight.iconBg} flex items-center justify-center flex-shrink-0`}>
                    <IconComponent className="w-5 h-5 text-foreground" strokeWidth={2} />
                  </div>
                  <p className="flex-1 text-sm text-foreground leading-relaxed">{insight.text}</p>
                  <ChevronRight className="w-5 h-5 text-foreground-tertiary flex-shrink-0 mt-0.5" />
                </Card>
              );
            })}
          </div>
        </div>

        {/* Your Plants */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Your Plants</h2>
          <div className="space-y-3">
            {plants.map((plant) => (
              <Card key={plant.id}>
                <div className="flex items-center gap-3">
                  {/* Square plant image with rounded corners */}
                  <div className="w-16 h-16 rounded-xl bg-background-secondary flex items-center justify-center flex-shrink-0 overflow-hidden">
                    <span className="text-4xl">{plant.image}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      {/* Small colored leaf icon */}
                      <Leaf className={`w-4 h-4 ${plant.tagIconColor}`} strokeWidth={2.5} />
                      <h3 className="text-base font-semibold text-foreground">{plant.name}</h3>
                    </div>
                    <p className="text-sm text-foreground-secondary">
                      {plant.size} · {plant.status}
                    </p>
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      window.location.href = '/live-view';
                    }}
                    className="text-sm text-[#6B906B] font-medium hover:opacity-80 transition-opacity flex-shrink-0 flex items-center gap-1 whitespace-nowrap"
                  >
                    View in Live View
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Tasks for Today */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Tasks for Today</h2>
          <div className="space-y-3">
            {tasks.map((task) => (
              <Card key={task.id}>
                <div className="flex items-start gap-3">
                  {/* Circular checkbox */}
                  <div className="flex-shrink-0 mt-0.5">
                    <Circle className="w-5 h-5 text-[#6B906B] stroke-2" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-base font-medium text-foreground mb-1">{task.title}</p>
                    <p className="text-sm text-foreground-secondary">{task.time}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>

        {/* Journal & Progress */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Journal & Progress</h2>
          <Card className="flex items-start gap-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => window.location.href = '/journal'}>
            <div className="w-12 h-12 rounded-xl bg-[#d1fae5] flex items-center justify-center flex-shrink-0">
              <BookOpen className="w-6 h-6 text-[#6B906B]" strokeWidth={2} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-foreground mb-1">Latest Entry</h3>
              <p className="text-sm text-foreground-secondary mb-2">Yesterday, 4:30 PM</p>
              <p className="text-base text-foreground leading-relaxed">
                Mint is growing faster than expected. Added new stems visible on the right side.
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-foreground-tertiary flex-shrink-0 mt-1" />
          </Card>
        </div>

        {/* Experiments */}
        <div className="mb-6">
          <h2 className="text-xl font-bold text-foreground mb-4">Experiments</h2>
          <Card className="flex items-start gap-4 cursor-pointer hover:shadow-lg transition-shadow" onClick={() => window.location.href = '/experiments'}>
            <div className="w-12 h-12 rounded-xl bg-[#d1fae5] flex items-center justify-center flex-shrink-0">
              <FlaskConical className="w-6 h-6 text-[#6B906B]" strokeWidth={2} />
            </div>
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-semibold text-foreground mb-1">Sunlight Positioning</h3>
              <p className="text-sm text-foreground-secondary mb-2">Day 3 of 14</p>
              <p className="text-base text-foreground leading-relaxed">
                Testing optimal placement for afternoon shade tolerance.
              </p>
            </div>
            <ChevronRight className="w-5 h-5 text-foreground-tertiary flex-shrink-0 mt-1" />
          </Card>
        </div>
      </div>

      {/* Tab Bar - Positioned absolutely at bottom */}
      <TabBar currentTab="home" />
    </div>
  );
}
