import { useState } from 'react';
import { Monitor, Smartphone } from 'lucide-react';
import { INSTALL_GUIDES, type Platform } from '../data/catalog';

export function InstallGuide() {
  const [platform, setPlatform] = useState<Platform>('android');
  const guide = INSTALL_GUIDES[platform];

  return (
    <section
      id="guide"
      className="bg-[#0D1110] scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="space-y-2">
            <h2 className="font-display text-2xl font-semibold tracking-tight text-[#F1F5F3] sm:text-3xl">
              Как установить моды
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#9AA8A2] sm:text-[15px]">
              Пошаговый импорт файлов <span className="font-mono text-[#DCE5E1]">.mcaddon</span> и{' '}
              <span className="font-mono text-[#DCE5E1]">.mcpack</span> в Minecraft Bedrock на
              Android и Windows 10/11.
            </p>
          </div>

          <div
            role="group"
            aria-label="Платформа инструкции"
            className="inline-flex self-start items-center rounded-lg border border-[#26302C] bg-[#141A18] p-1 md:self-auto"
          >
            <button
              type="button"
              onClick={() => setPlatform('android')}
              className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                platform === 'android'
                  ? 'bg-[#22A96B] text-white'
                  : 'text-[#A2B0AA] hover:text-[#F1F5F3]'
              }`}
            >
              <Smartphone className="h-4 w-4" />
              <span>Android</span>
            </button>
            <button
              type="button"
              onClick={() => setPlatform('windows')}
              className={`inline-flex items-center gap-2 rounded-md px-4 py-2 text-sm font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                platform === 'windows'
                  ? 'bg-[#22A96B] text-white'
                  : 'text-[#A2B0AA] hover:text-[#F1F5F3]'
              }`}
            >
              <Monitor className="h-4 w-4" />
              <span>Windows ПК</span>
            </button>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Editorial numbered steps */}
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
            {guide.steps.map((step, index) => (
              <div
                key={step.title}
                className="flex flex-col gap-3 rounded-xl border border-[#26302C] bg-[#141A18] p-6"
              >
                <span className="font-mono text-sm font-medium text-[#29C27B] tabular-nums">
                  0{index + 1}.
                </span>
                <h3 className="font-display text-lg font-semibold leading-snug text-[#F1F5F3]">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#9AA8A2]">{step.detail}</p>
              </div>
            ))}
          </div>

          {/* Practical troubleshooting notes */}
          <div className="flex flex-col justify-between rounded-xl border border-[#26302C] bg-[#141A18] p-6 lg:col-span-4">
            <div>
              <h3 className="font-display text-lg font-semibold text-[#F1F5F3]">
                {guide.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#8E9D96]">{guide.subtitle}</p>
              <div className="mt-6 space-y-4 border-t border-[#1F2824] pt-5">
                <p className="text-xs font-semibold text-[#DCE5E1]">Полезные советы</p>
                <ul className="space-y-3 text-sm leading-relaxed text-[#9AA8A2]">
                  {guide.tips.map((tip) => (
                    <li key={tip} className="flex gap-2.5">
                      <span className="text-[#29C27B] shrink-0" aria-hidden="true">
                        —
                      </span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <p className="mt-6 border-t border-[#1F2824] pt-4 text-xs leading-relaxed text-[#7F8F88]">
              Файлы модов в каталоге формируются в стандартном формате{' '}
              <span className="font-mono text-[#B7C3BD]">manifest.json</span> (версия 2) для
              локального импорта в Minecraft Bedrock.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
