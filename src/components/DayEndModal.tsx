import React, { useEffect, useState } from 'react';
import confetti from 'canvas-confetti';
import { DayStats, DayConfig, UpgradeItem } from '../types/game';
import { sound } from '../utils/audio';
import { Trophy, ArrowRight, RotateCcw, Sparkles, ShoppingBag } from 'lucide-react';

interface DayEndModalProps {
  stats: DayStats;
  dayConfig: DayConfig;
  totalCoins: number;
  upgrades: UpgradeItem[];
  hasNextDay: boolean;
  onNextDay: () => void;
  onRetryDay: () => void;
  onBuyUpgrade: (upgradeId: string) => void;
}

export const DayEndModal: React.FC<DayEndModalProps> = ({
  stats,
  dayConfig,
  totalCoins,
  upgrades,
  hasNextDay,
  onNextDay,
  onRetryDay,
  onBuyUpgrade,
}) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'shop'>('summary');

  const isSuccess = stats.revenue >= dayConfig.targetRevenue;

  useEffect(() => {
    if (isSuccess) {
      sound.playVictoryFanfare();
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
      });
    }
  }, [isSuccess]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm select-none animate-fadeIn">
      <div className="relative w-full max-w-2xl bg-[#1e150f] border border-amber-600/70 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-amber-900/60 bg-[#291b12]">
          <div className="flex items-center gap-3">
            <Trophy className={`w-6 h-6 ${isSuccess ? 'text-amber-400' : 'text-stone-400'}`} />
            <div>
              <h2 className="text-lg font-bold font-display text-amber-200">
                {isSuccess ? 'TỔNG KẾT NGÀY THÀNH CÔNG!' : 'CHƯA ĐẠT CHỈ TIÊU NGÀY'}
              </h2>
              <div className="text-xs text-amber-300/70 font-mono">
                {dayConfig.title}
              </div>
            </div>
          </div>

          {/* Navigation tabs */}
          <div className="flex items-center gap-2 bg-[#170f0a] p-1 rounded-lg border border-amber-950">
            <button
              onClick={() => {
                sound.playButton();
                setActiveTab('summary');
              }}
              className={`px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                activeTab === 'summary' ? 'bg-amber-600 text-stone-950 font-bold' : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              Kết Quả
            </button>
            <button
              onClick={() => {
                sound.playButton();
                setActiveTab('shop');
              }}
              className={`flex items-center gap-1.5 px-3 py-1 text-xs font-semibold rounded-md transition-colors ${
                activeTab === 'shop' ? 'bg-amber-600 text-stone-950 font-bold' : 'text-stone-400 hover:text-stone-200'
              }`}
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              <span>Nâng Cấp Quán</span>
            </button>
          </div>
        </div>

        {/* Content Tab 1: Summary */}
        {activeTab === 'summary' && (
          <div className="p-6 overflow-y-auto space-y-6 text-stone-200">
            {/* Big Revenue Stat Card */}
            <div className="bg-[#2a1a12] border border-amber-800/60 rounded-xl p-5 flex flex-col items-center justify-center text-center shadow-lg">
              <span className="text-xs uppercase tracking-wider text-amber-300/80 font-mono">
                Tổng Doanh Thu Ngày
              </span>
              <div className="text-3xl md:text-4xl font-extrabold font-mono text-emerald-400 tabular-nums my-1">
                {(stats.revenue + stats.tips).toLocaleString('vi-VN')} đ
              </div>
              <div className="flex items-center gap-4 text-xs font-mono text-stone-400 mt-1">
                <span>Tiền món: {stats.revenue.toLocaleString('vi-VN')}đ</span>
                <span>·</span>
                <span className="text-amber-300">Tiền tip: +{stats.tips.toLocaleString('vi-VN')}đ</span>
                <span>·</span>
                <span>Mục tiêu: {dayConfig.targetRevenue.toLocaleString('vi-VN')}đ</span>
              </div>
            </div>

            {/* Performance Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="bg-[#170f0a] border border-amber-950 p-3 rounded-xl">
                <span className="text-xs text-stone-400">Khách phục vụ</span>
                <div className="text-xl font-bold font-mono text-amber-200 mt-1">
                  {stats.customersServed}
                </div>
              </div>
              <div className="bg-[#170f0a] border border-amber-950 p-3 rounded-xl">
                <span className="text-xs text-stone-400">Khách bỏ đi</span>
                <div className="text-xl font-bold font-mono text-rose-400 mt-1">
                  {stats.customersLost}
                </div>
              </div>
              <div className="bg-[#170f0a] border border-amber-950 p-3 rounded-xl">
                <span className="text-xs text-stone-400">Món chuẩn 100%</span>
                <div className="text-xl font-bold font-mono text-emerald-400 mt-1">
                  {stats.perfectDishes}
                </div>
              </div>
              <div className="bg-[#170f0a] border border-amber-950 p-3 rounded-xl">
                <span className="text-xs text-stone-400">Combo tối đa</span>
                <div className="text-xl font-bold font-mono text-yellow-400 mt-1">
                  x{stats.maxCombo}
                </div>
              </div>
            </div>

            {/* Encouragement message */}
            <div className="text-xs text-amber-200/80 bg-amber-950/40 border border-amber-600/30 rounded-xl p-3 flex items-center gap-3">
              <Sparkles className="w-5 h-5 text-amber-400 shrink-0" />
              <span>
                {isSuccess
                  ? 'Quán làm ăn phát đạt, tiếng lành đồn xa khắp phố phường! Hãy nâng cấp thiết bị bếp để phục vụ đông khách hơn.'
                  : 'Chưa đủ chỉ tiêu hôm nay do thực khách phải chờ hơi lâu. Hãy chuẩn bị nguyên liệu nhanh tay hơn hoặc sắm thêm quạt mát!'}
              </span>
            </div>
          </div>
        )}

        {/* Content Tab 2: Upgrade Shop */}
        {activeTab === 'shop' && (
          <div className="p-6 overflow-y-auto space-y-4 text-stone-200">
            <div className="flex items-center justify-between pb-2 border-b border-amber-900/40">
              <span className="text-xs uppercase tracking-wider text-amber-300 font-mono font-bold">
                Trang Thiết Bị Bếp & Không Gian Quán
              </span>
              <div className="text-sm font-bold font-mono text-emerald-400">
                Ngân sách: {totalCoins.toLocaleString('vi-VN')} đ
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {upgrades.map((item) => {
                const canAfford = totalCoins >= item.cost;
                const isMaxed = item.level >= item.maxLevel;

                return (
                  <div
                    key={item.id}
                    className="p-3.5 bg-[#261911] rounded-xl border border-amber-900/50 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span className="text-2xl">{item.icon}</span>
                          <span className="text-xs font-bold text-amber-200">{item.name}</span>
                        </div>
                        <span className="text-[10px] font-mono text-amber-400/80">
                          Cấp {item.level}/{item.maxLevel}
                        </span>
                      </div>
                      <p className="text-[11px] text-stone-300 mt-1.5 leading-relaxed">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-amber-950 flex items-center justify-between">
                      <span className="text-xs font-mono text-amber-300 font-bold">
                        {isMaxed ? 'ĐÃ TỐI ĐA' : `${item.cost.toLocaleString('vi-VN')} đ`}
                      </span>
                      {!isMaxed && (
                        <button
                          onClick={() => {
                            if (canAfford) {
                              sound.playCoin();
                              onBuyUpgrade(item.id);
                            } else {
                              sound.playButton();
                            }
                          }}
                          disabled={!canAfford}
                          className={`px-3 py-1 rounded-lg text-xs font-bold transition-all ${
                            canAfford
                              ? 'bg-amber-500 hover:bg-amber-400 text-stone-950 shadow-md active:scale-95'
                              : 'bg-stone-800 text-stone-500 cursor-not-allowed'
                          }`}
                        >
                          Nâng Cấp
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Footer Actions */}
        <div className="px-6 py-4 border-t border-amber-900/60 bg-[#291b12] flex items-center justify-between">
          <button
            onClick={() => {
              sound.playButton();
              onRetryDay();
            }}
            className="flex items-center gap-2 px-4 py-2 text-xs font-bold text-stone-300 hover:text-white bg-stone-800/80 hover:bg-stone-700 rounded-lg transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Chơi Lại Ngày Này</span>
          </button>

          {isSuccess && hasNextDay ? (
            <button
              onClick={() => {
                sound.playButton();
                onNextDay();
              }}
              className="flex items-center gap-2 px-6 py-2.5 text-xs md:text-sm font-extrabold bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 rounded-xl shadow-lg hover:scale-105 active:scale-95 transition-all"
            >
              <span>MỞ CỬA NGÀY TIẾP THEO</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : isSuccess && !hasNextDay ? (
            <div className="text-xs font-bold text-amber-300">
              🎉 Bạn đã hoàn thành toàn bộ chuỗi ngày phục vụ!
            </div>
          ) : (
            <button
              onClick={() => {
                sound.playButton();
                onRetryDay();
              }}
              className="px-6 py-2.5 text-xs md:text-sm font-extrabold bg-amber-600 text-stone-950 rounded-xl shadow-lg hover:bg-amber-500 transition-all"
            >
              Thử Lại Để Đạt Chỉ Tiêu
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
