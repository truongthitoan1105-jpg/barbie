import React, { useEffect } from 'react';
import { Volume2, VolumeX, BookOpen, Sparkles, ChefHat, Play } from 'lucide-react';
import { sound } from '../utils/audio';

interface TitleScreenProps {
  onStartGame: (mode: 'campaign' | 'zen') => void;
  onOpenRecipes: () => void;
  isMuted: boolean;
  onToggleMute: () => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  onStartGame,
  onOpenRecipes,
  isMuted,
  onToggleMute,
}) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        e.preventDefault();
        sound.playButton();
        onStartGame('campaign');
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onStartGame]);

  return (
    <div className="relative w-full h-screen overflow-hidden flex flex-col justify-between p-6 md:p-10 bg-radial from-[#241712] via-[#160f0c] to-[#0a0705] text-[#f5ede4]">
      {/* Decorative Vietnamese street lantern ambience */}
      <div className="absolute top-0 left-0 right-0 h-40 pointer-events-none flex justify-around opacity-75">
        <div className="flex flex-col items-center">
          <div className="w-0.5 h-12 bg-amber-700/60" />
          <div className="w-10 h-14 rounded-full bg-red-600/80 shadow-[0_0_35px_rgba(220,38,38,0.7)] border border-amber-300/40 animate-pulse" />
          <div className="w-1 h-3 bg-amber-400" />
        </div>
        <div className="flex flex-col items-center -mt-2">
          <div className="w-0.5 h-14 bg-amber-700/60" />
          <div className="w-12 h-16 rounded-full bg-amber-500/80 shadow-[0_0_40px_rgba(245,158,11,0.6)] border border-amber-200/50" />
          <div className="w-1 h-3 bg-amber-300" />
        </div>
        <div className="flex flex-col items-center">
          <div className="w-0.5 h-10 bg-amber-700/60" />
          <div className="w-9 h-12 rounded-full bg-orange-600/80 shadow-[0_0_30px_rgba(234,88,12,0.6)] border border-amber-300/40 animate-pulse" />
          <div className="w-1 h-3 bg-amber-400" />
        </div>
        <div className="hidden md:flex flex-col items-center">
          <div className="w-0.5 h-16 bg-amber-700/60" />
          <div className="w-11 h-14 rounded-full bg-red-600/80 shadow-[0_0_35px_rgba(220,38,38,0.7)] border border-amber-300/40" />
          <div className="w-1 h-3 bg-amber-400" />
        </div>
      </div>

      {/* Top action row */}
      <div className="relative z-10 flex items-center justify-between">
        <div className="flex items-center gap-2 text-xs tracking-wider uppercase text-amber-300/80 font-mono">
          <ChefHat className="w-4 h-4 text-amber-400" />
          <span>Bếp Việt Truyền Thống · Trà Sữa Đậm Vị</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              sound.playButton();
              onOpenRecipes();
            }}
            className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold bg-amber-950/60 hover:bg-amber-900/80 border border-amber-700/40 rounded-lg text-amber-200 transition-all hover:scale-105 active:scale-95"
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>Sổ Tay Công Thức</span>
          </button>
          <button
            onClick={onToggleMute}
            className="p-2 bg-amber-950/60 hover:bg-amber-900/80 border border-amber-700/40 rounded-lg text-amber-300 transition-all hover:scale-105 active:scale-95"
            title={isMuted ? 'Bật âm thanh' : 'Tắt âm thanh'}
          >
            {isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Centerpiece Hero */}
      <div className="relative z-10 flex flex-col items-center justify-center my-auto text-center px-4">
        {/* Animated Bespoke SVG Title Lockup */}
        <div className="relative mb-6">
          <div className="text-amber-400/90 text-sm md:text-base font-semibold tracking-widest uppercase mb-1">
            Ẩm Thực Phố Phường Sài Gòn & Hà Nội
          </div>
          <h1 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight font-display text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-300 to-amber-600 drop-shadow-[0_4px_16px_rgba(217,119,6,0.5)]">
            QUÁN BẾP VIỆT
          </h1>
          <div className="flex items-center justify-center gap-3 mt-1">
            <span className="h-0.5 w-12 bg-gradient-to-r from-transparent to-amber-500/60" />
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-amber-200 font-display tracking-wide">
              & TRÀ SỮA RUSH
            </h2>
            <span className="h-0.5 w-12 bg-gradient-to-l from-transparent to-amber-500/60" />
          </div>
          <p className="mt-3 text-sm md:text-base text-amber-100/70 max-w-lg mx-auto">
            Nấu Phở Bò nghi ngút khói, kẹp Bánh Mì giòn rụm, lắc Trà Sữa boba đường đen dẻo dai và phục vụ thực khách giờ cao điểm!
          </p>
        </div>

        {/* Center illustration: Steaming Pho Bowl & Tall Boba Cup */}
        <div className="relative flex items-center justify-center gap-6 my-2">
          {/* Steaming Pho Bowl Illustration */}
          <div className="relative flex flex-col items-center">
            {/* Steam trails */}
            <div className="absolute -top-7 flex gap-2">
              <span className="w-1.5 h-6 bg-white/40 rounded-full animate-steam-1 blur-[1px]" />
              <span className="w-2 h-7 bg-white/50 rounded-full animate-steam-2 blur-[1px]" />
              <span className="w-1.5 h-5 bg-white/40 rounded-full animate-steam-3 blur-[1px]" />
            </div>
            <div className="w-28 h-20 bg-gradient-to-b from-amber-700 to-amber-950 rounded-b-full border-4 border-amber-400/80 shadow-[0_8px_30px_rgba(0,0,0,0.7)] flex flex-col items-center justify-start overflow-hidden pt-1 relative">
              {/* Soup surface */}
              <div className="w-24 h-6 bg-amber-600/90 rounded-full border-2 border-amber-300 flex items-center justify-center gap-1 shadow-inner">
                <span className="w-4 h-2 bg-red-700 rounded-sm" title="Thịt bò" />
                <span className="w-2 h-2 bg-emerald-500 rounded-full" title="Hành lá" />
                <span className="w-5 h-1.5 bg-amber-100 rounded-full" title="Bánh phở" />
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full" title="Ớt" />
              </div>
              <div className="absolute bottom-1 text-[10px] font-bold text-amber-200/60 tracking-wider">PHỞ BÒ</div>
            </div>
          </div>

          {/* Boba Cup Illustration */}
          <div className="relative flex flex-col items-center animate-float">
            <div className="w-16 h-28 bg-gradient-to-b from-amber-100/20 via-amber-800/60 to-amber-950/90 rounded-b-2xl rounded-t-sm border-2 border-amber-200/60 shadow-[0_8px_30px_rgba(0,0,0,0.7)] relative overflow-hidden flex flex-col justify-between p-1">
              {/* Straw */}
              <div className="absolute -top-6 right-6 w-3 h-10 bg-pink-500/90 rounded-t-full rotate-6 border border-pink-300" />
              {/* Milk foam top */}
              <div className="w-full h-4 bg-amber-100/90 rounded-sm shadow-sm" />
              {/* Tea body */}
              <div className="w-full flex-1 flex flex-col justify-end items-center pb-2">
                {/* Boba pearls */}
                <div className="flex flex-wrap justify-center gap-1 px-1">
                  <div className="w-2.5 h-2.5 bg-black rounded-full border border-amber-900" />
                  <div className="w-2.5 h-2.5 bg-zinc-900 rounded-full border border-amber-900" />
                  <div className="w-3 h-3 bg-black rounded-full border border-amber-900" />
                  <div className="w-2.5 h-2.5 bg-zinc-950 rounded-full border border-amber-900" />
                  <div className="w-3 h-3 bg-black rounded-full border border-amber-900" />
                </div>
              </div>
            </div>
            <span className="text-[10px] font-bold text-amber-200/70 mt-1">TRÀ SỮA</span>
          </div>

          {/* Crispy Banh Mi Illustration */}
          <div className="hidden sm:flex flex-col items-center">
            <div className="w-24 h-12 bg-gradient-to-r from-amber-600 via-amber-500 to-amber-700 rounded-full border-2 border-amber-300 shadow-[0_8px_25px_rgba(0,0,0,0.6)] flex items-center justify-center relative overflow-hidden">
              <div className="w-20 h-2.5 bg-amber-900/90 rounded-full flex items-center gap-1 px-1">
                <span className="w-3 h-1.5 bg-red-700 rounded" />
                <span className="w-3 h-1.5 bg-emerald-600 rounded" />
                <span className="w-3 h-1.5 bg-orange-500 rounded" />
                <span className="w-3 h-1.5 bg-amber-200 rounded" />
              </div>
            </div>
            <span className="text-[10px] font-bold text-amber-200/70 mt-1">BÁNH MÌ</span>
          </div>
        </div>

        {/* Primary CTA Buttons */}
        <div className="flex flex-col sm:flex-row items-center gap-3 mt-6">
          <button
            onClick={() => {
              sound.playButton();
              onStartGame('campaign');
            }}
            className="group relative px-8 py-3.5 bg-gradient-to-r from-amber-500 via-amber-600 to-orange-600 hover:from-amber-400 hover:via-amber-500 hover:to-orange-500 text-stone-950 font-extrabold text-base rounded-xl shadow-[0_8px_30px_rgba(245,158,11,0.4)] transition-all hover:scale-105 active:scale-95 flex items-center gap-3"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>MỞ QUÁN NGAY (CHIẾN DỊCH)</span>
            <span className="hidden md:inline text-xs font-mono px-2 py-0.5 bg-stone-950/20 text-stone-950 rounded">
              Enter / Space
            </span>
          </button>

          <button
            onClick={() => {
              sound.playButton();
              onStartGame('zen');
            }}
            className="px-6 py-3.5 bg-stone-900/80 hover:bg-stone-800/90 border border-amber-600/50 hover:border-amber-400 text-amber-200 font-bold text-sm rounded-xl transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span>Chế Độ Tự Do (Zen)</span>
          </button>
        </div>
      </div>

      {/* Control hint line (Game Craft Guideline: single flat control-hint line) */}
      <div className="relative z-10 text-center py-2 text-xs md:text-sm text-amber-200/60 font-mono tracking-wider border-t border-amber-900/40">
        1-5 Chọn Trạm Bếp · Click Thêm Nguyên Liệu · Space Giao Món · Esc Tạm Dừng
      </div>
    </div>
  );
};
