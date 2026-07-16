import React, { useState, useEffect } from 'react';
import { LeaderboardEntry } from '../types';
import { playBellSound, playWoodenFishSound } from '../utils/audio';

interface LotusBoardViewProps {
  leaderboard: LeaderboardEntry[];
  shameboard: LeaderboardEntry[];
}

export default function LotusBoardView({ leaderboard, shameboard }: LotusBoardViewProps) {
  const [activeLeaderboardTab, setActiveLeaderboardTab] = useState<'high' | 'weekly' | 'department'>('high');
  const [isChanting, setIsChanting] = useState(false);
  const [chantLineIdx, setChantLineIdx] = useState(0);
  const [showCertificate, setShowCertificate] = useState(false);

  const chantingTexts = [
    "Án Ma Ni Bát Di Hồng...",
    "Deadline tiêu tan, sếp hiền độ trì...",
    "Đồng nghiệp mến thương, khách hàng hoan hỷ...",
    "Bug lỗi lùi xa, review code bao dung...",
    "Vạn sự hanh thông, công thành danh toại..."
  ];

  // Handle chanting text progression
  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isChanting) {
      if (chantLineIdx < chantingTexts.length) {
        timer = setTimeout(() => {
          setChantLineIdx(prev => prev + 1);
          playWoodenFishSound();
        }, 3000);
      } else {
        // Chanting completed!
        timer = setTimeout(() => {
          setIsChanting(false);
          setShowCertificate(true);
          playBellSound();
        }, 1500);
      }
    }
    return () => clearTimeout(timer);
  }, [isChanting, chantLineIdx]);

  const startChanting = () => {
    playBellSound();
    setIsChanting(true);
    setChantLineIdx(0);
    setShowCertificate(false);
  };

  // Podium items
  const rank1 = leaderboard.find(e => e.rank === 1);
  const rank2 = leaderboard.find(e => e.rank === 2);
  const rank3 = leaderboard.find(e => e.rank === 3);

  return (
    <div className="space-y-8 animate-fade-in">
      {/* 1. Chanting Overlay Meditation */}
      {isChanting && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#1a1c1c]/95 backdrop-blur-xl p-6 text-white text-center">
          <div className="space-y-8 max-w-lg w-full">
            <span className="material-symbols-outlined text-primary-container text-7xl animate-pulse fill-icon">
              temple_buddhist
            </span>
            
            <h2 className="font-display text-4xl text-primary-container font-bold tracking-wide">
              Đang Tụng Kinh Giải Nghiệp...
            </h2>
            <p className="text-gray-400 text-sm">
              Nhắm mắt, thở đều và cảm nhận nguồn năng lượng thuần khiết đang tẩy rửa mọi lỗi lầm công sở.
            </p>

            <div className="h-28 flex items-center justify-center">
              <p className="font-display text-2xl md:text-3xl font-semibold text-primary-fixed-dim animate-fade-in">
                {chantingTexts[chantLineIdx] || "Đang hồi hướng công đức viên mãn..."}
              </p>
            </div>

            {/* Simulated progress beads */}
            <div className="flex justify-center gap-3">
              {chantingTexts.map((_, idx) => (
                <div 
                  key={idx}
                  className={`w-4 h-4 rounded-full border-2 transition-all duration-500 ${
                    idx < chantLineIdx 
                      ? 'bg-primary border-primary scale-110' 
                      : idx === chantLineIdx 
                      ? 'bg-primary-container border-primary-container animate-ping' 
                      : 'border-gray-600 bg-transparent'
                  }`}
                />
              ))}
            </div>

            <button 
              onClick={() => setIsChanting(false)}
              className="px-8 py-3 rounded-full border border-gray-600 text-gray-400 hover:text-white hover:border-white transition-colors cursor-pointer text-xs uppercase tracking-widest font-bold"
            >
              Hủy bỏ tụng niệm
            </button>
          </div>
        </div>
      )}

      {/* 2. Certificate Modal */}
      {showCertificate && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-6">
          <div className="glass-card max-w-md w-full p-8 rounded-[2.5rem] border-primary-container/30 text-center space-y-6 relative overflow-hidden bg-white saffron-glow">
            {/* Elegant patterns */}
            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-primary via-primary-container to-primary" />
            
            <span className="material-symbols-outlined text-primary text-6xl fill-icon">workspace_premium</span>
            
            <h3 className="font-display text-3xl font-extrabold text-primary">Chứng Nhận Vô Nghiệp</h3>
            
            <div className="font-serif border-y border-primary/20 py-4 my-2 text-sm md:text-base text-on-surface-variant leading-relaxed">
              "Chứng nhận thí chủ đã thành tâm tụng kinh hồi hướng, gột rửa mọi hiềm khích đồng nghiệp, tịnh hóa nghiệp lực tiêu cực, khôi phục năng lượng từ bi chánh niệm."
            </div>

            <p className="text-xs text-on-surface-variant font-medium">
              Hiệu lực: Cho đến khi sếp giao thêm task mới hoặc đồng nghiệp lỡ tay xóa database.
            </p>

            <button 
              onClick={() => setShowCertificate(false)}
              className="w-full bg-primary text-white py-3.5 rounded-full font-sans font-bold shadow-lg hover:bg-primary/95 transition-all cursor-pointer text-sm"
            >
              Cảm Tạ & Nhận Phước lành
            </button>
          </div>
        </div>
      )}

      <header>
        <h1 className="font-display text-4xl text-on-surface font-bold text-primary mb-2">
          Bảng Xếp Hạng Công Đức
        </h1>
        <p className="text-on-surface-variant text-sm md:text-base font-medium">
          Tuyên dương các thiền sinh tinh tấn tích lũy được nhiều phước đức quả lành nhất trong Sangha văn phòng.
        </p>
      </header>

      {/* Bento Podium block for top 3 */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end pb-4 pt-8">
        
        {/* Rank 2 (Silver) */}
        {rank2 && (
          <div className="glass-card p-6 rounded-3xl text-center flex flex-col items-center justify-center order-2 md:order-1 h-[280px] relative border-primary-container/10">
            <div className="absolute -top-6">
              <div className="w-14 h-14 rounded-full overflow-hidden border-4 border-gray-300 shadow-md">
                <img className="w-full h-full object-cover" src={rank2.avatar} alt={rank2.name} />
              </div>
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-gray-300 text-on-surface text-[10px] font-bold px-2 py-0.5 rounded-full">
                #2
              </span>
            </div>
            
            <h3 className="font-sans font-bold text-on-surface text-base mt-6">{rank2.name}</h3>
            <p className="text-xs text-on-surface-variant font-medium mt-1">{rank2.title}</p>
            
            <div className="mt-4 bg-gray-200/50 px-4 py-1.5 rounded-full text-sm font-semibold text-on-surface">
              {rank2.points.toLocaleString()} CD
            </div>
          </div>
        )}

        {/* Rank 1 (Gold - Majestic & Centered) */}
        {rank1 && (
          <div className="glass-card p-8 rounded-[2rem] text-center flex flex-col items-center justify-center order-1 md:order-2 h-[340px] relative border-primary-container/30 shadow-[0_20px_40px_rgba(255,153,51,0.15)] bg-white">
            <div className="absolute -top-10">
              <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-primary-container shadow-lg ring-4 ring-primary-container/20">
                <img className="w-full h-full object-cover" src={rank1.avatar} alt={rank1.name} />
              </div>
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-primary-container text-on-primary-container text-xs font-bold px-3 py-0.5 rounded-full shadow-sm">
                #1
              </span>
            </div>
            
            <h3 className="font-display text-xl font-bold text-primary mt-8">{rank1.name}</h3>
            <p className="text-xs text-on-surface-variant font-semibold mt-1 flex items-center gap-1">
              <span className="material-symbols-outlined text-primary text-sm fill-icon">spa</span>
              <span>{rank1.title}</span>
            </p>
            
            {rank1.quote && (
              <p className="italic text-xs text-on-surface-variant mt-3 max-w-[200px]">
                "{rank1.quote}"
              </p>
            )}

            <div className="mt-6 bg-primary-fixed text-primary px-6 py-2 rounded-full text-base font-bold shadow-sm">
              {rank1.points.toLocaleString()} CD
            </div>
          </div>
        )}

        {/* Rank 3 (Bronze) */}
        {rank3 && (
          <div className="glass-card p-6 rounded-3xl text-center flex flex-col items-center justify-center order-3 h-[250px] relative border-primary-container/10">
            <div className="absolute -top-6">
              <div className="w-14 h-14 rounded-full overflow-hidden border-4 border-[#cd7f32] shadow-md">
                <img className="w-full h-full object-cover" src={rank3.avatar} alt={rank3.name} />
              </div>
              <span className="absolute -bottom-1 left-1/2 -translate-x-1/2 bg-[#cd7f32] text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                #3
              </span>
            </div>
            
            <h3 className="font-sans font-bold text-on-surface text-base mt-6">{rank3.name}</h3>
            <p className="text-xs text-on-surface-variant font-medium mt-1">{rank3.title}</p>
            
            <div className="mt-4 bg-[#cd7f32]/10 px-4 py-1.5 rounded-full text-sm font-semibold text-[#cd7f32]">
              {rank3.points.toLocaleString()} CD
            </div>
          </div>
        )}
      </section>

      {/* Leaderboard Table Grid */}
      <div className="glass-card rounded-[2rem] overflow-hidden p-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-outline-variant/10 pb-4 mb-4">
          <h3 className="font-sans text-base font-bold text-on-surface">Toàn chúng sinh văn phòng</h3>
          <div className="flex gap-1 bg-surface-container rounded-lg p-1">
            <button 
              onClick={() => setActiveLeaderboardTab('high')}
              className={`px-3 py-1 rounded-md text-xs font-bold cursor-pointer transition-all ${
                activeLeaderboardTab === 'high' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant'
              }`}
            >
              Đại Thừa (High)
            </button>
            <button 
              onClick={() => setActiveLeaderboardTab('weekly')}
              className={`px-3 py-1 rounded-md text-xs font-bold cursor-pointer transition-all ${
                activeLeaderboardTab === 'weekly' ? 'bg-white text-primary shadow-sm' : 'text-on-surface-variant'
              }`}
            >
              Tuần này
            </button>
          </div>
        </div>

        <div className="divide-y divide-outline-variant/10">
          {leaderboard.slice(3).map((entry) => (
            <div key={entry.rank} className="flex items-center gap-4 py-3.5 hover:bg-surface-container/20 px-2 rounded-xl transition-colors">
              <span className="w-6 text-center text-sm font-bold text-on-surface-variant">
                #{entry.rank}
              </span>
              
              <div className="w-10 h-10 rounded-full overflow-hidden border border-outline-variant/20">
                <img className="w-full h-full object-cover" src={entry.avatar} alt={entry.name} />
              </div>
              
              <div className="flex-grow">
                <h4 className="font-sans text-sm font-bold text-on-surface">{entry.name}</h4>
                <p className="text-xs text-on-surface-variant mt-0.5">{entry.title}</p>
              </div>

              <div className="font-display font-bold text-primary text-base">
                {entry.points.toLocaleString()} CD
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Low Karma Warning Box (Súc Sinh Đạo) */}
      <div className="glass-card p-6 rounded-[2rem] border-error-container/20 bg-error-container/10 shadow-sm relative overflow-hidden">
        {/* Subtle decorative smoke or red halo */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-error/5 blur-3xl rounded-full" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2">
            <h3 className="font-sans text-lg font-bold text-error flex items-center gap-2">
              <span className="material-symbols-outlined animate-bounce">warning</span>
              <span>Cảnh Báo Nghiệp Lực (Low Karma)</span>
            </h3>
            <p className="text-xs md:text-sm text-on-surface-variant leading-relaxed max-w-2xl font-medium">
              Các thí chủ dưới đây bị tố giác quá nhiều hoặc thiếu tinh tấn gõ mõ, có nguy cơ rơi vào "Súc Sinh Đạo" chịu kiếp OT vô tận, không thể nhận trà sữa miễn phí.
            </p>
          </div>

          <button 
            onClick={startChanting}
            className="flex-shrink-0 bg-error hover:bg-error/90 text-white px-6 py-3 rounded-full font-sans font-bold shadow-md transition-colors active:scale-95 cursor-pointer text-sm"
          >
            Tụng Kinh Giải Nghiệp Ngay
          </button>
        </div>

        {/* Shame table list */}
        <div className="mt-6 border-t border-error/10 pt-4 divide-y divide-error/5">
          {shameboard.map((entry) => (
            <div key={entry.rank} className="flex items-center gap-4 py-3 px-2 rounded-xl">
              <span className="w-6 text-center text-sm font-extrabold text-error">
                #{entry.rank}
              </span>
              
              <div className="w-10 h-10 rounded-full overflow-hidden border border-error/20 grayscale">
                <img className="w-full h-full object-cover" src={entry.avatar} alt={entry.name} />
              </div>
              
              <div className="flex-grow">
                <h4 className="font-sans text-sm font-bold text-on-surface">{entry.name}</h4>
                <p className="text-xs text-error font-extrabold tracking-widest mt-0.5">{entry.title}</p>
              </div>

              <div className="font-display font-bold text-error text-base">
                {entry.points.toLocaleString()} CD
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
