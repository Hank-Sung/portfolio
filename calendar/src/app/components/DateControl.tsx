import React, { useState } from 'react';

interface DateControlProps {
  currentDate: Date;
  onDateChange: (date: Date) => void;
}

export const DateControl: React.FC<DateControlProps> = ({ currentDate, onDateChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleMonthChange = (monthDelta: number) => {
    const newDate = new Date(currentDate);
    newDate.setMonth(newDate.getMonth() + monthDelta);
    onDateChange(newDate);
  };

  const handleDayChange = (dayDelta: number) => {
    const newDate = new Date(currentDate);
    newDate.setDate(newDate.getDate() + dayDelta);
    onDateChange(newDate);
  };

  const resetToToday = () => {
    onDateChange(new Date());
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('zh-TW', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  };

  return (
    <div className="date-control fixed bottom-6 right-6 z-10">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="pixel-button px-4 py-2 rounded-lg shadow-lg transition-all hover:shadow-xl"
        style={{
          backgroundColor: 'rgba(139, 115, 85, 0.9)',
          color: '#FFF',
          border: '2px solid rgba(255, 255, 255, 0.3)',
          fontFamily: 'monospace',
        }}
      >
        {isOpen ? '✕' : '📅'} 時間控制
      </button>

      {isOpen && (
        <div
          className="mt-2 p-4 rounded-lg shadow-xl"
          style={{
            backgroundColor: 'rgba(232, 220, 200, 0.95)',
            border: '2px solid rgba(139, 115, 85, 0.5)',
            backdropFilter: 'blur(10px)',
          }}
        >
          <div className="mb-4 text-center text-sm" style={{ fontFamily: 'monospace' }}>
            {formatDate(currentDate)}
          </div>

          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleMonthChange(-1)}
                className="pixel-btn flex-1 px-3 py-1.5 rounded transition-all hover:opacity-80"
                style={{
                  backgroundColor: 'rgba(139, 115, 85, 0.6)',
                  color: '#FFF',
                  fontSize: '12px',
                }}
              >
                ◀ 上月
              </button>
              <button
                onClick={() => handleMonthChange(1)}
                className="pixel-btn flex-1 px-3 py-1.5 rounded transition-all hover:opacity-80"
                style={{
                  backgroundColor: 'rgba(139, 115, 85, 0.6)',
                  color: '#FFF',
                  fontSize: '12px',
                }}
              >
                下月 ▶
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={() => handleDayChange(-1)}
                className="pixel-btn flex-1 px-3 py-1.5 rounded transition-all hover:opacity-80"
                style={{
                  backgroundColor: 'rgba(107, 155, 90, 0.6)',
                  color: '#FFF',
                  fontSize: '12px',
                }}
              >
                ◀ 前一天
              </button>
              <button
                onClick={() => handleDayChange(1)}
                className="pixel-btn flex-1 px-3 py-1.5 rounded transition-all hover:opacity-80"
                style={{
                  backgroundColor: 'rgba(107, 155, 90, 0.6)',
                  color: '#FFF',
                  fontSize: '12px',
                }}
              >
                後一天 ▶
              </button>
            </div>

            <button
              onClick={resetToToday}
              className="pixel-btn w-full px-3 py-2 rounded transition-all hover:opacity-80"
              style={{
                backgroundColor: 'rgba(232, 93, 117, 0.6)',
                color: '#FFF',
                fontSize: '12px',
              }}
            >
              🏠 回到今天
            </button>
          </div>

          <div className="mt-3 pt-3 border-t text-xs opacity-60 text-center" style={{ borderColor: 'rgba(139, 115, 85, 0.3)' }}>
            使用時間控制查看花朵的成長變化
          </div>
        </div>
      )}
    </div>
  );
};
