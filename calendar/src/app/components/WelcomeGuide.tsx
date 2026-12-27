import React, { useState, useEffect } from 'react';

export const WelcomeGuide: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if user has seen the guide before
    const hasSeenGuide = localStorage.getItem('hasSeenFlowerGuide');
    if (!hasSeenGuide) {
      setIsVisible(true);
    }
  }, []);

  const handleClose = () => {
    localStorage.setItem('hasSeenFlowerGuide', 'true');
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.6)' }}>
      <div
        className="max-w-md w-full rounded-lg shadow-2xl overflow-hidden animate-fade-in"
        style={{
          backgroundColor: 'rgba(232, 220, 200, 0.98)',
          border: '3px solid rgba(139, 115, 85, 0.7)',
        }}
      >
        <div className="p-6">
          <div className="text-center mb-4">
            <div className="text-3xl mb-2">🌸</div>
            <h2 className="text-2xl mb-2" style={{ fontFamily: 'monospace' }}>
              歡迎來到 Pixel Flower Calendar
            </h2>
            <p className="text-sm opacity-60">時間流逝 · 生命循環</p>
          </div>

          <div className="space-y-3 mb-6 text-sm">
            <div className="flex gap-3 items-start p-2 rounded" style={{ backgroundColor: 'rgba(139, 115, 85, 0.1)' }}>
              <div className="flex-shrink-0 text-xl">🌱</div>
              <div>
                <div className="opacity-80 mb-1">觀察花朵成長</div>
                <div className="text-xs opacity-60">每個月份都有專屬的花卉，會隨著日期經歷 5 個成長階段</div>
              </div>
            </div>

            <div className="flex gap-3 items-start p-2 rounded" style={{ backgroundColor: 'rgba(139, 115, 85, 0.1)' }}>
              <div className="flex-shrink-0 text-xl">📅</div>
              <div>
                <div className="opacity-80 mb-1">時間控制</div>
                <div className="text-xs opacity-60">使用右下角的時間控制按鈕，調整日期查看不同狀態</div>
              </div>
            </div>

            <div className="flex gap-3 items-start p-2 rounded" style={{ backgroundColor: 'rgba(139, 115, 85, 0.1)' }}>
              <div className="flex-shrink-0 text-xl">👆</div>
              <div>
                <div className="opacity-80 mb-1">點擊花圃</div>
                <div className="text-xs opacity-60">點擊任意花圃，查看該月份花朵的完整生命週期</div>
              </div>
            </div>

            <div className="flex gap-3 items-start p-2 rounded" style={{ backgroundColor: 'rgba(139, 115, 85, 0.1)' }}>
              <div className="flex-shrink-0 text-xl">🎨</div>
              <div>
                <div className="opacity-80 mb-1">像素藝術</div>
                <div className="text-xs opacity-60">以 Game Boy Advance 風格呈現，簡約而療癒</div>
              </div>
            </div>
          </div>

          <button
            onClick={handleClose}
            className="w-full px-4 py-3 rounded transition-all hover:opacity-90"
            style={{
              backgroundColor: 'rgba(107, 155, 90, 0.8)',
              color: '#FFF',
              fontFamily: 'monospace',
            }}
          >
            ✨ 開始探索
          </button>

          <div className="mt-3 text-center text-xs opacity-50">
            本指南只會顯示一次
          </div>
        </div>
      </div>
    </div>
  );
};
