import React from 'react';
import { ActiveDishItem, Customer } from '../types/game';
import { DISH_RECIPES } from '../data/recipes';
import { sound } from '../utils/audio';
import { Sparkles, Trash2 } from 'lucide-react';

interface ServingTrayProps {
  readyDishes: ActiveDishItem[];
  customers: Customer[];
  onServeDishToCustomer: (dish: ActiveDishItem, customer: Customer) => void;
  onDiscardReadyDish: (dishId: string) => void;
}

export const ServingTray: React.FC<ServingTrayProps> = ({
  readyDishes,
  customers,
  onServeDishToCustomer,
  onDiscardReadyDish,
}) => {
  if (readyDishes.length === 0) return null;

  return (
    <div className="w-full bg-[#19110b] border-t border-amber-900/60 px-4 py-2.5 shadow-lg select-none">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-base">🛎️</span>
          <span className="text-xs font-bold text-amber-300 uppercase tracking-wide">
            Khay Món Đã Nấu Xong ({readyDishes.length})
          </span>
          <span className="text-[11px] text-stone-400 font-mono hidden md:inline">
            · Chọn khách để phục vụ
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {readyDishes.map((dish) => {
            const recipe = DISH_RECIPES[dish.dishType];
            // Find customers requesting this dish
            const matchingCustomers = customers.filter((c) =>
              c.orders.some((o) => o.dishType === dish.dishType)
            );

            return (
              <div
                key={dish.id}
                className="flex items-center gap-2.5 bg-[#2d1e15] border border-amber-600/70 rounded-xl px-3 py-1.5 shadow-md animate-pop-in"
              >
                <span className="text-xl">{recipe?.icon}</span>
                <div className="flex flex-col text-left">
                  <span className="text-xs font-bold text-amber-100">{recipe?.name}</span>
                  <span className="text-[10px] text-emerald-400 font-mono font-semibold">
                    100% Hoàn Hảo
                  </span>
                </div>

                {/* Quick serve button for first matching customer */}
                {matchingCustomers.length > 0 ? (
                  <button
                    onClick={() => {
                      onServeDishToCustomer(dish, matchingCustomers[0]);
                    }}
                    className="ml-2 px-3 py-1 bg-emerald-500 hover:bg-emerald-400 text-stone-950 font-bold text-xs rounded-lg shadow-md transition-all active:scale-95 flex items-center gap-1"
                  >
                    <Sparkles className="w-3 h-3 fill-current" />
                    <span>Giao Cho {matchingCustomers[0].name.split(' ')[0]}</span>
                  </button>
                ) : (
                  <span className="ml-1 text-[10px] text-stone-400 italic font-mono">
                    Chờ khách gọi
                  </span>
                )}

                {/* Discard button */}
                <button
                  onClick={() => {
                    sound.playTrash();
                    onDiscardReadyDish(dish.id);
                  }}
                  className="p-1 text-stone-400 hover:text-red-400 rounded transition-colors"
                  title="Hủy món này"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
