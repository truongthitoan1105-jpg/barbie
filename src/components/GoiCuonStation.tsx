import React from 'react';
import { ActiveDishItem } from '../types/game';
import { INGREDIENTS_CATALOG } from '../data/recipes';
import { sound } from '../utils/audio';
import { Sparkles, Trash2, CheckCircle2 } from 'lucide-react';

interface GoiCuonStationProps {
  dish: ActiveDishItem | null;
  onAddIngredient: (ingredientId: string) => void;
  onFinishDish: () => void;
  onTrashDish: () => void;
}

export const GoiCuonStation: React.FC<GoiCuonStationProps> = ({
  dish,
  onAddIngredient,
  onFinishDish,
  onTrashDish,
}) => {
  const ingredients = ['roll_paper', 'roll_herbs', 'roll_noodle', 'roll_shrimp_pork', 'roll_dip_sauce'];

  const hasIngredient = (id: string) => dish?.addedIngredients.includes(id);
  const isAllAdded = ingredients.every((id) => hasIngredient(id));

  return (
    <div className="flex-1 flex flex-col md:flex-row items-stretch justify-between gap-6 p-4 md:p-6 bg-[#211710] rounded-2xl border border-amber-900/60 shadow-2xl relative overflow-hidden">
      {/* Center: Live Spring Roll Mat */}
      <div className="flex-1 flex flex-col items-center justify-center min-h-[260px] relative">
        <div className="text-xs font-mono uppercase text-amber-300/80 mb-2 tracking-wider flex items-center gap-1.5">
          <span>🥢</span>
          <span>Đĩa Gỏi Cuốn Tôm Thịt Đang Cuộn</span>
        </div>

        {/* Visual Roll & Dipping Sauce Bowl */}
        <div className="relative w-72 h-44 flex items-center justify-center gap-4">
          {/* Rice paper / Roll presentation */}
          {hasIngredient('roll_paper') ? (
            <div className="relative w-48 h-28 bg-white/20 rounded-2xl border border-white/50 shadow-lg flex items-center justify-center p-2 overflow-hidden animate-pop-in">
              {/* Rice paper grid texture */}
              <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:6px_6px]" />

              {/* Lettuce & Herbs */}
              {hasIngredient('roll_herbs') && (
                <div className="absolute inset-2 flex items-center justify-around z-10 animate-pop-in">
                  <span className="w-12 h-6 bg-emerald-600/80 rounded-full rotate-6" title="Xà lách" />
                  <span className="w-8 h-4 bg-green-700/80 rounded-full -rotate-12" title="Húng quế" />
                </div>
              )}

              {/* Vermicelli Noodles */}
              {hasIngredient('roll_noodle') && (
                <div className="absolute inset-x-4 inset-y-6 flex flex-col justify-center items-center z-20 animate-pop-in">
                  <span className="w-32 h-2 bg-white rounded-full shadow-sm" />
                  <span className="w-28 h-2 bg-stone-100 rounded-full -mt-0.5 shadow-sm" />
                </div>
              )}

              {/* Shrimp & Pork slices */}
              {hasIngredient('roll_shrimp_pork') && (
                <div className="absolute inset-x-6 top-3 flex items-center justify-around z-30 animate-pop-in">
                  <span className="w-8 h-5 bg-gradient-to-r from-orange-500 to-rose-600 rounded-full border border-orange-300 shadow-sm rotate-12" title="Tôm luộc" />
                  <span className="w-10 h-4 bg-stone-200 rounded border border-rose-300 shadow-sm" title="Thịt ba chỉ" />
                  <span className="w-8 h-5 bg-gradient-to-r from-orange-500 to-rose-600 rounded-full border border-orange-300 shadow-sm -rotate-12" title="Tôm luộc" />
                </div>
              )}
            </div>
          ) : (
            <div className="w-44 h-24 bg-stone-900/60 rounded-xl border border-dashed border-amber-600/40 flex flex-col items-center justify-center text-xs text-amber-200/50">
              <span>🥢 Mẹt tre</span>
              <span className="text-[10px] text-stone-400 mt-1">Bấm "Bánh Tráng" để bắt đầu</span>
            </div>
          )}

          {/* Dipping Sauce Bowl */}
          {hasIngredient('roll_dip_sauce') && (
            <div className="w-16 h-16 rounded-full bg-gradient-to-b from-amber-900 to-stone-950 border-2 border-amber-500/80 flex flex-col items-center justify-center shadow-lg relative animate-pop-in">
              <span className="w-12 h-12 rounded-full bg-[#5c3311] border border-amber-400/50 flex flex-wrap items-center justify-center p-1">
                <span className="w-1.5 h-1.5 bg-amber-200 rounded-full" />
                <span className="w-1.5 h-1.5 bg-amber-300 rounded-full" />
                <span className="w-1.5 h-1.5 bg-red-600 rounded-full" />
              </span>
              <span className="absolute -bottom-4 text-[9px] font-bold text-amber-300">TƯƠNG ĐẬU</span>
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
                <span>{isAllAdded ? 'Cuộn Tròn Gỏi Cuốn' : 'Xong Đĩa Này'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Right: Ingredient list */}
      <div className="w-full md:w-72 flex flex-col justify-center bg-[#170f0a] p-4 rounded-xl border border-amber-900/50">
        <div className="text-xs font-bold text-amber-200 uppercase tracking-wide mb-3 flex items-center justify-between">
          <span>Nguyên Liệu Gỏi Cuốn</span>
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
                  sound.playIngredientAdd();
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
                    + Thêm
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
