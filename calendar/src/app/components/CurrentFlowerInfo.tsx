import React from 'react';
import { FlowerState } from './PixelFlower';

interface CurrentFlowerInfoProps {
  month: number;
  flowerName: string;
  state: FlowerState;
}

const flowerDescriptions: Record<number, { description: string; season: string }> = {
  1: { description: '冬末春初綻放，象徵堅韌與希望', season: '冬春' },
  2: { description: '短暫而絢爛，代表生命的無常之美', season: '春' },
  3: { description: '春天的使者，色彩繽紛優雅', season: '春' },
  4: { description: '垂吊的花串如夢似幻', season: '春' },
  5: { description: '花中之后，象徵愛與美', season: '春夏' },
  6: { description: '花團錦簇，隨土壤酸鹼變色', season: '夏' },
  7: { description: '追逐陽光，充滿活力與希望', season: '夏' },
  8: { description: '出淤泥而不染，清雅高潔', season: '夏' },
  9: { description: '香氣馥郁，代表收穫與團圓', season: '秋' },
  10: { description: '秋之象徵，花瓣層疊綻放', season: '秋' },
  11: { description: '秋意漸濃，葉轉紅黃', season: '秋' },
  12: { description: '冬日暖色，節慶的祝福', season: '冬' },
};

const stateInfo: Record<FlowerState, { name: string; emoji: string; description: string }> = {
  seed: { name: '發芽期', emoji: '🌱', description: '新生命的開始，種子破土而出' },
  growth: { name: '成長期', emoji: '🌿', description: '枝葉伸展，汲取養分茁壯' },
  bloom: { name: '盛開期', emoji: '🌸', description: '生命的巔峰，綻放最美姿態' },
  wilt: { name: '凋謝期', emoji: '🥀', description: '花期將盡，準備迎接下一個循環' },
  gone: { name: '休眠期', emoji: '💨', description: '回歸大地，等待新的開始' },
};

export const CurrentFlowerInfo: React.FC<CurrentFlowerInfoProps> = ({ month, flowerName, state }) => {
  const shouldShowName = state === 'bloom' || state === 'wilt';
  const flowerInfo = flowerDescriptions[month];
  const currentStateInfo = stateInfo[state];

  return (
    <div
      className="current-flower-info p-6 rounded-lg"
      style={{
        backgroundColor: 'rgba(139, 115, 85, 0.15)',
        border: '2px solid rgba(139, 115, 85, 0.3)',
      }}
    >
      <div className="text-xs opacity-60 mb-3" style={{ fontFamily: 'monospace' }}>
        🌸 花卉資訊
      </div>

      {/* Current State */}
      <div className="mb-4">
        <div
          className="text-2xl mb-2"
          style={{
            fontFamily: 'monospace',
            color: '#6B7B4A',
          }}
        >
          {currentStateInfo.emoji} {currentStateInfo.name}
        </div>
        <div className="text-sm opacity-70">
          {currentStateInfo.description}
        </div>
      </div>

      {/* Flower Name (only show when blooming or wilting) */}
      {shouldShowName ? (
        <div
          className="p-4 rounded-lg mb-4"
          style={{
            backgroundColor: 'rgba(232, 220, 200, 0.5)',
            border: '1px solid rgba(139, 115, 85, 0.3)',
          }}
        >
          <div className="text-xs opacity-60 mb-1">當前花卉</div>
          <div
            className="text-xl mb-1"
            style={{
              fontFamily: 'monospace',
              color: '#6B5B4A',
            }}
          >
            {month}月 · {flowerName}
          </div>
          <div className="text-xs opacity-60 mb-2">{flowerInfo.season}季</div>
          <div className="text-sm opacity-80">{flowerInfo.description}</div>
        </div>
      ) : (
        <div
          className="p-4 rounded-lg mb-4"
          style={{
            backgroundColor: 'rgba(200, 184, 168, 0.3)',
            border: '1px dashed rgba(139, 115, 85, 0.4)',
          }}
        >
          <div className="text-sm opacity-50 text-center">
            {state === 'seed' && '🌱 種子正在萌芽...'}
            {state === 'growth' && '🌿 幼苗正在成長...'}
            {state === 'gone' && '💨 等待下個月的花朵...'}
          </div>
        </div>
      )}

      {/* Growth Stages Overview */}
      <div className="text-xs opacity-50 pt-3 border-t" style={{ borderColor: 'rgba(139, 115, 85, 0.3)' }}>
        <div className="mb-2">成長階段</div>
        <div className="flex gap-2">
          {(['seed', 'growth', 'bloom', 'wilt', 'gone'] as FlowerState[]).map((s) => (
            <div
              key={s}
              className={`flex-1 text-center py-1 rounded ${s === state ? 'opacity-100' : 'opacity-30'}`}
              style={{
                backgroundColor: s === state ? 'rgba(107, 123, 74, 0.2)' : 'transparent',
              }}
            >
              {stateInfo[s].emoji}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
