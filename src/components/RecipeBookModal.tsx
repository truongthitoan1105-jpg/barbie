import React, { useState } from 'react';
import { DISH_RECIPES, INGREDIENTS_CATALOG } from '../data/recipes';
import { DishType } from '../types/game';
import { X, BookOpen, Sparkles, ChefHat } from 'lucide-react';
import { sound } from '../utils/audio';

interface RecipeBookModalProps {
  onClose: () => void;
}

export const RecipeBookModal: React.FC<RecipeBookModalProps> = ({ onClose }) => {
  const [selectedDish, setSelectedDish] = useState<DishType>('pho');

  const recipe = DISH_RECIPES[selectedDish];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm select-none animate-fadeIn">
      <div className="relative w-full max-w-3xl bg-[#1e150f] border border-amber-600/60 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-amber-900/60 bg-[#291b12]">
          <div className="flex items-center gap-2.5">
            <BookOpen className="w-5 h-5 text-amber-400" />
            <h2 className="text-lg font-bold font-display text-amber-200">
              SỔ TAY CÔNG THỨC ẨM THỰC VIỆT & TRÀ SỮA
            </h2>
          </div>
          <button
            onClick={() => {
              sound.playButton();
              onClose();
            }}
            className="p-1.5 text-stone-400 hover:text-white rounded-lg hover:bg-stone-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab selection */}
        <div className="flex items-center gap-2 px-6 py-3 border-b border-amber-900/40 bg-[#160f0a] overflow-x-auto">
          {(Object.keys(DISH_RECIPES) as DishType[]).map((dishKey) => {
            const item = DISH_RECIPES[dishKey];
            const isActive = selectedDish === dishKey;

            return (
              <button
                key={dishKey}
                onClick={() => {
                  sound.playButton();
                  setSelectedDish(dishKey);
                }}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-all ${
                  isActive
                    ? 'bg-amber-600 text-stone-950 shadow-md font-bold'
                    : 'text-stone-300 hover:text-amber-200 hover:bg-stone-800/60'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.name.split(' ')[0]} {item.name.split(' ')[1] || ''}</span>
              </button>
            );
          })}
        </div>

        {/* Content Body */}
        <div className="p-6 overflow-y-auto space-y-6 text-stone-200">
          {/* Dish Hero */}
          <div className="flex items-start gap-4 bg-[#261911] p-4 rounded-xl border border-amber-900/50">
            <div className="text-4xl p-3 bg-amber-950/80 rounded-2xl border border-amber-600/40 shrink-0">
              {recipe.icon}
            </div>
            <div>
              <h3 className="text-xl font-bold font-display text-amber-300">
                {recipe.name}
              </h3>
              <p className="text-xs text-amber-200/70 italic mt-0.5">
                {recipe.subtitle}
              </p>
              <p className="text-sm text-stone-300 mt-2 leading-relaxed">
                {recipe.description}
              </p>
              <div className="flex items-center gap-3 mt-3 text-xs font-mono text-amber-400">
                <span>Giá bán cơ bản: <strong>{recipe.basePrice.toLocaleString('vi-VN')} đ</strong></span>
                <span>·</span>
                <span>Chuẩn bị: ~{recipe.prepTimeSeconds}s</span>
              </div>
            </div>
          </div>

          {/* Required Steps */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-amber-400 mb-3 flex items-center gap-2">
              <ChefHat className="w-4 h-4 text-amber-400" />
              <span>Quy Trình Chuẩn Bị & Nguyên Liệu ({recipe.requiredSteps.length} bước)</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {recipe.requiredSteps.map((stepId, idx) => {
                const ing = INGREDIENTS_CATALOG[stepId];
                return (
                  <div
                    key={stepId}
                    className="flex items-center gap-3 p-3 bg-[#170f0a] rounded-xl border border-amber-950"
                  >
                    <span className="w-6 h-6 rounded-full bg-amber-900/60 border border-amber-600/40 text-amber-300 font-mono text-xs flex items-center justify-center font-bold shrink-0">
                      {idx + 1}
                    </span>
                    <span className="text-xl shrink-0">{ing?.icon}</span>
                    <div className="flex flex-col">
                      <span className="text-xs font-semibold text-stone-100">
                        {ing?.vietnameseName}
                      </span>
                      <span className="text-[10px] text-stone-400 font-mono">
                        {ing?.name}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Chef Pro Tips */}
          <div className="bg-amber-950/40 border border-amber-600/30 p-4 rounded-xl flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
            <div className="text-xs text-amber-200/90 leading-relaxed">
              <strong>Bí kíp bếp trưởng:</strong> Phục vụ càng nhanh khi thanh kiên nhẫn của thực khách còn cao sẽ nhận được thêm tiền tip hậu hĩnh và kích hoạt thanh <strong>Combo x2, x3</strong> giúp nhân đôi doanh thu ngày!
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-amber-900/60 bg-[#291b12] flex justify-end">
          <button
            onClick={() => {
              sound.playButton();
              onClose();
            }}
            className="px-5 py-2 text-xs font-bold bg-amber-600 hover:bg-amber-500 text-stone-950 rounded-lg transition-colors"
          >
            Đã Hiểu Công Thức
          </button>
        </div>
      </div>
    </div>
  );
};
