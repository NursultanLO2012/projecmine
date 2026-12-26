import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { ModCategory } from '../data/catalog';

interface HeaderProps {
  bundleCount: number;
  favoritesCount: number;
  showFavoritesOnly: boolean;
  onToggleFavoritesView: () => void;
  onOpenBundle: () => void;
  onSelectCategoryJump: (category: 'all' | ModCategory) => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Header({
  bundleCount,
  favoritesCount,
  showFavoritesOnly,
  onToggleFavoritesView,
  onOpenBundle,
  onSelectCategoryJump,
  onNavigateSection,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCategoryNav = (category: 'all' | ModCategory) => {
    setMobileMenuOpen(false);
    if (showFavoritesOnly) {
      onToggleFavoritesView();
    }
    onSelectCategoryJump(category);
    onNavigateSection('mods');
  };

  const handleGuideNav = () => {
    setMobileMenuOpen(false);
    onNavigateSection('guide');
  };

  const handleFavoritesClick = () => {
    setMobileMenuOpen(false);
    if (!showFavoritesOnly) {
      onToggleFavoritesView();
    }
    onNavigateSection('mods');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#26302C] bg-[#0D1110]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setMobileMenuOpen(false);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="font-display text-lg font-semibold tracking-tight text-[#F1F5F3] whitespace-nowrap shrink-0 transition-colors hover:text-[#29C27B]"
        >
          БедрокХаб
        </a>

        {/* Zone 2: 4 concise single-line navigation links */}
        <nav
          aria-label="Основная навигация"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A2B0AA]"
        >
          <button
            type="button"
            onClick={() => handleCategoryNav('all')}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F1F5F3] hover:underline underline-offset-8 decoration-[#22A96B] cursor-pointer"
          >
            Все моды
          </button>
          <button
            type="button"
            onClick={() => handleCategoryNav('shaders')}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F1F5F3] hover:underline underline-offset-8 decoration-[#22A96B] cursor-pointer"
          >
            Шейдеры
          </button>
          <a
            href="#guide"
            onClick={(e) => {
              e.preventDefault();
              handleGuideNav();
            }}
            className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F1F5F3] hover:underline underline-offset-8 decoration-[#22A96B]"
          >
            Установка
          </a>
          <button
            type="button"
            onClick={handleFavoritesClick}
            className={`whitespace-nowrap shrink-0 transition-colors cursor-pointer hover:underline underline-offset-8 decoration-[#22A96B] ${
              showFavoritesOnly ? 'text-[#29C27B]' : 'text-[#A2B0AA] hover:text-[#F1F5F3]'
            }`}
          >
            {favoritesCount > 0 ? `Избранное (${favoritesCount})` : 'Избранное'}
          </button>
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenBundle}
            className="rounded-lg bg-[#22A96B] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#29C27B] cursor-pointer tabular-nums"
          >
            {bundleCount > 0 ? `Сборка (${bundleCount})` : 'Сборка'}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Закрыть меню' : 'Открыть меню'}
            aria-expanded={mobileMenuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#26302C] text-[#D7E0DC] md:hidden cursor-pointer hover:bg-[#1A221F]"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Мобильная навигация"
          className="border-t border-[#26302C] bg-[#141A18] px-4 py-4 md:hidden"
        >
          <div className="flex flex-col gap-1">
            <button
              type="button"
              onClick={() => handleCategoryNav('all')}
              className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#E6ECE9] hover:bg-[#1A221F]"
            >
              Все моды
            </button>
            <button
              type="button"
              onClick={() => handleCategoryNav('shaders')}
              className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#E6ECE9] hover:bg-[#1A221F]"
            >
              Шейдеры
            </button>
            <button
              type="button"
              onClick={handleGuideNav}
              className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#E6ECE9] hover:bg-[#1A221F]"
            >
              Установка модов
            </button>
            <button
              type="button"
              onClick={handleFavoritesClick}
              className="w-full rounded-lg px-3 py-2.5 text-left text-sm font-medium text-[#E6ECE9] hover:bg-[#1A221F]"
            >
              {favoritesCount > 0 ? `Избранное (${favoritesCount})` : 'Избранное'}
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
