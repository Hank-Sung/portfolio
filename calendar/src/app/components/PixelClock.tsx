import React, { useState, useEffect } from 'react';

export const PixelClock: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const hours = currentTime.getHours().toString().padStart(2, '0');
  const minutes = currentTime.getMinutes().toString().padStart(2, '0');
  const seconds = currentTime.getSeconds().toString().padStart(2, '0');

  return (
    <div
      className="pixel-clock p-6 rounded-lg"
      style={{
        backgroundColor: 'rgba(139, 115, 85, 0.15)',
        border: '2px solid rgba(139, 115, 85, 0.3)',
      }}
    >
      <div className="text-xs opacity-60 mb-2 text-center" style={{ fontFamily: 'monospace' }}>
        ⏰ 當前時間
      </div>
      <div
        className="time-display text-center"
        style={{
          fontFamily: 'monospace',
          fontSize: '2.5rem',
          letterSpacing: '0.1em',
          color: '#6B7B4A',
        }}
      >
        {hours}:{minutes}:{seconds}
      </div>
      <div className="text-xs opacity-40 mt-2 text-center" style={{ fontFamily: 'monospace' }}>
        {currentTime.toLocaleDateString('zh-TW', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
          weekday: 'short',
        })}
      </div>
    </div>
  );
};
