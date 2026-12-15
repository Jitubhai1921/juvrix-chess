import { useState } from 'react';
import { Crown, Bot, Sparkles, Settings, Swords } from 'lucide-react';

type Tab = 'play' | 'bots' | 'review' | 'settings';

export default function App() {
  const [activeTab, setActiveTab] = useState<Tab>('play');

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#080A0F] text-[#F5F0E6]">
      {/* Top Header (Mobile) / Sidebar (Tablet Landscape) */}
      <header className="flex md:flex-col items-center justify-between px-4 py-3 md:w-24 md:py-6 bg-[#121622]/90 border-b md:border-b-0 md:border-r border-white/10">
        <div className="flex items-center gap-2 md:flex-col">
          <div className="p-2 rounded-xl bg-gradient-to-br from-[#F5C469]/20 to-[#38BDF8]/10 border border-[#F5C469]/40 shadow-[0_0_15px_rgba(245,196,105,0.2)]">
            <Crown className="w-6 h-6 text-[#F5C469]" />
          </div>
          <span className="font-semibold tracking-widest text-sm md:text-[10px] text-[#F5C469] uppercase">
            Juvrix
          </span>
        </div>

        <nav className="hidden md:flex flex-col gap-4 mt-8">
          <NavButton icon={<Swords />} label="Play" active={activeTab === 'play'} onClick={() => setActiveTab('play')} />
          <NavButton icon={<Bot />} label="Bots" active={activeTab === 'bots'} onClick={() => setActiveTab('bots')} />
          <NavButton icon={<Sparkles />} label="Review" active={activeTab === 'review'} onClick={() => setActiveTab('review')} />
          <NavButton icon={<Settings />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
        </nav>

        <div className="text-[11px] px-2.5 py-1 rounded-full bg-[#38BDF8]/10 border border-[#38BDF8]/30 text-[#38BDF8]">
          v0.1
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-6 pb-24 md:pb-6">
        <div className="w-full max-w-md rounded-2xl bg-[#121622] border border-white/10 p-6 text-center shadow-[0_0_40px_rgba(56,189,248,0.08)]">
          <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#F5C469]/20 to-[#38BDF8]/20 border border-[#F5C469]/40 flex items-center justify-center">
            <Crown className="w-8 h-8 text-[#F5C469]" />
          </div>
          <h1 className="text-2xl font-bold tracking-wide text-[#F5F0E6]">
            JUVRIX CHESS
          </h1>
          <p className="text-sm text-[#F5F0E6]/60 mt-2">
            Phase 1 Foundation Live. Tab: <span className="text-[#38BDF8] uppercase font-medium">{activeTab}</span>
          </p>
          <div className="mt-6 h-1 w-full rounded-full bg-gradient-to-r from-[#38BDF8] via-[#F5C469] to-[#38BDF8] opacity-70" />
          <p className="text-xs text-[#F5F0E6]/50 mt-4">
            Next up: Phase 2 — Interactive Chessboard & Full Rules Engine.
          </p>
        </div>
      </main>

      {/* Bottom Nav (Mobile Portrait) */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 flex justify-around items-center py-2.5 bg-[#121622]/95 backdrop-blur border-t border-white/10">
        <NavButton icon={<Swords />} label="Play" active={activeTab === 'play'} onClick={() => setActiveTab('play')} />
        <NavButton icon={<Bot />} label="Bots" active={activeTab === 'bots'} onClick={() => setActiveTab('bots')} />
        <NavButton icon={<Sparkles />} label="Review" active={activeTab === 'review'} onClick={() => setActiveTab('review')} />
        <NavButton icon={<Settings />} label="Settings" active={activeTab === 'settings'} onClick={() => setActiveTab('settings')} />
      </nav>
    </div>
  );
}

function NavButton({
  icon,
  label,
  active,
  onClick,
}: {
  icon: React.ReactNode;
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl transition-all ${
        active
          ? 'text-[#F5C469] bg-[#F5C469]/10'
          : 'text-[#F5F0E6]/50 hover:text-[#F5F0E6]'
      }`}
    >
      <span className="w-5 h-5 [&>svg]:w-5 [&>svg]:h-5">{icon}</span>
      <span className="text-[11px] font-medium">{label}</span>
    </button>
  );
}
