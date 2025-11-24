import { useState, useEffect } from 'react';

interface TaskItem {
  id: string;
  label: string;
  completed: boolean;
}

export default function AgentProgress() {
  const [tasks, setTasks] = useState<TaskItem[]>([
    { id: 'analyzing', label: 'Analyzing plants', completed: false },
    { id: 'sunlight', label: 'Checking sunlight needs', completed: false },
    { id: 'density', label: 'Calculating density', completed: false },
    { id: 'layout', label: 'Arranging layout', completed: false },
    { id: 'schedule', label: 'Creating schedule', completed: false },
  ]);

  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);

  const handlePreview = () => {
    const balconyDetails = JSON.parse(localStorage.getItem('balconyDetails') || '{}');
    const plants = JSON.parse(localStorage.getItem('plants') || '[]');
    alert(`Preview:\nPlants: ${plants.join(', ')}\nBalcony: ${balconyDetails.width || 'N/A'}m x ${balconyDetails.depth || 'N/A'}m`);
  };

  useEffect(() => {
    const generatePlan = async () => {
      try {
        const balconyDetails = JSON.parse(localStorage.getItem('balconyDetails') || '{}');
        const plants = JSON.parse(localStorage.getItem('plants') || '[]');

        // Get API URL from environment or use localhost for dev
        const apiUrl = import.meta.env.PUBLIC_API_URL || 'http://localhost:8000';
        
        // Simulate task completion
        const taskDelays = [800, 1500, 2200, 2800, 3500];
        taskDelays.forEach((delay, index) => {
          setTimeout(() => {
            setTasks(prev => prev.map((task, i) => 
              i === index ? { ...task, completed: true } : task
            ));
          }, delay);
        });
        
        const response = await fetch(`${apiUrl}/api/plan`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            balcony_size: {
              length: parseFloat(balconyDetails.depth || balconyDetails.length || 0),
              width: parseFloat(balconyDetails.width || 0),
            },
            orientation: balconyDetails.orientation,
            sunlight: balconyDetails.sunlight || 'partial',
            plants: plants,
          }),
        });

        if (!response.ok) {
          const errorData = await response.json().catch(() => ({ detail: 'Unknown error' }));
          const errorMessage = errorData.detail || errorData.message || `HTTP ${response.status}: Failed to generate plan`;
          throw new Error(errorMessage);
        }

        const data = await response.json();
        setResult(data);
        localStorage.setItem('gardenPlan', JSON.stringify(data));
        
        // Complete all tasks and redirect
        setTimeout(() => {
          setTasks(prev => prev.map(task => ({ ...task, completed: true })));
          setTimeout(() => {
            window.location.href = '/layout-results';
          }, 500);
        }, 1000);
      } catch (err: any) {
        console.error('Error generating plan:', err);
        const errorMessage = err.message || err.toString() || 'An error occurred. Please check the console for details.';
        setError(errorMessage);
      }
    };

    generatePlan();
  }, []);

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center px-4">
        <div className="bg-card rounded-2xl shadow-md p-6 max-w-md w-full text-center">
          <div className="text-5xl mb-4">❌</div>
          <h2 className="text-2xl font-medium text-foreground mb-4">Error</h2>
          <p className="text-muted-foreground mb-6">{error}</p>
          <button
            onClick={() => window.location.href = '/plants-preferences'}
            className="px-6 py-3 bg-primary text-primary-foreground rounded-2xl hover:bg-primary/90 transition-colors"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden px-6 py-8">
      {/* Preview Badge - Top Left */}
      <div className="flex-shrink-0 mb-6">
        <button
          onClick={handlePreview}
          className="bg-secondary text-muted-foreground px-3 py-1 rounded-full text-xs font-medium hover:bg-secondary/80 transition-colors"
        >
          Preview
        </button>
      </div>

      {/* Title - Centered */}
      <div className="flex-shrink-0 mb-8">
        <h1 className="text-center text-[1.75rem] font-medium text-foreground">
          Planning your micro-garden...
        </h1>
      </div>

      {/* Content Area - Centered */}
      <div className="flex-1 flex flex-col items-center justify-center">
        {/* Leaf Loader - Keep as is (spinning emoji) */}
        <div className="mb-12">
          <div className="text-6xl animate-spin">🌱</div>
        </div>

        {/* Task List */}
        <div className="w-full space-y-4 max-w-sm">
          {tasks.map((task) => (
            <div
              key={task.id}
              className="flex items-center gap-3"
            >
              {/* Checkmark Icon in Light Green Circle */}
              <div className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center ${
                task.completed 
                  ? 'bg-primary/20' 
                  : 'bg-secondary'
              }`}>
                {task.completed ? (
                  <svg
                    className="w-4 h-4 text-primary"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                    strokeWidth={3}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                ) : (
                  <div className="w-2 h-2 rounded-full bg-muted" />
                )}
              </div>
              <span
                className={`text-base ${
                  task.completed ? 'text-foreground' : 'text-muted-foreground'
                }`}
              >
                {task.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
