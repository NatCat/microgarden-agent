import Button from '../shared/Button';
import GardenSeedlingIcon from '../icons/GardenSeedlingIcon';

export default function WelcomeScreen() {
  return (
    <div className="flex-1 flex flex-col items-center justify-center px-8 py-12">
      {/* App Icon - Square with rounded corners, muted green background, white sprout icon */}
      <div className="mb-8 w-20 h-20 bg-[#6B906B] rounded-xl flex items-center justify-center">
        <GardenSeedlingIcon className="text-white" size={48} />
      </div>

      {/* Title */}
      <h1 className="mb-3 text-center text-3xl font-bold text-foreground">
        Hi! I'm your Micro-Garden companion.
      </h1>

      {/* Description */}
      <p className="mb-12 text-center text-base text-foreground max-w-[320px]">
        Just snap a photo of your plant or space, and I'll help you understand what's thriving —and what might need a little love.
      </p>

      {/* Feature Buttons - Square with rounded corners, light beige background, dark green icons and text */}
      <div className="flex gap-3 mb-12 w-full max-w-[320px]">
        <div className="flex-1 bg-[#F8F7F2] rounded-xl p-4 text-center aspect-square flex flex-col items-center justify-center min-h-[100px]">
          {/* Camera Icon */}
          <svg
            className="w-7 h-7 text-[#6B906B] mb-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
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
          </svg>
          <p className="text-xs font-medium text-[#6B906B]">Photo Insights</p>
        </div>
        
        <div className="flex-1 bg-[#F8F7F2] rounded-xl p-4 text-center aspect-square flex flex-col items-center justify-center min-h-[100px]">
          {/* Sparkle/Star Icon */}
          <svg
            className="w-7 h-7 text-[#6B906B] mb-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z"
            />
          </svg>
          <p className="text-xs font-medium text-[#6B906B]">Gentle Suggestions</p>
        </div>
        
        <div className="flex-1 bg-[#F8F7F2] rounded-xl p-4 text-center aspect-square flex flex-col items-center justify-center min-h-[100px]">
          {/* Bell Icon */}
          <svg
            className="w-7 h-7 text-[#6B906B] mb-2"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M14.857 17.082a23.848 23.848 0 005.454-1.31A8.967 8.967 0 0118 9.75v-.7V9A6 6 0 006 9v.75a8.967 8.967 0 01-2.312 6.022c1.733.64 3.56 1.085 5.455 1.31m5.714 0a24.255 24.255 0 01-5.714 0m5.714 0a3 3 0 11-5.714 0"
            />
          </svg>
          <p className="text-xs font-medium text-[#6B906B]">Care Reminders</p>
        </div>
      </div>

      {/* CTA Button - Muted green background (#6B906B), white text, rounded corners */}
      <button
        onClick={() => window.location.href = '/onboarding/capture-intro'}
        className="w-full max-w-[320px] h-14 bg-[#6B906B] text-white font-medium rounded-xl shadow-md hover:opacity-90 transition-opacity"
      >
        Start with photos
      </button>

      {/* Secondary Link - Dark green text (#6B906B) */}
      <button
        onClick={() => window.location.href = '/onboarding/capabilities'}
        className="mt-4 text-sm text-[#6B906B] font-medium hover:opacity-80 transition-opacity"
      >
        What can you do?
      </button>
    </div>
  );
}
