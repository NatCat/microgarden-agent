interface Segment {
  id: string;
  label: string;
}

interface SegmentedControlProps {
  segments: Segment[];
  activeSegment: string;
  onSegmentChange: (segmentId: string) => void;
}

export default function SegmentedControl({ segments, activeSegment, onSegmentChange }: SegmentedControlProps) {
  return (
    <div className="flex gap-2 bg-background-secondary rounded-lg p-1">
      {segments.map((segment) => {
        const isActive = activeSegment === segment.id;
        return (
          <button
            key={segment.id}
            onClick={() => onSegmentChange(segment.id)}
            className={`flex-1 px-4 py-2 rounded-lg font-medium text-sm transition-all ${
              isActive
                ? 'bg-[#6B906B] text-white'
                : 'bg-white text-foreground-secondary hover:text-foreground'
            }`}
          >
            {segment.label}
          </button>
        );
      })}
    </div>
  );
}

