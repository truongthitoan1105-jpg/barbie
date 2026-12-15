import React from 'react';
import { Customer, ActiveDishItem } from '../types/game';
import { DISH_RECIPES } from '../data/recipes';
import { Clock, Check, Sparkles } from 'lucide-react';
import { sound } from '../utils/audio';

interface CustomerCounterProps {
  customers: Customer[];
  activeDish: ActiveDishItem | null;
  onServeCustomer: (customer: Customer) => void;
}

export const CustomerCounter: React.FC<CustomerCounterProps> = ({
  customers,
  activeDish,
  onServeCustomer,
}) => {
  const getAvatarBadge = (type: Customer['avatarType']) => {
    switch (type) {
      case 'student':
        return { emoji: '🎒', bg: 'from-sky-700 to-blue-900', label: 'Sinh viên' };
      case 'office':
        return { emoji: '💼', bg: 'from-slate-700 to-indigo-950', label: 'Văn phòng' };
      case 'elderly':
        return { emoji: '🍵', bg: 'from-emerald-800 to-teal-950', label: 'Sành ăn' };
      case 'tourist':
        return { emoji: '📸', bg: 'from-amber-700 to-orange-950', label: 'Du khách' };
      case 'reviewer':
        return { emoji: '⭐', bg: 'from-purple-800 to-pink-950', label: 'Reviewer' };
      default:
        return { emoji: '👤', bg: 'from-stone-700 to-stone-900', label: 'Thực khách' };
    }
  };

  // Check if current active dish matches any order from this customer
  const canServeCustomer = (customer: Customer): boolean => {
    if (!activeDish || !activeDish.isReady) return false;
    return customer.orders.some((order) => order.dishType === activeDish.dishType);
  };

  return (
    <div className="w-full bg-[#1e1610] border-b border-amber-900/60 p-3 select-none">
      {/* Wooden customer counter rail */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-stretch md:items-center justify-between gap-3">
        {/* Ticket bar line */}
        <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
          {customers.length === 0 ? (
            <div className="col-span-full py-4 text-center text-amber-200/50 text-xs italic flex items-center justify-center gap-2">
              <Clock className="w-4 h-4 animate-spin" />
              <span>Đang đón khách mới ghé quán... Bếp hãy sẵn sàng!</span>
            </div>
          ) : (
            customers.map((customer) => {
              const avatar = getAvatarBadge(customer.avatarType);
              const patiencePercent = Math.max(0, (customer.patience / customer.maxPatience) * 100);
              const isPatienceCritical = patiencePercent < 25;
              const isMatch = canServeCustomer(customer);

              return (
                <div
                  key={customer.id}
                  className={`relative bg-[#2a1d15] rounded-xl border p-2.5 transition-all flex flex-col justify-between shadow-lg ${
                    isMatch
                      ? 'border-emerald-500 ring-2 ring-emerald-500/50 scale-[1.02] bg-[#222a1b]'
                      : isPatienceCritical
                      ? 'border-red-600/80 animate-pulse bg-[#331815]'
                      : 'border-amber-900/50 hover:border-amber-700/80'
                  }`}
                >
                  {/* Top: Customer info & patience bar */}
                  <div className="flex items-start gap-2.5">
                    {/* Customer Avatar Circle */}
                    <div
                      className={`w-10 h-10 rounded-full bg-gradient-to-br ${avatar.bg} border border-amber-300/40 flex items-center justify-center text-lg shrink-0 shadow-md`}
                    >
                      <span>{avatar.emoji}</span>
                    </div>

                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-amber-200 truncate">
                          {customer.name}
                        </span>
                        <span className="text-[10px] text-amber-300/70 font-mono">
                          {avatar.label}
                        </span>
                      </div>

                      {/* Patience meter bar */}
                      <div className="w-full h-1.5 bg-stone-900 rounded-full overflow-hidden mt-1.5">
                        <div
                          className={`h-full transition-all duration-300 ${
                            isPatienceCritical
                              ? 'bg-red-500'
                              : patiencePercent < 55
                              ? 'bg-amber-500'
                              : 'bg-emerald-500'
                          }`}
                          style={{ width: `${patiencePercent}%` }}
                        />
                      </div>
                    </div>
                  </div>

                  {/* Customer speech quote */}
                  <div className="mt-2 text-[11px] text-stone-300 italic line-clamp-1 bg-black/20 rounded px-2 py-0.5">
                    "{customer.greeting}"
                  </div>

                  {/* Customer Orders */}
                  <div className="mt-2 flex flex-col gap-1">
                    {customer.orders.map((order, idx) => {
                      const recipe = DISH_RECIPES[order.dishType];
                      const isThisDishReady = activeDish?.isReady && activeDish.dishType === order.dishType;

                      return (
                        <div
                          key={order.id || idx}
                          className={`flex items-center justify-between text-xs px-2 py-1 rounded-md border ${
                            isThisDishReady
                              ? 'bg-emerald-950/80 border-emerald-500/70 text-emerald-200 font-bold animate-pulse'
                              : 'bg-[#18110b] border-amber-950 text-stone-200'
                          }`}
                        >
                          <div className="flex items-center gap-1.5 truncate">
                            <span>{recipe?.icon}</span>
                            <span className="truncate">{recipe?.name}</span>
                          </div>
                          <span className="font-mono text-amber-300 text-[11px] shrink-0">
                            {order.price.toLocaleString('vi-VN')}đ
                          </span>
                        </div>
                      );
                    })}
                  </div>

                  {/* Serve Button */}
                  <button
                    onClick={() => {
                      if (isMatch) {
                        onServeCustomer(customer);
                      } else {
                        sound.playButton();
                      }
                    }}
                    disabled={!isMatch}
                    className={`mt-2.5 w-full py-1.5 px-3 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-all ${
                      isMatch
                        ? 'bg-emerald-500 hover:bg-emerald-400 text-stone-950 shadow-[0_0_15px_rgba(16,185,129,0.5)] cursor-pointer active:scale-95'
                        : 'bg-stone-800/60 text-stone-500 border border-stone-800 cursor-not-allowed'
                    }`}
                  >
                    {isMatch ? (
                      <>
                        <Sparkles className="w-3.5 h-3.5 fill-current" />
                        <span>GIAO MÓN (TIẾP KHÁCH)</span>
                      </>
                    ) : (
                      <>
                        <Check className="w-3 h-3 text-stone-600" />
                        <span>Đang Chờ Món</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
