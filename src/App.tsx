/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import SanctuaryView from './components/SanctuaryView';
import SanghaFeedView from './components/SanghaFeedView';
import KarmaLawView from './components/KarmaLawView';
import LotusBoardView from './components/LotusBoardView';
import RepentanceView from './components/RepentanceView';
import ShopView from './components/ShopView';

import { FeedItem, LeaderboardEntry, RedemptionRecord } from './types';
import { INITIAL_FEED, INITIAL_LEADERBOARD, SHAME_LEADERBOARD, INITIAL_REDEMPTIONS } from './constants';
import { playWoodenFishSound } from './utils/audio';

interface FloatingParticle {
  id: number;
  x: number;
  y: number;
  label: string;
}

export default function App() {
  // --- Persistent States ---
  const [merit, setMerit] = useState<number>(() => {
    const saved = localStorage.getItem('zen_merit');
    return saved ? parseInt(saved, 10) : 1250;
  });

  const [feed, setFeed] = useState<FeedItem[]>(() => {
    const saved = localStorage.getItem('zen_feed');
    return saved ? JSON.parse(saved) : INITIAL_FEED;
  });

  const [redemptions, setRedemptions] = useState<RedemptionRecord[]>(() => {
    const saved = localStorage.getItem('zen_redemptions');
    return saved ? JSON.parse(saved) : INITIAL_REDEMPTIONS;
  });

  const [activeTab, setActiveTab] = useState<string>(() => {
    const saved = localStorage.getItem('zen_active_tab');
    return saved || 'sanctuary';
  });

  const [particles, setParticles] = useState<FloatingParticle[]>([]);

  // --- Synchronization Effects ---
  useEffect(() => {
    localStorage.setItem('zen_merit', merit.toString());
  }, [merit]);

  useEffect(() => {
    localStorage.setItem('zen_feed', JSON.stringify(feed));
  }, [feed]);

  useEffect(() => {
    localStorage.setItem('zen_redemptions', JSON.stringify(redemptions));
  }, [redemptions]);

  useEffect(() => {
    localStorage.setItem('zen_active_tab', activeTab);
  }, [activeTab]);

  // --- Audio / Interactive Handlers ---
  const handleQuickTap = () => {
    setActiveTab('sanctuary');
    playWoodenFishSound();
    
    // Simulate a center tap particle
    triggerParticle(window.innerWidth / 2, window.innerHeight / 2 - 50);
    setMerit(prev => prev + 1);
  };

  const triggerParticle = (x: number, y: number) => {
    const labels = ["+1 CÔNG ĐỨC", "+1 PHƯỚC LÀNH", "TĨNH TÂM", "TỰ TẠI", "AN NHIÊN"];
    const randomLabel = labels[Math.floor(Math.random() * labels.length)];
    
    const newParticle: FloatingParticle = {
      id: Date.now() + Math.random(),
      x,
      y: y - 24,
      label: randomLabel
    };

    setParticles(prev => [...prev, newParticle]);

    // Cleanup particle after animation finishes (1 second)
    setTimeout(() => {
      setParticles(prev => prev.filter(p => p.id !== newParticle.id));
    }, 1000);
  };

  // --- Render View Dispatcher ---
  const renderContent = () => {
    switch (activeTab) {
      case 'sanctuary':
        return (
          <SanctuaryView 
            merit={merit} 
            setMerit={setMerit} 
            feed={feed}
            setActiveTab={setActiveTab}
            triggerParticle={triggerParticle}
          />
        );
      case 'feed':
        return (
          <SanghaFeedView 
            feed={feed}
            setFeed={setFeed}
            merit={merit}
            setMerit={setMerit}
          />
        );
      case 'karma-law':
        return <KarmaLawView />;
      case 'leaderboard':
        return (
          <LotusBoardView 
            leaderboard={INITIAL_LEADERBOARD} 
            shameboard={SHAME_LEADERBOARD}
          />
        );
      case 'repentance':
        return (
          <RepentanceView 
            merit={merit}
            setMerit={setMerit}
            setFeed={setFeed}
            setActiveTab={setActiveTab}
          />
        );
      case 'shop':
        return (
          <ShopView 
            merit={merit}
            setMerit={setMerit}
            redemptions={redemptions}
            setRedemptions={setRedemptions}
          />
        );
      default:
        return (
          <SanctuaryView 
            merit={merit} 
            setMerit={setMerit} 
            feed={feed}
            setActiveTab={setActiveTab}
            triggerParticle={triggerParticle}
          />
        );
    }
  };

  // Mobile navigation configuration
  const mobileNavItems = [
    { id: 'sanctuary', label: 'Sanctuary', icon: 'temple_buddhist' },
    { id: 'feed', label: 'Feed', icon: 'auto_awesome' },
    { id: 'leaderboard', label: 'Lotus Board', icon: 'military_tech' },
    { id: 'repentance', label: 'Repentance', icon: 'self_improvement' },
    { id: 'shop', label: 'Cửa Hàng', icon: 'storefront' },
  ];

  return (
    <div className="min-h-screen bg-background text-on-background font-sans pb-24 md:pb-8">
      {/* Dynamic Floating particles */}
      {particles.map((p) => (
        <div 
          key={p.id}
          className="karma-particle"
          style={{ left: p.x, top: p.y }}
        >
          {p.label}
        </div>
      ))}

      {/* Common Header */}
      <Header 
        merit={merit} 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        onOpenQuickShop={() => setActiveTab('shop')}
      />

      <div className="flex pt-20">
        {/* Desktop Sidebar */}
        <Sidebar 
          merit={merit} 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          onQuickTap={handleQuickTap}
        />

        {/* Main Content Area */}
        <main className="flex-1 px-4 md:px-12 py-8 md:pl-76 max-w-7xl mx-auto w-full transition-all duration-300">
          {renderContent()}
        </main>
      </div>

      {/* Mobile Responsive Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-xl border-t border-outline-variant/10 flex justify-around items-center py-2 z-40 shadow-lg">
        {mobileNavItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className="flex flex-col items-center justify-center p-2 cursor-pointer focus:outline-none"
            >
              <span 
                className={`material-symbols-outlined text-xl ${
                  isActive ? 'text-primary fill-icon' : 'text-on-surface-variant'
                }`}
              >
                {item.icon}
              </span>
              <span 
                className={`text-[9px] font-bold mt-1 ${
                  isActive ? 'text-primary' : 'text-on-surface-variant'
                }`}
              >
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
