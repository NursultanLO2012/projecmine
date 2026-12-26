import { useState } from 'react';
import { Download, Package } from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/catalog';

interface HeroProps {
  totalMods: number;
  bundleCount: number;
  onScrollToMods: () => void;
  onOpenBundle: () => void;
}

export function Hero({
  totalMods,
  bundleCount,
  onScrollToMods,
  onOpenBundle,
}: HeroProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="border-b border-[#26302C] bg-[#0D1110]"
    >
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Headline & direct CTAs */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-6">
            <div className="space-y-5">
              <p className="text-xs font-medium tracking-wide text-[#29C27B]">
                Аддоны, шейдеры и текстуры · Android и Windows ПК
              </p>
              <h1
                className="font-display font-semibold tracking-tight text-[#F1F5F3] leading-[1.08]"
                style={{
                  fontSize: 'clamp(2.2rem, 3.9vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                Каталог модов для Minecraft Bedrock
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#A2B0AA] sm:text-[17px]">
                Находите проверенные аддоны, биомы, механизмы и шейдеры с живыми превью. На каждом
                моде сразу указано, для каких версий он подходит (до{' '}
                <span className="font-mono text-[15px] text-[#DCE5E1]">26.4</span>).
              </p>
            </div>

            <div className="space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onScrollToMods}
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg bg-[#22A96B] px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#29C27B] cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>Выбрать моды</span>
                </button>
                <button
                  type="button"
                  onClick={onOpenBundle}
                  className="inline-flex min-h-[44px] items-center gap-2.5 rounded-lg border border-[#2D3934] bg-[#141A18] px-5 py-2.5 text-sm font-semibold text-[#F1F5F3] whitespace-nowrap shrink-0 transition-colors hover:border-[#3E5049] hover:bg-[#1A221F] cursor-pointer tabular-nums"
                >
                  <Package className="h-4 w-4" />
                  <span>
                    {bundleCount > 0 ? `Открыть сборку (${bundleCount})` : 'Собрать пак'}
                  </span>
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-[#1E2723] pt-5 text-sm text-[#8F9E97]">
                <span className="tabular-nums">
                  <strong className="font-semibold text-[#DCE5E1]">
                    {totalMods.toLocaleString('ru-RU')}
                  </strong>{' '}
                  модов в каталоге
                </span>
                <span aria-hidden="true">·</span>
                <span>Форматы .mcaddon и .mcpack</span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">Поддержка 1.18 – 26.4</span>
              </div>
            </div>
          </div>

          {/* Right column: High-fidelity voxel landscape artwork */}
          <div className="lg:col-span-6">
            <div className="relative h-full min-h-[260px] w-full overflow-hidden rounded-xl border border-[#26302C] bg-[#141A18] sm:min-h-[340px]">
              {!imgError ? (
                <img
                  src={HERO_IMAGE_URL}
                  alt="Мир Minecraft Bedrock с модами на биомы и шейдерами на закате"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.02]"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#132920] via-[#141A18] to-[#0D1110] p-8 text-center">
                  <p className="font-display text-lg font-medium text-[#A2B0AA]">
                    Bedrock Mods · Android &amp; Windows
                  </p>
                </div>
              )}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0D1110]/90 via-[#0D1110]/35 to-transparent p-5 sm:p-6">
                <p className="text-xs font-medium text-[#D1DCD7]">
                  Для Minecraft Bedrock версий 1.18 – 26.4 на Android и ПК
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
