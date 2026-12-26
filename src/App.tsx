import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  MOD_ITEMS,
  type ModCategory,
  type ModItem,
} from './data/catalog';
import {
  downloadBundleZip,
  downloadModPackage,
} from './utils/packBuilder';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ModsSection } from './components/ModsSection';
import { InstallGuide } from './components/InstallGuide';
import { ModModal } from './components/ModModal';
import { BundleDrawer, type DownloadLogEntry } from './components/BundleDrawer';
import { Toast } from './components/Toast';

const STORAGE_KEYS = {
  favorites: 'bedrockhub_favorites_v1',
  bundle: 'bedrockhub_bundle_v1',
  downloads: 'bedrockhub_downloads_v1',
};

function readJsonStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<'all' | ModCategory>('all');
  const [favorites, setFavorites] = useState<string[]>(() =>
    readJsonStorage<string[]>(STORAGE_KEYS.favorites, [])
  );
  const [bundleIds, setBundleIds] = useState<string[]>(() =>
    readJsonStorage<string[]>(STORAGE_KEYS.bundle, ['dawn-horizon-shaders'])
  );
  const [recentDownloads, setRecentDownloads] = useState<DownloadLogEntry[]>(() =>
    readJsonStorage<DownloadLogEntry[]>(STORAGE_KEYS.downloads, [])
  );

  const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);
  const [activeMod, setActiveMod] = useState<ModItem | null>(null);
  const [bundleOpen, setBundleOpen] = useState(false);
  const [isBuildingBundle, setIsBuildingBundle] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 3400);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    };
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.favorites, JSON.stringify(favorites));
    } catch {
      // ignore storage errors
    }
  }, [favorites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.bundle, JSON.stringify(bundleIds));
    } catch {
      // ignore storage errors
    }
  }, [bundleIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.downloads,
        JSON.stringify(recentDownloads.slice(0, 12))
      );
    } catch {
      // ignore storage errors
    }
  }, [recentDownloads]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveMod(null);
        setBundleOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const recordDownload = useCallback((label: string, filename: string) => {
    const now = new Date();
    const timestamp = now.toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit',
    });
    setRecentDownloads((prev) => [
      { id: `${Date.now()}-${Math.random()}`, label, filename, timestamp },
      ...prev.slice(0, 9),
    ]);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleToggleFavorite = useCallback(
    (id: string) => {
      const mod = MOD_ITEMS.find((m) => m.id === id);
      setFavorites((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
        if (mod) {
          showToast(
            exists
              ? `«${mod.title}» удалён из избранного`
              : `«${mod.title}» добавлен в избранное`
          );
        }
        return next;
      });
    },
    [showToast]
  );

  const handleToggleBundle = useCallback(
    (id: string) => {
      const mod = MOD_ITEMS.find((m) => m.id === id);
      setBundleIds((prev) => {
        const exists = prev.includes(id);
        const next = exists ? prev.filter((item) => item !== id) : [...prev, id];
        if (mod) {
          showToast(
            exists
              ? `«${mod.title}» убран из сборки`
              : `«${mod.title}» добавлен в сборку`
          );
        }
        return next;
      });
    },
    [showToast]
  );

  const handleDownloadMod = useCallback(
    async (mod: ModItem) => {
      try {
        const filename = await downloadModPackage(mod, mod.maxBedrockVersion);
        recordDownload(mod.title, filename);
        showToast(`Загружается ${filename}`);
      } catch {
        showToast('Не удалось сформировать архив мода. Попробуйте ещё раз.');
      }
    },
    [recordDownload, showToast]
  );

  const bundleMods = useMemo(
    () => MOD_ITEMS.filter((mod) => bundleIds.includes(mod.id)),
    [bundleIds]
  );

  const handleDownloadBundle = useCallback(async () => {
    if (bundleMods.length === 0) return;
    setIsBuildingBundle(true);
    try {
      const filename = await downloadBundleZip(bundleMods, '26.4');
      recordDownload(`Сборка (${bundleMods.length} мод.)`, filename);
      showToast(`Готовый архив ${filename} скачан`);
    } catch {
      showToast('Не удалось собрать архив. Попробуйте ещё раз.');
    } finally {
      setIsBuildingBundle(false);
    }
  }, [bundleMods, recordDownload, showToast]);

  return (
    <div className="min-h-screen bg-[#0D1110] text-[#F1F5F3]">
      <Header
        bundleCount={bundleIds.length}
        favoritesCount={favorites.length}
        showFavoritesOnly={showFavoritesOnly}
        onToggleFavoritesView={() => setShowFavoritesOnly((prev) => !prev)}
        onOpenBundle={() => setBundleOpen(true)}
        onSelectCategoryJump={(cat) => setSelectedCategory(cat)}
        onNavigateSection={scrollToSection}
      />

      <main>
        <Hero
          totalMods={MOD_ITEMS.length}
          bundleCount={bundleIds.length}
          onScrollToMods={() => {
            setShowFavoritesOnly(false);
            scrollToSection('mods');
          }}
          onOpenBundle={() => setBundleOpen(true)}
        />

        <ModsSection
          selectedCategory={selectedCategory}
          favorites={favorites}
          bundleIds={bundleIds}
          showFavoritesOnly={showFavoritesOnly}
          onCategoryChange={setSelectedCategory}
          onToggleFavoritesOnly={() => setShowFavoritesOnly((prev) => !prev)}
          onToggleFavorite={handleToggleFavorite}
          onToggleBundle={handleToggleBundle}
          onOpenMod={(mod) => setActiveMod(mod)}
          onQuickDownload={handleDownloadMod}
        />

        <InstallGuide />
      </main>

      <footer className="border-t border-[#26302C] bg-[#0B0F0E]">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-10 sm:px-6 md:flex-row md:items-center md:justify-between lg:px-8">
          <div className="space-y-1.5">
            <p className="font-display text-base font-semibold text-[#F1F5F3]">БедрокХаб</p>
            <p className="max-w-xl text-xs leading-relaxed text-[#7F8F88]">
              Неофициальный каталог модов, аддонов и шейдеров для Minecraft Bedrock (1.18 – 26.4)
              на Android и Windows ПК. Minecraft является товарным знаком Mojang Studios / Microsoft.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#9AA8A2]">
            <button
              type="button"
              onClick={() => {
                setShowFavoritesOnly(false);
                setSelectedCategory('all');
                scrollToSection('mods');
              }}
              className="whitespace-nowrap hover:text-[#F1F5F3] cursor-pointer"
            >
              Все моды
            </button>
            <button
              type="button"
              onClick={() => {
                setShowFavoritesOnly(false);
                setSelectedCategory('shaders');
                scrollToSection('mods');
              }}
              className="whitespace-nowrap hover:text-[#F1F5F3] cursor-pointer"
            >
              Шейдеры
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('guide')}
              className="whitespace-nowrap hover:text-[#F1F5F3] cursor-pointer"
            >
              Установка
            </button>
            <button
              type="button"
              onClick={() => setBundleOpen(true)}
              className="whitespace-nowrap hover:text-[#29C27B] cursor-pointer"
            >
              Открыть сборку
            </button>
          </div>
        </div>
      </footer>

      <ModModal
        mod={activeMod}
        isFavorite={activeMod ? favorites.includes(activeMod.id) : false}
        inBundle={activeMod ? bundleIds.includes(activeMod.id) : false}
        onClose={() => setActiveMod(null)}
        onToggleFavorite={handleToggleFavorite}
        onToggleBundle={handleToggleBundle}
        onDownload={handleDownloadMod}
      />

      <BundleDrawer
        open={bundleOpen}
        bundleMods={bundleMods}
        recentDownloads={recentDownloads}
        isBuilding={isBuildingBundle}
        onClose={() => setBundleOpen(false)}
        onRemoveMod={handleToggleBundle}
        onClearBundle={() => {
          setBundleIds([]);
          showToast('Сборка очищена');
        }}
        onDownloadBundle={handleDownloadBundle}
      />

      <Toast message={toastMessage} onDismiss={() => setToastMessage(null)} />
    </div>
  );
}
