import { useState, useEffect } from 'react';
import Button from './Button';
import Card from './Card';

interface Task {
  day: string;
  time: string;
  description: string;
  type: 'watering' | 'pruning' | 'repotting' | 'fertilizing';
}

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function CareCalendar() {
  const [plan, setPlan] = useState<any>(null);
  const [selectedDay, setSelectedDay] = useState<string | null>(null);
  const [selectedFilter, setSelectedFilter] = useState<string | null>(null);
  const [weeklyTasks, setWeeklyTasks] = useState<Task[]>([]);

  useEffect(() => {
    const savedPlan = localStorage.getItem('gardenPlan');
    if (savedPlan) {
      const planData = JSON.parse(savedPlan);
      setPlan(planData);
      
      // Convert weekly care calendar to task format
      const tasks: Task[] = [];
      const plants = planData.plants || [];
      
      // Generate sample weekly tasks from care calendar
      if (planData.care_calendar && planData.care_calendar.length > 0) {
        const week1 = planData.care_calendar[0];
        const plantNames = plants.map((p: any) => p.name || '').filter(Boolean);
        
        // Add watering tasks
        tasks.push({
          day: 'Mon',
          time: 'Morning',
          description: `Water ${plantNames.slice(0, 2).join(' and ')}`,
          type: 'watering',
        });
        
        tasks.push({
          day: 'Wed',
          time: 'Evening',
          description: 'Water all plants',
          type: 'watering',
        });
        
        tasks.push({
          day: 'Fri',
          time: 'Morning',
          description: `Water ${plantNames[2] || 'plants'} lightly`,
          type: 'watering',
        });
        
        // Add pruning task
        if (plantNames.includes('Basil')) {
          tasks.push({
            day: 'Sat',
            time: 'Anytime',
            description: 'Prune basil leaves',
            type: 'pruning',
          });
        }
      }
      
      setWeeklyTasks(tasks);
    } else {
      window.location.href = '/';
    }
  }, []);

  if (!plan) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  const filteredTasks = weeklyTasks.filter(task => {
    if (selectedDay && task.day !== selectedDay) return false;
    if (selectedFilter && task.type !== selectedFilter) return false;
    return true;
  });

  const tasksByDay = days.map(day => 
    weeklyTasks.some(t => t.day === day)
  );

  const getTaskIcon = (type: string) => {
    switch (type) {
      case 'watering':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
          </svg>
        );
      case 'pruning':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.121 14.121L19 19m-7-7l7-7m-7 7l-2.879 2.879M12 12L9.121 9.121m0 5.758a3 3 0 10-4.243 4.243 3 3 0 004.243-4.243zm0-5.758a3 3 0 10-4.243-4.243 3 3 0 004.243 4.243z" />
          </svg>
        );
      case 'repotting':
        return (
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
        );
      default:
        return null;
    }
  };

  const getTaskColor = (type: string) => {
    switch (type) {
      case 'watering':
        return 'bg-blue-100 text-blue-600';
      case 'pruning':
        return 'bg-green-100 text-green-600';
      case 'repotting':
        return 'bg-orange-100 text-orange-600';
      default:
        return 'bg-gray-100 text-gray-600';
    }
  };

  const handleExportPDF = () => {
    alert('PDF export functionality would be implemented here');
  };

  const handleExportJSON = () => {
    const dataStr = JSON.stringify(plan, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'garden-plan.json';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-background px-4 py-8 max-w-md mx-auto pb-32">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Weekly Care Schedule
        </h1>
        <button
          onClick={() => window.location.href = '/about-ai'}
          className="text-gray-400 hover:text-gray-600 transition-colors"
          aria-label="About App"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
        </button>
      </div>

      {/* Day Selector */}
      <div className="flex gap-2 mb-6">
        {days.map(day => {
          const hasTasks = tasksByDay[days.indexOf(day)];
          return (
            <button
              key={day}
              onClick={() => setSelectedDay(selectedDay === day ? null : day)}
              className={`flex-1 py-2 rounded-lg text-sm font-medium transition-colors ${
                hasTasks
                  ? selectedDay === day
                    ? 'bg-primary-700 text-white'
                    : 'bg-primary-600 text-white'
                  : 'bg-gray-100 text-gray-600'
              }`}
            >
              <div className="flex flex-col items-center">
                <span>{day}</span>
                {hasTasks && <div className="w-1.5 h-1.5 rounded-full bg-white mt-1" />}
              </div>
            </button>
          );
        })}
      </div>

      {/* Activity Filters */}
      <div className="flex gap-2 mb-6">
        <button
          onClick={() => setSelectedFilter(selectedFilter === 'watering' ? null : 'watering')}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            selectedFilter === 'watering'
              ? 'bg-blue-600 text-white'
              : 'bg-blue-100 text-blue-600'
          }`}
        >
          Watering
        </button>
        <button
          onClick={() => setSelectedFilter(selectedFilter === 'pruning' ? null : 'pruning')}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            selectedFilter === 'pruning'
              ? 'bg-green-600 text-white'
              : 'bg-green-100 text-green-600'
          }`}
        >
          Pruning
        </button>
        <button
          onClick={() => setSelectedFilter(selectedFilter === 'repotting' ? null : 'repotting')}
          className={`px-4 py-2 rounded-lg text-sm font-medium ${
            selectedFilter === 'repotting'
              ? 'bg-orange-600 text-white'
              : 'bg-orange-100 text-orange-600'
          }`}
        >
          Repotting
        </button>
      </div>

      {/* Task List */}
      <div className="space-y-3 mb-6">
        {filteredTasks.map((task, index) => (
          <div key={index} className="bg-white rounded-2xl border border-gray-200 p-4 shadow-sm">
            <div className="flex items-start gap-3">
              <div className={`${getTaskColor(task.type)} w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0`}>
                {getTaskIcon(task.type)}
              </div>
              <div className="flex-1">
                <div className="text-sm font-medium text-gray-800 mb-1">
                  {task.day} · {task.time}
                </div>
                <div className="text-sm text-gray-600">
                  {task.description}
                </div>
              </div>
            </div>
          </div>
        ))}
        {filteredTasks.length === 0 && (
          <Card className="p-4 text-center text-gray-500">
            No tasks found for selected filters
          </Card>
        )}
      </div>

      {/* Export Buttons */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div className="max-w-md mx-auto">
          <div className="flex gap-3 mb-3">
            <button
              onClick={handleExportPDF}
              className="flex-1 bg-primary-100 text-primary-700 px-4 py-3 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-primary-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              PDF
            </button>
            <button
              onClick={handleExportJSON}
              className="flex-1 bg-primary-100 text-primary-700 px-4 py-3 rounded-lg font-medium flex items-center justify-center gap-2 hover:bg-primary-200"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              JSON
            </button>
          </div>
          <button
            onClick={() => window.location.href = '/layout-results'}
            className="w-full bg-gray-100 text-gray-700 px-4 py-3 rounded-lg font-medium hover:bg-gray-200"
          >
            Back to Layout
          </button>
        </div>
      </div>
    </div>
  );
}
