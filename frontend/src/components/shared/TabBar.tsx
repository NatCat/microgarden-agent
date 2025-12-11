import { Sprout, BookOpen, FlaskConical } from 'lucide-react';

interface TabBarProps {
  currentTab?: 'home' | 'journal' | 'experiments';
}

export default function TabBar({ currentTab }: TabBarProps) {
  const navigate = (path: string) => {
    window.location.href = path;
  };

  const tabs = [
    { 
      id: 'home' as const, 
      label: 'Home', 
      icon: Sprout, 
      path: '/home' 
    },
    { 
      id: 'journal' as const, 
      label: 'Journal', 
      icon: BookOpen, 
      path: '/journal' 
    },
    { 
      id: 'experiments' as const, 
      label: 'Experiments', 
      icon: FlaskConical, 
      path: '/experiments' 
    },
  ];

  return (
    <nav className="absolute bottom-0 left-0 right-0 bg-white px-4 py-3 z-50 shadow-lg">
      <div className="flex justify-around items-center max-w-[390px] mx-auto">
        {tabs.map((tab) => {
          const isActive = currentTab === tab.id;
          const IconComponent = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => navigate(tab.path)}
              className="flex flex-col items-center gap-1 px-4 py-2 transition-colors"
            >
              <IconComponent 
                className={`w-5 h-5 ${isActive ? 'text-[#6B906B]' : 'text-[#1a1a1a]'}`}
                strokeWidth={isActive ? 2.5 : 2}
              />
              <span className={`text-xs font-medium ${isActive ? 'text-[#6B906B]' : 'text-[#1a1a1a]'}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
