import { useState, useEffect, useRef, useCallback } from 'react';
import {
  GameState,
  StationType,
  ActiveDishItem,
  Customer,
  CustomerOrder,
  UpgradeItem,
  DayStats,
  DishType,
} from './types/game';
import {
  DAYS_CONFIG,
  DISH_RECIPES,
  CUSTOMER_TEMPLATES,
  CUSTOMER_NAMES,
} from './data/recipes';
import { INITIAL_UPGRADES } from './data/upgrades';
import { sound } from './utils/audio';

import { TitleScreen } from './components/TitleScreen';
import { KitchenHUD } from './components/KitchenHUD';
import { CustomerCounter } from './components/CustomerCounter';
import { PhoStation } from './components/PhoStation';
import { BanhMiStation } from './components/BanhMiStation';
import { BobaStation } from './components/BobaStation';
import { GoiCuonStation } from './components/GoiCuonStation';
import { CaPheStation } from './components/CaPheStation';
import { ServingTray } from './components/ServingTray';
import { DayEndModal } from './components/DayEndModal';
import { RecipeBookModal } from './components/RecipeBookModal';
import { PauseModal } from './components/PauseModal';

export default function App() {
  // Game lifecycle
  const [gameState, setGameState] = useState<GameState>('TITLE');
  const [gameMode, setGameMode] = useState<'campaign' | 'zen'>('campaign');
  const [dayIndex, setDayIndex] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showRecipeBook, setShowRecipeBook] = useState<boolean>(false);

  // Upgrades and currency
  const [totalCoins, setTotalCoins] = useState<number>(50000);
  const [upgrades, setUpgrades] = useState<UpgradeItem[]>(INITIAL_UPGRADES);

  // Live round state
  const [currentStation, setCurrentStation] = useState<StationType>('pho');
  const [activeDishes, setActiveDishes] = useState<Record<StationType, ActiveDishItem | null>>({
    pho: null,
    banh_mi: null,
    tra_sua: null,
    goi_cuon: null,
    ca_phe: null,
  });
  const [readyDishes, setReadyDishes] = useState<ActiveDishItem[]>([]);
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [spawnedCount, setSpawnedCount] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(90);
  const [revenue, setRevenue] = useState<number>(0);
  const [tips, setTips] = useState<number>(0);
  const [combo, setCombo] = useState<number>(0);
  const [maxCombo, setMaxCombo] = useState<number>(0);
  const [customersServed, setCustomersServed] = useState<number>(0);
  const [customersLost, setCustomersLost] = useState<number>(0);
  const [perfectDishes, setPerfectDishes] = useState<number>(0);

  // Upgrade helpers
  const getUpgradeLevel = useCallback((id: string) => {
    return upgrades.find((u) => u.id === id)?.level || 0;
  }, [upgrades]);

  const currentDayConfig = DAYS_CONFIG[dayIndex] || DAYS_CONFIG[0];

  // Helper to spawn a new customer
  const spawnCustomer = useCallback(() => {
    const template = CUSTOMER_TEMPLATES[Math.floor(Math.random() * CUSTOMER_TEMPLATES.length)];
    const randomName = CUSTOMER_NAMES[Math.floor(Math.random() * CUSTOMER_NAMES.length)];
    const unlocked = gameMode === 'zen'
      ? ['pho', 'banh_mi', 'tra_sua', 'goi_cuon', 'ca_phe'] as DishType[]
      : currentDayConfig.unlockedDishes;

    // Upgrades impact
    const lanternLvl = getUpgradeLevel('lanterns_decor');
    const freeTeaLvl = getUpgradeLevel('free_iced_tea');
    const extraPatience = lanternLvl * 8;
    const decayModifier = 1 - (freeTeaLvl * 0.15);

    // Pick 1 or 2 orders
    const numOrders = Math.random() > 0.65 ? 2 : 1;
    const orders: CustomerOrder[] = [];

    for (let i = 0; i < numOrders; i++) {
      const dishType = unlocked[Math.floor(Math.random() * unlocked.length)];
      const recipe = DISH_RECIPES[dishType];
      let price = recipe.basePrice;

      // Price boosters from upgrades
      if (dishType === 'tra_sua' && getUpgradeLevel('premium_boba') > 0) {
        price += getUpgradeLevel('premium_boba') * 10000;
      }

      orders.push({
        id: `ord_${Date.now()}_${Math.random()}`,
        dishType,
        requiredIngredients: [...recipe.defaultIngredients],
        price,
      });
    }

    const newCustomer: Customer = {
      id: `cust_${Date.now()}_${Math.random().toString(36).substring(2, 6)}`,
      name: randomName,
      avatarType: template.avatarType,
      orders,
      maxPatience: template.maxPatience + extraPatience,
      patience: template.maxPatience + extraPatience,
      patienceDecayRate: template.patienceDecayRate * Math.max(0.6, decayModifier),
      greeting: template.greeting,
      satisfiedLine: template.satisfiedLine,
      impatientLine: template.impatientLine,
      tipMultiplier: template.tipMultiplier,
    };

    setCustomers((prev) => [...prev, newCustomer]);
    setSpawnedCount((prev) => prev + 1);
  }, [currentDayConfig, gameMode, getUpgradeLevel]);

  // Start round
  const startDay = useCallback((dayIdx: number, mode: 'campaign' | 'zen') => {
    const config = DAYS_CONFIG[dayIdx] || DAYS_CONFIG[0];
    setDayIndex(dayIdx);
    setGameMode(mode);
    setTimeLeft(config.durationSeconds);
    setRevenue(0);
    setTips(0);
    setCombo(0);
    setMaxCombo(0);
    setCustomersServed(0);
    setCustomersLost(0);
    setPerfectDishes(0);
    setSpawnedCount(0);
    setCustomers([]);
    setReadyDishes([]);
    setActiveDishes({
      pho: null,
      banh_mi: null,
      tra_sua: null,
      goi_cuon: null,
      ca_phe: null,
    });
    setCurrentStation(config.unlockedDishes[0]);
    setGameState('PLAYING');

    if (!isMuted) {
      sound.startBGM();
    }
  }, [isMuted]);

  // Handle ingredient addition to current station
  const handleAddIngredient = (ingredientId: string) => {
    setActiveDishes((prev) => {
      const current = prev[currentStation] || {
        id: `dish_${Date.now()}`,
        dishType: currentStation,
        addedIngredients: [],
        currentStep: 0,
        isReady: false,
        quality: 100,
      };

      if (current.addedIngredients.includes(ingredientId)) {
        return prev;
      }

      return {
        ...prev,
        [currentStation]: {
          ...current,
          addedIngredients: [...current.addedIngredients, ingredientId],
          currentStep: current.currentStep + 1,
        },
      };
    });
  };

  // Finish active dish at current station and move to ready dishes / serving tray
  const handleFinishDish = () => {
    const active = activeDishes[currentStation];
    if (!active || active.addedIngredients.length === 0) return;

    const finishedDish: ActiveDishItem = {
      ...active,
      isReady: true,
    };

    // Move to ready tray
    setReadyDishes((prev) => [...prev, finishedDish]);
    // Clear active slot for that station
    setActiveDishes((prev) => ({
      ...prev,
      [currentStation]: null,
    }));
  };

  // Trash/reset active dish at current station
  const handleTrashDish = () => {
    setActiveDishes((prev) => ({
      ...prev,
      [currentStation]: null,
    }));
  };

  // Serve a ready dish or active dish to a customer
  const handleServeCustomer = (customer: Customer) => {
    // Check if there is an active dish or ready dish matching customer's order
    let dishToServe: ActiveDishItem | null = null;
    let isFromTray = false;

    // Check serving tray first
    const trayIndex = readyDishes.findIndex((d) =>
      customer.orders.some((o) => o.dishType === d.dishType)
    );

    if (trayIndex >= 0) {
      dishToServe = readyDishes[trayIndex];
      isFromTray = true;
    } else {
      // Check active station dish
      const active = activeDishes[currentStation];
      if (active && active.isReady && customer.orders.some((o) => o.dishType === active.dishType)) {
        dishToServe = active;
      }
    }

    if (!dishToServe) {
      // If dish was prepared but user forgot to click finish, finish it immediately
      const active = activeDishes[currentStation];
      if (active && active.addedIngredients.length > 0 && customer.orders.some((o) => o.dishType === active.dishType)) {
        dishToServe = active;
      } else {
        return;
      }
    }

    // Match order
    const orderIndex = customer.orders.findIndex((o) => o.dishType === dishToServe!.dishType);
    if (orderIndex === -1) return;

    const matchedOrder = customer.orders[orderIndex];

    // Calculate score, combo and tips
    const recipe = DISH_RECIPES[dishToServe.dishType];
    const isPerfect = recipe.requiredSteps.every((step) =>
      dishToServe!.addedIngredients.includes(step)
    );

    const patienceRatio = customer.patience / customer.maxPatience;
    const baseTip = Math.round(matchedOrder.price * 0.15 * patienceRatio * customer.tipMultiplier);
    const ovenLevel = getUpgradeLevel('crispy_oven');
    const extraOvenTip = dishToServe.dishType === 'banh_mi' ? Math.round(matchedOrder.price * 0.2 * ovenLevel) : 0;
    const finalTip = baseTip + extraOvenTip;

    sound.playCoin();
    sound.playServeBell();

    const newCombo = combo + 1;
    setCombo(newCombo);
    if (newCombo > maxCombo) {
      setMaxCombo(newCombo);
    }
    if (newCombo >= 2) {
      sound.playCombo(newCombo);
    }

    setRevenue((prev) => prev + matchedOrder.price);
    setTips((prev) => prev + finalTip);
    setTotalCoins((prev) => prev + matchedOrder.price + finalTip);
    if (isPerfect) {
      setPerfectDishes((prev) => prev + 1);
    }

    // Remove dish from tray or active
    if (isFromTray) {
      setReadyDishes((prev) => prev.filter((_, idx) => idx !== trayIndex));
    } else {
      setActiveDishes((prev) => ({
        ...prev,
        [currentStation]: null,
      }));
    }

    // Update customer's remaining orders
    const remainingOrders = customer.orders.filter((_, idx) => idx !== orderIndex);
    if (remainingOrders.length === 0) {
      // Customer fully served!
      setCustomers((prev) => prev.filter((c) => c.id !== customer.id));
      setCustomersServed((prev) => prev + 1);
    } else {
      setCustomers((prev) =>
        prev.map((c) => (c.id === customer.id ? { ...c, orders: remainingOrders } : c))
      );
    }
  };

  // Serve specific dish from tray directly
  const handleServeFromTray = (dish: ActiveDishItem, customer: Customer) => {
    const orderIndex = customer.orders.findIndex((o) => o.dishType === dish.dishType);
    if (orderIndex === -1) return;

    const matchedOrder = customer.orders[orderIndex];
    const patienceRatio = customer.patience / customer.maxPatience;
    const finalTip = Math.round(matchedOrder.price * 0.15 * patienceRatio * customer.tipMultiplier);

    sound.playCoin();
    sound.playServeBell();

    const newCombo = combo + 1;
    setCombo(newCombo);
    if (newCombo > maxCombo) setMaxCombo(newCombo);
    if (newCombo >= 2) sound.playCombo(newCombo);

    setRevenue((prev) => prev + matchedOrder.price);
    setTips((prev) => prev + finalTip);
    setTotalCoins((prev) => prev + matchedOrder.price + finalTip);
    setPerfectDishes((prev) => prev + 1);

    // Remove from ready dishes
    setReadyDishes((prev) => prev.filter((d) => d.id !== dish.id));

    // Update customer orders
    const remainingOrders = customer.orders.filter((_, idx) => idx !== orderIndex);
    if (remainingOrders.length === 0) {
      setCustomers((prev) => prev.filter((c) => c.id !== customer.id));
      setCustomersServed((prev) => prev + 1);
    } else {
      setCustomers((prev) =>
        prev.map((c) => (c.id === customer.id ? { ...c, orders: remainingOrders } : c))
      );
    }
  };

  const handleDiscardReadyDish = (dishId: string) => {
    setReadyDishes((prev) => prev.filter((d) => d.id !== dishId));
  };

  // Upgrade purchase
  const handleBuyUpgrade = (upgradeId: string) => {
    const item = upgrades.find((u) => u.id === upgradeId);
    if (!item || totalCoins < item.cost || item.level >= item.maxLevel) return;

    setTotalCoins((prev) => prev - item.cost);
    setUpgrades((prev) =>
      prev.map((u) => (u.id === upgradeId ? { ...u, level: u.level + 1, cost: Math.round(u.cost * 1.5) } : u))
    );
  };

  // Keyboard navigation & shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'PLAYING') return;

      if (e.key === '1') {
        sound.playButton();
        setCurrentStation('pho');
      } else if (e.key === '2' && (gameMode === 'zen' || currentDayConfig.unlockedDishes.includes('banh_mi'))) {
        sound.playButton();
        setCurrentStation('banh_mi');
      } else if (e.key === '3' && (gameMode === 'zen' || currentDayConfig.unlockedDishes.includes('tra_sua'))) {
        sound.playButton();
        setCurrentStation('tra_sua');
      } else if (e.key === '4' && (gameMode === 'zen' || currentDayConfig.unlockedDishes.includes('goi_cuon'))) {
        sound.playButton();
        setCurrentStation('goi_cuon');
      } else if (e.key === '5' && (gameMode === 'zen' || currentDayConfig.unlockedDishes.includes('ca_phe'))) {
        sound.playButton();
        setCurrentStation('ca_phe');
      } else if (e.code === 'Escape') {
        sound.playButton();
        setGameState('PAUSED');
      } else if (e.code === 'Space') {
        // Find if any customer can be served with active or ready dishes
        const matchCustomer = customers.find((c) =>
          c.orders.some(
            (o) =>
              (activeDishes[currentStation]?.isReady && activeDishes[currentStation]?.dishType === o.dishType) ||
              readyDishes.some((rd) => rd.dishType === o.dishType)
          )
        );
        if (matchCustomer) {
          e.preventDefault();
          handleServeCustomer(matchCustomer);
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [gameState, currentStation, customers, activeDishes, readyDishes, currentDayConfig, gameMode]);

  // Main Game Loop: Tick every second for time and customer patience
  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    const timer = setInterval(() => {
      // 1. Time countdown for campaign
      if (gameMode === 'campaign') {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            setGameState('DAY_SUMMARY');
            return 0;
          }
          return prev - 1;
        });
      }

      // 2. Patience decay
      setCustomers((prevCustomers) => {
        const updated: Customer[] = [];
        let lostThisTick = 0;

        prevCustomers.forEach((cust) => {
          const newPatience = cust.patience - cust.patienceDecayRate;
          if (newPatience <= 0) {
            lostThisTick++;
            sound.playCustomerAngry();
          } else {
            updated.push({
              ...cust,
              patience: newPatience,
            });
          }
        });

        if (lostThisTick > 0) {
          setCustomersLost((prev) => prev + lostThisTick);
          setCombo(0); // Combo reset when customer leaves
        }

        return updated;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [gameState, gameMode]);

  // Customer Spawner Loop
  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    // Spawn initial customers if empty
    if (customers.length === 0 && (gameMode === 'zen' || spawnedCount < currentDayConfig.customerCount)) {
      spawnCustomer();
    }

    const intervalTime = Math.max(
      4500,
      8000 / (currentDayConfig.rushMultiplier || 1)
    );

    const spawner = setInterval(() => {
      setCustomers((current) => {
        const maxCapacity = 4;
        const canSpawnMore = gameMode === 'zen' || spawnedCount < currentDayConfig.customerCount;

        if (current.length < maxCapacity && canSpawnMore) {
          spawnCustomer();
        }
        return current;
      });
    }, intervalTime);

    return () => clearInterval(spawner);
  }, [gameState, gameMode, spawnedCount, currentDayConfig, spawnCustomer, customers.length]);

  const currentStats: DayStats = {
    revenue,
    tips,
    customersServed,
    customersLost,
    perfectDishes,
    maxCombo,
  };

  return (
    <div className="w-full h-screen overflow-hidden flex flex-col bg-[#140e0a] text-stone-100 select-none">
      {/* 1. Title Screen */}
      {gameState === 'TITLE' && (
        <TitleScreen
          onStartGame={(mode) => startDay(0, mode)}
          onOpenRecipes={() => setShowRecipeBook(true)}
          isMuted={isMuted}
          onToggleMute={() => {
            const muted = sound.toggleMute();
            setIsMuted(muted);
          }}
        />
      )}

      {/* 2. Active Game Screen */}
      {(gameState === 'PLAYING' || gameState === 'PAUSED') && (
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Header Status Cluster (HUD) */}
          <KitchenHUD
            dayNumber={dayIndex + 1}
            mode={gameMode}
            revenue={revenue}
            targetRevenue={currentDayConfig.targetRevenue}
            timeLeft={timeLeft}
            totalTime={currentDayConfig.durationSeconds}
            customersServed={customersServed}
            totalCustomers={currentDayConfig.customerCount}
            comboCount={combo}
            isMuted={isMuted}
            onToggleMute={() => {
              const muted = sound.toggleMute();
              setIsMuted(muted);
            }}
            onPause={() => setGameState('PAUSED')}
            onOpenRecipes={() => setShowRecipeBook(true)}
          />

          {/* Customer Counter with hanging tickets and live avatars */}
          <CustomerCounter
            customers={customers}
            activeDish={activeDishes[currentStation]}
            onServeCustomer={handleServeCustomer}
          />

          {/* Station Selection Tabs Bar */}
          <div className="w-full bg-[#170f0a] border-b border-amber-900/40 px-4 py-2 flex items-center justify-between overflow-x-auto shrink-0">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-mono text-amber-400 uppercase tracking-wider mr-2 hidden sm:inline">
                Trạm Bếp:
              </span>

              {/* Station 1: Pho */}
              <button
                onClick={() => {
                  sound.playButton();
                  setCurrentStation('pho');
                }}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                  currentStation === 'pho'
                    ? 'bg-amber-600 text-stone-950 shadow-md ring-2 ring-amber-400'
                    : 'bg-[#261911] text-stone-300 hover:text-amber-200 border border-amber-950'
                }`}
              >
                <span>🍲</span>
                <span>1. Phở Bò</span>
                {activeDishes.pho && (
                  <span className="w-2 h-2 rounded-full bg-amber-300" title="Đang nấu" />
                )}
              </button>

              {/* Station 2: Banh Mi */}
              {(gameMode === 'zen' || currentDayConfig.unlockedDishes.includes('banh_mi')) && (
                <button
                  onClick={() => {
                    sound.playButton();
                    setCurrentStation('banh_mi');
                  }}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    currentStation === 'banh_mi'
                      ? 'bg-amber-600 text-stone-950 shadow-md ring-2 ring-amber-400'
                      : 'bg-[#261911] text-stone-300 hover:text-amber-200 border border-amber-950'
                  }`}
                >
                  <span>🥖</span>
                  <span>2. Bánh Mì</span>
                  {activeDishes.banh_mi && (
                    <span className="w-2 h-2 rounded-full bg-amber-300" title="Đang kẹp" />
                  )}
                </button>
              )}

              {/* Station 3: Boba Milk Tea */}
              {(gameMode === 'zen' || currentDayConfig.unlockedDishes.includes('tra_sua')) && (
                <button
                  onClick={() => {
                    sound.playButton();
                    setCurrentStation('tra_sua');
                  }}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    currentStation === 'tra_sua'
                      ? 'bg-amber-600 text-stone-950 shadow-md ring-2 ring-amber-400'
                      : 'bg-[#261911] text-stone-300 hover:text-amber-200 border border-amber-950'
                  }`}
                >
                  <span>🧋</span>
                  <span>3. Trà Sữa</span>
                  {activeDishes.tra_sua && (
                    <span className="w-2 h-2 rounded-full bg-amber-300" title="Đang pha" />
                  )}
                </button>
              )}

              {/* Station 4: Goi Cuon */}
              {(gameMode === 'zen' || currentDayConfig.unlockedDishes.includes('goi_cuon')) && (
                <button
                  onClick={() => {
                    sound.playButton();
                    setCurrentStation('goi_cuon');
                  }}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    currentStation === 'goi_cuon'
                      ? 'bg-amber-600 text-stone-950 shadow-md ring-2 ring-amber-400'
                      : 'bg-[#261911] text-stone-300 hover:text-amber-200 border border-amber-950'
                  }`}
                >
                  <span>🥢</span>
                  <span>4. Gỏi Cuốn</span>
                  {activeDishes.goi_cuon && (
                    <span className="w-2 h-2 rounded-full bg-amber-300" title="Đang cuốn" />
                  )}
                </button>
              )}

              {/* Station 5: Ca Phe */}
              {(gameMode === 'zen' || currentDayConfig.unlockedDishes.includes('ca_phe')) && (
                <button
                  onClick={() => {
                    sound.playButton();
                    setCurrentStation('ca_phe');
                  }}
                  className={`flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${
                    currentStation === 'ca_phe'
                      ? 'bg-amber-600 text-stone-950 shadow-md ring-2 ring-amber-400'
                      : 'bg-[#261911] text-stone-300 hover:text-amber-200 border border-amber-950'
                  }`}
                >
                  <span>☕</span>
                  <span>5. Cà Phê Sữa</span>
                  {activeDishes.ca_phe && (
                    <span className="w-2 h-2 rounded-full bg-amber-300" title="Đang pha" />
                  )}
                </button>
              )}
            </div>

            <div className="text-[11px] font-mono text-stone-400 hidden lg:block">
              Phím 1-5 chuyển nhanh trạm · Space giao món
            </div>
          </div>

          {/* Cooking Playfield (at least 85% unobstructed, high-resolution simulation) */}
          <main className="flex-1 p-3 md:p-5 flex flex-col justify-center max-w-7xl w-full mx-auto overflow-y-auto">
            {currentStation === 'pho' && (
              <PhoStation
                dish={activeDishes.pho}
                onAddIngredient={handleAddIngredient}
                onFinishDish={handleFinishDish}
                onTrashDish={handleTrashDish}
              />
            )}

            {currentStation === 'banh_mi' && (
              <BanhMiStation
                dish={activeDishes.banh_mi}
                onAddIngredient={handleAddIngredient}
                onFinishDish={handleFinishDish}
                onTrashDish={handleTrashDish}
              />
            )}

            {currentStation === 'tra_sua' && (
              <BobaStation
                dish={activeDishes.tra_sua}
                onAddIngredient={handleAddIngredient}
                onFinishDish={handleFinishDish}
                onTrashDish={handleTrashDish}
              />
            )}

            {currentStation === 'goi_cuon' && (
              <GoiCuonStation
                dish={activeDishes.goi_cuon}
                onAddIngredient={handleAddIngredient}
                onFinishDish={handleFinishDish}
                onTrashDish={handleTrashDish}
              />
            )}

            {currentStation === 'ca_phe' && (
              <CaPheStation
                dish={activeDishes.ca_phe}
                onAddIngredient={handleAddIngredient}
                onFinishDish={handleFinishDish}
                onTrashDish={handleTrashDish}
              />
            )}
          </main>

          {/* Serving Tray component with dishes ready for delivery */}
          <ServingTray
            readyDishes={readyDishes}
            customers={customers}
            onServeDishToCustomer={handleServeFromTray}
            onDiscardReadyDish={handleDiscardReadyDish}
          />
        </div>
      )}

      {/* 3. Day End / Victory / Upgrade Shop Modal */}
      {gameState === 'DAY_SUMMARY' && (
        <DayEndModal
          stats={currentStats}
          dayConfig={currentDayConfig}
          totalCoins={totalCoins}
          upgrades={upgrades}
          hasNextDay={dayIndex + 1 < DAYS_CONFIG.length}
          onNextDay={() => startDay(dayIndex + 1, gameMode)}
          onRetryDay={() => startDay(dayIndex, gameMode)}
          onBuyUpgrade={handleBuyUpgrade}
        />
      )}

      {/* 4. Pause Modal */}
      {gameState === 'PAUSED' && (
        <PauseModal
          onResume={() => setGameState('PLAYING')}
          onRestart={() => startDay(dayIndex, gameMode)}
          onHome={() => {
            sound.stopBGM();
            setGameState('TITLE');
          }}
          onOpenRecipes={() => setShowRecipeBook(true)}
        />
      )}

      {/* 5. Recipe Handbook Modal */}
      {showRecipeBook && (
        <RecipeBookModal onClose={() => setShowRecipeBook(false)} />
      )}
    </div>
  );
}
