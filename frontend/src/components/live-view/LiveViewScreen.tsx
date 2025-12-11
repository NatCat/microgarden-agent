import { useState } from 'react';
import { ChevronLeft, ChevronDown, Send, ArrowRight } from 'lucide-react';
import GardenSeedlingIcon from '../icons/GardenSeedlingIcon';

type BalconyView = 'left' | 'side' | 'right';

export default function LiveViewScreen() {
  // Version marker: Refactored to use view state for balcony navigation - v4.0
  const [showChat, setShowChat] = useState(false);
  const [view, setView] = useState<BalconyView>('side');
  const [chatMessages] = useState([
    "I see your mint and rosemary are thriving! Nice arrangement — the light balance looks good.",
    "Trumpet vine needs a bit more",
  ]);

  // Background images for each balcony view
  const viewImages: Record<BalconyView, string> = {
    left: '/images/balcony-left.jpg',
    side: '/images/balcony-left.jpg', // Using same image for now
    right: '/images/balcony-right.jpg',
  };

  const currentImage = viewImages[view];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden relative">
      {/* DEBUG: Refactored to view-based navigation v4.0 - pager controls balcony views, not overlay states */}
      
      {/* Background - Full-screen balcony photo (unchanged component, same source/URI) */}
      <div className="absolute inset-0">
        <img
          src={currentImage}
          alt={`Balcony ${view} view`}
          className="w-full h-full object-cover"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
            const parent = (e.target as HTMLImageElement).parentElement;
            if (parent && !parent.querySelector('.placeholder')) {
              const placeholder = document.createElement('div');
              placeholder.className = 'placeholder w-full h-full flex items-center justify-center bg-background-secondary';
              placeholder.innerHTML = '<div class="text-6xl opacity-20">📷</div>';
              parent.appendChild(placeholder);
            }
          }}
        />
      </div>

      {/* Back Button - Top left only */}
      <button
        onClick={() => window.location.href = '/home'}
        className="absolute top-4 left-4 z-10 w-10 h-10 rounded-full bg-black text-white flex items-center justify-center shadow-lg hover:opacity-90 transition-opacity"
        aria-label="Back to home"
      >
        <ChevronLeft className="w-5 h-5" strokeWidth={2.5} />
      </button>

      {/* Plant Tags - Always visible for all views */}
      {view === 'side' && (
        <>
          {/* Mint Tag - Top left, light green background */}
          <div className="absolute top-20 left-4 z-10">
            <div className="bg-tag-mint rounded-full px-3 py-2 flex items-center gap-2 shadow-lg">
              <span className="text-xs">🌿</span>
              <div>
                <div className="text-xs font-semibold text-foreground">Mint</div>
                <div className="text-xs text-foreground-secondary">Pot 40 cm</div>
              </div>
            </div>
          </div>

          {/* Rosemary Tag - Top right, light purple background */}
          <div className="absolute top-24 right-4 z-10">
            <div className="bg-tag-rosemary rounded-full px-3 py-2 flex items-center gap-2 shadow-lg">
              <span className="text-xs">🌿</span>
              <div>
                <div className="text-xs font-semibold text-foreground">Rosemary</div>
                <div className="text-xs text-foreground-secondary">Pot 30 cm</div>
              </div>
            </div>
          </div>

          {/* Trumpet Vine Tag - Bottom left, light yellow background */}
          <div className="absolute bottom-32 left-6 z-10">
            <div className="bg-tag-vine rounded-full px-3 py-2 flex items-center gap-2 shadow-lg">
              <span className="text-xs">🌿</span>
              <div>
                <div className="text-xs font-semibold text-foreground">Trumpet Vine</div>
                <div className="text-xs text-foreground-secondary">25 cm long</div>
              </div>
            </div>
          </div>
        </>
      )}

      {view === 'left' && (
        <>
          {/* Left view tags */}
          <div className="absolute top-20 left-4 z-10">
            <div className="bg-tag-mint rounded-full px-3 py-2 flex items-center gap-2 shadow-lg">
              <span className="text-xs">🌿</span>
              <div>
                <div className="text-xs font-semibold text-foreground">Mint</div>
                <div className="text-xs text-foreground-secondary">Pot 40 cm</div>
              </div>
            </div>
          </div>

          <div className="absolute top-24 right-4 z-10">
            <div className="bg-tag-rosemary rounded-full px-3 py-2 flex items-center gap-2 shadow-lg">
              <span className="text-xs">🌿</span>
              <div>
                <div className="text-xs font-semibold text-foreground">Rosemary</div>
                <div className="text-xs text-foreground-secondary">Pot 30 cm</div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-32 left-6 z-10">
            <div className="bg-tag-vine rounded-full px-3 py-2 flex items-center gap-2 shadow-lg">
              <span className="text-xs">🌿</span>
              <div>
                <div className="text-xs font-semibold text-foreground">Trumpet Vine</div>
                <div className="text-xs text-foreground-secondary">25 cm long</div>
              </div>
            </div>
          </div>
        </>
      )}

      {view === 'right' && (
        <>
          {/* Right view tags */}
          <div className="absolute top-20 right-4 z-10">
            <div className="bg-tag-mint rounded-full px-3 py-2 flex items-center gap-2 shadow-lg">
              <span className="text-xs">🌿</span>
              <div>
                <div className="text-xs font-semibold text-foreground">Mint</div>
                <div className="text-xs text-foreground-secondary">Pot 40 cm</div>
              </div>
            </div>
          </div>

          <div className="absolute bottom-32 right-6 z-10">
            <div className="bg-tag-vine rounded-full px-3 py-2 flex items-center gap-2 shadow-lg">
              <span className="text-xs">🌿</span>
              <div>
                <div className="text-xs font-semibold text-foreground">Trumpet Vine</div>
                <div className="text-xs text-foreground-secondary">25 cm long</div>
              </div>
            </div>
          </div>
        </>
      )}

      {/* Insight Card - Only visible for 'side' view (medium-dark grey background, white text, green sprout icon) */}
      {view === 'side' && (
        <div className="absolute top-40 left-1/2 -translate-x-1/2 w-[90%] max-w-[320px] z-10">
          <div className="inline-flex flex-col max-w-full bg-[#333842] text-white rounded-3xl px-5 py-3 shadow-lg">
            <p className="text-sm font-medium leading-snug">
              Your basil receives strong morning light — great for herbs
            </p>
            <span className="mt-1 text-xs text-[#5E815F]">🌱</span>
          </div>
        </div>
      )}

      {/* Pot Silhouette + Arrow - Only visible for 'side' view */}
      {view === 'side' && (
        <div className="absolute top-56 left-1/2 -translate-x-1/2 z-10 flex items-center gap-3">
          {/* Pot silhouette - semi-transparent rectangle with white seedling icon */}
          <div className="w-16 h-20 bg-white/20 border-2 border-white/40 rounded-lg flex items-center justify-center backdrop-blur-sm">
            <GardenSeedlingIcon className="text-white" size={32} strokeWidth={2} />
          </div>
          {/* White arrow pointing right */}
          <ArrowRight className="w-8 h-8 text-white" strokeWidth={2.5} />
        </div>
      )}

      {/* Action Card - Only visible for 'side' view (light rounded card) */}
      {view === 'side' && (
        <div className="absolute bottom-44 left-1/2 -translate-x-1/2 w-[85%] max-w-[280px] z-10">
          <div className="bg-white rounded-3xl p-4 shadow-lg">
            <div className="flex items-start gap-3">
              <span className="text-2xl flex-shrink-0">🪴</span>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold text-foreground">Move pot +12 cm</span>
                  <ArrowRight className="w-4 h-4 text-foreground" strokeWidth={2.5} />
                </div>
                <p className="text-xs text-foreground-secondary leading-relaxed">
                  to the right for better light
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Bottom Navigation - Semi-transparent white bar with straight top edge */}
      <div className="absolute bottom-0 left-0 right-0 bg-white/90 backdrop-blur-md z-20">
        <div className="flex items-center justify-between max-w-[390px] mx-auto px-4 py-3">
          {/* Pagination Dots - 3 dots for balcony views (left, side, right) */}
          <div className="w-full flex items-center justify-center gap-3">
            {(['left', 'side', 'right'] as const).map((dotView) => {
              const isActive = dotView === view;

              return (
                <button
                  key={dotView}
                  type="button"
                  onClick={() => setView(dotView)}
                  className={`
                    w-7 h-7 rounded-full backdrop-blur-md flex items-center justify-center
                    active:scale-95 transition-all border-2
                    ${isActive ? 'bg-white/60 border-[#5E815F]' : 'bg-white/30 border-gray-400'}
                  `}
                >
                  <div
                    className={`
                      w-2 h-2 rounded-full
                      ${isActive ? 'bg-[#5E815F]' : 'bg-gray-400'}
                    `}
                  />
                </button>
              );
            })}
          </div>

          {/* Chat Button - Large white container with smaller light green circle and seedling icon */}
          <button
            onClick={() => setShowChat(true)}
            className="relative w-16 h-16 rounded-full bg-white shadow-xl hover:opacity-90 transition-all hover:scale-105 flex items-center justify-center"
            aria-label="Open Garden Assistant chat"
          >
            {/* Smaller light green circle inside white container */}
            <div className="w-14 h-14 rounded-full bg-[#6B906B] flex items-center justify-center">
              <GardenSeedlingIcon className="text-white" size={28} strokeWidth={2} />
            </div>
          </button>
        </div>
      </div>

      {/* Chat Panel - Garden Assistant */}
      {showChat && (
        <div className="absolute inset-0 bg-black/50 flex items-end z-30">
          <div className="w-full bg-gray-100 rounded-t-3xl p-6 max-h-[70vh] flex flex-col shadow-lg">
            {/* Header with green icon, title, and collapse button */}
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                {/* Circular green icon with white seedling */}
                <div className="w-10 h-10 rounded-full bg-[#6B906B] flex items-center justify-center flex-shrink-0">
                  <GardenSeedlingIcon className="text-white" size={24} strokeWidth={2} />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground">Garden Assistant</h3>
                  <p className="text-xs text-foreground-secondary">Online</p>
                </div>
              </div>
              {/* Collapse button - circular light gray with downward chevron */}
              <button
                onClick={() => setShowChat(false)}
                className="w-8 h-8 rounded-full bg-gray-200 text-foreground hover:bg-gray-300 flex items-center justify-center transition-colors"
                aria-label="Close chat"
              >
                <ChevronDown className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto space-y-3 mb-4">
              {chatMessages.map((msg, idx) => (
                <div key={idx} className="flex items-start gap-2">
                  <span className="text-sm">🌱</span>
                  <p className="text-sm text-foreground bg-gray-200 rounded-2xl px-4 py-2">
                    {msg}
                  </p>
                </div>
              ))}
            </div>

            {/* Input Field and Send Button */}
            <div className="flex items-center gap-2">
              <input
                type="text"
                placeholder="Ask me anything..."
                className="flex-1 h-12 px-4 rounded-lg border border-border bg-white focus:outline-none focus:ring-2 focus:ring-primary-muted"
              />
              <button className="w-12 h-12 rounded-full bg-[#6B906B] text-white flex items-center justify-center hover:opacity-90 transition-opacity">
                <Send className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
