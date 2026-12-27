import React from 'react';

export const PixelClouds: React.FC = () => {
  const clouds = [
    { size: 'large', top: '10%', left: '5%', delay: '0s', duration: '60s' },
    { size: 'medium', top: '20%', left: '80%', delay: '10s', duration: '70s' },
    { size: 'small', top: '5%', left: '60%', delay: '20s', duration: '50s' },
    { size: 'medium', top: '15%', left: '30%', delay: '15s', duration: '65s' },
  ];

  const renderCloud = (size: string) => {
    const scale = size === 'large' ? 1.2 : size === 'medium' ? 1 : 0.8;
    const opacity = size === 'large' ? 0.15 : size === 'medium' ? 0.12 : 0.1;

    return (
      <div className="relative" style={{ transform: `scale(${scale})`, opacity }}>
        {/* Pixel cloud shape */}
        <div className="relative w-16 h-10">
          {/* Bottom row */}
          <div className="absolute bottom-0 left-2 w-12 h-3" style={{ backgroundColor: '#FFF' }} />
          {/* Middle row */}
          <div className="absolute bottom-3 left-1 w-14 h-3" style={{ backgroundColor: '#FFF' }} />
          {/* Top bumps */}
          <div className="absolute bottom-6 left-3 w-3 h-3" style={{ backgroundColor: '#FFF' }} />
          <div className="absolute bottom-6 left-7 w-3 h-3" style={{ backgroundColor: '#FFF' }} />
          <div className="absolute bottom-6 left-11 w-3 h-3" style={{ backgroundColor: '#FFF' }} />
        </div>
      </div>
    );
  };

  return (
    <div className="pixel-clouds fixed inset-0 pointer-events-none overflow-hidden">
      {clouds.map((cloud, index) => (
        <div
          key={index}
          className="cloud-float absolute"
          style={{
            top: cloud.top,
            left: cloud.left,
            animationDelay: cloud.delay,
            animationDuration: cloud.duration,
          }}
        >
          {renderCloud(cloud.size)}
        </div>
      ))}
    </div>
  );
};
