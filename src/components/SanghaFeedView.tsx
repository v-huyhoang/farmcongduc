import React, { useState } from 'react';
import { FeedItem } from '../types';
import { playBellSound, playWoodenFishSound } from '../utils/audio';

interface SanghaFeedViewProps {
  feed: FeedItem[];
  setFeed: React.Dispatch<React.SetStateAction<FeedItem[]>>;
  merit: number;
  setMerit: React.Dispatch<React.SetStateAction<number>>;
}

export default function SanghaFeedView({
  feed,
  setFeed,
  merit,
  setMerit,
}: SanghaFeedViewProps) {
  const [filterType, setFilterType] = useState<'all' | 'merit' | 'karma' | 'repentance'>('all');

  // Interactive: Like merit item (Tùy Hỷ)
  const handleLike = (id: string) => {
    setFeed(prev =>
      prev.map(item => {
        if (item.id === id) {
          const liked = !item.hasLiked;
          playWoodenFishSound();
          return {
            ...item,
            hasLiked: liked,
            likesCount: (item.likesCount || 0) + (liked ? 1 : -1),
          };
        }
        return item;
      })
    );
  };

  // Interactive: Confirm or Reject karma report
  const handleVoteKarma = (id: string, action: 'confirm' | 'reject') => {
    playBellSound();
    setFeed(prev =>
      prev.map(item => {
        if (item.id === id) {
          const isConfirmed = action === 'confirm';
          const isRejected = action === 'reject';
          
          // If confirmed, subtract points or change status
          return {
            ...item,
            isConfirmed,
            isRejected,
          };
        }
        return item;
      })
    );
  };

  // Interactive: Vote xả nghiệp for repentance
  const handleVoteRepentance = (id: string) => {
    playBellSound();
    setFeed(prev =>
      prev.map(item => {
        if (item.id === id) {
          if (item.hasVoted) return item;
          // Reward user for participating in xả nghiệp
          setMerit(m => m + 10);
          return {
            ...item,
            hasVoted: true,
          };
        }
        return item;
      })
    );
  };

  // Generate more funny Zen office posts when "Xem Thêm" is clicked
  const handleLoadMore = () => {
    const funnyQuotes = [
      {
        type: 'merit' as const,
        author: 'Sếp Phong',
        actionText: 'vừa tuyên dương',
        pointsText: '+50 CÔNG ĐỨC',
        pointsValue: 50,
        quoteText: 'Phát hiện bug nghiêm trọng trước khi deploy bản Q3. Toàn team an nhiên thoát nạn OT.',
        likesCount: 24,
      },
      {
        type: 'karma' as const,
        author: 'Thí chủ ẩn danh',
        actionText: 'bị tố giác',
        pointsText: '-5 ĐIỂM NGHIỆP',
        pointsValue: -5,
        quoteText: 'Sắp xếp lịch họp lúc 12h trưa - đúng giờ ngọ nghỉ ngơi của toàn chúng sinh văn phòng.',
        confirmLabel: 'Bạn có xác nhận hành vi sai trái này không?',
      },
      {
        type: 'repentance' as const,
        author: 'Chị D',
        actionText: 'đang "Sám Hối"',
        pointsText: '+15 CÔNG ĐỨC',
        pointsValue: 15,
        quoteText: 'Vô tình quên tắt mic trong họp Zoom làm lọt tiếng gõ búa đinh sửa nhà. Xin tạ lỗi bằng hộp bánh pía dừa sầu riêng tại bàn trà.',
      },
      {
        type: 'merit' as const,
        author: 'Anh E',
        actionText: 'vừa gieo duyên',
        pointsText: '+10 CÔNG ĐỨC',
        pointsValue: 10,
        quoteText: 'Chủ động dọn dẹp khay rác máy in và refill xấp giấy mới cho đại chúng dùng thoải mái.',
        likesCount: 8,
      }
    ];

    const randomPost = funnyQuotes[Math.floor(Math.random() * funnyQuotes.length)];
    const newId = `loaded-${Date.now()}`;
    const newPost: FeedItem = {
      id: newId,
      ...randomPost,
      timestampText: 'Vừa xong',
      hasLiked: false,
      hasVoted: false,
      isConfirmed: false,
      isRejected: false
    };

    setFeed(prev => [...prev, newPost]);
    playWoodenFishSound();
  };

  // Filter feed items
  const filteredFeed = feed.filter(item => {
    if (filterType === 'all') return true;
    return item.type === filterType;
  });

  return (
    <div className="space-y-8 animate-fade-in">
      <header className="mb-6">
        <h1 className="font-display text-4xl text-on-surface font-bold text-primary mb-2">
          Nhật Ký Tu Hành
        </h1>
        <p className="text-on-surface-variant text-sm md:text-base font-medium">
          Hơi thở chánh niệm trong từng bước chân văn phòng. Hãy quan sát dòng chảy của Công Đức và Nghiệp Quả của tập thể Sangha.
        </p>
      </header>

      {/* Filters Section */}
      <section className="flex flex-wrap gap-2 md:gap-3 mb-6">
        <button
          onClick={() => setFilterType('all')}
          className={`flex items-center gap-2 px-5 py-2 rounded-full border text-xs md:text-sm font-bold transition-all cursor-pointer ${
            filterType === 'all'
              ? 'border-primary bg-primary-fixed text-primary'
              : 'border-outline-variant text-on-surface-variant hover:bg-surface-container'
          }`}
        >
          <span className="material-symbols-outlined text-base">filter_list</span>
          <span>Tất Cả</span>
        </button>

        <button
          onClick={() => setFilterType('merit')}
          className={`flex items-center gap-2 px-5 py-2 rounded-full border text-xs md:text-sm font-bold transition-all cursor-pointer ${
            filterType === 'merit'
              ? 'border-primary bg-primary-fixed text-primary'
              : 'border-outline-variant text-on-surface-variant hover:bg-surface-container'
          }`}
        >
          <span className="material-symbols-outlined text-base">spa</span>
          <span>Merit (Công Đức)</span>
        </button>

        <button
          onClick={() => setFilterType('karma')}
          className={`flex items-center gap-2 px-5 py-2 rounded-full border text-xs md:text-sm font-bold transition-all cursor-pointer ${
            filterType === 'karma'
              ? 'border-primary bg-primary-fixed text-primary'
              : 'border-outline-variant text-on-surface-variant hover:bg-surface-container'
          }`}
        >
          <span className="material-symbols-outlined text-base">report_problem</span>
          <span>Karma (Nghiệp)</span>
        </button>

        <button
          onClick={() => setFilterType('repentance')}
          className={`flex items-center gap-2 px-5 py-2 rounded-full border text-xs md:text-sm font-bold transition-all cursor-pointer ${
            filterType === 'repentance'
              ? 'border-primary bg-primary-fixed text-primary'
              : 'border-outline-variant text-on-surface-variant hover:bg-surface-container'
          }`}
        >
          <span className="material-symbols-outlined text-base">self_improvement</span>
          <span>Repentance (Sám Hối)</span>
        </button>
      </section>

      {/* Activity Feed Timeline */}
      <div className="relative timeline-line space-y-6">
        {filteredFeed.map((item) => {
          
          // 1. Merit Feed Item
          if (item.type === 'merit') {
            return (
              <div key={item.id} className="mb-6 pl-14 relative group">
                {/* Timeline Icon Node */}
                <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-primary-container flex items-center justify-center saffron-glow z-10 transition-transform group-hover:scale-110">
                  <span className="material-symbols-outlined text-on-primary-container fill-icon">
                    radio_button_checked
                  </span>
                </div>
                {/* Card */}
                <div className="glass-card p-5 md:p-6 rounded-2xl">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-primary font-sans">{item.author}</span>
                      <span className="text-on-surface-variant text-xs md:text-sm">{item.actionText}</span>
                    </div>
                    <span className="text-xs text-on-surface-variant">{item.timestampText}</span>
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-2 mb-3">
                    <span className="px-3 py-1 bg-primary-fixed text-primary rounded-full text-xs font-bold tracking-wider">
                      {item.pointsText}
                    </span>
                    {item.quoteText && (
                      <span className="italic text-on-surface-variant text-xs md:text-sm">
                        "{item.quoteText}"
                      </span>
                    )}
                  </div>

                  <div className="flex gap-4 border-t border-outline-variant/10 pt-4 mt-2">
                    <button 
                      onClick={() => handleLike(item.id)}
                      className={`flex items-center gap-1.5 transition-colors text-xs md:text-sm font-bold cursor-pointer ${
                        item.hasLiked ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                      }`}
                    >
                      <span className={`material-symbols-outlined text-lg ${item.hasLiked ? 'fill-icon' : ''}`}>
                        thumb_up
                      </span>
                      <span>Tùy Hỷ ({item.likesCount || 0})</span>
                    </button>
                  </div>
                </div>
              </div>
            );
          }

          // 2. Karma / Tố Giác Feed Item
          if (item.type === 'karma') {
            return (
              <div key={item.id} className="mb-6 pl-14 relative group">
                <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-secondary-container flex items-center justify-center z-10 transition-transform group-hover:scale-110">
                  <span className="material-symbols-outlined text-on-secondary-container">
                    report_problem
                  </span>
                </div>
                
                <div className="glass-card p-5 md:p-6 rounded-2xl border-on-secondary-container/10">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-secondary font-sans">{item.author}</span>
                      <span className="text-on-surface-variant text-xs md:text-sm">{item.actionText}</span>
                    </div>
                    <span className="text-xs text-on-surface-variant">{item.timestampText}</span>
                  </div>

                  {item.quoteText && (
                    <p className="font-display text-lg md:text-xl font-bold mb-3 text-on-surface">
                      "{item.quoteText}"
                    </p>
                  )}

                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-error-container text-error rounded-full text-xs font-bold tracking-wider">
                      {item.pointsText}
                    </span>
                  </div>

                  {/* Collaborative poll block */}
                  <div className="bg-surface-container rounded-xl p-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <span className="text-xs md:text-sm text-on-surface-variant font-medium">
                      {item.confirmLabel || "Bạn có xác nhận hành vi này không?"}
                    </span>
                    
                    <div className="flex gap-2">
                      <button 
                        onClick={() => handleVoteKarma(item.id, 'confirm')}
                        disabled={item.isConfirmed || item.isRejected}
                        className={`px-5 py-1.5 rounded-full border text-xs font-bold transition-all cursor-pointer ${
                          item.isConfirmed
                            ? 'bg-secondary text-white border-secondary'
                            : 'border-secondary text-secondary hover:bg-secondary/10'
                        }`}
                      >
                        {item.isConfirmed ? 'Đã xác thực' : 'Confirm'}
                      </button>
                      <button 
                        onClick={() => handleVoteKarma(item.id, 'reject')}
                        disabled={item.isConfirmed || item.isRejected}
                        className={`px-5 py-1.5 rounded-full border text-xs font-bold transition-all cursor-pointer ${
                          item.isRejected
                            ? 'bg-outline text-white border-outline'
                            : 'border-outline text-on-surface-variant hover:bg-surface-variant'
                        }`}
                      >
                        {item.isRejected ? 'Đã phản bác' : 'Reject'}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          }

          // 3. Repentance / Sám hối Feed Item
          if (item.type === 'repentance') {
            return (
              <div key={item.id} className="mb-6 pl-14 relative group">
                <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-tertiary-container flex items-center justify-center z-10 transition-transform group-hover:scale-110">
                  <span className="material-symbols-outlined text-on-tertiary-container">
                    self_improvement
                  </span>
                </div>
                
                <div className="glass-card p-5 md:p-6 rounded-2xl">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-3">
                      <span className="font-bold text-tertiary font-sans">{item.author}</span>
                      <span className="text-on-surface-variant text-xs md:text-sm">{item.actionText}</span>
                    </div>
                    <span className="text-xs text-on-surface-variant">{item.timestampText}</span>
                  </div>

                  {item.quoteText && (
                    <p className="mb-4 text-sm md:text-base text-on-surface">
                      {item.quoteText}
                    </p>
                  )}

                  <div className="flex items-center gap-2 mb-4">
                    <span className="px-3 py-1 bg-tertiary-fixed text-on-tertiary-fixed-variant rounded-full text-xs font-bold tracking-wider">
                      {item.pointsText}
                    </span>
                  </div>

                  {/* Optional rich image layout */}
                  {item.imageSrc && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-3">
                      <div className="h-44 rounded-xl overflow-hidden shadow-sm">
                        <img 
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                          alt={item.imageAlt || "Sám hối proof"}
                          src={item.imageSrc}
                        />
                      </div>
                      
                      <div className="flex flex-col justify-center">
                        <button 
                          onClick={() => handleVoteRepentance(item.id)}
                          className={`flex items-center gap-2 font-bold hover:underline transition-all text-sm cursor-pointer ${
                            item.hasVoted ? 'text-primary fill-icon' : 'text-primary'
                          }`}
                        >
                          <span className="material-symbols-outlined">celebration</span>
                          <span>{item.hasVoted ? 'Đã tùy hỷ xả nghiệp (+10 CD)' : 'Vote tùy hỷ xả nghiệp'}</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            );
          }

          // 4. Global Event Banner
          if (item.type === 'event') {
            return (
              <div key={item.id} className="mb-6 pl-14 relative group">
                <div className="absolute left-0 top-0 w-12 h-12 rounded-full bg-primary flex items-center justify-center z-10 transition-transform group-hover:scale-110">
                  <span className="material-symbols-outlined text-white">
                    notifications_active
                  </span>
                </div>
                
                <div className="glass-card p-5 md:p-6 rounded-2xl border-primary/20 bg-primary-fixed/30">
                  <h4 className="font-display text-xl md:text-2xl text-primary font-bold mb-1">
                    Giờ Vàng Gõ Mõ!
                  </h4>
                  <p className="text-on-surface-variant text-xs md:text-sm mb-4">
                    {item.quoteText}
                  </p>
                  
                  {/* Dynamic Progress Indicator */}
                  <div className="w-full bg-surface-container rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-primary-container h-full rounded-full saffron-glow animate-pulse"
                      style={{ width: `${item.progressPct}%` }}
                    />
                  </div>
                  
                  <div className="mt-2 flex justify-between text-[10px] font-bold uppercase tracking-wider text-primary">
                    <span>{item.minutesLeft} phút còn lại</span>
                    <span>{item.progressText}</span>
                  </div>
                </div>
              </div>
            );
          }

          return null;
        })}
      </div>

      {/* Pagination / Load More */}
      <div className="flex justify-center mt-12">
        <button 
          onClick={handleLoadMore}
          className="flex items-center gap-2 px-8 py-3 rounded-full border border-outline-variant text-on-surface-variant font-bold hover:bg-surface-container transition-all active:scale-95 cursor-pointer text-sm shadow-sm"
        >
          <span>Xem Thêm Hành Trình</span>
          <span className="material-symbols-outlined text-lg">expand_more</span>
        </button>
      </div>
    </div>
  );
}
