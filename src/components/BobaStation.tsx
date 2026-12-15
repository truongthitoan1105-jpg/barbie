import React, { useState } from 'react';
import { ActiveDishItem } from '../types/game';
import { INGREDIENTS_CATALOG } from '../data/recipes';
import { sound } from '../utils/audio';
import { Sparkles, Trash2, CheckCircle2, RotateCw } from 'lucide-react';

interface BobaStationProps {
  dish: ActiveDishItem | null;
  onAddIngredient: (ingredientId: string) => void;
  onFinishDish: () => void;
  onTrashDish: () => void;
}

export const BobaStation: React.FC<BobaStationProps> = ({
  dish,
  onAddIngredient,
  onFinishDish,
  onTrashDish,
}) => {
  const [isShaking, setIsShaking] = useState(false);
  const [shakeCount, setShakeCount] = useState(0);

  const ingredients = ['boba_pearls', 'boba_tea_base', 'boba_milk', 'boba_ice', 'boba_topping', 'boba_seal'];

  const hasIngredient = (id: string) => dish?.addedIngredients.includes(id);
  const isAllAdded = ingredients.every((id) => hasIngredient(id));

  const handleInteractiveShake = () => {
    sound.playBobaShake();
    setIsShaking(true);
    setShakeCount((prev) => prev + 1);
    setTimeout(() => {
      setIsShaking(false);
    }, 350);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row items-stretch justify-between gap-6 p-4 md:p-6 bg-[#211710] rounded-2xl border border-amber-900/60 shadow-2xl relative overflow-hidden">
      {/* Center: Live Boba Cup Display */}
      <div className="flex-1 flex flex-col items-center justify-center min-h-[260px] relative">
        <div className="text-xs font-mono uppercase text-amber-300/80 mb-2 tracking-wider flex items-center gap-1.5">
          <span>🧋</span>
          <span>Ly Trà Sữa Trân Châu Đang Pha Chế</span>
        </div>

        {/* Visual Boba Cup */}
        <div className={`relative w-48 h-56 flex flex-col items-center justify-end ${isShaking ? 'animate-shaking' : ''}`}>
          {/* Boba Cup Container */}
          <div className="w-36 h-48 bg-gradient-to-b from-white/10 via-white/5 to-white/15 rounded-b-3xl rounded-t-md border-2 border-amber-200/50 shadow-[0_10px_35px_rgba(0,0,0,0.7)] relative overflow-hidden flex flex-col justify-end p-1">
            {/* Straw (if sealed) */}
            {hasIngredient('boba_seal') && (
              <div className="absolute -top-6 right-8 w-3 h-14 bg-gradient-to-r from-pink-500 to-rose-600 rounded-t-full rotate-6 border border-pink-300 z-30 shadow-md animate-pop-in" />
            )}

            {/* Cup Sealing Lid */}
            {hasIngredient('boba_seal') && (
              <div className="absolute top-0 inset-x-0 h-4 bg-gradient-to-r from-pink-500/80 via-rose-400 to-pink-600/80 border-b border-pink-300 flex items-center justify-center z-20 animate-pop-in">
                <span className="text-[8px] font-bold text-white tracking-wider">ĐÃ DẬP MÀNG</span>
              </div>
            )}

            {/* Cheese Foam / Pudding Top Layer */}
            {hasIngredient('boba_topping') && (
              <div className="w-full h-8 bg-gradient-to-b from-[#fffbeb] to-[#fef3c7] rounded-sm border-b border-amber-200 shadow-md z-10 animate-pop-in flex items-center justify-center">
                <span className="text-[9px] font-bold text-amber-900/80">KEM CHEESE MACCHIATO</span>
              </div>
            )}

            {/* Ice Cubes Layer */}
            {hasIngredient('boba_ice') && (
              <div className="absolute top-10 inset-x-2 flex justify-around items-center z-10 animate-pop-in">
                <span className="w-4 h-4 rounded-sm bg-white/70 border border-white rotate-12 shadow-inner" />
                <span className="w-4 h-4 rounded-sm bg-white/60 border border-white -rotate-6 shadow-inner" />
                <span className="w-3.5 h-3.5 rounded-sm bg-white/80 border border-white rotate-45 shadow-inner" />
              </div>
            )}

            {/* Liquid Fill Body (Milk + Tea blend) */}
            <div
              className={`w-full transition-all duration-500 rounded-b-2xl relative flex flex-col justify-end overflow-hidden ${
                hasIngredient('boba_milk') && hasIngredient('boba_tea_base')
                  ? 'h-36 bg-gradient-to-b from-[#c48e58] to-[#8c5225]'
                  : hasIngredient('boba_tea_base')
                  ? 'h-28 bg-gradient-to-b from-[#6b2509] to-[#3a1304]'
                  : hasIngredient('boba_milk')
                  ? 'h-24 bg-gradient-to-b from-[#fef3c7] to-[#fde68a]'
                  : 'h-8 bg-transparent'
              }`}
            >
              {/* Boba Pearls sitting at bottom */}
              {hasIngredient('boba_pearls') && (
                <div className="w-full pb-2 px-1 flex flex-wrap justify-center gap-1 z-10 animate-pop-in">
                  <span className="w-3.5 h-3.5 rounded-full bg-zinc-950 border border-amber-950 shadow-inner" />
                  <span className="w-3 h-3 rounded-full bg-black border border-stone-900 shadow-inner" />
                  <span className="w-3.5 h-3.5 rounded-full bg-zinc-900 border border-amber-950 shadow-inner" />
                  <span className="w-3 h-3 rounded-full bg-black border border-stone-900 shadow-inner" />
                  <span className="w-3.5 h-3.5 rounded-full bg-zinc-950 border border-amber-950 shadow-inner" />
                  <span className="w-3 h-3 rounded-full bg-black border border-stone-900 shadow-inner" />
                </div>
              )}
            </div>

            {/* Empty Cup Label */}
            {!dish || dish.addedIngredients.length === 0 ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-xs text-amber-200/50">
                <span>🥤 Ly trống</span>
                <span className="text-[10px] text-stone-400 mt-1">Bấm trân châu để múc</span>
              </div>
            ) : null}
          </div>
        </div>

        {/* Shake & Action Buttons */}
        <div className="flex items-center gap-3 mt-4">
          <button
            onClick={() => {
              sound.playTrash();
              onTrashDish();
            }}
            disabled={!dish || dish.addedIngredients.length === 0}
            className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-stone-400 hover:text-red-400 bg-stone-900/60 hover:bg-stone-800 rounded-lg border border-stone-700/60 transition-colors disabled:opacity-30 disabled:pointer-events-none"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Làm Lại</span>
          </button>

          {/* Mini Interactive Shaker Tool Button */}
          {hasIngredient('boba_tea_base') && (
            <button
              onClick={handleInteractiveShake}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-amber-300 bg-amber-950/80 hover:bg-amber-900 border border-amber-600/50 rounded-lg transition-all active:scale-90"
              title="Lắc đều ly trà sữa"
            >
              <RotateCw className={`w-3.5 h-3.5 ${isShaking ? 'animate-spin' : ''}`} />
              <span>Lắc Bình ({shakeCount})</span>
            </button>
          )}

          <button
            onClick={() => {
              sound.playServeBell();
              onFinishDish();
            }}
            disabled={!dish || dish.addedIngredients.length === 0 || dish.isReady}
            className={`flex items-center gap-2 px-5 py-2 text-xs md:text-sm font-bold rounded-xl transition-all ${
              dish?.isReady
                ? 'bg-emerald-500 text-stone-950 shadow-[0_0_20px_rgba(16,185,129,0.5)] cursor-default'
                : isAllAdded
                ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 hover:scale-105 active:scale-95 shadow-lg'
                : 'bg-amber-800/40 text-amber-200/80 hover:bg-amber-700/60 border border-amber-600/40'
            } disabled:opacity-40 disabled:pointer-events-none`}
          >
            {dish?.isReady ? (
              <>
                <CheckCircle2 className="w-4 h-4" />
                <span>Món Đã Sẵn Sàng Phục Vụ!</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 fill-current" />
                <span>{isAllAdded ? 'Dập Nắp Giao Ly' : 'Xong Ly Này'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Right: Ingredient list */}
      <div className="w-full md:w-72 flex flex-col justify-center bg-[#170f0a] p-4 rounded-xl border border-amber-900/50">
        <div className="text-xs font-bold text-amber-200 uppercase tracking-wide mb-3 flex items-center justify-between">
          <span>Nguyên Liệu Trà Sữa</span>
          <span className="text-[11px] font-mono text-stone-400">
            {dish ? `${dish.addedIngredients.length}/${ingredients.length}` : '0/6'}
          </span>
        </div>

        <div className="flex flex-col gap-2">
          {ingredients.map((ingId, idx) => {
            const ing = INGREDIENTS_CATALOG[ingId];
            const added = hasIngredient(ingId);

            return (
              <button
                key={ingId}
                onClick={() => {
                  if (ingId === 'boba_tea_base' || ingId === 'boba_milk') {
                    sound.playPour();
                  } else if (ingId === 'boba_pearls' || ingId === 'boba_ice') {
                    sound.playIngredientAdd();
                  } else if (ingId === 'boba_seal') {
                    sound.playButton();
                  } else {
                    sound.playIngredientAdd();
                  }
                  onAddIngredient(ingId);
                }}
                disabled={added}
                className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs font-medium border transition-all ${
                  added
                    ? 'bg-emerald-950/40 border-emerald-600/50 text-emerald-300 opacity-80 cursor-default'
                    : 'bg-[#291b12] hover:bg-[#3a261a] border-amber-800/40 text-amber-100 hover:scale-[1.02] active:scale-95 shadow-sm'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-base">{ing?.icon}</span>
                  <div className="flex flex-col text-left">
                    <span className="font-semibold">{ing?.vietnameseName}</span>
                    <span className="text-[10px] text-stone-400 font-mono">
                      Bước {idx + 1}
                    </span>
                  </div>
                </div>

                {added ? (
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                ) : (
                  <span className="text-[11px] font-bold text-amber-400 px-2 py-0.5 bg-amber-950 rounded border border-amber-800">
                    + Cho vào
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
