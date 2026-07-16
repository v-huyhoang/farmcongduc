import React, { useState } from 'react';
import { ShopItem, RedemptionRecord } from '../types';
import { SHOP_ITEMS } from '../constants';
import { playBellSound, playWoodenFishSound } from '../utils/audio';

interface ShopViewProps {
  merit: number;
  setMerit: React.Dispatch<React.SetStateAction<number>>;
  redemptions: RedemptionRecord[];
  setRedemptions: React.Dispatch<React.SetStateAction<RedemptionRecord[]>>;
}

export default function ShopView({
  merit,
  setMerit,
  redemptions,
  setRedemptions,
}: ShopViewProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'drink' | 'item' | 'privilege' | 'limited'>('all');
  const [successRedemption, setSuccessRedemption] = useState<ShopItem | null>(null);

  // Add 500 CD instantly for demonstration purposes
  const handleAddFreeMerit = () => {
    playWoodenFishSound();
    setMerit(prev => prev + 500);
    alert("Vũ trụ ưu ái! Bạn đã nhận thêm +500 Công Đức gieo duyên lành.");
  };

  const handleRedeem = (item: ShopItem) => {
    if (merit < item.price) {
      alert("Công đức của thí chủ chưa đủ rộng lớn để quy đổi vật phẩm này! Hãy tích cực gõ mõ chánh niệm gieo trồng thêm phước báo.");
      return;
    }

    // Deduct points
    setMerit(prev => prev - item.price);
    playBellSound();

    // Create redemption history item
    const newRedemption: RedemptionRecord = {
      id: `redem-${Date.now()}`,
      itemName: item.name,
      itemIcon: item.category === 'drink' ? 'local_cafe' : item.category === 'privilege' ? 'timer' : 'workspace_premium',
      dateText: 'Hôm nay, ' + new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' }),
      priceText: `${item.price.toLocaleString()} CD`,
      status: 'pending'
    };

    setRedemptions(prev => [newRedemption, ...prev]);
    setSuccessRedemption(item);
  };

  const filteredItems = SHOP_ITEMS.filter(item => {
    if (activeCategory === 'all') return true;
    return item.category === activeCategory;
  });

  return (
    <div className="space-y-8 animate-fade-in">
      
      {/* Redemption Success Modal */}
      {successRedemption && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-6">
          <div className="glass-card max-w-sm w-full p-8 rounded-[2.5rem] text-center space-y-6 bg-white relative overflow-hidden shadow-2xl border-primary-container/30">
            {/* Top gold ribbon bar */}
            <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-primary to-primary-container" />
            
            <div className="w-20 h-20 mx-auto rounded-full bg-primary-fixed flex items-center justify-center">
              <span className="material-symbols-outlined text-primary text-4xl fill-icon">celebration</span>
            </div>
            
            <div>
              <h3 className="font-display text-2xl font-bold text-primary">Đổi Quà Thành Công!</h3>
              <p className="text-xs text-on-surface-variant font-medium mt-1">Phước đức vô lượng, vạn sự cát tường.</p>
            </div>

            <div className="border border-outline-variant/10 p-4 rounded-2xl bg-surface-container-low">
              <div className="w-16 h-16 mx-auto rounded-xl overflow-hidden mb-2">
                <img className="w-full h-full object-cover" src={successRedemption.image} alt={successRedemption.name} />
              </div>
              <h4 className="font-sans text-sm font-bold text-on-surface">{successRedemption.name}</h4>
              <p className="text-[10px] text-on-surface-variant mt-0.5">Tiêu hao: {successRedemption.price} CD</p>
            </div>

            <p className="text-xs text-on-surface-variant leading-relaxed font-medium">
              Vật phẩm đang được chuẩn bị. Chúng tôi sẽ thông báo cho bạn ngay khi có sẵn tại quầy lễ tân Sangha.
            </p>

            <button 
              onClick={() => setSuccessRedemption(null)}
              className="w-full bg-primary text-white py-3.5 rounded-full font-sans font-bold shadow-lg hover:bg-primary/95 transition-all cursor-pointer text-sm"
            >
              Cảm Tạ Đại Chúng
            </button>
          </div>
        </div>
      )}

      {/* Header and Assets card */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="font-display text-4xl text-on-surface font-bold text-primary mb-2">
            Cửa Hàng Công Đức (Merit Shop)
          </h1>
          <p className="text-on-surface-variant text-sm md:text-base font-medium">
            Sử dụng tích lũy Công Đức gieo trồng được từ các buổi thiền định và gõ mõ để đổi lấy những quyền lợi, vật phẩm tuyệt vời.
          </p>
        </div>
      </header>

      {/* Balance showcase */}
      <div className="glass-card p-6 rounded-[2.5rem] bg-gradient-to-r from-primary-fixed via-primary-fixed/50 to-transparent flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm border-primary-container/20">
        <div className="flex items-center gap-4 text-left">
          <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-primary shadow-sm">
            <span className="material-symbols-outlined text-2xl fill-icon">wallet</span>
          </div>
          <div>
            <div className="text-xs uppercase tracking-widest font-bold text-on-primary-fixed-variant">Phước đức tích lũy</div>
            <div className="font-display text-3xl font-extrabold text-primary-container mt-0.5 text-shadow-sm flex items-baseline gap-1">
              <span>{merit.toLocaleString()}</span>
              <span className="text-xs font-sans text-on-primary-fixed font-bold">CD</span>
            </div>
          </div>
        </div>

        <button 
          onClick={handleAddFreeMerit}
          className="bg-primary text-white hover:bg-primary/90 transition-all font-sans font-bold text-xs md:text-sm px-6 py-3 rounded-full flex items-center gap-2 shadow-md cursor-pointer active:scale-95"
        >
          <span className="material-symbols-outlined text-lg">add_circle</span>
          <span>Nhận nhanh +500 CD</span>
        </button>
      </div>

      {/* Filters Categories */}
      <section className="flex flex-wrap gap-2 md:gap-3">
        {[
          { id: 'all', label: 'Tất Cả', icon: 'apps' },
          { id: 'drink', label: 'Đồ Uống / Quà vặt', icon: 'local_cafe' },
          { id: 'item', label: 'Đồ Trầm Tâm', icon: 'spa' },
          { id: 'privilege', label: 'Đặc Quyền', icon: 'stars' },
        ].map(cat => (
          <button
            key={cat.id}
            onClick={() => setActiveCategory(cat.id as any)}
            className={`flex items-center gap-2 px-5 py-2 rounded-full border text-xs md:text-sm font-bold transition-all cursor-pointer ${
              activeCategory === cat.id
                ? 'border-primary bg-primary-fixed text-primary'
                : 'border-outline-variant text-on-surface-variant hover:bg-surface-container'
            }`}
          >
            <span className="material-symbols-outlined text-base">{cat.icon}</span>
            <span>{cat.label}</span>
          </button>
        ))}
      </section>

      {/* Shop Products Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredItems.map(item => {
          const isAffordable = merit >= item.price;
          return (
            <div 
              key={item.id}
              className="glass-card rounded-[2rem] overflow-hidden flex flex-col hover:-translate-y-1 transition-transform duration-300 relative group border-primary-container/10 shadow-sm"
            >
              {item.tag && (
                <span className="absolute top-4 left-4 bg-primary text-white text-[9px] font-extrabold px-2.5 py-1 rounded-full z-10 shadow-sm">
                  {item.tag}
                </span>
              )}

              {/* Product Thumbnail image */}
              <div className="h-44 w-full overflow-hidden bg-surface-container relative">
                <img 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                  alt={item.imageAlt}
                  src={item.image}
                />
              </div>

              {/* Details and button */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="font-sans font-bold text-on-surface text-sm md:text-base mb-1 truncate">{item.name}</h3>
                <p className="text-xs text-on-surface-variant line-clamp-2 leading-relaxed mb-4 min-h-[32px] font-medium">{item.description}</p>
                
                <div className="mt-auto flex justify-between items-center pt-3 border-t border-outline-variant/5">
                  <div>
                    <span className="text-[10px] text-on-surface-variant block font-bold uppercase tracking-widest">Chi phí</span>
                    <span className="font-display text-base font-bold text-primary">{item.price} CD</span>
                  </div>

                  <button
                    onClick={() => handleRedeem(item)}
                    className={`px-4 py-2 rounded-full font-sans text-xs font-bold transition-all cursor-pointer shadow-sm ${
                      isAffordable
                        ? 'bg-primary text-white hover:bg-primary/90'
                        : 'bg-surface-container-high text-on-surface-variant cursor-not-allowed'
                    }`}
                  >
                    Đổi Quà
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* Redemption History Table */}
      <section className="glass-card p-6 rounded-[2rem] shadow-sm">
        <h3 className="font-sans text-base font-bold text-on-surface mb-4 flex items-center gap-2">
          <span className="material-symbols-outlined text-primary">history</span>
          <span>Lịch Sử Đổi Phước Quà</span>
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left font-sans text-xs md:text-sm border-collapse">
            <thead>
              <tr className="border-b border-outline-variant/10 text-on-surface-variant font-bold text-[11px] uppercase tracking-wider">
                <th className="pb-3 pl-2">Vật phẩm</th>
                <th className="pb-3">Thời gian</th>
                <th className="pb-3">Tiền công đức</th>
                <th className="pb-3 text-right pr-2">Trạng thái</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-outline-variant/5">
              {redemptions.map(record => (
                <tr key={record.id} className="hover:bg-surface-container/10 transition-colors">
                  <td className="py-3.5 pl-2 flex items-center gap-3 font-semibold text-on-surface">
                    <span className="material-symbols-outlined text-primary text-lg">{record.itemIcon}</span>
                    <span>{record.itemName}</span>
                  </td>
                  <td className="py-3.5 text-on-surface-variant">{record.dateText}</td>
                  <td className="py-3.5 text-primary font-bold">{record.priceText}</td>
                  <td className="py-3.5 text-right pr-2">
                    <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-extrabold tracking-wider uppercase ${
                      record.status === 'received' 
                        ? 'bg-emerald-100 text-emerald-800' 
                        : 'bg-amber-100 text-amber-800 animate-pulse'
                    }`}>
                      {record.status === 'received' ? 'Đã Nhận' : 'Đang Chuẩn Bị'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

    </div>
  );
}
