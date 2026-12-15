import React from 'react';
import { Volume2, VolumeX, Pause, Flame, DollarSign, Clock, Users, BookOpen } from 'lucide-react';
import { sound } from '../utils/audio';

interface KitchenHUDProps {
  dayNumber: number;
  mode: 'campaign' | 'zen';
  revenue: number;
  targetRevenue: number;
  timeLeft: number;
  totalTime: number;
  customersServed: number;
  totalCustomers: number;
  comboCount: number;
  isMuted: boolean;
  onToggleMute: () => void;
  onPause: () => void;
  onOpenRecipes: () => void;
}

export const KitchenHUD: React.FC<KitchenHUDProps> = ({
  dayNumber,
  mode,
  revenue,
  targetRevenue,
  timeLeft,
  totalTime,
  customersServed,
  totalCustomers,
  comboCount,
  isMuted,
  onToggleMute,
  onPause,
  onOpenRecipes,
}) => {
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const revenueProgress = targetRevenue > 0 ? Math.min(100, (revenue / targetRevenue) * 100) : 100;
  const timeProgress = totalTime > 0 ? Math.max(0, (timeLeft / totalTime) * 100) : 100;

  return (
    <header className="w-full bg-[#1c140e]/95 border-b border-amber-900/50 px-4 py-2.5 text-stone-100 shadow-md select-none shrink-0 z-20">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
        {/* Left: Brand & Day info */}
        <div className="flex items-center gap-3">
          <div className="flex flex-col">
            <span className="font-display font-extrabold text-base md:text-lg text-amber-400 tracking-tight leading-tight">
              BẾP VIỆT & TRÀ SỮA
            </span>
            <div className="flex items-center gap-2 text-xs text-stone-400 font-mono">
              <span>{mode === 'campaign' ? `Ngày ${dayNumber}` : 'Chế Độ Tự Do'}</span>
              <span aria-hidden="true">·</span>
              <span className="hidden sm:inline">Phố Cổ Ẩm Thực</span>
            </div>
          </div>

          {/* Combo fire indicator if combo active */}
          {comboCount > 1 && (
            <div className="flex items-center gap-1.5 px-2.5 py-1 bg-gradient-to-r from-orange-600/90 to-amber-600/90 text-white rounded-lg font-bold text-xs shadow-lg animate-bounce">
              <Flame className="w-3.5 h-3.5 fill-current text-yellow-300" />
              <span className="font-mono">COMBO x{comboCount}</span>
            </div>
          )}
        </div>

        {/* Center: Live Metrics (Revenue, Target, Timer, Customers) */}
        <div className="flex items-center gap-4 md:gap-8">
          {/* Revenue */}
          <div className="flex flex-col items-center">
            <div className="flex items-center gap-1 text-xs text-amber-300 font-medium">
              <DollarSign className="w-3.5 h-3.5 text-amber-400" />
              <span>Doanh Thu</span>
            </div>
            <div className="text-sm md:text-base font-extrabold font-mono text-emerald-400 tabular-nums">
              {revenue.toLocaleString('vi-VN')} <span className="text-xs text-stone-300 font-normal">đ</span>
            </div>
            {mode === 'campaign' && (
              <div className="w-20 md:w-28 h-1 bg-stone-800 rounded-full overflow-hidden mt-0.5">
                <div
                  className="h-full bg-emerald-500 transition-all duration-300"
                  style={{ width: `${revenueProgress}%` }}
                />
              </div>
            )}
          </div>

          {/* Time Remaining (if campaign) */}
          {mode === 'campaign' && (
            <div className="flex flex-col items-center">
              <div className="flex items-center gap-1 text-xs text-stone-400 font-medium">
                <Clock className="w-3.5 h-3.5 text-amber-400" />
                <span>Thời Gian</span>
              </div>
              <div
                className={`text-sm md:text-base font-bold font-mono tabular-nums ${
                  timeLeft <= 15 ? 'text-red-400 animate-pulse' : 'text-stone-200'
                }`}
              >
                {formatTime(timeLeft)}
              </div>
              <div className="w-16 md:w-20 h-1 bg-stone-800 rounded-full overflow-hidden mt-0.5">
                <div
                  className={`h-full transition-all duration-300 ${
                    timeLeft <= 15 ? 'bg-red-500' : 'bg-amber-500'
                  }`}
                  style={{ width: `${timeProgress}%` }}
                />
              </div>
            </div>
          )}

          {/* Customers Count */}
          <div className="hidden sm:flex flex-col items-center">
            <div className="flex items-center gap-1 text-xs text-stone-400 font-medium">
              <Users className="w-3.5 h-3.5 text-amber-400" />
              <span>Khách</span>
            </div>
            <div className="text-sm md:text-base font-bold font-mono text-stone-200 tabular-nums">
              {customersServed}
              {mode === 'campaign' && <span className="text-stone-400 font-normal">/{totalCustomers}</span>}
            </div>
          </div>
        </div>

        {/* Right: Actions (Recipe book, Sound toggle, Pause) */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              sound.playButton();
              onOpenRecipes();
            }}
            className="p-2 text-stone-300 hover:text-amber-300 bg-stone-800/80 hover:bg-stone-700/80 rounded-lg transition-colors border border-amber-900/40"
            title="Sổ tay công thức"
          >
            <BookOpen className="w-4 h-4" />
          </button>
          <button
            onClick={onToggleMute}
            className="p-2 text-stone-300 hover:text-amber-300 bg-stone-800/80 hover:bg-stone-700/80 rounded-lg transition-colors border border-amber-900/40"
            title={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button
            onClick={() => {
              sound.playButton();
              onPause();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-stone-200 hover:text-white bg-stone-800/80 hover:bg-stone-700/90 rounded-lg transition-colors border border-amber-900/40"
            title="Tạm dừng game (Esc)"
          >
            <Pause className="w-3.5 h-3.5" />
            <span className="hidden md:inline">Tạm Dừng</span>
          </button>
        </div>
      </div>
    </header>
  );
};
