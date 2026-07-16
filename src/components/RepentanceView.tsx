import React, { useState } from 'react';
import { FeedItem } from '../types';
import { playBellSound, playWoodenFishSound } from '../utils/audio';

interface RepentanceViewProps {
  merit: number;
  setMerit: React.Dispatch<React.SetStateAction<number>>;
  setFeed: React.Dispatch<React.SetStateAction<FeedItem[]>>;
  setActiveTab: (tab: string) => void;
}

export default function RepentanceView({
  merit,
  setMerit,
  setFeed,
  setActiveTab,
}: RepentanceViewProps) {
  // Form states
  const [reportType, setReportType] = useState('confess'); // 'confess' | 'report'
  const [category, setCategory] = useState('seen-slack');
  const [targetName, setTargetName] = useState('');
  const [description, setDescription] = useState('');

  // Sám Hối actions proofs
  const [showProofModal, setShowProofModal] = useState(false);
  const [proofTitle, setProofTitle] = useState('Bao Cafe Sáng Cả Team');
  const [proofDesc, setProofDesc] = useState('Mua cafe mời mọi người để hóa giải xích mích dạo gần đây.');
  const [selectedProofImg, setSelectedProofImg] = useState('milk-tea');

  const categories = [
    { value: 'seen-slack', label: 'Seen Slack không reply (Vô Tình Đạo)' },
    { value: 'late-review', label: 'Chậm review code (Chướng ngại kĩ thuật)' },
    { value: 'lunch-deadline', label: 'Hối thúc deadline lúc đang ăn trưa (Sân Si Nghiệp)' },
    { value: 'pantry-gate', label: 'Lấy sữa chua không xin phép (Trộm Cắp Quả)' },
    { value: 'meeting-over', label: 'Kéo dài họp quá giờ ngọ (Giam Cầm Đại Chúng)' },
    { value: 'vague-feedback', label: 'Feedback mơ hồ "làm cho lung linh" (Khẩu Nghiệp)' },
  ];

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      alert("Xin vui lòng nhập lời tự thú hoặc tố giác!");
      return;
    }

    if (reportType === 'confess') {
      if (merit < 100) {
        alert("Bạn không đủ Công Đức để tự thú xả nghiệp (cần tối thiểu 100 CD)!");
        return;
      }
      // Deduct 100 CD
      setMerit(prev => prev - 100);
      playBellSound();

      // Post confession to Feed
      const newFeedItem: FeedItem = {
        id: `confess-${Date.now()}`,
        type: 'repentance',
        author: 'Thí chủ ẩn danh (Bạn)',
        actionText: 'vừa tự thú sám hối',
        timestampText: 'Vừa xong',
        pointsText: '+15 CÔNG ĐỨC KHI VOTE',
        pointsValue: 15,
        quoteText: description,
        imageSrc: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBKpOcYIujCiLiVFeVdcfgvfpoqpB4z_wnayWjDm5Ie_jrpXft3cmSMZPXcjI05f5lKJmWILVAG-2OiG1tyN2KK81sVsRIBQ2V1YWFcNcs-NBaJne5-7eNg88HFtHtBhsXQ5Hsu1qvbX-GBymZvzmJkrYyNMsnZQZjiVYtuDuEiFhswyjO_hlYisdQNOxQEuv7ddqhNysRbNjbinaoNXOkETehZT7U4l2-Tg0qwvV6ZrI7VXwxiFBFN5-qBqLX1SU4PGD1O-jqY6Rv9',
        imageAlt: 'Sám hối quả lành',
        hasVoted: false
      };

      setFeed(prev => [newFeedItem, ...prev]);
      alert("Tự thú thành công! Đã trừ 100 Công Đức hành nghiệp. Lời tự thú của bạn đã được chuyển tới Sangha Feed.");
    } else {
      // Report colleague (Free)
      playWoodenFishSound();
      const newFeedItem: FeedItem = {
        id: `report-${Date.now()}`,
        type: 'karma',
        author: targetName.trim() ? targetName : 'Ẩn Danh',
        actionText: 'bị đồng nghiệp tố giác nghiệp lực',
        timestampText: 'Vừa xong',
        pointsText: '-5 ĐIỂM NGHIỆP',
        pointsValue: -5,
        quoteText: description,
        confirmLabel: 'Bạn có xác thực hành vi gây nghiệp này không?',
        isConfirmed: false,
        isRejected: false
      };

      setFeed(prev => [newFeedItem, ...prev]);
      alert("Gửi báo cáo tố giác nghiệp thành công! Toàn Sangha sẽ cùng xác thực hành vi này trên Feed.");
    }

    setDescription('');
    setTargetName('');
    setActiveTab('feed');
  };

  // Quick Sám Hối Actions
  const triggerQuickDeed = (title: string, reward: number, imageKey: string) => {
    playBellSound();
    setMerit(prev => prev + reward);

    const images: Record<string, string> = {
      'milk-tea': 'https://lh3.googleusercontent.com/aida-public/AB6AXuA19dhT58b2glhZSmJ9GHZAwwAryTX3QVmBJf-mw8WBIlltva2i3tFy32eYcUghR1orfU09zFkFCI2rAYFgC5U4N9K_kSzdnDQGRWJ-OJZhk-A2f-fqI41AX1K-NfAJyjomdDhr1vgEo_rbRAsg-78Mg9N8fZ34tC-33ZwCPjxPe7ibWYcAkiZyXqoMdjdH9Tn3OGQN6bIc9RsqL1WfxnsEqt5-hEeN6beoH1745WsLvPJ0i4feIDZbBppGo2OwKSkXoewh59LfMYzG',
      'pr-review': 'https://lh3.googleusercontent.com/aida-public/AB6AXuBlvA3nwDktuAa7l7gnPvUzYyCW0RCJkglum6yRDfztmllHuTw7-_yZWNYcT-Af7AZ4w6rUncW7RN2SN5uBo4zT99ZvgqJtGAeXZMwhy1ItdW0_oo5gdcrwdzJlvn0si524JQ9RCodqb6RSsPkrpdsrAiWTkVF8vec5pSBJLKJvIGIsQWmJRQe9lmqQ9CazTTb7UnFHS2tnzCZv92qJ4aQya7_TmIH5VtgW4InoE6ALUighKMRDEPvIC6lbpCmaoUmQEAXGDG-_spz-',
    };

    const newFeedItem: FeedItem = {
      id: `deed-${Date.now()}`,
      type: 'repentance',
      author: 'Thí chủ ẩn danh (Bạn)',
      actionText: 'vừa thực hiện hành động xả nghiệp lành',
      timestampText: 'Vừa xong',
      pointsText: `+${reward} CÔNG ĐỨC`,
      pointsValue: reward,
      quoteText: title,
      imageSrc: images[imageKey],
      imageAlt: title,
      hasVoted: false
    };

    setFeed(prev => [newFeedItem, ...prev]);
    alert(`Xả nghiệp thành công! Nhận được +${reward} Công Đức lành.`);
  };

  // Submit proof modal submission
  const handleProofSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowProofModal(false);
    triggerQuickDeed(proofTitle, 500, selectedProofImg);
  };

  return (
    <div className="space-y-8 animate-fade-in">
      {/* Proof Submission Modal */}
      {showProofModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-6">
          <form 
            onSubmit={handleProofSubmit}
            className="glass-card max-w-md w-full p-8 rounded-[2rem] space-y-6 relative bg-white shadow-xl border-primary-container/20"
          >
            <div className="flex justify-between items-center border-b border-outline-variant/10 pb-3">
              <h3 className="font-display text-xl font-bold text-primary">Nộp Minh Chứng Xả Nghiệp</h3>
              <button 
                type="button"
                onClick={() => setShowProofModal(false)}
                className="material-symbols-outlined text-on-surface-variant hover:text-error transition-colors cursor-pointer"
              >
                close
              </button>
            </div>

            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface">Tên Công Đức / Việc Lành</label>
                <input 
                  type="text" 
                  value={proofTitle}
                  onChange={(e) => setProofTitle(e.target.value)}
                  className="w-full p-3 rounded-xl border border-outline-variant text-sm focus:border-primary focus:outline-none"
                  placeholder="Ví dụ: Rửa sạch ấm pha trà của lầu 5"
                />
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface">Mô Tả Chi Tiết</label>
                <textarea 
                  value={proofDesc}
                  onChange={(e) => setProofDesc(e.target.value)}
                  className="w-full p-3 h-20 rounded-xl border border-outline-variant text-sm focus:border-primary focus:outline-none resize-none"
                  placeholder="Mô tả hành động của bạn để mọi người cùng hỷ xả..."
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-on-surface block">Hình Ảnh Chứng Thực (Chọn Mẫu)</label>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedProofImg('milk-tea')}
                    className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-2 cursor-pointer transition-all ${
                      selectedProofImg === 'milk-tea' ? 'border-primary bg-primary-fixed text-primary' : 'border-outline-variant text-on-surface-variant'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg">local_cafe</span>
                    <span>Team Milk Tea</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedProofImg('pr-review')}
                    className={`p-3 rounded-xl border text-xs font-bold flex flex-col items-center gap-2 cursor-pointer transition-all ${
                      selectedProofImg === 'pr-review' ? 'border-primary bg-primary-fixed text-primary' : 'border-outline-variant text-on-surface-variant'
                    }`}
                  >
                    <span className="material-symbols-outlined text-lg">code</span>
                    <span>Code Review</span>
                  </button>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-primary text-white py-3 rounded-xl font-sans font-bold text-sm hover:bg-primary/95 transition-colors shadow-md cursor-pointer"
            >
              Nộp Lên Sangha (+500 CD)
            </button>
          </form>
        </div>
      )}

      <header>
        <h1 className="font-display text-4xl text-on-surface font-bold text-primary mb-2">
          Sám Hối & Karma Report
        </h1>
        <p className="text-on-surface-variant text-sm md:text-base font-medium">
          Nơi gột rửa tâm hồn văn phòng bằng cách tự thú xả nghiệp quả lành hoặc phản ánh những hành vi tiêu cực phá vỡ chánh niệm chung.
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Confession & Report Form Block */}
        <div className="lg:col-span-7 glass-card p-6 md:p-8 rounded-[2rem] shadow-sm">
          
          {/* Switch Tab headers */}
          <div className="flex gap-4 border-b border-outline-variant/10 pb-4 mb-6">
            <button
              onClick={() => setReportType('confess')}
              className={`pb-2 text-sm font-bold transition-all relative cursor-pointer ${
                reportType === 'confess' ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              Tự Thú Sám Hối
              {reportType === 'confess' && (
                <div className="absolute bottom-0 inset-x-0 h-1 bg-primary rounded-full" />
              )}
            </button>

            <button
              onClick={() => setReportType('report')}
              className={`pb-2 text-sm font-bold transition-all relative cursor-pointer ${
                reportType === 'report' ? 'text-secondary' : 'text-on-surface-variant hover:text-secondary'
              }`}
            >
              Tố Giác Nghiệp Lực
              {reportType === 'report' && (
                <div className="absolute bottom-0 inset-x-0 h-1 bg-secondary rounded-full" />
              )}
            </button>
          </div>

          <form onSubmit={handleFormSubmit} className="space-y-6">
            {reportType === 'report' && (
              <div className="space-y-1">
                <label className="text-xs font-bold text-on-surface uppercase tracking-wider">
                  Tên Thí Chủ Gây Nghiệp (Ẩn danh nếu bỏ trống)
                </label>
                <input
                  type="text"
                  value={targetName}
                  onChange={(e) => setTargetName(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-outline-variant text-sm focus:border-secondary focus:outline-none"
                  placeholder="Ví dụ: Đồng nghiệp phòng bên"
                />
              </div>
            )}

            <div className="space-y-1">
              <label className="text-xs font-bold text-on-surface uppercase tracking-wider">
                Nhóm Nghiệp Chướng / Sai Phạm
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-outline-variant text-sm bg-white focus:border-primary focus:outline-none cursor-pointer"
              >
                {categories.map((cat) => (
                  <option key={cat.value} value={cat.value}>{cat.label}</option>
                ))}
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-on-surface uppercase tracking-wider">
                {reportType === 'confess' 
                  ? 'Lời Thú Tội Ngọt Ngào / Giải Nghiệp' 
                  : 'Nội Dung Tố Giác Chi Tiết'
                }
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                className="w-full p-3.5 h-36 rounded-xl border border-outline-variant text-sm focus:border-primary focus:outline-none resize-none"
                placeholder={reportType === 'confess' 
                  ? 'Ghi lại lời tự thú chân thực, ví dụ: Lỡ quên tắt mic làm lọt tiếng tivi nhà kế bên...' 
                  : 'Ghi lại hành vi gây mất chánh niệm của đồng nghiệp...'
                }
              />
            </div>

            {reportType === 'confess' ? (
              <button
                type="submit"
                className="w-full bg-primary text-white py-4 rounded-xl font-sans font-bold text-sm hover:bg-primary/95 transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">self_improvement</span>
                <span>Gửi Lời Tự Thú Sám Hối ( Tốn 100 CD )</span>
              </button>
            ) : (
              <button
                type="submit"
                className="w-full bg-secondary text-white py-4 rounded-xl font-sans font-bold text-sm hover:bg-secondary/95 transition-all shadow-md cursor-pointer flex items-center justify-center gap-2"
              >
                <span className="material-symbols-outlined text-lg">gavel</span>
                <span>Gửi Báo Cáo Nghiệp Lực ( Miễn Phí )</span>
              </button>
            )}
          </form>
        </div>

        {/* Sám Hối Channel Quick Deeds */}
        <div className="lg:col-span-5 space-y-6">
          <div className="glass-card p-6 rounded-[2rem] shadow-sm border-primary-container/10">
            <h3 className="font-display text-xl font-bold text-primary mb-2 flex items-center gap-2">
              <span className="material-symbols-outlined text-primary fill-icon">volunteer_activism</span>
              <span>Sám Hối Channel</span>
            </h3>
            <p className="text-xs text-on-surface-variant mb-6 font-medium">
              Cách tốt nhất để xả bớt nghiệp tiêu cực là thực hiện hành động phụng sự cộng đồng, gieo trồng duyên phước lành cho Sangha.
            </p>

            <div className="space-y-4">
              
              {/* Deed 1: Trà sữa */}
              <div className="p-4 rounded-2xl bg-primary-fixed/20 border border-primary/10 flex gap-4 items-start hover:scale-[1.02] transition-transform duration-200">
                <div className="w-16 h-16 rounded-xl overflow-hidden shadow-sm flex-shrink-0">
                  <img 
                    className="w-full h-full object-cover" 
                    alt="Milk Tea"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuA19dhT58b2glhZSmJ9GHZAwwAryTX3QVmBJf-mw8WBIlltva2i3tFy32eYcUghR1orfU09zFkFCI2rAYFgC5U4N9K_kSzdnDQGRWJ-OJZhk-A2f-fqI41AX1K-NfAJyjomdDhr1vgEo_rbRAsg-78Mg9N8fZ34tC-33ZwCPjxPe7ibWYcAkiZyXqoMdjdH9Tn3OGQN6bIc9RsqL1WfxnsEqt5-hEeN6beoH1745WsLvPJ0i4feIDZbBppGo2OwKSkXoewh59LfMYzG"
                  />
                </div>
                
                <div className="flex-grow">
                  <h4 className="font-sans text-xs md:text-sm font-bold text-on-surface">Bao Trà Sữa Team</h4>
                  <p className="text-[10px] text-on-surface-variant mt-0.5">Đặt một đợt trà sữa / cafe giải hạn lúc 15h chiều.</p>
                  <button 
                    onClick={() => triggerQuickDeed("Mời Trà Sữa Cả Team", 500, "milk-tea")}
                    className="mt-2.5 text-xs font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Tiến Hành (+500 CD)</span>
                    <span className="material-symbols-outlined text-xs">arrow_forward</span>
                  </button>
                </div>
              </div>

              {/* Deed 2: Review PR */}
              <div className="p-4 rounded-2xl bg-tertiary-container/20 border border-tertiary-container/10 flex gap-4 items-start hover:scale-[1.02] transition-transform duration-200">
                <div className="w-16 h-16 rounded-xl overflow-hidden shadow-sm flex-shrink-0">
                  <img 
                    className="w-full h-full object-cover" 
                    alt="Code PR Review"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBlvA3nwDktuAa7l7gnPvUzYyCW0RCJkglum6yRDfztmllHuTw7-_yZWNYcT-Af7AZ4w6rUncW7RN2SN5uBo4zT99ZvgqJtGAeXZMwhy1ItdW0_oo5gdcrwdzJlvn0si524JQ9RCodqb6RSsPkrpdsrAiWTkVF8vec5pSBJLKJvIGIsQWmJRQe9lmqQ9CazTTb7UnFHS2tnzCZv92qJ4aQya7_TmIH5VtgW4InoE6ALUighKMRDEPvIC6lbpCmaoUmQEAXGDG-_spz-"
                  />
                </div>
                
                <div className="flex-grow">
                  <h4 className="font-sans text-xs md:text-sm font-bold text-on-surface">Code Review Có Tâm</h4>
                  <p className="text-[10px] text-on-surface-variant mt-0.5">Review kỹ lưỡng, chỉ ra lỗi sai kèm ví dụ mẫu cực kì tinh tế.</p>
                  <button 
                    onClick={() => triggerQuickDeed("Review Code Có Tâm, Chúc Mừng PR Độc Đáo", 500, "pr-review")}
                    className="mt-2.5 text-xs font-bold text-primary hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <span>Tiến Hành (+500 CD)</span>
                    <span className="material-symbols-outlined text-xs">arrow_forward</span>
                  </button>
                </div>
              </div>

              {/* Submit Proof custom slot */}
              <div 
                onClick={() => setShowProofModal(true)}
                className="p-5 border-2 border-dashed border-outline-variant rounded-2xl flex flex-col items-center justify-center text-center cursor-pointer hover:border-primary hover:bg-primary-container/5 transition-all"
              >
                <span className="material-symbols-outlined text-primary text-3xl mb-1.5">add_a_photo</span>
                <span className="font-sans text-xs font-bold text-primary">Nộp Minh Chứng Việc Tốt Khác</span>
                <span className="text-[10px] text-on-surface-variant mt-1">Nộp ảnh dọn tủ lạnh chung, châm nước, rửa ấm chén...</span>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
