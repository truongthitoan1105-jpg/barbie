import React from 'react';
import { Play, RotateCcw, Home, BookOpen, X } from 'lucide-react';
import { sound } from '../utils/audio';

interface PauseModalProps {
  onResume: () => void;
  onRestart: () => void;
  onHome: () => void;
  onOpenRecipes: () => void;
}

export const PauseModal: React.FC<PauseModalProps> = ({
  onResume,
  onRestart,
  onHome,
  onOpenRecipes,
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm select-none animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#1e150f] border border-amber-600/70 rounded-2xl shadow-2xl overflow-hidden p-6 text-stone-200">
        <div className="flex items-center justify-between pb-4 border-b border-amber-900/50">
          <h2 className="text-xl font-bold font-display text-amber-200">
            TẠM DỪNG BẾP NẤU
          </h2>
          <button
            onClick={() => {
              sound.playButton();
              onResume();
            }}
            className="p-1 text-stone-400 hover:text-white rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Shortcuts reminder */}
        <div className="my-5 p-3.5 bg-[#170f0a] rounded-xl border border-amber-950 text-xs space-y-1.5 font-mono text-stone-300">
          <div className="text-amber-400 font-bold mb-1">Phím Tắt Điều Khiển Nhanh:</div>
          <div><span className="text-amber-300 font-bold">1</span>: Bếp Phở Bò</div>
          <div><span className="text-amber-300 font-bold">2</span>: Quầy Bánh Mì Giòn</div>
          <div><span className="text-amber-300 font-bold">3</span>: Quầy Trà Sữa Boba</div>
          <div><span className="text-amber-300 font-bold">4</span>: Bếp Gỏi Cuốn Tôm Thịt</div>
          <div><span className="text-amber-300 font-bold">5</span>: Quầy Cà Phê Sữa Đá</div>
          <div><span className="text-amber-300 font-bold">Space / Enter</span>: Hoàn thành & Giao món</div>
          <div><span className="text-amber-300 font-bold">Esc</span>: Tạm dừng game</div>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col gap-2.5">
          <button
            onClick={() => {
              sound.playButton();
              onResume();
            }}
            className="w-full py-2.5 px-4 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-sm rounded-xl transition-all shadow-md flex items-center justify-center gap-2 active:scale-95"
          >
            <Play className="w-4 h-4 fill-current" />
            <span>Tiếp Tục Nấu Ăn</span>
          </button>

          <button
            onClick={() => {
              sound.playButton();
              onOpenRecipes();
            }}
            className="w-full py-2 px-4 bg-[#291b12] hover:bg-[#382519] border border-amber-800/40 text-amber-200 font-semibold text-xs rounded-xl transition-all flex items-center justify-center gap-2"
          >
            <BookOpen className="w-3.5 h-3.5 text-amber-400" />
            <span>Xem Sổ Tay Công Thức</span>
          </button>

          <button
            onClick={() => {
              sound.playButton();
              onRestart();
            }}
            className="w-full py-2 px-4 bg-stone-900/80 hover:bg-stone-800 text-stone-300 font-medium text-xs rounded-xl transition-all flex items-center justify-center gap-2 border border-stone-800"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Chơi Lại Từ Đầu</span>
          </button>

          <button
            onClick={() => {
              sound.playButton();
              onHome();
            }}
            className="w-full py-2 px-4 bg-stone-900/80 hover:bg-stone-800 text-stone-300 font-medium text-xs rounded-xl transition-all flex items-center justify-center gap-2 border border-stone-800"
          >
            <Home className="w-3.5 h-3.5" />
            <span>Về Màn Hình Chính</span>
          </button>
        </div>
      </div>
    </div>
  );
};
