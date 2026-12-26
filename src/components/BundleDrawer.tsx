import { Download, Package, Trash2, X } from 'lucide-react';
import type { ModItem } from '../data/catalog';
import { ModIcon } from './ModIcon';

export interface DownloadLogEntry {
  id: string;
  label: string;
  filename: string;
  timestamp: string;
}

interface BundleDrawerProps {
  open: boolean;
  bundleMods: ModItem[];
  recentDownloads: DownloadLogEntry[];
  isBuilding: boolean;
  onClose: () => void;
  onRemoveMod: (id: string) => void;
  onClearBundle: () => void;
  onDownloadBundle: () => void;
}

export function BundleDrawer({
  open,
  bundleMods,
  recentDownloads,
  isBuilding,
  onClose,
  onRemoveMod,
  onClearBundle,
  onDownloadBundle,
}: BundleDrawerProps) {
  if (!open) return null;

  const totalSize = bundleMods.reduce((sum, m) => sum + m.sizeMB, 0);
  const experimentsNeeded = bundleMods.some((m) => m.requiresExperiments);

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Сборка модов"
      onClick={onClose}
    >
      <aside
        className="flex h-full w-full max-w-md flex-col border-l border-[#26302C] bg-[#141A18] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-[#26302C] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <Package className="h-5 w-5 text-[#29C27B]" />
            <h2 className="font-display text-lg font-semibold text-[#F1F5F3]">
              Моя сборка модов
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Закрыть панель сборки"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#26302C] text-[#A2B0AA] hover:bg-[#1E2723] hover:text-[#F1F5F3] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 space-y-6 overflow-y-auto p-5">
          {/* Bundle items */}
          {bundleMods.length === 0 ? (
            <div className="rounded-xl border border-[#26302C] bg-[#0D1110] px-5 py-10 text-center">
              <Package className="mx-auto h-8 w-8 text-[#4F6159]" />
              <p className="mt-3 text-sm font-medium text-[#E2EAE6]">
                Сборка пока пуста
              </p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#8E9D96]">
                Нажмите «В сборку» на карточках модов, чтобы скачать их одним ZIP-архивом с
                инструкцией по установке.
              </p>
            </div>
          ) : (
            <div className="space-y-2.5">
              <div className="flex items-center justify-between text-xs text-[#8E9D96]">
                <span className="tabular-nums">Пакетов: {bundleMods.length}</span>
                <button
                  type="button"
                  onClick={onClearBundle}
                  className="text-[#9AA8A2] hover:text-[#F29A9A] cursor-pointer"
                >
                  Очистить всё
                </button>
              </div>
              <div className="divide-y divide-[#1F2824] overflow-hidden rounded-xl border border-[#26302C] bg-[#0D1110]">
                {bundleMods.map((mod) => (
                  <div
                    key={mod.id}
                    className="flex items-center justify-between gap-3 px-4 py-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <ModIcon mod={mod} size="sm" />
                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-[#F1F5F3]">
                          {mod.title}
                        </p>
                        <p className="mt-0.5 text-xs text-[#8E9D96] tabular-nums">
                          <span className="font-mono">{mod.format}</span> ·{' '}
                          {mod.sizeMB.toFixed(1)} МБ ·{' '}
                          <span className="font-mono text-[#29C27B]">
                            {mod.minBedrockVersion}–{mod.maxBedrockVersion}
                          </span>
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => onRemoveMod(mod.id)}
                      aria-label={`Удалить ${mod.title} из сборки`}
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-[#7F9089] hover:bg-[#1E2723] hover:text-[#F29A9A] cursor-pointer"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                ))}
              </div>

              {experimentsNeeded && (
                <p className="text-xs leading-relaxed text-[#9AA8A2]">
                  Некоторые аддоны в этой сборке требуют включить экспериментальные функции в
                  настройках мира.
                </p>
              )}
            </div>
          )}

          {/* Recent downloads history */}
          {recentDownloads.length > 0 && (
            <div className="space-y-2.5 border-t border-[#1F2824] pt-5">
              <h3 className="text-xs font-semibold text-[#8E9D96]">
                Недавние загрузки
              </h3>
              <ul className="space-y-2">
                {recentDownloads.slice(0, 5).map((entry) => (
                  <li
                    key={entry.id}
                    className="flex items-center justify-between gap-2 text-xs text-[#A2B0AA]"
                  >
                    <span className="truncate">{entry.label}</span>
                    <span className="shrink-0 font-mono text-[11px] text-[#73837C] tabular-nums">
                      {entry.timestamp}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer action */}
        <div className="border-t border-[#26302C] bg-[#0D1110] p-5">
          <div className="mb-3 flex items-center justify-between text-sm">
            <span className="text-[#8E9D96]">Общий размер модов</span>
            <span className="font-mono font-semibold text-[#F1F5F3] tabular-nums">
              {totalSize.toFixed(1)} МБ
            </span>
          </div>
          <button
            type="button"
            disabled={bundleMods.length === 0 || isBuilding}
            onClick={onDownloadBundle}
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#22A96B] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#29C27B] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            <span>
              {isBuilding ? 'Формируем архив...' : 'Скачать сборку (.zip)'}
            </span>
          </button>
        </div>
      </aside>
    </div>
  );
}
