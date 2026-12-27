import { useState } from 'react';
import { FlowerGarden } from './components/FlowerGarden';
import { DateControl } from './components/DateControl';
import { PixelClouds } from './components/PixelClouds';
import { WelcomeGuide } from './components/WelcomeGuide';
import { PixelClock } from './components/PixelClock';
import { CurrentFlowerInfo } from './components/CurrentFlowerInfo';

export default function App() {
  const [currentDate, setCurrentDate] = useState(new Date());

  // Get current month's flower info
  const currentMonth = currentDate.getMonth() + 1;
  const flowerNames: Record<number, string> = {
    1: '梅花', 2: '櫻花', 3: '鬱金香', 4: '紫藤',
    5: '玫瑰', 6: '繡球花', 7: '向日葵', 8: '蓮花',
    9: '桂花', 10: '菊花', 11: '楓葉', 12: '聖誕紅',
  };

  // Calculate current state
  const dayOfMonth = currentDate.getDate();
  const totalDays = new Date(currentDate.getFullYear(), currentMonth, 0).getDate();
  const progress = dayOfMonth / totalDays;
  
  let currentState: 'seed' | 'growth' | 'bloom' | 'wilt' | 'gone';
  if (progress < 0.15) currentState = 'seed';
  else if (progress < 0.35) currentState = 'growth';
  else if (progress < 0.75) currentState = 'bloom';
  else if (progress < 0.95) currentState = 'wilt';
  else currentState = 'gone';

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#E8DCC8] to-[#C8B8A8] relative">
      <PixelClouds />
      <WelcomeGuide />
      
      {/* Main Content: Left-Right Layout */}
      <div className="flex-1 flex items-center justify-center p-8 gap-8 max-w-7xl mx-auto w-full relative z-10">
        {/* Left Side: Flower Garden */}
        <div className="flex-shrink-0">
          <FlowerGarden currentDate={currentDate} />
        </div>

        {/* Right Side: Info Panel */}
        <div className="flex-1 max-w-md space-y-6">
          {/* Title */}
          <div className="text-center">
            <h1 
              className="text-5xl mb-2" 
              style={{ 
                fontFamily: 'monospace', 
                letterSpacing: '0.15em',
                color: '#6B5B4A',
              }}
            >
              花曆鼠
            </h1>
            <p className="opacity-60 text-sm">
              時間流逝 · 生命循環
            </p>
          </div>

          {/* Clock */}
          <PixelClock />

          {/* Current Flower Info */}
          <CurrentFlowerInfo 
            month={currentMonth}
            flowerName={flowerNames[currentMonth]}
            state={currentState}
          />
        </div>
      </div>

      <DateControl currentDate={currentDate} onDateChange={setCurrentDate} />
    </div>
  );
}