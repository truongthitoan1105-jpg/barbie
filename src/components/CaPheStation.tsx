import React, { useState } from 'react';
import { ActiveDishItem } from '../types/game';
import { INGREDIENTS_CATALOG } from '../data/recipes';
import { sound } from '../utils/audio';
import { Sparkles, Trash2, CheckCircle2, RotateCw } from 'lucide-react';

interface CaPheStationProps {
  dish: ActiveDishItem | null;
  onAddIngredient: (ingredientId: string) => void;
  onFinishDish: () => void;
  onTrashDish: () => void;
}

export const CaPheStation: React.FC<CaPheStationProps> = ({
  dish,
  onAddIngredient,
  onFinishDish,
  onTrashDish,
}) => {
  const [isStirring, setIsStirring] = useState(false);
  const ingredients = ['coffee_milk', 'coffee_espresso', 'coffee_ice', 'coffee_stir'];

  const hasIngredient = (id: string) => dish?.addedIngredients.includes(id);
  const isAllAdded = ingredients.every((id) => hasIngredient(id));

  const handleStir = () => {
    sound.playPour();
    setIsStirring(true);
    setTimeout(() => setIsStirring(false), 400);
  };

  return (
    <div className="flex-1 flex flex-col md:flex-row items-stretch justify-between gap-6 p-4 md:p-6 bg-[#211710] rounded-2xl border border-amber-900/60 shadow-2xl relative overflow-hidden">
      {/* Center: Live Vietnamese Drip Coffee Glass */}
      <div className="flex-1 flex flex-col items-center justify-center min-h-[260px] relative">
        <div className="text-xs font-mono uppercase text-amber-300/80 mb-2 tracking-wider flex items-center gap-1.5">
          <span>☕</span>
          <span>Ly Cà Phê Sữa Đá Sài Gòn</span>
        </div>

        {/* Visual Coffee Glass with Phin or Stirred */}
        <div className="relative w-44 h-56 flex flex-col items-center justify-end">
          {/* Glass */}
          <div className="w-32 h-44 bg-white/10 rounded-b-2xl border-2 border-amber-200/40 shadow-2xl relative overflow-hidden flex flex-col justify-end p-1">
            {/* Ice Cubes */}
            {hasIngredient('coffee_ice') && (
              <div className="absolute top-6 inset-x-2 flex justify-around items-center z-20 animate-pop-in">
                <span className="w-4 h-4 rounded-sm bg-white/70 border border-white rotate-12 shadow-sm" />
                <span className="w-4 h-4 rounded-sm bg-white/60 border border-white -rotate-12 shadow-sm" />
                <span className="w-3.5 h-3.5 rounded-sm bg-white/80 border border-white rotate-45 shadow-sm" />
              </div>
            )}

            {/* Coffee Body */}
            {hasIngredient('coffee_stir') ? (
              /* Stirred Golden Caramel Milk Coffee */
              <div
                className={`w-full h-36 bg-gradient-to-b from-[#b37035] via-[#8c4d1d] to-[#61320d] rounded-b-xl relative flex items-center justify-center animate-pop-in ${
                  isStirring ? 'animate-shaking' : ''
                }`}
              >
                <div className="text-[10px] font-bold text-amber-100/90 tracking-wide text-center px-1">
                  CÀ PHÊ SỮA SÓNG SÁNH
                </div>
              </div>
            ) : (
              /* Layered: Condensed Milk bottom + Dark Robusta Top */
              <div className="w-full flex flex-col justify-end">
                {hasIngredient('coffee_espresso') && (
                  <div className="w-full h-24 bg-gradient-to-b from-[#2b140a] to-[#1a0a04] animate-pop-in flex items-center justify-center">
                    <span className="text-[9px] text-amber-300/60 font-mono">Robusta Đậm Đặc</span>
                  </div>
                )}
                {hasIngredient('coffee_milk') && (
                  <div className="w-full h-10 bg-gradient-to-b from-[#fef08a] to-[#fde047] rounded-b-xl animate-pop-in flex items-center justify-center">
                    <span className="text-[9px] font-bold text-amber-950">SỮA ĐẶC</span>
                  </div>
                )}
              </div>
            )}

            {/* Empty Glass */}
            {!dish || dish.addedIngredients.length === 0 ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center text-xs text-amber-200/50">
                <span>☕ Ly thủy tinh</span>
                <span className="text-[10px] text-stone-400 mt-1">Bấm sữa đặc để rót đáy ly</span>
              </div>
            ) : null}
          </div>
        </div>

        {/* Action button row */}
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

          {hasIngredient('coffee_espresso') && (
            <button
              onClick={handleStir}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold text-amber-300 bg-amber-950/80 hover:bg-amber-900 border border-amber-600/50 rounded-lg transition-all active:scale-90"
              title="Khuấy đều ly cà phê"
            >
              <RotateCw className={`w-3.5 h-3.5 ${isStirring ? 'animate-spin' : ''}`} />
              <span>Khuấy Bọt</span>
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
                <span>{isAllAdded ? 'Giao Ly Cà Phê' : 'Xong Ly Này'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Right: Ingredient list */}
      <div className="w-full md:w-72 flex flex-col justify-center bg-[#170f0a] p-4 rounded-xl border border-amber-900/50">
        <div className="text-xs font-bold text-amber-200 uppercase tracking-wide mb-3 flex items-center justify-between">
          <span>Nguyên Liệu Cà Phê Sữa</span>
          <span className="text-[11px] font-mono text-stone-400">
            {dish ? `${dish.addedIngredients.length}/${ingredients.length}` : '0/4'}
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
                  if (ingId === 'coffee_espresso' || ingId === 'coffee_milk') {
                    sound.playPour();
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
