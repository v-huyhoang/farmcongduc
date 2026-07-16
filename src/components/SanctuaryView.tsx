import React, { useState, useEffect, useRef } from 'react';
import { FeedItem } from '../types';
import { playWoodenFishSound } from '../utils/audio';

interface SanctuaryViewProps {
  merit: number;
  setMerit: React.Dispatch<React.SetStateAction<number>>;
  feed: FeedItem[];
  setActiveTab: (tab: string) => void;
  triggerParticle: (x: number, y: number) => void;
}

export default function SanctuaryView({
  merit,
  setMerit,
  feed,
  setActiveTab,
  triggerParticle,
}: SanctuaryViewProps) {
  const [isWobbling, setIsWobbling] = useState(false);
  
  // Meditation state
  const [isMeditating, setIsMeditating] = useState(false);
  const [meditationTime, setMeditationTime] = useState(60); // 60 seconds
  const [breathState, setBreathState] = useState<'inhale' | 'exhale' | 'hold'>('inhale');
  const [breathMessage, setBreathMessage] = useState('Hít vào thật sâu...');
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const breathTimerRef = useRef<NodeJS.Timeout | null>(null);

  // Wooden fish click handler
  const handleFishClick = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsWobbling(true);
    playWoodenFishSound();
    
    // Add merit point
    setMerit(prev => prev + 1);
    
    // Trigger floating +1 particle at click coordinates, or center of fish if key pressed
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX || rect.left + rect.width / 2;
    const y = e.clientY || rect.top + rect.height / 2;
    triggerParticle(x, y);

    setTimeout(() => {
      setIsWobbling(false);
    }, 120);
  };

  // Tọa Thiền Meditation logic
  const startMeditation = () => {
    setIsMeditating(true);
    setMeditationTime(60);
    setBreathState('inhale');
    setBreathMessage('Hít vào thật sâu...');
  };

  const stopMeditation = (completed = false) => {
    setIsMeditating(false);
    if (timerRef.current) clearInterval(timerRef.current);
    if (breathTimerRef.current) clearInterval(breathTimerRef.current);
    
    if (completed) {
      setMerit(prev => prev + 50); // reward 50 Công Đức
      alert("Thiền định viên mãn! Bạn được tích lũy thêm +50 Công Đức quả lành.");
    }
  };

  // Handle breathing cycle and clock tick
  useEffect(() => {
    if (isMeditating) {
      // Countdown timer
      timerRef.current = setInterval(() => {
        setMeditationTime(prev => {
          if (prev <= 1) {
            stopMeditation(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);

      // Breath cycles (every 4s breathe in, 4s breathe out)
      let count = 0;
      breathTimerRef.current = setInterval(() => {
        count = (count + 1) % 3;
        if (count === 0) {
          setBreathState('inhale');
          setBreathMessage('Hít vào thật sâu...');
        } else if (count === 1) {
          setBreathState('hold');
          setBreathMessage('Nín thở tịnh tâm...');
        } else {
          setBreathState('exhale');
          setBreathMessage('Thở ra nhẹ nhàng...');
        }
      }, 4000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
      if (breathTimerRef.current) clearInterval(breathTimerRef.current);
    };
  }, [isMeditating]);

  // Mini feed items
  const miniFeed = feed
    .filter(item => item.type === 'merit' || item.type === 'karma')
    .slice(0, 3);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Meditation Modal overlay if meditating */}
      {isMeditating && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#f9f9f9]/95 backdrop-blur-md p-6">
          <div className="text-center space-y-8 max-w-md w-full">
            <span className="material-symbols-outlined text-primary text-6xl animate-bounce fill-icon">spa</span>
            
            <h2 className="font-display text-4xl text-primary font-bold">Tọa Thiền Định Tâm</h2>
            <p className="text-on-surface-variant text-base">Hơi thở chánh niệm giúp xua tan áp lực công việc.</p>
            
            {/* Pulsing circle guide */}
            <div className="flex items-center justify-center h-64 relative">
              <div 
                className={`absolute rounded-full bg-primary/10 border-2 border-primary/30 transition-all duration-[4000ms] flex items-center justify-center ${
                  breathState === 'inhale' 
                    ? 'w-56 h-56' 
                    : breathState === 'exhale' 
                    ? 'w-24 h-24' 
                    : 'w-48 h-48 scale-105'
                }`}
              >
                <div 
                  className={`rounded-full bg-primary-container/20 w-[80%] h-[80%] flex flex-col items-center justify-center font-display text-2xl font-bold text-primary ${
                    breathState === 'inhale' ? 'animate-pulse' : ''
                  }`}
                >
                  {meditationTime}s
                </div>
              </div>
            </div>

            <div className="font-display text-2xl font-semibold text-primary min-h-[36px]">
              {breathMessage}
            </div>

            <button 
              onClick={() => stopMeditation(false)}
              className="px-8 py-3 rounded-full border-2 border-primary text-primary hover:bg-primary-container/10 font-bold transition-colors cursor-pointer text-sm"
            >
              Xả Thiền Sớm
            </button>
          </div>
        </div>
      )}

      {/* Main Sanctuary content */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Clickable wooden fish (Mõ) block */}
        <div className="lg:col-span-7 glass-card p-8 md:p-12 rounded-[2.5rem] flex flex-col items-center justify-center shadow-[0_20px_50px_rgba(255,153,51,0.1)] relative overflow-hidden">
          <div className="text-center mb-6">
            <h1 className="font-display text-4xl md:text-5xl text-primary mb-2 font-bold">Chánh Niệm</h1>
            <p className="text-on-surface-variant text-sm md:text-base font-medium">Mỗi tiếng gõ, một tâm tịnh. Chạm vào Mõ để tích đức.</p>
          </div>

          {/* Wooden Fish Visual Section */}
          <div 
            id="mo-container"
            onClick={handleFishClick}
            className="relative cursor-pointer group my-8 select-none"
          >
            {/* Ambient gold glow behind the fish */}
            <div className="absolute inset-0 bg-primary-container/10 blur-3xl rounded-full scale-150 animate-pulse" />
            
            <div 
              className={`relative z-10 transition-transform duration-100 ${
                isWobbling ? 'scale-90 rotate-2' : 'hover:scale-105 active:scale-95'
              } float-animation`}
            >
              <div className="w-56 h-56 md:w-72 md:h-72 flex items-center justify-center">
                <img 
                  className="w-full h-full object-contain filter drop-shadow-xl" 
                  alt="Wooden Fish Mõ"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxq2_a5puzz0NwgL9y0UOUSqg9gyoUWO-JhDprEgG8OeSDjN_qBFoPCFRYmfb-cS8ZEJgoJmBKMXPIoIrVZu0_cWUtNB6Ej5I1wx6dJK1eYFS0mEDpLrsukMrQpBW9s34yyp0XKPJB91wy3PZNhuZhuBBk0DcmjnrW5TBbVb2Hwiic5uENcwiiCnFExObDBY-0FZxIHxa4oDpHfMUmPhd34dEmAV7kn1OMkKmznHOULXacb1EQKhIwO2yPbHaRUmX2R0lp6jExKC8e"
                />
              </div>
            </div>
          </div>

          <div className="mt-6 text-center">
            <div className="text-primary font-display text-5xl font-bold animate-pulse" id="karma-count">
              {merit.toLocaleString()}
            </div>
            <div className="text-on-surface-variant font-sans text-xs tracking-widest font-bold mt-1">
              CÔNG ĐỨC HIỆN TẠI
            </div>
          </div>
        </div>

        {/* Status panel on the right */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          
          {/* Level progress card */}
          <div className="glass-card p-6 rounded-3xl flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold tracking-wider text-on-surface-variant uppercase">Cấp Bậc Nhân Viên</span>
              <span className="material-symbols-outlined text-primary-container fill-icon">workspace_premium</span>
            </div>
            
            <div>
              <div className="font-sans text-xl font-bold text-on-surface">Sư Thầy Sa Di</div>
              <p className="text-xs text-on-surface-variant mt-1">Con đường tu tập dài rộng, hãy nỗ lực hành trì gõ mõ.</p>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between text-xs font-semibold text-on-surface-variant">
                <span>Tiến trình tới Bồ Tát Văn Phòng</span>
                <span className="text-primary font-bold">84%</span>
              </div>
              <div className="h-3 w-full bg-surface-container-high rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-primary-container to-primary w-[84%] rounded-full relative"
                >
                  <div className="absolute top-0 right-0 w-2 h-full bg-white/30" />
                </div>
              </div>
            </div>
          </div>

          {/* Quick actions box */}
          <div className="glass-card p-6 rounded-3xl flex-grow flex flex-col justify-center">
            <h3 className="font-sans text-sm font-bold text-on-surface mb-4">Hành Động Nhanh</h3>
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={() => setActiveTab('repentance')}
                className="flex flex-col items-center justify-center p-4 rounded-2xl bg-secondary-container/20 hover:bg-secondary-container/30 transition-all group border border-secondary-container/10 cursor-pointer"
              >
                <span className="material-symbols-outlined mb-2 text-on-secondary-container text-2xl group-hover:scale-110 transition-transform">
                  report_problem
                </span>
                <span className="font-sans text-xs font-bold text-on-secondary-container">Tố Giác Nghiệp</span>
              </button>

              <button 
                onClick={startMeditation}
                className="flex flex-col items-center justify-center p-4 rounded-2xl bg-tertiary-container/30 hover:bg-tertiary-container/40 transition-all group border border-tertiary-container/10 cursor-pointer"
              >
                <span className="material-symbols-outlined mb-2 text-on-tertiary-container text-2xl group-hover:scale-110 transition-transform">
                  self_improvement
                </span>
                <span className="font-sans text-xs font-bold text-on-tertiary-container">Tọa Thiền Đắc Đạo</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mini Activity Feed */}
      <div className="glass-card p-6 rounded-[2rem] shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-sans text-base font-bold text-on-surface flex items-center gap-2">
            <span className="material-symbols-outlined text-primary">diversity_3</span>
            <span>Nhật Ký Tu Tập Đồng Nghiệp</span>
          </h3>
          <button 
            onClick={() => setActiveTab('feed')}
            className="text-primary font-sans text-xs font-bold hover:underline cursor-pointer"
          >
            Xem tất cả
          </button>
        </div>

        <div className="space-y-3">
          {miniFeed.map((item) => (
            <div 
              key={item.id} 
              className="flex items-center gap-4 p-3 rounded-xl bg-white/40 border border-outline-variant/10 hover:translate-x-1 transition-transform duration-200"
            >
              <div 
                className={`w-9 h-9 rounded-full flex items-center justify-center ${
                  item.type === 'merit' ? 'bg-primary-fixed' : 'bg-error-container'
                }`}
              >
                <span 
                  className={`material-symbols-outlined text-base ${
                    item.type === 'merit' ? 'text-primary fill-icon' : 'text-error'
                  }`}
                >
                  {item.type === 'merit' ? 'add' : 'report_problem'}
                </span>
              </div>
              
              <div className="flex-grow min-w-0">
                <div className="font-sans text-sm text-on-surface truncate">
                  <span className="font-bold">{item.author}</span> {item.actionText} {item.quoteText && `"${item.quoteText}"`}
                </div>
                <div className="text-xs text-on-surface-variant">{item.timestampText}</div>
              </div>

              <div 
                className={`font-display text-lg font-bold ${
                  item.pointsValue > 0 ? 'text-primary' : 'text-error'
                }`}
              >
                {item.pointsValue > 0 ? `+${item.pointsValue}` : item.pointsValue}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
