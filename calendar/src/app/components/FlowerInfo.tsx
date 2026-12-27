import React, { useState } from 'react';

interface FlowerInfoProps {
  currentMonth: number;
}

const flowerDescriptions = [
  { month: 1, name: '梅花', description: '冬末春初綻放，象徵堅韌與希望', season: '冬春' },
  { month: 2, name: '櫻花', description: '短暫而絢爛，代表生命的無常之美', season: '春' },
  { month: 3, name: '鬱金香', description: '春天的使者，色彩繽紛優雅', season: '春' },
  { month: 4, name: '紫藤', description: '垂吊的花串如夢似幻', season: '春' },
  { month: 5, name: '玫瑰', description: '花中之后，象徵愛與美', season: '春夏' },
  { month: 6, name: '繡球花', description: '花團錦簇，隨土壤酸鹼變色', season: '夏' },
  { month: 7, name: '向日葵', description: '追逐陽光，充滿活力與希望', season: '夏' },
  { month: 8, name: '蓮花', description: '出淤泥而不染，清雅高潔', season: '夏' },
  { month: 9, name: '桂花', description: '香氣馥郁，代表收穫與團圓', season: '秋' },
  { month: 10, name: '菊花', description: '秋之象徵，花瓣層疊綻放', season: '秋' },
  { month: 11, name: '楓葉', description: '秋意漸濃，葉轉紅黃', season: '秋' },
  { month: 12, name: '聖誕紅', description: '冬日暖色，節慶的祝福', season: '冬' },
];

const stateDescriptions = [
  { state: 'seed', name: '發芽', emoji: '🌱', description: '新生命的開始，種子破土而出' },
  { state: 'growth', name: '成長', emoji: '🌿', description: '枝葉伸展，汲取養分茁壯' },
  { state: 'bloom', name: '盛開', emoji: '🌸', description: '生命的巔峰，綻放最美姿態' },
  { state: 'wilt', name: '凋謝', emoji: '🥀', description: '花期將盡，準備迎接下一個循環' },
  { state: 'gone', name: '結束', emoji: '💨', description: '回歸大地，等待新的開始' },
];

export const FlowerInfo: React.FC<FlowerInfoProps> = ({ currentMonth }) => {
  const [isOpen, setIsOpen] = useState(false);
  const currentFlower = flowerDescriptions[currentMonth - 1];

  return (
    <div className="flower-info fixed bottom-6 left-6 z-10">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="pixel-button px-4 py-2 rounded-lg shadow-lg transition-all hover:shadow-xl"
        style={{
          backgroundColor: 'rgba(107, 155, 90, 0.9)',
          color: '#FFF',
          border: '2px solid rgba(255, 255, 255, 0.3)',
          fontFamily: 'monospace',
        }}
      >
        {isOpen ? '✕' : 'ℹ️'} 花卉資訊
      </button>

      {isOpen && (
        <div
          className="mt-2 p-4 rounded-lg shadow-xl max-w-xs"
          style={{
            backgroundColor: 'rgba(232, 220, 200, 0.95)',
            border: '2px solid rgba(139, 115, 85, 0.5)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <div className="mb-4">
            <div className="text-lg mb-1" style={{ fontFamily: 'monospace' }}>
              {currentMonth}月 · {currentFlower.name}
            </div>
            <div className="text-xs opacity-60 mb-2">
              {currentFlower.season}季
            </div>
            <div className="text-sm opacity-80">
              {currentFlower.description}
            </div>
          </div>

          <div className="border-t pt-3 mb-3" style={{ borderColor: 'rgba(139, 115, 85, 0.3)' }}>
            <div className="text-xs mb-2 opacity-60">成長階段</div>
            <div className="space-y-2">
              {stateDescriptions.map((stage) => (
                <div key={stage.state} className="flex gap-2 text-xs">
                  <div className="flex-shrink-0">{stage.emoji}</div>
                  <div>
                    <div className="opacity-80">{stage.name}</div>
                    <div className="opacity-60 text-xs">{stage.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t pt-3 text-xs opacity-60" style={{ borderColor: 'rgba(139, 115, 85, 0.3)' }}>
            <div className="mb-1">🎨 像素風格設計</div>
            <div className="opacity-50">
              每朵花都以簡單的像素塊構成，呈現 Game Boy Advance 時代的懷舊美學
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
