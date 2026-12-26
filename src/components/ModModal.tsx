import { useEffect, useState } from 'react';
import { Check, Download, Heart, Plus, X } from 'lucide-react';
import { formatDownloads, type ModItem } from '../data/catalog';
import { ModArtFallback } from './ModArtFallback';
import { ModIcon } from './ModIcon';

interface ModModalProps {
  mod: ModItem | null;
  isFavorite: boolean;
  inBundle: boolean;
  onClose: () => void;
  onToggleFavorite: (id: string) => void;
  onToggleBundle: (id: string) => void;
  onDownload: (mod: ModItem) => void;
}

export function ModModal({
  mod,
  isFavorite,
  inBundle,
  onClose,
  onToggleFavorite,
  onToggleBundle,
  onDownload,
}: ModModalProps) {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [mod?.id]);

  if (!mod) return null;

  const showPhoto = mod.imageUrl && !imgError;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="mod-modal-title"
      onClick={onClose}
    >
      <div
        className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-[#2D3934] bg-[#141A18] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Preview image header */}
        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#0D1110] sm:aspect-[21/9]">
          {showPhoto ? (
            <img
              src={mod.imageUrl}
              alt={mod.title}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <ModArtFallback
              variant={mod.artVariant}
              title={mod.title}
              paletteIndex={mod.paletteIndex}
            />
          )}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141A18] via-[#141A18]/20 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть окно"
            className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-[#0D1110]/75 text-[#F1F5F3] backdrop-blur-sm hover:bg-[#0D1110] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="space-y-6 px-6 pb-6 pt-2">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-3.5">
              <ModIcon mod={mod} size="lg" />
              <div>
                <p className="text-xs font-medium text-[#8E9D96]">
                  {mod.categoryLabel} · Автор: {mod.author} · Обновлён {mod.updatedAt}
                </p>
                <h2
                  id="mod-modal-title"
                  className="mt-1 font-display text-2xl font-semibold text-[#F1F5F3]"
                >
                  {mod.title}
                </h2>
              </div>
            </div>
            <button
              type="button"
              onClick={() => onToggleFavorite(mod.id)}
              className={`inline-flex h-10 shrink-0 items-center gap-2 rounded-lg border px-3.5 text-sm font-medium whitespace-nowrap transition-colors cursor-pointer ${
                isFavorite
                  ? 'border-[#E86D6D]/40 bg-[#2D1B1B] text-[#F29A9A]'
                  : 'border-[#2D3934] text-[#DCE5E1] hover:bg-[#1A221F]'
              }`}
            >
              <Heart className={`h-4 w-4 ${isFavorite ? 'fill-current' : ''}`} />
              <span>{isFavorite ? 'В избранном' : 'В избранное'}</span>
            </button>
          </div>

          {/* Specs row */}
          <div className="grid grid-cols-2 gap-4 rounded-xl border border-[#26302C] bg-[#0D1110] p-4 sm:grid-cols-4 tabular-nums">
            <div>
              <p className="text-xs text-[#7F8F88]">Формат файла</p>
              <p className="mt-1 font-mono text-sm font-medium text-[#E5ECE9]">{mod.format}</p>
            </div>
            <div>
              <p className="text-xs text-[#7F8F88]">Размер / версия</p>
              <p className="mt-1 font-mono text-sm font-medium text-[#E5ECE9]">
                {mod.sizeMB.toFixed(1)} МБ · {mod.modVersion}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#7F8F88]">Скачиваний</p>
              <p className="mt-1 text-sm font-medium text-[#E5ECE9]">
                {formatDownloads(mod.downloadsCount)}
              </p>
            </div>
            <div>
              <p className="text-xs text-[#7F8F88]">Подойдёт на версии</p>
              <p className="mt-1 font-mono text-sm font-semibold text-[#29C27B]">
                {mod.minBedrockVersion} – {mod.maxBedrockVersion}
              </p>
            </div>
          </div>

          <p className="text-sm leading-relaxed text-[#B6C2BC] sm:text-[15px]">{mod.fullDesc}</p>

          <div className="space-y-2.5">
            <h3 className="font-display text-base font-semibold text-[#F1F5F3]">
              Что внутри пакета
            </h3>
            <ul className="space-y-2 text-sm leading-relaxed text-[#9AA8A2]">
              {mod.features.map((feat) => (
                <li key={feat} className="flex gap-2.5">
                  <span className="text-[#29C27B] shrink-0" aria-hidden="true">
                    —
                  </span>
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {mod.requiresExperiments && (
            <p className="text-xs text-[#9AA8A2]">
              После импорта включите экспериментальные переключатели в параметрах мира Minecraft
              Bedrock.
            </p>
          )}

          <div className="flex flex-wrap items-center gap-3 border-t border-[#26302C] pt-5">
            <button
              type="button"
              onClick={() => onDownload(mod)}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-[#22A96B] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#29C27B] cursor-pointer"
            >
              <Download className="h-4 w-4" />
              <span>Скачать {mod.format}</span>
            </button>
            <button
              type="button"
              onClick={() => onToggleBundle(mod.id)}
              className={`inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                inBundle
                  ? 'border-[#22A96B]/60 bg-[#122B20] text-[#3AD48D]'
                  : 'border-[#2D3934] bg-[#1A221F] text-[#F1F5F3] hover:border-[#3E5049]'
              }`}
            >
              {inBundle ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
              <span>{inBundle ? 'В сборке' : 'Добавить в сборку'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
