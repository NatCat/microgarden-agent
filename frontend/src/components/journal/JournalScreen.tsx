import { useState, useEffect } from 'react';
import { Sun, Calendar, Bell, ChevronLeft, ChevronRight } from 'lucide-react';
import SegmentedControl from '../shared/SegmentedControl';
import TabBar from '../shared/TabBar';

// Demo data for Timeline
const journalEntries = [
  {
    id: 1,
    type: 'insight',
    icon: Sun,
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-500',
    iconShape: 'rounded-full', // Circle for Insight
    title: 'Basil is loving this morning sun',
    tag: { label: 'Insight', bgColor: 'bg-[#d1fae5]', textColor: 'text-[#10b981]' },
    description: 'Strong morning light detected on the left side. Perfect conditions for herb growth.',
    time: 'Today · 09:30',
  },
  {
    id: 2,
    type: 'completed',
    icon: Calendar,
    iconBg: 'bg-blue-100',
    iconColor: 'text-blue-500',
    iconShape: 'rounded-lg', // Square with rounded corners for Completed
    title: 'Watered mint and rosemary',
    tag: { label: 'Completed', bgColor: 'bg-[#d1fae5]', textColor: 'text-[#10b981]' },
    description: 'Completed your morning watering routine. Both plants looking healthy.',
    time: 'Today · 08:15',
  },
  {
    id: 3,
    type: 'reminder',
    icon: Bell,
    iconBg: 'bg-yellow-100',
    iconColor: 'text-yellow-500',
    iconShape: 'rounded-full', // Circle for Reminder
    title: 'Adjust trumpet vine position',
    tag: { label: 'Reminder', bgColor: 'bg-[#fef3c7]', textColor: 'text-[#f59e0b]' },
    description: 'Move pot 12cm to the right for better light exposure.',
    time: 'Tomorrow',
  },
];

// Calendar data - days with tasks and their types (matching design)
const calendarTasks: Record<number, ('watering' | 'rotation' | 'fertilizing')[]> = {
  1: ['watering', 'watering'], // Two green dots
  8: ['rotation', 'rotation'], // Two blue dots
  11: ['watering'], // One green dot
  12: ['rotation', 'rotation'], // Two blue dots
  15: ['fertilizing'], // One orange dot
  17: ['watering'], // One green dot
  19: ['rotation', 'rotation', 'rotation'], // Three blue dots
  20: ['watering'], // One green dot
  22: ['fertilizing'], // One orange dot
  23: ['rotation'], // One blue dot
  26: ['watering'], // One green dot
  29: ['fertilizing'], // One orange dot
};

function TimelineView() {
  const [timeFilter, setTimeFilter] = useState<'today' | 'this-week' | 'upcoming'>('today');

  return (
    <div className="space-y-4">
      {/* Secondary Navigation Tabs */}
      <div className="flex gap-2 mb-4">
        <button
          onClick={() => setTimeFilter('today')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            timeFilter === 'today'
              ? 'border-2 border-[#6B906B] text-[#6B906B] bg-white'
              : 'text-foreground-secondary hover:text-foreground'
          }`}
        >
          Today
        </button>
        <button
          onClick={() => setTimeFilter('this-week')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            timeFilter === 'this-week'
              ? 'border-2 border-[#6B906B] text-[#6B906B] bg-white'
              : 'text-foreground-secondary hover:text-foreground'
          }`}
        >
          This week
        </button>
        <button
          onClick={() => setTimeFilter('upcoming')}
          className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
            timeFilter === 'upcoming'
              ? 'border-2 border-[#6B906B] text-[#6B906B] bg-white'
              : 'text-foreground-secondary hover:text-foreground'
          }`}
        >
          Upcoming
        </button>
      </div>

      {/* Timeline Entries */}
      <div className="space-y-4">
        {journalEntries.map((entry) => {
          const IconComponent = entry.icon;
          return (
            <div
              key={entry.id}
              className="bg-white rounded-2xl p-4 shadow-sm border border-border-light"
            >
              <div className="flex items-start gap-3">
                {/* Icon with background circle/square */}
                <div className={`flex-shrink-0 ${entry.iconBg} ${entry.iconColor} ${entry.iconShape || 'rounded-full'} p-2 flex items-center justify-center`}>
                  <IconComponent className="w-5 h-5" strokeWidth={2} />
                </div>
                
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1.5 flex-wrap">
                    <h3 className="font-semibold text-foreground text-sm">{entry.title}</h3>
                    <span
                      className={`px-2 py-0.5 rounded-full text-xs font-medium whitespace-nowrap ${entry.tag.bgColor} ${entry.tag.textColor}`}
                    >
                      {entry.tag.label}
                    </span>
                  </div>
                  <p className="text-sm text-foreground-secondary mb-2 leading-relaxed">
                    {entry.description}
                  </p>
                  <p className="text-xs text-foreground-tertiary">{entry.time}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function CalendarView() {
  const [selectedDate, setSelectedDate] = useState(4);
  const [currentMonth, setCurrentMonth] = useState('December 2024');
  const weekDays = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
  
  // December 2024: 1st is a Sunday (day 0)
  const firstDayOfMonth = 0; // Sunday = 0
  const daysInMonth = 31;
  
  // Generate calendar grid with empty cells for days before month starts
  const calendarDays: (number | null)[] = [
    ...Array(firstDayOfMonth).fill(null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="space-y-6">
      {/* Month Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => {}}
          className="text-foreground-secondary hover:text-foreground p-2"
          aria-label="Previous month"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h3 className="font-semibold text-foreground text-base">{currentMonth}</h3>
        <button
          onClick={() => {}}
          className="text-foreground-secondary hover:text-foreground p-2"
          aria-label="Next month"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="bg-white rounded-3xl p-4 border border-border-light shadow-sm">
        {/* Week Days Header */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {weekDays.map((day, idx) => (
            <div
              key={idx}
              className="text-center text-xs font-medium text-foreground-secondary py-2"
            >
              {day}
            </div>
          ))}
        </div>

        {/* Calendar Days */}
        <div className="grid grid-cols-7 gap-2">
          {calendarDays.map((day, idx) => {
            if (day === null) {
              return <div key={`empty-${idx}`} className="aspect-square" />;
            }
            
            const tasks = calendarTasks[day] || [];
            const isSelected = day === selectedDate;
            return (
              <button
                key={day}
                onClick={() => setSelectedDate(day)}
                className={`aspect-square text-sm font-medium transition-all relative ${
                  isSelected
                    ? 'bg-[#6B906B] text-white rounded-full'
                    : 'rounded-lg text-foreground hover:bg-background-secondary'
                }`}
              >
                <div className="flex flex-col items-center justify-center h-full">
                  <span className={isSelected ? 'text-white' : ''}>{day}</span>
                  {tasks.length > 0 && (
                    <div className="flex gap-1 mt-1">
                      {tasks.map((task, idx) => (
                        <div
                          key={idx}
                          className={`w-1.5 h-1.5 rounded-full ${
                            task === 'watering'
                              ? 'bg-green-500'
                              : task === 'rotation'
                              ? 'bg-blue-500'
                              : 'bg-orange-500'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-4 text-xs text-foreground-secondary">
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-green-500"></div>
          <span>Watering</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-blue-500"></div>
          <span>Rotation</span>
        </div>
        <div className="flex items-center gap-1.5">
          <div className="w-2 h-2 rounded-full bg-orange-500"></div>
          <span>Fertilizing</span>
        </div>
      </div>

      {/* Upcoming Tasks */}
      <div>
        <h3 className="font-semibold text-foreground mb-3 text-base">Upcoming tasks</h3>
        <p className="text-sm text-foreground-secondary">No tasks scheduled</p>
      </div>
    </div>
  );
}

export default function JournalScreen() {
  // Version marker: Updated to match Figma design - v2.0
  const [activeView, setActiveView] = useState<'timeline' | 'calendar'>('timeline');

  useEffect(() => {
    console.log('🎯 Journal Screen v2.0 - NEW CODE LOADED! Check your browser console.');
  }, []);

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden relative">
      {/* DEBUG: New Journal design v2.0 loaded - if you see this comment in DevTools, the new code is active */}
      {/* Visible debug: Check browser console - if you see "Journal v2.0 loaded", new code is active */}
      <div className="flex-1 overflow-y-auto px-6 py-8 pb-24">
        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-foreground mb-1">Journal</h1>
          <p className="text-sm text-foreground-secondary">
            {activeView === 'timeline' ? 'Today in your garden' : 'Track your plant care journey'}
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="mb-6">
          <SegmentedControl
            segments={[
              { id: 'timeline', label: 'Timeline' },
              { id: 'calendar', label: 'Calendar' },
            ]}
            activeSegment={activeView}
            onSegmentChange={(id) => setActiveView(id as 'timeline' | 'calendar')}
          />
        </div>

        {/* Content */}
        {activeView === 'timeline' ? <TimelineView /> : <CalendarView />}
      </div>

      {/* Tab Bar */}
      <TabBar currentTab="journal" />
    </div>
  );
}
