import React from 'react';
import { ActiveDishItem } from '../types/game';
import { INGREDIENTS_CATALOG } from '../data/recipes';
import { sound } from '../utils/audio';
import { Sparkles, Trash2, CheckCircle2 } from 'lucide-react';

interface PhoStationProps {
  dish: ActiveDishItem | null;
  onAddIngredient: (ingredientId: string) => void;
  onFinishDish: () => void;
  onTrashDish: () => void;
}

export const PhoStation: React.FC<PhoStationProps> = ({
  dish,
  onAddIngredient,
  onFinishDish,
  onTrashDish,
}) => {
  const ingredients = ['pho_noodles', 'pho_broth', 'pho_beef', 'pho_herbs', 'pho_chili_lime'];

  const hasIngredient = (id: string) => dish?.addedIngredients.includes(id);

  const isAllAdded = ingredients.every((id) => hasIngredient(id));

  return (
    <div className="flex-1 flex flex-col md:flex-row items-stretch justify-between gap-6 p-4 md:p-6 bg-[#211710] rounded-2xl border border-amber-900/60 shadow-2xl relative overflow-hidden">
      {/* Background steam atmosphere */}
      <div className="absolute top-2 right-10 flex gap-3 pointer-events-none opacity-40">
        <span className="w-2 h-16 bg-white/40 rounded-full animate-steam-1 blur-[2px]" />
        <span className="w-2.5 h-20 bg-white/50 rounded-full animate-steam-2 blur-[2px]" />
        <span className="w-2 h-14 bg-white/40 rounded-full animate-steam-3 blur-[2px]" />
      </div>

      {/* Left: Interactive Broth Pot & Visual Bowl Simulation */}
      <div className="flex-1 flex flex-col items-center justify-center min-h-[260px] relative">
        <div className="text-xs font-mono uppercase text-amber-300/80 mb-2 tracking-wider flex items-center gap-1.5">
          <span>🍲</span>
          <span>Bát Phở Bò Đang Chuẩn Bị</span>
        </div>

        {/* Visual Pho Bowl */}
        <div className="relative w-56 h-48 flex items-center justify-center">
          {/* Porcelain Pho Bowl */}
          <div className="w-52 h-36 bg-gradient-to-b from-[#2d1b13] via-[#1c100a] to-[#0f0906] rounded-b-full border-4 border-amber-400 shadow-[0_12px_35px_rgba(0,0,0,0.8)] relative flex flex-col items-center justify-start overflow-hidden pt-2">
            {/* Broth Liquid layer (if broth added) */}
            {hasIngredient('pho_broth') ? (
              <div className="w-44 h-24 bg-gradient-to-b from-amber-600/90 via-amber-700 to-amber-900 rounded-full border-2 border-amber-300/80 shadow-inner relative flex flex-col items-center justify-center p-2 animate-boil">
                {/* Steam inside bowl */}
                <span className="absolute -top-3 w-2 h-8 bg-white/40 rounded-full animate-steam-1 blur-[1px]" />
                <span className="absolute -top-4 right-10 w-2 h-10 bg-white/50 rounded-full animate-steam-2 blur-[1px]" />

                {/* Noodles layer */}
                {hasIngredient('pho_noodles') && (
                  <div className="absolute inset-2 flex flex-wrap justify-center items-center gap-1 opacity-90">
                    <span className="w-12 h-1 bg-amber-50 rounded-full rotate-12" />
                    <span className="w-16 h-1.5 bg-amber-100 rounded-full -rotate-6" />
                    <span className="w-14 h-1 bg-white rounded-full rotate-45" />
                    <span className="w-10 h-1 bg-amber-50 rounded-full -rotate-12" />
                  </div>
                )}

                {/* Beef slices */}
                {hasIngredient('pho_beef') && (
                  <div className="absolute top-3 flex items-center gap-2 z-10 animate-pop-in">
                    <div className="w-8 h-4 bg-gradient-to-r from-red-700 to-rose-900 rounded-md border border-red-500/80 shadow-sm rotate-6" />
                    <div className="w-9 h-5 bg-gradient-to-r from-red-800 to-amber-950 rounded-md border border-red-600/80 shadow-sm -rotate-3" />
                  </div>
                )}

                {/* Scallions & Herbs */}
                {hasIngredient('pho_herbs') && (
                  <div className="absolute bottom-2 inset-x-4 flex justify-around z-10 animate-pop-in">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 border border-emerald-300 shadow-sm" />
                    <span className="w-3 h-2 rounded-sm bg-green-600 rotate-45" />
                    <span className="w-2 h-2 rounded-full bg-lime-400" />
                    <span className="w-3.5 h-1.5 bg-emerald-700 rounded-full" />
                  </div>
                )}

                {/* Lime & Fresh Chili */}
                {hasIngredient('pho_chili_lime') && (
                  <div className="absolute top-1 right-3 flex items-center gap-1 z-10 animate-pop-in">
                    <span className="w-3 h-3 rounded-full bg-lime-400 border border-lime-200" title="Chanh" />
                    <span className="w-3 h-1.5 rounded-full bg-red-600 rotate-12" title="Ớt cay" />
                  </div>
                )}
              </div>
            ) : hasIngredient('pho_noodles') ? (
              /* Only dry noodles in bowl */
              <div className="w-40 h-20 bg-amber-950/40 rounded-full border border-amber-500/30 flex flex-wrap justify-center items-center gap-1 p-2">
                <span className="w-14 h-1.5 bg-amber-100 rounded-full rotate-12" />
                <span className="w-16 h-1.5 bg-white rounded-full -rotate-6" />
                <span className="w-12 h-1 bg-amber-50 rounded-full rotate-45" />
              </div>
            ) : (
              /* Empty Bowl */
              <div className="w-40 h-20 bg-stone-900/60 rounded-full border border-dashed border-amber-600/40 flex items-center justify-center text-xs text-amber-200/50">
                Bát phở trống
              </div>
            )}

            {/* Bowl footer decorative pattern */}
            <div className="absolute bottom-1 w-full text-center text-[10px] font-mono tracking-widest text-amber-400/60 font-bold">
              PHỞ BÒ HÀ NỘI
            </div>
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
                <span>{isAllAdded ? 'Hoàn Thành Bát Phở' : 'Xong Bát Phở Này'}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Right: Ingredient Prep Counter Buttons */}
      <div className="w-full md:w-72 flex flex-col justify-center bg-[#170f0a] p-4 rounded-xl border border-amber-900/50">
        <div className="text-xs font-bold text-amber-200 uppercase tracking-wide mb-3 flex items-center justify-between">
          <span>Nguyên Liệu Nấu Phở</span>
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
                  if (ingId === 'pho_broth') {
                    sound.playBrothLadle();
                  } else if (ingId === 'pho_beef' || ingId === 'pho_herbs') {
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
