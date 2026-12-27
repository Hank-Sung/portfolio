import React, { useState } from 'react';
import { PixelFlower, FlowerConfig, FlowerState } from './PixelFlower';

interface FlowerShowcaseProps {
  isOpen: boolean;
  onClose: () => void;
  selectedMonth: number;
}

const flowerConfigs: FlowerConfig[] = [
  { month: 1, name: '梅花', colors: { stem: '#6B5B4A', leaf: '#8B9A7C', flower: '#F5E6E8', accent: '#FFD700' } },
  { month: 2, name: '櫻花', colors: { stem: '#7A6A5A', leaf: '#7A9B6C', flower: '#FFB7C5', accent: '#FF69B4' } },
  { month: 3, name: '鬱金香', colors: { stem: '#6B8B4A', leaf: '#6B9B5A', flower: '#E85D75', accent: '#FFD700' } },
  { month: 4, name: '紫藤', colors: { stem: '#7A6A5A', leaf: '#7A9B6C', flower: '#C8A2D0', accent: '#B088C0' } },
  { month: 5, name: '玫瑰', colors: { stem: '#6B7B4A', leaf: '#6B9B5A', flower: '#E85D75', accent: '#FFD700' } },
  { month: 6, name: '繡球花', colors: { stem: '#7A8A6A', leaf: '#6B9B5A', flower: '#B0C4DE', accent: '#8FA9D0' } },
  { month: 7, name: '向日葵', colors: { stem: '#7A9A5A', leaf: '#6B9B5A', flower: '#FFD700', accent: '#8B6914' } },
  { month: 8, name: '蓮花', colors: { stem: '#7A9A6A', leaf: '#6B9B5A', flower: '#FFB7D5', accent: '#FFD700' } },
  { month: 9, name: '桂花', colors: { stem: '#7A7A5A', leaf: '#6B9B5A', flower: '#FFE4B5', accent: '#FFD700' } },
  { month: 10, name: '菊花', colors: { stem: '#7A8A5A', leaf: '#7A9B6A', flower: '#FFA500', accent: '#FFD700' } },
  { month: 11, name: '楓葉', colors: { stem: '#7A6A5A', leaf: '#8B9A6C', flower: '#CD5C5C', accent: '#A52A2A' } },
  { month: 12, name: '聖誕紅', colors: { stem: '#6B7B5A', leaf: '#6B9B5A', flower: '#DC143C', accent: '#FFD700' } },
];

const states: { state: FlowerState; name: string; emoji: string }[] = [
  { state: 'seed', name: '發芽', emoji: '🌱' },
  { state: 'growth', name: '成長', emoji: '🌿' },
  { state: 'bloom', name: '盛開', emoji: '🌸' },
  { state: 'wilt', name: '凋謝', emoji: '🥀' },
  { state: 'gone', name: '結束', emoji: '💨' },
];

export const FlowerShowcase: React.FC<FlowerShowcaseProps> = ({ isOpen, onClose, selectedMonth }) => {
  if (!isOpen) return null;

  const config = flowerConfigs[selectedMonth - 1];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0, 0, 0, 0.5)' }}>
      <div
        className="max-w-3xl w-full rounded-lg shadow-2xl overflow-hidden"
        style={{
          backgroundColor: 'rgba(232, 220, 200, 0.98)',
          border: '3px solid rgba(139, 115, 85, 0.7)',
        }}
      >
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl mb-1" style={{ fontFamily: 'monospace' }}>
                {selectedMonth}月 · {config.name}
              </h2>
              <p className="text-sm opacity-60">生命週期展示</p>
            </div>
            <button
              onClick={onClose}
              className="px-4 py-2 rounded transition-all hover:opacity-80"
              style={{
                backgroundColor: 'rgba(139, 115, 85, 0.6)',
                color: '#FFF',
              }}
            >
              ✕ 關閉
            </button>
          </div>

          <div className="grid grid-cols-5 gap-4">
            {states.map(({ state, name, emoji }) => (
              <div
                key={state}
                className="flex flex-col items-center gap-2 p-3 rounded"
                style={{
                  backgroundColor: 'rgba(139, 115, 85, 0.1)',
                  border: '2px solid rgba(139, 115, 85, 0.2)',
                }}
              >
                <div className="text-xs opacity-60">{emoji}</div>
                <div className="sway-animation">
                  <PixelFlower config={config} state={state} />
                </div>
                <div className="text-xs mt-2">{name}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 pt-4 text-center text-sm opacity-60" style={{ borderTop: '1px solid rgba(139, 115, 85, 0.3)' }}>
            <p>點擊花圃可查看該月份的完整生命週期</p>
          </div>
        </div>
      </div>
    </div>
  );
};
