import React from 'react';

interface HeaderProps {
  merit: number;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenQuickShop: () => void;
}

export default function Header({ merit, activeTab, setActiveTab, onOpenQuickShop }: HeaderProps) {
  return (
    <nav className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-4 md:px-12 py-4 bg-white/80 backdrop-blur-xl border-b border-outline-variant/10 shadow-sm">
      <div 
        className="font-display text-2xl md:text-3xl text-primary font-bold cursor-pointer flex items-center gap-2"
        onClick={() => setActiveTab('sanctuary')}
      >
        <span>Văn Phòng Tịnh Tâm</span>
        <span className="material-symbols-outlined text-primary text-xl animate-pulse fill-icon">spa</span>
      </div>
      
      <div className="flex items-center gap-4">
        {/* Quick Merit Indicator */}
        <div 
          onClick={onOpenQuickShop}
          className="flex items-center gap-2 bg-primary-fixed hover:bg-primary-fixed/80 transition-colors px-3 py-1.5 rounded-full cursor-pointer text-sm font-semibold text-on-primary-fixed shadow-sm"
        >
          <span className="material-symbols-outlined text-primary fill-icon text-lg">universal_currency_alt</span>
          <span>{merit.toLocaleString()} CD</span>
        </div>

        <button 
          onClick={() => setActiveTab('feed')}
          className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors cursor-pointer p-2 rounded-full hover:bg-surface-container"
          title="Thông báo Sangha"
        >
          notifications
        </button>

        <div 
          onClick={() => setActiveTab('leaderboard')}
          className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container cursor-pointer hover:scale-105 transition-transform"
          title="Hồ sơ cá nhân"
        >
          <img 
            className="w-full h-full object-cover" 
            alt="My Avatar"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuCLR1r9q_vGmfCofaNv3AL9aMpfDe0bzLpkmkQ2hP38TN9DO-OLZ5UF5U74xab_lhrwMb0xwuHV0pm0YXfzs8BQj8IzBk9haN8ua3AXszE3DH5uvRnF2_QwLdBturwju_u-QVECUQNscHJ7o0f3n022mIonGDMfUzvBCt_4Aa6WDs5qji3p4Tex4IXOvXwD6XrLEqFlXVzKelXi1WPiQ0sIepxyeovDZDRZqtLQzRIBy66UFrcmu2oBsBO8ZZResn9vLXsGd83CAH8Y"
          />
        </div>
      </div>
    </nav>
  );
}
