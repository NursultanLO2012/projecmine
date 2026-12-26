import JSZip from 'jszip';
import type { ModItem } from '../data/catalog';

function createUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function parseVersionTuple(versionStr: string): [number, number, number] {
  const parts = versionStr.split('.').map((n) => parseInt(n, 10) || 0);
  return [parts[0] ?? 1, parts[1] ?? 0, parts[2] ?? 0];
}

function renderPackIconBlob(
  title: string,
  seed: string,
  imageUrl?: string
): Promise<Blob | null> {
  return new Promise((resolve) => {
    const canvas = document.createElement('canvas');
    canvas.width = 128;
    canvas.height = 128;
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      resolve(null);
      return;
    }

    const drawFallback = () => {
      let hash = 0;
      for (let i = 0; i < seed.length; i++) {
        hash = (hash * 31 + seed.charCodeAt(i)) | 0;
      }

      ctx.fillStyle = '#0D1110';
      ctx.fillRect(0, 0, 128, 128);

      const cell = 16;
      for (let y = 0; y < 8; y++) {
        for (let x = 0; x < 8; x++) {
          const v = Math.abs(Math.sin((x + 1) * 12.9898 + (y + 1) * 78.233 + hash));
          if (v > 0.72) {
            ctx.fillStyle = 'rgba(34, 169, 107, 0.24)';
          } else if (v > 0.48) {
            ctx.fillStyle = 'rgba(26, 34, 31, 0.9)';
          } else {
            ctx.fillStyle = 'rgba(20, 26, 24, 0.95)';
          }
          ctx.fillRect(x * cell, y * cell, cell - 1, cell - 1);
        }
      }

      ctx.strokeStyle = '#22A96B';
      ctx.lineWidth = 4;
      ctx.strokeRect(10, 10, 108, 108);

      const initials = title
        .split(/[\s:]+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0]?.toUpperCase() ?? '')
        .join('');

      ctx.fillStyle = '#F1F5F3';
      ctx.font = '700 40px sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(initials || 'BH', 64, 66);

      canvas.toBlob((blob) => resolve(blob), 'image/png');
    };

    if (!imageUrl) {
      drawFallback();
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const size = Math.min(img.naturalWidth, img.naturalHeight);
        const sx = (img.naturalWidth - size) / 2;
        const sy = (img.naturalHeight - size) / 2;
        ctx.drawImage(img, sx, sy, size, size, 0, 0, 128, 128);
        canvas.toBlob((blob) => resolve(blob), 'image/png');
      } catch {
        drawFallback();
      }
    };
    img.onerror = drawFallback;
    img.src = imageUrl;
  });
}

function triggerDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1500);
}

function buildReadmeText(mod: ModItem, targetVersion: string): string {
  return [
    `БедрокХаб — Пакет шаблона аддона Minecraft Bedrock`,
    `================================================`,
    `Название: ${mod.title}`,
    `Автор: ${mod.author}`,
    `Категория: ${mod.categoryLabel}`,
    `Версия мода: ${mod.modVersion}`,
    `Формат: ${mod.format}`,
    `Поддержка Bedrock: ${mod.minBedrockVersion} – ${mod.maxBedrockVersion}`,
    `Выбранная версия для сборки: ${targetVersion}`,
    `Требуются экспериментальные функции: ${mod.requiresExperiments ? 'Да' : 'Нет'}`,
    ``,
    `Описание:`,
    mod.fullDesc,
    ``,
    `Особенности:`,
    ...mod.features.map((f, i) => `${i + 1}. ${f}`),
    ``,
    `Как импортировать:`,
    `- Android: откройте файл ${mod.packIdentifier}${mod.format} через проводник и выберите Minecraft.`,
    `- Windows 10/11: дважды щёлкните по файлу для автоматического импорта в Minecraft Bedrock.`,
    `- Активируйте пакет в настройках нужного мира (Наборы ресурсов / Наборы параметров).`,
    ``,
    `Примечание: данный архив содержит корректный manifest.json, иконку и структуру`,
    `стартового пакета для Minecraft Bedrock (format_version: 2).`,
  ].join('\n');
}

export async function buildModArchiveBlob(
  mod: ModItem,
  targetVersion: string
): Promise<Blob> {
  const zip = new JSZip();
  const minEngine = parseVersionTuple(mod.minBedrockVersion);
  const modTuple = parseVersionTuple(mod.modVersion);
  const iconBlob = await renderPackIconBlob(
    mod.title,
    mod.packIdentifier,
    mod.imageUrl
  );

  const rpHeaderUuid = createUuid();
  const rpModuleUuid = createUuid();

  const rpManifest = {
    format_version: 2,
    header: {
      name: `${mod.title} (RP)`,
      description: mod.shortDesc,
      uuid: rpHeaderUuid,
      version: modTuple,
      min_engine_version: minEngine,
    },
    modules: [
      {
        type: 'resources',
        uuid: rpModuleUuid,
        version: modTuple,
      },
    ],
    metadata: {
      authors: [mod.author],
      generated_by: 'BedrockHub',
    },
  };

  if (mod.format === '.mcpack') {
    zip.file('manifest.json', JSON.stringify(rpManifest, null, 2));
    zip.file('texts/ru_RU.lang', `pack.name=${mod.title}\npack.description=${mod.shortDesc}\n`);
    zip.file('texts/languages.json', JSON.stringify(['ru_RU', 'en_US'], null, 2));
    zip.file('ИНСТРУКЦИЯ.txt', buildReadmeText(mod, targetVersion));
    if (iconBlob) {
      zip.file('pack_icon.png', iconBlob);
    }
  } else {
    const bpHeaderUuid = createUuid();
    const bpModuleUuid = createUuid();

    const bpManifest = {
      format_version: 2,
      header: {
        name: `${mod.title} (BP)`,
        description: mod.shortDesc,
        uuid: bpHeaderUuid,
        version: modTuple,
        min_engine_version: minEngine,
      },
      modules: [
        {
          type: 'data',
          uuid: bpModuleUuid,
          version: modTuple,
        },
      ],
      dependencies: [
        {
          uuid: rpHeaderUuid,
          version: modTuple,
        },
      ],
      metadata: {
        authors: [mod.author],
        generated_by: 'BedrockHub',
      },
    };

    const rpFolder = zip.folder(`${mod.packIdentifier}_RP`);
    const bpFolder = zip.folder(`${mod.packIdentifier}_BP`);

    if (rpFolder) {
      rpFolder.file('manifest.json', JSON.stringify(rpManifest, null, 2));
      rpFolder.file('texts/ru_RU.lang', `pack.name=${mod.title}\npack.description=${mod.shortDesc}\n`);
      rpFolder.file('texts/languages.json', JSON.stringify(['ru_RU', 'en_US'], null, 2));
      if (iconBlob) {
        rpFolder.file('pack_icon.png', iconBlob);
      }
    }

    if (bpFolder) {
      bpFolder.file('manifest.json', JSON.stringify(bpManifest, null, 2));
      bpFolder.file(
        'config.json',
        JSON.stringify(
          {
            packId: mod.packIdentifier,
            version: mod.modVersion,
            targetBedrock: targetVersion,
            requiresExperiments: mod.requiresExperiments,
          },
          null,
          2
        )
      );
      if (iconBlob) {
        bpFolder.file('pack_icon.png', iconBlob);
      }
    }

    zip.file('ИНСТРУКЦИЯ.txt', buildReadmeText(mod, targetVersion));
  }

  return zip.generateAsync({ type: 'blob' });
}

export async function downloadModPackage(
  mod: ModItem,
  targetVersion: string
): Promise<string> {
  const filename = `${mod.packIdentifier}-${mod.modVersion}${mod.format}`;
  const blob = await buildModArchiveBlob(mod, targetVersion);
  triggerDownload(blob, filename);
  return filename;
}

export async function downloadBundleZip(
  mods: ModItem[],
  targetVersion: string
): Promise<string> {
  const zip = new JSZip();
  const manifestList: string[] = [];

  for (const mod of mods) {
    const innerBlob = await buildModArchiveBlob(mod, targetVersion);
    const innerFilename = `${mod.packIdentifier}-${mod.modVersion}${mod.format}`;
    zip.file(innerFilename, innerBlob);
    manifestList.push(
      `- ${mod.title} (${mod.modVersion}) — ${innerFilename} [${mod.sizeMB.toFixed(1)} МБ, поддержка ${mod.minBedrockVersion}–${mod.maxBedrockVersion}]`
    );
  }

  const readme = [
    `БедрокХаб — Готовая сборка модов для Minecraft Bedrock`,
    `======================================================`,
    `Целевая версия игры: ${targetVersion}`,
    `Количество модов: ${mods.length}`,
    `Дата формирования: ${new Date().toLocaleDateString('ru-RU')}`,
    ``,
    `Состав сборки:`,
    ...manifestList,
    ``,
    `Порядок установки:`,
    `1. Распакуйте этот ZIP-архив на Android или Windows ПК.`,
    `2. Откройте каждый файл .mcaddon и .mcpack с помощью Minecraft Bedrock.`,
    `3. Активируйте пакеты в настройках мира (Наборы ресурсов и Наборы параметров).`,
    `4. Если какой-то аддон требует эксперименты — включите нужные переключатели перед входом в мир.`,
  ].join('\n');

  zip.file('README-УСТАНОВКА.txt', readme);
  zip.file(
    'sborka-manifest.json',
    JSON.stringify(
      {
        portal: 'БедрокХаб',
        targetBedrockVersion: targetVersion,
        createdAt: new Date().toISOString(),
        mods: mods.map((m) => ({
          id: m.id,
          title: m.title,
          version: m.modVersion,
          format: m.format,
          minBedrockVersion: m.minBedrockVersion,
          maxBedrockVersion: m.maxBedrockVersion,
        })),
      },
      null,
      2
    )
  );

  const filename = `BedrockHub-Sborka-${targetVersion}.zip`;
  const blob = await zip.generateAsync({ type: 'blob' });
  triggerDownload(blob, filename);
  return filename;
}
