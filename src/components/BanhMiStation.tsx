import React from 'react';
import { ActiveDishItem } from '../types/game';
import { INGREDIENTS_CATALOG } from '../data/recipes';
import { sound } from '../utils/audio';
import { Sparkles, Trash2, CheckCircle2 } from 'lucide-react';

interface BanhMiStationProps {
  dish: ActiveDishItem | null;
  onAddIngredient: (ingredientId: string) => void;
  onFinishDish: () => void;
  onTrashDish: () => void;
}

export const BanhMiStation: React.FC<BanhMiStationProps> = ({
  dish,
  onAddIngredient,
  onFinishDish,
  onTrashDish,
}) => {
  const ingredients = ['bread_toast', 'bread_pate', 'bread_meat', 'bread_pickles', 'bread_sauce'];

  const hasIngredient = (id: string) => dish?.addedIngredients.includes(id);
  const isAllAdded = ingredients.every((id) => hasIngredient(id));

  return (
    <div className="flex-1 flex flex-col md:flex-row items-stretch justify-between gap-6 p-4 md:p-6 bg-[#211710] rounded-2xl border border-amber-900/60 shadow-2xl relative overflow-hidden">
      {/* Center: Live Bánh Mì Prep View */}
      <div className="flex-1 flex flex-col items-center justify-center min-h-[260px] relative">
        <div className="text-xs font-mono uppercase text-amber-300/80 mb-2 tracking-wider flex items-center gap-1.5">
          <span>🥖</span>
          <span>Bánh Mì Sài Gòn Đang Kẹp Nhân</span>
        </div>

        {/* Visual Bánh Mì */}
        <div className="relative w-72 h-44 flex items-center justify-center">
          {hasIngredient('bread_toast') ? (
            <div className="relative w-64 h-28 flex flex-col items-center justify-center animate-pop-in">
              {/* Baguette Top Crust */}
              <div className="w-60 h-10 bg-gradient-to-r from-amber-700 via-amber-500 to-amber-700 rounded-t-full border-2 border-amber-300 shadow-md relative overflow-hidden flex items-center justify-around px-4">
                <div className="w-8 h-1 bg-amber-900/40 rounded-full rotate-12" />
                <div className="w-10 h-1 bg-amber-900/40 rounded-full rotate-6" />
                <div className="w-8 h-1 bg-amber-900/40 rounded-full -rotate-6" />
              </div>

              {/* Baguette Fillings Middle Layer */}
              <div className="w-56 h-12 bg-[#2d1b13] border-x-2 border-amber-700 relative flex items-center justify-between px-2 overflow-hidden shadow-inner">
                {/* Pate layer */}
                {hasIngredient('bread_pate') && (
                  <div className="absolute inset-x-0 bottom-0 h-4 bg-gradient-to-r from-amber-950 via-[#451e11] to-amber-950 opacity-90 animate-pop-in flex items-center justify-center text-[9px] text-amber-300/60 font-bold">
                    PA-TÊ & BƠ TRỨNG
                  </div>
                )}

                {/* Meat layer */}
                {hasIngredient('bread_meat') && (
                  <div className="absolute inset-x-2 top-1 flex items-center justify-around gap-1 z-10 animate-pop-in">
                    <span className="w-10 h-4 bg-red-900 rounded border border-red-700 shadow-sm rotate-3" title="Thịt nướng" />
                    <span className="w-12 h-3.5 bg-amber-200 rounded border border-amber-400 -rotate-3" title="Chả lụa" />
                    <span className="w-10 h-4 bg-red-900 rounded border border-red-700 shadow-sm rotate-6" title="Thịt nướng" />
                  </div>
                )}

                {/* Pickles & Cucumber */}
                {hasIngredient('bread_pickles') && (
                  <div className="absolute inset-x-3 bottom-2 flex items-center justify-between z-20 animate-pop-in">
                    <span className="w-12 h-2 bg-emerald-600 rounded-sm" title="Dưa leo" />
                    <span className="w-8 h-1.5 bg-orange-500 rounded-sm rotate-12" title="Cà rốt" />
                    <span className="w-8 h-1.5 bg-white rounded-sm -rotate-6" title="Củ cải" />
                  </div>
                )}

                {/* Sauce & Cilantro */}
                {hasIngredient('bread_sauce') && (
                  <div className="absolute inset-x-2 inset-y-1 flex items-center justify-between z-30 animate-pop-in">
                    <span className="w-3 h-3 bg-red-600 rounded-full blur-[1px]" title="Sốt ớt cay" />
                    <span className="w-4 h-2 bg-green-700 rounded-full" title="Ngò rí" />
                    <span className="w-4 h-2 bg-green-800 rounded-full rotate-45" title="Ngò rí" />
                    <span className="w-3 h-3 bg-red-600 rounded-full blur-[1px]" title="Sốt ớt" />
                  </div>
                )}
              </div>

              {/* Baguette Bottom Crust */}
              <div className="w-60 h-8 bg-gradient-to-r from-amber-800 via-amber-600 to-amber-800 rounded-b-full border-2 border-amber-400 shadow-lg" />
            </div>
          ) : (
            /* Empty Prep Board */
            <div className="w-56 h-24 bg-stone-900/60 rounded-xl border border-dashed border-amber-600/40 flex flex-col items-center justify-center text-xs text-amber-200/50">
              <span>🥖 Thớt sạch</span>
              <span className="text-[10px] text-stone-400 mt-1">Bấm "Bánh Mì Giòn Rụm" để bắt đầu</span>
            </div>
          )}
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
                <span>{isAllAdded ? 'Gói Ổ Bánh Mì' : 'Xong Bánh Mì Này'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Right: Ingredient list */}
      <div className="w-full md:w-72 flex flex-col justify-center bg-[#170f0a] p-4 rounded-xl border border-amber-900/50">
        <div className="text-xs font-bold text-amber-200 uppercase tracking-wide mb-3 flex items-center justify-between">
          <span>Nguyên Liệu Kẹp Bánh Mì</span>
          <span className="text-[11px] font-mono text-stone-400">
            {dish ? `${dish.addedIngredients.length}/${ingredients.length}` : '0/5'}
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
                  if (ingId === 'bread_toast') {
                    sound.playSizzle();
                  } else if (ingId === 'bread_meat' || ingId === 'bread_pickles') {
                    sound.playChop();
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
                    + Kẹp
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
