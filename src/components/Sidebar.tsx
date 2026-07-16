import React from 'react';

interface SidebarProps {
  merit: number;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onQuickTap: () => void;
}

export default function Sidebar({ merit, activeTab, setActiveTab, onQuickTap }: SidebarProps) {
  // Determine user rank based on total merit points
  const getRank = (points: number) => {
    if (points >= 5000) return "Đại Sư Chánh Niệm";
    if (points >= 3000) return "Tì Kheo Cao Cấp";
    if (points >= 1500) return "Sư Thầy Tập Sự";
    return "Novice Monk (Sa Di)";
  };

  const getRankProgress = (points: number) => {
    // Progress towards next rank of 1500, 3000, 5000
    if (points >= 5000) return 100;
    if (points >= 3000) return Math.min(100, Math.floor(((points - 3000) / 2000) * 100));
    if (points >= 1500) return Math.min(100, Math.floor(((points - 1500) / 1500) * 100));
    return Math.min(100, Math.floor((points / 1500) * 100));
  };

  const menuItems = [
    { id: 'sanctuary', label: 'Sanctuary', icon: 'temple_buddhist' },
    { id: 'feed', label: 'Sangha Feed', icon: 'auto_awesome' },
    { id: 'karma-law', label: 'Karma Law', icon: 'gavel' },
    { id: 'leaderboard', label: 'Lotus Board', icon: 'military_tech' },
    { id: 'repentance', label: 'Repentance', icon: 'self_improvement' },
    { id: 'shop', label: 'Cửa Hàng Công Đức', icon: 'storefront' },
  ];

  return (
    <aside className="hidden md:flex flex-col h-screen w-64 fixed left-0 top-0 pt-24 bg-surface-container-low border-r border-outline-variant/10 p-4 z-40">
      <div className="mb-6 px-4 py-3 bg-white/60 rounded-2xl border border-outline-variant/5">
        <h3 className="font-title-lg text-primary text-base font-semibold leading-tight truncate">
          {getRank(merit)}
        </h3>
        <p className="font-body-sm text-on-surface-variant text-xs mt-1">
          {merit.toLocaleString()} Công Đức
        </p>
        
        {/* Progress bar to next rank */}
        <div className="w-full bg-surface-container-high h-1.5 rounded-full mt-2 overflow-hidden">
          <div 
            className="bg-primary h-full rounded-full transition-all duration-500"
            style={{ width: `${getRankProgress(merit)}%` }}
          />
        </div>
      </div>

      <nav className="space-y-1.5 flex-1 overflow-y-auto pr-1">
        {menuItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all text-left font-sans text-sm font-medium ${
                isActive
                  ? 'bg-primary-container text-on-primary-container saffron-glow'
                  : 'text-on-surface-variant hover:bg-surface-variant/50'
              }`}
            >
              <span 
                className={`material-symbols-outlined text-xl ${isActive ? 'fill-icon text-on-primary-container' : ''}`}
              >
                {item.icon}
              </span>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <button 
        onClick={onQuickTap}
        className="mt-auto mb-6 w-full bg-primary text-white py-3.5 rounded-full font-sans font-bold shadow-lg saffron-glow active:scale-95 hover:bg-primary/95 transition-all cursor-pointer"
      >
        Gõ Mõ Ngay!
      </button>
    </aside>
  );
}
