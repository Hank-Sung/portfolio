import React from 'react';

export type FlowerState = 'seed' | 'growth' | 'bloom' | 'wilt' | 'gone';

export interface FlowerConfig {
  month: number;
  name: string;
  colors: {
    stem: string;
    leaf: string;
    flower: string;
    accent: string;
  };
}

interface PixelFlowerProps {
  config: FlowerConfig;
  state: FlowerState;
  className?: string;
}

export const PixelFlower: React.FC<PixelFlowerProps> = ({ config, state, className = '' }) => {
  const { colors } = config;

  // 梅花 (January)
  const renderPlum = () => {
    switch (state) {
      case 'seed':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-2" style={{ backgroundColor: colors.stem }} />
          </div>
        );
      case 'growth':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-8" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 -ml-2 w-2 h-3" style={{ backgroundColor: colors.leaf }} />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 ml-1 w-2 h-3" style={{ backgroundColor: colors.leaf }} />
          </div>
        );
      case 'bloom':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-10" style={{ backgroundColor: colors.stem }} />
            {/* Plum blossoms - 5 petals pattern */}
            <div className="absolute bottom-11 left-1/2 -translate-x-1/2">
              <div className="relative w-6 h-6">
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2" style={{ backgroundColor: colors.flower }} />
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2" style={{ backgroundColor: colors.flower }} />
                <div className="absolute top-1/2 left-0 -translate-y-1/2 w-2 h-2" style={{ backgroundColor: colors.flower }} />
                <div className="absolute top-1/2 right-0 -translate-y-1/2 w-2 h-2" style={{ backgroundColor: colors.flower }} />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2" style={{ backgroundColor: colors.accent }} />
              </div>
            </div>
          </div>
        );
      case 'wilt':
        return (
          <div className="relative w-16 h-16 opacity-70">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-10" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 ml-2 w-2 h-2" style={{ backgroundColor: '#C9B8A8' }} />
          </div>
        );
      case 'gone':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-3" style={{ backgroundColor: colors.stem }} />
          </div>
        );
    }
  };

  // 櫻花 (February)
  const renderCherry = () => {
    switch (state) {
      case 'seed':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-2" style={{ backgroundColor: colors.stem }} />
          </div>
        );
      case 'growth':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-9" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-7 left-1/2 -translate-x-1/2 -ml-3 w-1 h-1" style={{ backgroundColor: colors.flower }} />
          </div>
        );
      case 'bloom':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-12" style={{ backgroundColor: colors.stem }} />
            {/* Cherry blossoms cluster */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 -ml-3 w-2 h-2" style={{ backgroundColor: colors.flower }} />
            <div className="absolute bottom-13 left-1/2 -translate-x-1/2 -ml-1 w-2 h-2" style={{ backgroundColor: colors.flower }} />
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 ml-2 w-2 h-2" style={{ backgroundColor: colors.flower }} />
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-1 h-1" style={{ backgroundColor: colors.accent }} />
          </div>
        );
      case 'wilt':
        return (
          <div className="relative w-16 h-16 opacity-70">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-12" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 ml-1 w-1.5 h-1.5" style={{ backgroundColor: '#D4B5B0' }} />
          </div>
        );
      case 'gone':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-4" style={{ backgroundColor: colors.stem }} />
          </div>
        );
    }
  };

  // 鬱金香 (March)
  const renderTulip = () => {
    switch (state) {
      case 'seed':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-2 h-1" style={{ backgroundColor: colors.leaf }} />
          </div>
        );
      case 'growth':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-7" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 -ml-2 w-1.5 h-5" style={{ backgroundColor: colors.leaf }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 ml-1.5 w-1.5 h-4" style={{ backgroundColor: colors.leaf }} />
          </div>
        );
      case 'bloom':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-10" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 -ml-2 w-1.5 h-6" style={{ backgroundColor: colors.leaf }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 ml-1.5 w-1.5 h-5" style={{ backgroundColor: colors.leaf }} />
            {/* Tulip flower */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-4 h-5" style={{ backgroundColor: colors.flower, borderRadius: '50% 50% 0 0' }} />
            <div className="absolute bottom-13 left-1/2 -translate-x-1/2 w-1 h-1" style={{ backgroundColor: colors.accent }} />
          </div>
        );
      case 'wilt':
        return (
          <div className="relative w-16 h-16 opacity-70">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-10" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-9 left-1/2 -translate-x-1/2 ml-2 w-3 h-3" style={{ backgroundColor: '#A08070' }} />
          </div>
        );
      case 'gone':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-3" style={{ backgroundColor: colors.stem }} />
          </div>
        );
    }
  };

  // 紫藤 (April)
  const renderWisteria = () => {
    switch (state) {
      case 'seed':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-2" style={{ backgroundColor: colors.stem }} />
          </div>
        );
      case 'growth':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-8" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 -ml-2 w-2 h-3" style={{ backgroundColor: colors.leaf }} />
          </div>
        );
      case 'bloom':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-11" style={{ backgroundColor: colors.stem }} />
            {/* Wisteria hanging flowers */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-1 h-3" style={{ backgroundColor: colors.flower }} />
            <div className="absolute bottom-9 left-1/2 -translate-x-1/2 -ml-1 w-1 h-2" style={{ backgroundColor: colors.flower }} />
            <div className="absolute bottom-9 left-1/2 -translate-x-1/2 ml-1 w-1 h-2" style={{ backgroundColor: colors.flower }} />
            <div className="absolute bottom-7 left-1/2 -translate-x-1/2 w-1 h-2" style={{ backgroundColor: colors.flower }} />
          </div>
        );
      case 'wilt':
        return (
          <div className="relative w-16 h-16 opacity-70">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-11" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 w-1 h-2" style={{ backgroundColor: '#9B8BA0' }} />
          </div>
        );
      case 'gone':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-4" style={{ backgroundColor: colors.stem }} />
          </div>
        );
    }
  };

  // 玫瑰 (May)
  const renderRose = () => {
    switch (state) {
      case 'seed':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-2" style={{ backgroundColor: colors.stem }} />
          </div>
        );
      case 'growth':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-8" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 -ml-2 w-2 h-2" style={{ backgroundColor: colors.leaf }} />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 ml-1.5 w-2 h-2" style={{ backgroundColor: colors.leaf }} />
            <div className="absolute bottom-9 left-1/2 -translate-x-1/2 w-1.5 h-1.5" style={{ backgroundColor: colors.flower }} />
          </div>
        );
      case 'bloom':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-11" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 -ml-2 w-2 h-2" style={{ backgroundColor: colors.leaf }} />
            <div className="absolute bottom-7 left-1/2 -translate-x-1/2 ml-1.5 w-2 h-2" style={{ backgroundColor: colors.leaf }} />
            {/* Rose flower */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-5 h-4" style={{ backgroundColor: colors.flower }} />
            <div className="absolute bottom-13 left-1/2 -translate-x-1/2 w-3 h-2" style={{ backgroundColor: colors.flower }} />
            <div className="absolute bottom-13 left-1/2 -translate-x-1/2 w-1 h-1" style={{ backgroundColor: colors.accent }} />
          </div>
        );
      case 'wilt':
        return (
          <div className="relative w-16 h-16 opacity-70">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-11" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 ml-2 w-3 h-2" style={{ backgroundColor: '#B08090' }} />
          </div>
        );
      case 'gone':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-3" style={{ backgroundColor: colors.stem }} />
          </div>
        );
    }
  };

  // 繡球花 (June)
  const renderHydrangea = () => {
    switch (state) {
      case 'seed':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-2 h-1" style={{ backgroundColor: colors.leaf }} />
          </div>
        );
      case 'growth':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-7" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 -ml-2.5 w-3 h-3" style={{ backgroundColor: colors.leaf }} />
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 ml-1.5 w-3 h-3" style={{ backgroundColor: colors.leaf }} />
          </div>
        );
      case 'bloom':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-10" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 -ml-2.5 w-3 h-3" style={{ backgroundColor: colors.leaf }} />
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 ml-1.5 w-3 h-3" style={{ backgroundColor: colors.leaf }} />
            {/* Hydrangea cluster */}
            <div className="absolute bottom-11 left-1/2 -translate-x-1/2 w-6 h-5">
              <div className="absolute top-0 left-0 w-2 h-2" style={{ backgroundColor: colors.flower }} />
              <div className="absolute top-0 left-2 w-2 h-2" style={{ backgroundColor: colors.flower }} />
              <div className="absolute top-0 right-0 w-2 h-2" style={{ backgroundColor: colors.flower }} />
              <div className="absolute bottom-0 left-0 w-2 h-2" style={{ backgroundColor: colors.flower }} />
              <div className="absolute bottom-0 left-2 w-2 h-2" style={{ backgroundColor: colors.accent }} />
              <div className="absolute bottom-0 right-0 w-2 h-2" style={{ backgroundColor: colors.flower }} />
            </div>
          </div>
        );
      case 'wilt':
        return (
          <div className="relative w-16 h-16 opacity-70">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-10" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-4 h-3" style={{ backgroundColor: '#A0B0C0' }} />
          </div>
        );
      case 'gone':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-3" style={{ backgroundColor: colors.stem }} />
          </div>
        );
    }
  };

  // 向日葵 (July)
  const renderSunflower = () => {
    switch (state) {
      case 'seed':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-2 h-1" style={{ backgroundColor: colors.leaf }} />
          </div>
        );
      case 'growth':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-2 h-7" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 -ml-3 w-2.5 h-2.5" style={{ backgroundColor: colors.leaf }} />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 ml-2 w-2.5 h-2.5" style={{ backgroundColor: colors.leaf }} />
          </div>
        );
      case 'bloom':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-2 h-11" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 -ml-3 w-2.5 h-2.5" style={{ backgroundColor: colors.leaf }} />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 ml-2 w-2.5 h-2.5" style={{ backgroundColor: colors.leaf }} />
            {/* Sunflower */}
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-7 h-7">
              {/* Petals */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2" style={{ backgroundColor: colors.flower }} />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2" style={{ backgroundColor: colors.flower }} />
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-2" style={{ backgroundColor: colors.flower }} />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2" style={{ backgroundColor: colors.flower }} />
              <div className="absolute top-1 left-1 w-2 h-2" style={{ backgroundColor: colors.flower }} />
              <div className="absolute top-1 right-1 w-2 h-2" style={{ backgroundColor: colors.flower }} />
              <div className="absolute bottom-1 left-1 w-2 h-2" style={{ backgroundColor: colors.flower }} />
              <div className="absolute bottom-1 right-1 w-2 h-2" style={{ backgroundColor: colors.flower }} />
              {/* Center */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3" style={{ backgroundColor: colors.accent }} />
            </div>
          </div>
        );
      case 'wilt':
        return (
          <div className="relative w-16 h-16 opacity-70">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-2 h-11" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 ml-2 w-4 h-4" style={{ backgroundColor: '#C0A060' }} />
          </div>
        );
      case 'gone':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-2 h-3" style={{ backgroundColor: colors.stem }} />
          </div>
        );
    }
  };

  // 蓮花 (August)
  const renderLotus = () => {
    switch (state) {
      case 'seed':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-2" style={{ backgroundColor: '#6B9DAA' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-2 h-1" style={{ backgroundColor: colors.leaf }} />
          </div>
        );
      case 'growth':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-2" style={{ backgroundColor: '#6B9DAA' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-6" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 -ml-4 w-4 h-1" style={{ backgroundColor: colors.leaf }} />
          </div>
        );
      case 'bloom':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-2" style={{ backgroundColor: '#6B9DAA' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-9" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 -ml-4 w-5 h-1.5" style={{ backgroundColor: colors.leaf }} />
            {/* Lotus flower */}
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 w-6 h-5">
              <div className="absolute bottom-0 left-0 w-2 h-3" style={{ backgroundColor: colors.flower }} />
              <div className="absolute bottom-0 left-2 w-2 h-4" style={{ backgroundColor: colors.flower }} />
              <div className="absolute bottom-0 right-0 w-2 h-3" style={{ backgroundColor: colors.flower }} />
              <div className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5" style={{ backgroundColor: colors.accent }} />
            </div>
          </div>
        );
      case 'wilt':
        return (
          <div className="relative w-16 h-16 opacity-70">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-2" style={{ backgroundColor: '#6B9DAA' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-9" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-9 left-1/2 -translate-x-1/2 ml-1 w-3 h-2" style={{ backgroundColor: '#D0C0B0' }} />
          </div>
        );
      case 'gone':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-10 h-2" style={{ backgroundColor: '#6B9DAA' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-2" style={{ backgroundColor: colors.stem }} />
          </div>
        );
    }
  };

  // 桂花 (September)
  const renderOsmanthus = () => {
    switch (state) {
      case 'seed':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-2" style={{ backgroundColor: colors.stem }} />
          </div>
        );
      case 'growth':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-8" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 -ml-2 w-2 h-3" style={{ backgroundColor: colors.leaf }} />
            <div className="absolute bottom-7 left-1/2 -translate-x-1/2 ml-1.5 w-2 h-3" style={{ backgroundColor: colors.leaf }} />
          </div>
        );
      case 'bloom':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-11" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 -ml-2.5 w-2.5 h-4" style={{ backgroundColor: colors.leaf }} />
            <div className="absolute bottom-7 left-1/2 -translate-x-1/2 ml-1.5 w-2.5 h-4" style={{ backgroundColor: colors.leaf }} />
            {/* Osmanthus tiny flowers */}
            <div className="absolute bottom-11 left-1/2 -translate-x-1/2 -ml-1 w-1 h-1" style={{ backgroundColor: colors.flower }} />
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 ml-1 w-1 h-1" style={{ backgroundColor: colors.flower }} />
            <div className="absolute bottom-9 left-1/2 -translate-x-1/2 w-1 h-1" style={{ backgroundColor: colors.flower }} />
          </div>
        );
      case 'wilt':
        return (
          <div className="relative w-16 h-16 opacity-70">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-11" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 -ml-2.5 w-2.5 h-4" style={{ backgroundColor: '#7A8A6A' }} />
          </div>
        );
      case 'gone':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-3" style={{ backgroundColor: colors.stem }} />
          </div>
        );
    }
  };

  // 菊花 (October)
  const renderChrysanthemum = () => {
    switch (state) {
      case 'seed':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-2 h-1" style={{ backgroundColor: colors.leaf }} />
          </div>
        );
      case 'growth':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-7" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 -ml-2 w-2 h-2" style={{ backgroundColor: colors.leaf }} />
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 ml-1.5 w-2 h-2" style={{ backgroundColor: colors.leaf }} />
          </div>
        );
      case 'bloom':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-10" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 -ml-2 w-2 h-2" style={{ backgroundColor: colors.leaf }} />
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 ml-1.5 w-2 h-2" style={{ backgroundColor: colors.leaf }} />
            {/* Chrysanthemum flower */}
            <div className="absolute bottom-11 left-1/2 -translate-x-1/2 w-6 h-6">
              {/* Many petals radiating */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1 h-2" style={{ backgroundColor: colors.flower }} />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1 h-2" style={{ backgroundColor: colors.flower }} />
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2 h-1" style={{ backgroundColor: colors.flower }} />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-1" style={{ backgroundColor: colors.flower }} />
              <div className="absolute top-1 left-1 w-1 h-1" style={{ backgroundColor: colors.flower }} />
              <div className="absolute top-1 right-1 w-1 h-1" style={{ backgroundColor: colors.flower }} />
              <div className="absolute bottom-1 left-1 w-1 h-1" style={{ backgroundColor: colors.flower }} />
              <div className="absolute bottom-1 right-1 w-1 h-1" style={{ backgroundColor: colors.flower }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2" style={{ backgroundColor: colors.accent }} />
            </div>
          </div>
        );
      case 'wilt':
        return (
          <div className="relative w-16 h-16 opacity-70">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-10" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 ml-1 w-4 h-3" style={{ backgroundColor: '#B08060' }} />
          </div>
        );
      case 'gone':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-3" style={{ backgroundColor: colors.stem }} />
          </div>
        );
    }
  };

  // 楓葉 (November)
  const renderMaple = () => {
    switch (state) {
      case 'seed':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-2" style={{ backgroundColor: colors.stem }} />
          </div>
        );
      case 'growth':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-8" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-7 left-1/2 -translate-x-1/2 -ml-2 w-2 h-2" style={{ backgroundColor: colors.leaf }} />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 ml-1.5 w-2 h-2" style={{ backgroundColor: colors.leaf }} />
          </div>
        );
      case 'bloom':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-11" style={{ backgroundColor: colors.stem }} />
            {/* Maple leaves */}
            <div className="absolute bottom-11 left-1/2 -translate-x-1/2 -ml-3 w-2.5 h-2.5" style={{ backgroundColor: colors.flower }} />
            <div className="absolute bottom-12 left-1/2 -translate-x-1/2 w-2.5 h-2.5" style={{ backgroundColor: colors.flower }} />
            <div className="absolute bottom-11 left-1/2 -translate-x-1/2 ml-2 w-2.5 h-2.5" style={{ backgroundColor: colors.flower }} />
            <div className="absolute bottom-9 left-1/2 -translate-x-1/2 -ml-1 w-2 h-2" style={{ backgroundColor: colors.accent }} />
          </div>
        );
      case 'wilt':
        return (
          <div className="relative w-16 h-16 opacity-70">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-11" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-8 left-1/2 -translate-x-1/2 ml-2 w-2 h-2" style={{ backgroundColor: '#8B6040' }} />
          </div>
        );
      case 'gone':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-3" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 ml-3 w-2 h-1" style={{ backgroundColor: '#A06040' }} />
          </div>
        );
    }
  };

  // 聖誕紅 (December)
  const renderPoinsettia = () => {
    switch (state) {
      case 'seed':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1 h-2" style={{ backgroundColor: colors.stem }} />
          </div>
        );
      case 'growth':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-7" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 -ml-2 w-2.5 h-2" style={{ backgroundColor: colors.leaf }} />
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 ml-1.5 w-2.5 h-2" style={{ backgroundColor: colors.leaf }} />
          </div>
        );
      case 'bloom':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-10" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 -ml-2 w-2.5 h-2" style={{ backgroundColor: colors.leaf }} />
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 ml-1.5 w-2.5 h-2" style={{ backgroundColor: colors.leaf }} />
            {/* Poinsettia bracts */}
            <div className="absolute bottom-11 left-1/2 -translate-x-1/2 w-7 h-6">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2.5" style={{ backgroundColor: colors.flower }} />
              <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2 h-2.5" style={{ backgroundColor: colors.flower }} />
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-2.5 h-2" style={{ backgroundColor: colors.flower }} />
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2.5 h-2" style={{ backgroundColor: colors.flower }} />
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2" style={{ backgroundColor: colors.accent }} />
            </div>
          </div>
        );
      case 'wilt':
        return (
          <div className="relative w-16 h-16 opacity-70">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-10" style={{ backgroundColor: colors.stem }} />
            <div className="absolute bottom-10 left-1/2 -translate-x-1/2 ml-1 w-3 h-3" style={{ backgroundColor: '#A06060' }} />
          </div>
        );
      case 'gone':
        return (
          <div className="relative w-16 h-16">
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-2" style={{ backgroundColor: '#8B7355' }} />
            <div className="absolute bottom-2 left-1/2 -translate-x-1/2 w-1.5 h-3" style={{ backgroundColor: colors.stem }} />
          </div>
        );
    }
  };

  const renderFlower = () => {
    switch (config.month) {
      case 1: return renderPlum();
      case 2: return renderCherry();
      case 3: return renderTulip();
      case 4: return renderWisteria();
      case 5: return renderRose();
      case 6: return renderHydrangea();
      case 7: return renderSunflower();
      case 8: return renderLotus();
      case 9: return renderOsmanthus();
      case 10: return renderChrysanthemum();
      case 11: return renderMaple();
      case 12: return renderPoinsettia();
      default: return null;
    }
  };

  return (
    <div className={`pixel-flower ${className}`}>
      {renderFlower()}
    </div>
  );
};
