import Button from '../shared/Button';
import Card from '../shared/Card';

export default function CapabilitiesScreen() {
  return (
    <div className="flex-1 flex flex-col px-6 py-8">
      {/* Header */}
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-bold text-foreground mb-2">
          What I can do
        </h1>
        <p className="text-base text-foreground-secondary">
          Here's how I help you care for your garden.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="flex-1 space-y-4 mb-8">
        {/* Photo Insights */}
        <Card className="flex items-start gap-4">
          <div className="flex-shrink-0">
            {/* Camera icon with leaf - Green outline style */}
            <svg
              className="w-10 h-10 text-[#6B906B]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
            >
              {/* Camera body */}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.827 6.175A2.31 2.31 0 015.186 7.23c-.38.054-.757.112-1.134.175C2.999 7.58 2.25 8.507 2.25 9.574V18a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9.574c0-1.067-.75-1.994-1.802-2.169a47.865 47.865 0 00-1.134-.175 2.31 2.31 0 01-1.64-1.055l-.822-1.316a2.192 2.192 0 00-1.736-1.039 48.774 48.774 0 00-5.232 0 2.192 2.192 0 00-1.736 1.039l-.821 1.316z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16.5 12.75a4.5 4.5 0 11-9 0 4.5 4.5 0 019 0zM18.75 10.5h.008v.008h-.008V10.5z"
              />
              {/* Small leaf inside camera lens */}
              <path
                d="M16.5 12.75c0 .2-.1.4-.2.5-.1.1-.3.2-.5.2-.2 0-.4-.1-.5-.2-.1-.1-.2-.3-.2-.5 0-.2.1-.4.2-.5.1-.1.3-.2.5-.2.2 0 .4.1.5.2.1.1.2.3.2.5z"
                fill="currentColor"
              />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-1">
              Photo Insights
            </h3>
            <p className="text-sm text-foreground-secondary">
              I understand sunlight, space, plant health and hazards from your photos.
            </p>
          </div>
        </Card>

        {/* Care Calendar */}
        <Card className="flex items-start gap-4">
          <div className="flex-shrink-0">
            {/* Calendar icon with leaf - Green outline style */}
            <svg
              className="w-10 h-10 text-[#6B906B]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
            >
              {/* Calendar */}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121.75 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021.75 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121.75 11.25v7.5"
              />
              {/* Small leaf on calendar day */}
              <circle cx="12" cy="14" r="1.5" fill="currentColor" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-1">
              Care Calendar
            </h3>
            <p className="text-sm text-foreground-secondary">
              I plan watering, pruning, feeding and seasonal routines.
            </p>
          </div>
        </Card>

        {/* Garden Journal */}
        <Card className="flex items-start gap-4">
          <div className="flex-shrink-0">
            {/* Journal/book icon with leaf - Green outline style */}
            <svg
              className="w-10 h-10 text-[#6B906B]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
            >
              {/* Open book */}
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25"
              />
              {/* Small leaf on right page */}
              <circle cx="15" cy="12" r="1.5" fill="currentColor" />
            </svg>
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold text-foreground mb-1">
              Garden Journal
            </h3>
            <p className="text-sm text-foreground-secondary">
              I automatically keep notes on changes, growth and small victories.
            </p>
          </div>
        </Card>
      </div>

      {/* CTA Button - Dark green rounded rectangular button, white text */}
      <button
        onClick={() => window.location.href = '/onboarding/capture-intro'}
        className="w-full h-14 bg-[#6B906B] text-white font-medium rounded-xl shadow-md hover:opacity-90 transition-opacity"
      >
        Sounds good!
      </button>
    </div>
  );
}
