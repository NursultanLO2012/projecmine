import { useEffect, useMemo, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronLeft,
  ChevronRight,
  Download,
  Heart,
  Plus,
  Search,
} from 'lucide-react';
import {
  formatDownloads,
  MOD_CATEGORIES,
  MOD_ITEMS,
  type ModCategory,
  type ModItem,
} from '../data/catalog';
import { ModArtFallback } from './ModArtFallback';
import { ModIcon } from './ModIcon';

type SortOption = 'featured' | 'popular' | 'newest' | 'size' | 'alpha';

const PAGE_SIZE = 24;

interface ModsSectionProps {
  selectedCategory: 'all' | ModCategory;
  favorites: string[];
  bundleIds: string[];
  showFavoritesOnly: boolean;
  onCategoryChange: (cat: 'all' | ModCategory) => void;
  onToggleFavoritesOnly: () => void;
  onToggleFavorite: (id: string) => void;
  onToggleBundle: (id: string) => void;
  onOpenMod: (mod: ModItem) => void;
  onQuickDownload: (mod: ModItem) => void;
}

function getVisiblePages(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const pages: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);

  if (start > 2) pages.push('ellipsis');
  for (let p = start; p <= end; p++) pages.push(p);
  if (end < total - 1) pages.push('ellipsis');

  pages.push(total);
  return pages;
}

export function ModsSection({
  selectedCategory,
  favorites,
  bundleIds,
  showFavoritesOnly,
  onCategoryChange,
  onToggleFavoritesOnly,
  onToggleFavorite,
  onToggleBundle,
  onOpenMod,
  onQuickDownload,
}: ModsSectionProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Reset pagination whenever filters change
  useEffect(() => {
    setPage(1);
  }, [selectedCategory, sortBy, search, showFavoritesOnly]);

  const filteredMods = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = MOD_ITEMS.filter((mod) => {
      if (showFavoritesOnly && !favorites.includes(mod.id)) return false;
      if (selectedCategory !== 'all' && mod.category !== selectedCategory) return false;
      if (q) {
        const hay = `${mod.title} ${mod.author} ${mod.categoryLabel} ${mod.shortDesc} ${mod.minBedrockVersion} ${mod.maxBedrockVersion}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    if (sortBy === 'featured') return list;

    return [...list].sort((a, b) => {
      if (sortBy === 'popular') return b.downloadsCount - a.downloadsCount;
      if (sortBy === 'size') return a.sizeMB - b.sizeMB;
      if (sortBy === 'alpha') return a.title.localeCompare(b.title, 'ru');
      return (b.updatedTimestamp ?? 20261215) - (a.updatedTimestamp ?? 20261215);
    });
  }, [selectedCategory, sortBy, search, showFavoritesOnly, favorites]);

  const totalPages = Math.max(1, Math.ceil(filteredMods.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const pageMods = filteredMods.slice(startIdx, startIdx + PAGE_SIZE);
  const visiblePages = useMemo(() => getVisiblePages(safePage, totalPages), [safePage, totalPages]);

  const goToPage = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    setPage(clamped);
    const section = document.getElementById('mods');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="mods"
      className="border-b border-[#26302C] bg-[#0D1110] scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-16 lg:px-8">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F1F5F3] sm:text-3xl">
              {showFavoritesOnly ? 'Избранные моды' : 'Моды, аддоны и шейдеры'}
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#9AA8A2] sm:text-[15px]">
              {showFavoritesOnly
                ? 'Сохранённые модификации, к которым удобно вернуться и добавить в общую сборку.'
                : `В библиотеке ${MOD_ITEMS.length.toLocaleString('ru-RU')} модификаций с превью-картинками. Под каждой карточкой указаны поддерживаемые версии Minecraft Bedrock (до 26.4).`}
            </p>
          </div>
          {showFavoritesOnly && (
            <button
              type="button"
              onClick={onToggleFavoritesOnly}
              className="self-start rounded-lg border border-[#2D3934] bg-[#141A18] px-4 py-2 text-sm font-medium text-[#F1F5F3] whitespace-nowrap shrink-0 hover:bg-[#1A221F] cursor-pointer md:self-auto"
            >
              Показать весь каталог
            </button>
          )}
        </div>

        {/* Category & filter toolbar */}
        <div className="mt-8 flex flex-col gap-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              role="group"
              aria-label="Категории модов"
              className="flex flex-wrap items-center gap-1 rounded-lg border border-[#26302C] bg-[#141A18] p-1"
            >
              {MOD_CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onCategoryChange(cat.id)}
                  className={`rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer sm:text-sm ${
                    selectedCategory === cat.id
                      ? 'bg-[#22A96B] text-white'
                      : 'text-[#A2B0AA] hover:text-[#F1F5F3]'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative w-full sm:w-64">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#73837C]" />
                <input
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Поиск модов или версии (напр. 26)"
                  aria-label="Поиск модов"
                  className="h-10 w-full rounded-lg border border-[#26302C] bg-[#141A18] pl-9 pr-3 text-sm text-[#F1F5F3] placeholder:text-[#6E7D77] transition-colors focus:border-[#22A96B] focus:outline-none"
                />
              </div>

              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Сортировка модов"
                className="h-10 rounded-lg border border-[#26302C] bg-[#141A18] px-3 text-sm text-[#E2EAE6] focus:border-[#22A96B] focus:outline-none cursor-pointer"
              >
                <option value="featured">Рекомендуемые</option>
                <option value="popular">Сначала популярные</option>
                <option value="newest">По дате обновления</option>
                <option value="size">Сначала лёгкие</option>
                <option value="alpha">По алфавиту</option>
              </select>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#1A221F] pt-3 text-xs text-[#8E9D96] sm:text-sm">
            <span>
              Совместимость указана на карточке каждого мода · Поддержка версий от{' '}
              <span className="font-mono text-[#DCE5E1]">1.18</span> до{' '}
              <span className="font-mono text-[#DCE5E1]">26.4</span>
            </span>
            <span className="tabular-nums">
              {filteredMods.length > 0
                ? `Показано ${startIdx + 1}–${Math.min(startIdx + PAGE_SIZE, filteredMods.length)} из ${filteredMods.length.toLocaleString('ru-RU')}`
                : 'Найдено: 0'}
            </span>
          </div>
        </div>

        {/* Mod grid */}
        {pageMods.length === 0 ? (
          <div className="mt-8 rounded-xl border border-[#26302C] bg-[#141A18] px-6 py-14 text-center">
            <Bookmark className="mx-auto h-8 w-8 text-[#4F6159]" />
            <p className="mt-3 text-base font-medium text-[#E2EAE6]">
              {showFavoritesOnly
                ? 'В избранном пока нет модов'
                : 'Подходящие моды не найдены'}
            </p>
            <p className="mt-1.5 text-sm text-[#8E9D96]">
              {showFavoritesOnly
                ? 'Нажмите на значок сердца в карточке любого мода, чтобы сохранить его здесь.'
                : 'Попробуйте изменить поисковый запрос или категорию.'}
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('all');
                setSearch('');
                if (showFavoritesOnly) onToggleFavoritesOnly();
              }}
              className="mt-5 rounded-lg bg-[#22A96B] px-4 py-2 text-sm font-semibold text-white hover:bg-[#29C27B] cursor-pointer"
            >
              Перейти ко всем модам
            </button>
          </div>
        ) : (
          <>
            <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
              {pageMods.map((mod) => {
                const isFav = favorites.includes(mod.id);
                const inBundle = bundleIds.includes(mod.id);
                const showPhoto = mod.imageUrl && !failedImages[mod.id];

                return (
                  <article
                    key={mod.id}
                    className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#26302C] bg-[#141A18] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#3A4D45]"
                  >
                    {/* 4:3 in-game preview image */}
                    <button
                      type="button"
                      onClick={() => onOpenMod(mod)}
                      className="relative aspect-[4/3] w-full overflow-hidden bg-[#101614] text-left cursor-pointer"
                      aria-label={`Открыть превью и описание мода ${mod.title}`}
                    >
                      {showPhoto ? (
                        <img
                          src={mod.imageUrl}
                          alt={`Превью мода ${mod.title}`}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [mod.id]: true }))
                          }
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                        />
                      ) : (
                        <ModArtFallback
                          variant={mod.artVariant}
                          title={mod.title}
                          paletteIndex={mod.paletteIndex}
                        />
                      )}
                    </button>

                    {/* Content */}
                    <div className="flex flex-1 flex-col p-5">
                      <div className="flex items-center justify-between gap-2 text-xs text-[#8E9D96]">
                        <div className="flex items-center gap-1.5 min-w-0 truncate">
                          <span>{mod.categoryLabel}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono">{mod.format}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => onToggleFavorite(mod.id)}
                          aria-label={
                            isFav
                              ? `Убрать ${mod.title} из избранного`
                              : `Добавить ${mod.title} в избранное`
                          }
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md transition-colors cursor-pointer ${
                            isFav
                              ? 'text-[#E86D6D] bg-[#2D1B1B]'
                              : 'text-[#7F9089] hover:text-[#F1F5F3] hover:bg-[#1E2723]'
                          }`}
                        >
                          <Heart className={`h-4 w-4 ${isFav ? 'fill-current' : ''}`} />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenMod(mod)}
                        className="mt-2.5 flex items-start gap-3 text-left cursor-pointer"
                      >
                        <ModIcon mod={mod} size="md" />
                        <h3 className="font-display text-lg font-semibold leading-snug text-[#F1F5F3] transition-colors group-hover:text-[#29C27B]">
                          {mod.title}
                        </h3>
                      </button>

                      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#9AA8A2]">
                        {mod.shortDesc}
                      </p>

                      <div className="mt-auto pt-5">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1F2824] pt-3.5 text-xs tabular-nums">
                          <span className="text-[#8E9D96]">
                            {mod.sizeMB.toFixed(1)} МБ · {formatDownloads(mod.downloadsCount)}
                          </span>
                          <span className="font-mono font-medium text-[#29C27B]">
                            Версии: {mod.minBedrockVersion}–{mod.maxBedrockVersion}
                          </span>
                        </div>

                        <div className="mt-3.5 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onQuickDownload(mod)}
                            className="inline-flex h-10 flex-1 items-center justify-center gap-2 rounded-lg bg-[#22A96B] px-3 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#29C27B] cursor-pointer sm:text-sm"
                          >
                            <Download className="h-4 w-4" />
                            <span>Скачать</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleBundle(mod.id)}
                            className={`inline-flex h-10 items-center justify-center gap-1.5 rounded-lg border px-3 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer sm:text-sm ${
                              inBundle
                                ? 'border-[#22A96B]/60 bg-[#122B20] text-[#3AD48D]'
                                : 'border-[#2D3934] bg-[#1A221F] text-[#DCE5E1] hover:border-[#3D4E47]'
                            }`}
                          >
                            {inBundle ? (
                              <>
                                <Check className="h-4 w-4" />
                                <span>В сборке</span>
                              </>
                            ) : (
                              <>
                                <Plus className="h-4 w-4" />
                                <span>В сборку</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Pagination bar */}
            {totalPages > 1 && (
              <nav
                aria-label="Страницы каталога модов"
                className="mt-10 flex flex-wrap items-center justify-center gap-2"
              >
                <button
                  type="button"
                  disabled={safePage <= 1}
                  onClick={() => goToPage(safePage - 1)}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#26302C] bg-[#141A18] px-3.5 text-sm font-medium text-[#DCE5E1] transition-colors hover:bg-[#1A221F] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Назад</span>
                </button>

                {visiblePages.map((p, idx) =>
                  p === 'ellipsis' ? (
                    <span
                      key={`el-${idx}`}
                      className="px-2 text-sm text-[#73837C]"
                      aria-hidden="true"
                    >
                      …
                    </span>
                  ) : (
                    <button
                      key={p}
                      type="button"
                      onClick={() => goToPage(p)}
                      aria-current={p === safePage ? 'page' : undefined}
                      className={`inline-flex h-10 min-w-[40px] items-center justify-center rounded-lg border px-3 font-mono text-sm font-medium tabular-nums transition-colors cursor-pointer ${
                        p === safePage
                          ? 'border-[#22A96B] bg-[#22A96B] text-white'
                          : 'border-[#26302C] bg-[#141A18] text-[#A2B0AA] hover:bg-[#1A221F] hover:text-[#F1F5F3]'
                      }`}
                    >
                      {p}
                    </button>
                  )
                )}

                <button
                  type="button"
                  disabled={safePage >= totalPages}
                  onClick={() => goToPage(safePage + 1)}
                  className="inline-flex h-10 items-center gap-1.5 rounded-lg border border-[#26302C] bg-[#141A18] px-3.5 text-sm font-medium text-[#DCE5E1] transition-colors hover:bg-[#1A221F] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
                >
                  <span className="hidden sm:inline">Вперёд</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </nav>
            )}
          </>
        )}
      </div>
    </section>
  );
}
