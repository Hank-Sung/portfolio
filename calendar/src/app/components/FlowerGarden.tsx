import React, { useState } from 'react';
import { PixelFlower, FlowerConfig, FlowerState } from './PixelFlower';
import { FlowerShowcase } from './FlowerShowcase';

interface FlowerGardenProps {
  currentDate?: Date;
}

export const FlowerGarden: React.FC<FlowerGardenProps> = ({ currentDate = new Date() }) => {
  const [showcaseMonth, setShowcaseMonth] = useState<number | null>(null);
  const [selectedPlotIndex, setSelectedPlotIndex] = useState<number | null>(null);
  
  const flowerConfigs: FlowerConfig[] = [
    {
      month: 1,
      name: '梅花',
      colors: {
        stem: '#6B5B4A',
        leaf: '#8B9A7C',
        flower: '#F5E6E8',
        accent: '#FFD700',
      },
    },
    {
      month: 2,
      name: '櫻花',
      colors: {
        stem: '#7A6A5A',
        leaf: '#7A9B6C',
        flower: '#FFB7C5',
        accent: '#FF69B4',
      },
    },
    {
      month: 3,
      name: '鬱金香',
      colors: {
        stem: '#6B8B4A',
        leaf: '#6B9B5A',
        flower: '#E85D75',
        accent: '#FFD700',
      },
    },
    {
      month: 4,
      name: '紫藤',
      colors: {
        stem: '#7A6A5A',
        leaf: '#7A9B6C',
        flower: '#C8A2D0',
        accent: '#B088C0',
      },
    },
    {
      month: 5,
      name: '玫瑰',
      colors: {
        stem: '#6B7B4A',
        leaf: '#6B9B5A',
        flower: '#E85D75',
        accent: '#FFD700',
      },
    },
    {
      month: 6,
      name: '繡球花',
      colors: {
        stem: '#7A8A6A',
        leaf: '#6B9B5A',
        flower: '#B0C4DE',
        accent: '#8FA9D0',
      },
    },
    {
      month: 7,
      name: '向日葵',
      colors: {
        stem: '#7A9A5A',
        leaf: '#6B9B5A',
        flower: '#FFD700',
        accent: '#8B6914',
      },
    },
    {
      month: 8,
      name: '蓮花',
      colors: {
        stem: '#7A9A6A',
        leaf: '#6B9B5A',
        flower: '#FFB7D5',
        accent: '#FFD700',
      },
    },
    {
      month: 9,
      name: '桂花',
      colors: {
        stem: '#7A7A5A',
        leaf: '#6B9B5A',
        flower: '#FFE4B5',
        accent: '#FFD700',
      },
    },
    {
      month: 10,
      name: '菊花',
      colors: {
        stem: '#7A8A5A',
        leaf: '#7A9B6A',
        flower: '#FFA500',
        accent: '#FFD700',
      },
    },
    {
      month: 11,
      name: '楓葉',
      colors: {
        stem: '#7A6A5A',
        leaf: '#8B9A6C',
        flower: '#CD5C5C',
        accent: '#A52A2A',
      },
    },
    {
      month: 12,
      name: '聖誕紅',
      colors: {
        stem: '#6B7B5A',
        leaf: '#6B9B5A',
        flower: '#DC143C',
        accent: '#FFD700',
      },
    },
  ];

  // Calculate flower state based on day of month
  const getFlowerState = (month: number): FlowerState => {
    const currentMonth = currentDate.getMonth() + 1; // 1-12
    const dayOfMonth = currentDate.getDate(); // 1-31
    const totalDays = new Date(currentDate.getFullYear(), currentMonth, 0).getDate();

    // Only show growth for current month
    if (month !== currentMonth) {
      return 'gone';
    }

    // Calculate state based on day progression
    const progress = dayOfMonth / totalDays;

    if (progress < 0.15) return 'seed';
    if (progress < 0.35) return 'growth';
    if (progress < 0.75) return 'bloom';
    if (progress < 0.95) return 'wilt';
    return 'gone';
  };

  // Get current month's flower config
  const currentMonth = currentDate.getMonth() + 1;
  const currentFlowerConfig = flowerConfigs.find(config => config.month === currentMonth);
  const currentState = getFlowerState(currentMonth);
  
  // Determine if we should show flower name
  const shouldShowName = currentState === 'bloom' || currentState === 'wilt';

  // Create 6 plots for the current month
  const plots = Array(6).fill(null).map((_, index) => ({
    id: index,
    config: currentFlowerConfig,
    state: currentState,
  }));

  return (
    <>
      <div className="flower-garden grid grid-cols-2 gap-4 p-4">
        {plots.map((plot) => (
          <div
            key={plot.id}
            className="flower-plot relative flex flex-col items-center gap-2 p-4 rounded-lg cursor-pointer"
            style={{
              backgroundColor: 'rgba(139, 115, 85, 0.1)',
              border: selectedPlotIndex === plot.id ? '3px solid rgba(139, 115, 85, 0.6)' : '2px solid rgba(139, 115, 85, 0.3)',
            }}
            onClick={() => {
              setSelectedPlotIndex(plot.id);
              if (currentFlowerConfig) {
                setShowcaseMonth(currentFlowerConfig.month);
              }
            }}
          >
            <div className="flower-container sway-animation">
              {plot.config && <PixelFlower config={plot.config} state={plot.state} />}
            </div>
            <div className="state-indicator text-xs opacity-40 mt-2">
              {plot.state === 'seed' && '🌱 發芽'}
              {plot.state === 'growth' && '🌿 成長'}
              {plot.state === 'bloom' && '🌸 盛開'}
              {plot.state === 'wilt' && '🥀 凋謝'}
              {plot.state === 'gone' && '💨 結束'}
            </div>
          </div>
        ))}
      </div>

      <FlowerShowcase
        isOpen={showcaseMonth !== null}
        onClose={() => {
          setShowcaseMonth(null);
          setSelectedPlotIndex(null);
        }}
        selectedMonth={showcaseMonth || 1}
      />
    </>
  );
};