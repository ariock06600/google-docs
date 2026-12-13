import { useState } from 'react';
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  GraduationCap,
  Keyboard,
  Lightbulb,
  Maximize2,
  MousePointerClick,
  ZoomIn,
} from 'lucide-react';
import { SCREEN_ZONES, ScreenZone } from '../data/googleDocsContent';

interface ScreenExplorerProps {
  completedZones: string[];
  onToggleComplete: (zoneId: string) => void;
  onGoToMenus: () => void;
}

function clamp(value: number, min: number, max: number) {
  return Math.max(min, Math.min(max, value));
}

function getZoneZoomParams(zone: ScreenZone) {
  const left = parseFloat(zone.box.left);
  const top = parseFloat(zone.box.top);
  const width = parseFloat(zone.box.width);
  const height = parseFloat(zone.box.height);

  const cx = left + width / 2;
  const cy = top + height / 2;

  // Gentle zoom so the surrounding context and other numbered zones remain visible
  let scale = 1.22;
  if (width > 50) scale = 1.12;
  if (height > 50) scale = 1.1;

  // Clamp transform-origin to [0%, 100%] so edges never clip past the frame
  const ox = scale > 1 ? clamp((cx - 50 / scale) / (1 - 1 / scale), 0, 100) : 50;
  const oy = scale > 1 ? clamp((cy - 50 / scale) / (1 - 1 / scale), 0, 100) : 50;

  return { ox, oy, scale };
}

export function ScreenExplorer({
  completedZones,
  onToggleComplete,
  onGoToMenus,
}: ScreenExplorerProps) {
  const [selectedId, setSelectedId] = useState<string>(SCREEN_ZONES[0].id);
  const [isZoomed, setIsZoomed] = useState<boolean>(true);
  const [imgError, setImgError] = useState(false);

  const selectedIndex = SCREEN_ZONES.findIndex((z) => z.id === selectedId);
  const activeZone: ScreenZone = SCREEN_ZONES[selectedIndex] ?? SCREEN_ZONES[0];
  const isDone = completedZones.includes(activeZone.id);

  const { ox, oy, scale } = getZoneZoomParams(activeZone);

  const handleSelectZone = (id: string) => {
    setSelectedId(id);
  };

  const handlePrev = () => {
    const prevIdx = (selectedIndex - 1 + SCREEN_ZONES.length) % SCREEN_ZONES.length;
    setSelectedId(SCREEN_ZONES[prevIdx].id);
  };

  const handleNext = () => {
    if (!isDone) {
      onToggleComplete(activeZone.id);
    }
    const nextIdx = (selectedIndex + 1) % SCREEN_ZONES.length;
    setSelectedId(SCREEN_ZONES[nextIdx].id);
  };

  return (
    <section aria-labelledby="screen-explorer-title" className="space-y-4">
      <div className="flex flex-col gap-1.5 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1">
          <h2
            id="screen-explorer-title"
            className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance"
          >
            Les 8 zones clés de l’écran Google Docs
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Clique sur un numéro pour zoomer doucement sur cette partie de l’écran et lire son explication.
          </p>
        </div>

        <span className="text-xs md:text-sm text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
          Explorées : <strong className="text-slate-900 dark:text-slate-100">{completedZones.length}</strong> / {SCREEN_ZONES.length}
        </span>
      </div>

      {/* Quick Zone Selector */}
      <div
        role="tablist"
        aria-label="Choisir une zone de l'écran"
        className="flex flex-wrap gap-1.5 p-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
      >
        {SCREEN_ZONES.map((zone) => {
          const active = zone.id === activeZone.id;
          const done = completedZones.includes(zone.id);
          return (
            <button
              key={zone.id}
              role="tab"
              aria-selected={active}
              onClick={() => handleSelectZone(zone.id)}
              className={`inline-flex items-center gap-2 px-3 py-1.5 text-xs md:text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A73E8] ${
                active
                  ? 'bg-[#1A73E8] text-white'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span
                className={`inline-flex items-center justify-center w-5 h-5 rounded-md text-xs font-mono tabular-nums ${
                  active
                    ? 'bg-white/20 text-white'
                    : done
                    ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
                    : 'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-300'
                }`}
              >
                {zone.number}
              </span>
              <span>{zone.shortLabel}</span>
            </button>
          );
        })}
      </div>

      {/* Two-Zone Sandbox Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left Stage: Interactive Real Screenshot with gentle zoom */}
        <div className="lg:col-span-8 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 space-y-2.5">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {isZoomed
                ? `Zoom doux sur : ${activeZone.title}`
                : 'Vue d’ensemble complète'}
            </span>
            <div
              role="group"
              aria-label="Contrôle du zoom"
              className="inline-flex items-center gap-1 p-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg"
            >
              <button
                type="button"
                onClick={() => setIsZoomed(true)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  isZoomed
                    ? 'bg-white dark:bg-slate-900 text-[#1A73E8] dark:text-blue-400 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <ZoomIn className="w-3.5 h-3.5" />
                <span>Zoom zone</span>
              </button>
              <button
                type="button"
                onClick={() => setIsZoomed(false)}
                className={`inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                  !isZoomed
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                    : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <Maximize2 className="w-3.5 h-3.5" />
                <span>Vue entière</span>
              </button>
            </div>
          </div>

          <div className="relative w-full aspect-[1920/918] bg-white rounded-xl overflow-hidden border border-slate-200 dark:border-slate-700">
            <div
              className="relative w-full h-full transition-transform duration-300 ease-out will-change-transform"
              style={{
                transformOrigin: `${ox}% ${oy}%`,
                transform: isZoomed ? `scale(${scale})` : 'scale(1)',
              }}
            >
              {!imgError ? (
                <img
                  src="./assets/aistudio/image_01062c69.png"
                  alt="Capture d'écran complète de l'interface Google Docs en français"
                  className="w-full h-full object-contain select-none"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center text-slate-500 gap-2">
                  <MousePointerClick className="w-8 h-8 text-slate-400" />
                  <p className="text-sm font-medium text-slate-700">
                    Capture de l’interface Google Docs
                  </p>
                </div>
              )}

              {SCREEN_ZONES.map((zone) => {
                const active = zone.id === activeZone.id;
                const done = completedZones.includes(zone.id);
                const nearTopEdge = parseFloat(zone.box.top) < 2;
                const nearLeftEdge = parseFloat(zone.box.left) < 2;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => handleSelectZone(zone.id)}
                    aria-label={`Zone ${zone.number} : ${zone.title}`}
                    style={{
                      left: zone.box.left,
                      top: zone.box.top,
                      width: zone.box.width,
                      height: zone.box.height,
                    }}
                    className={`absolute rounded-lg transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A73E8] ${
                      active
                        ? 'ring-2 ring-[#1A73E8] bg-[#1A73E8]/12 shadow-sm z-20'
                        : 'ring-1 ring-slate-900/20 bg-transparent hover:bg-[#1A73E8]/10 hover:ring-[#1A73E8]/70 z-10'
                    }`}
                  >
                    <span
                      className={`absolute ${
                        nearTopEdge ? '-bottom-2.5' : '-top-2.5'
                      } ${
                        nearLeftEdge ? 'left-1' : '-left-2.5'
                      } w-6 h-6 rounded-md text-xs font-mono font-semibold flex items-center justify-center shadow-sm tabular-nums transition-transform duration-200 ${
                        active
                          ? 'bg-[#1A73E8] text-white scale-110'
                          : done
                          ? 'bg-emerald-600 text-white'
                          : 'bg-slate-900 text-white'
                      }`}
                    >
                      {zone.number}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Concept Deck */}
        <aside className="lg:col-span-4 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 flex flex-col gap-4">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-xs font-mono font-semibold text-[#1A73E8] dark:text-blue-400 tabular-nums">
                Zone 0{activeZone.number}
              </span>
              {isDone && (
                <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-700 dark:text-emerald-400">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Compris
                </span>
              )}
            </div>
            <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100 text-balance">
              {activeZone.title}
            </h3>
            <p className="text-sm font-medium text-slate-700 dark:text-slate-200">
              {activeZone.summary}
            </p>
          </div>

          <div className="h-px bg-slate-100 dark:bg-slate-800" />

          <div className="space-y-3 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
            <p>{activeZone.explanation}</p>

            <div className="bg-[#F8FAFC] dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-3 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                <GraduationCap className="w-4 h-4 text-[#1A73E8] dark:text-blue-400 shrink-0" />
                <span>Exemple concret</span>
              </div>
              <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300">
                {activeZone.example}
              </p>
            </div>

            <div className="bg-[#F8FAFC] dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-3 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-amber-800 dark:text-amber-300">
                <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                <span>Bon réflexe</span>
              </div>
              <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300">
                {activeZone.tip}
              </p>
            </div>

            {activeZone.shortcut && (
              <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 pt-0.5">
                <span className="inline-flex items-center gap-1.5">
                  <Keyboard className="w-4 h-4 text-slate-400" />
                  Raccourci
                </span>
                <kbd className="font-mono font-medium text-slate-900 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded px-2 py-0.5">
                  {activeZone.shortcut}
                </kbd>
              </div>
            )}
          </div>

          <div className="h-px bg-slate-100 dark:bg-slate-800" />

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex items-center justify-center gap-1 px-3 py-2 text-xs md:text-sm font-medium text-slate-700 dark:text-slate-200 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-xl transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-4 h-4" />
                Précédent
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="flex-1 inline-flex items-center justify-center gap-1 px-4 py-2 text-xs md:text-sm font-semibold text-white bg-[#1A73E8] hover:bg-[#1557B0] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>{selectedIndex === SCREEN_ZONES.length - 1 ? 'Revoir depuis 1' : 'Zone suivante'}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {completedZones.length >= 6 && (
              <button
                type="button"
                onClick={onGoToMenus}
                className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs md:text-sm font-semibold text-[#1A73E8] dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-950 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Passer aux 6 menus</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            )}
          </div>
        </aside>
      </div>
    </section>
  );
}
