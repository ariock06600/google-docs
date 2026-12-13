import { useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Eye,
  GraduationCap,
  Keyboard,
  Maximize2,
  SlidersHorizontal,
  ZoomIn,
} from 'lucide-react';
import { TOOLBAR_ITEMS, ToolbarItemDoc } from '../data/googleDocsContent';

interface ToolbarExplorerProps {
  exploredTools: string[];
  onMarkToolExplored: (toolId: string) => void;
  onGoToPractice: () => void;
}

type FilterCategory = 'essentials' | ToolbarItemDoc['category'] | 'all';

const CATEGORY_LABELS: { id: FilterCategory; label: string }[] = [
  { id: 'essentials', label: 'Essentiels' },
  { id: 'texte', label: 'Lettres & Couleurs' },
  { id: 'paragraphe', label: 'Alignement & Listes' },
  { id: 'historique', label: 'Annuler & Outils' },
  { id: 'insertion', label: 'Liens & Images' },
  { id: 'all', label: 'Tout voir' },
];

export function ToolbarExplorer({
  exploredTools,
  onMarkToolExplored,
  onGoToPractice,
}: ToolbarExplorerProps) {
  const [selectedId, setSelectedId] = useState<string>('tb-bold');
  const [filter, setFilter] = useState<FilterCategory>('essentials');
  const [isZoomed, setIsZoomed] = useState<boolean>(true);
  const [imgError, setImgError] = useState(false);

  const selectedTool =
    TOOLBAR_ITEMS.find((t) => t.id === selectedId) ?? TOOLBAR_ITEMS[0];

  const toolCenterX =
    parseFloat(selectedTool.box.left) + parseFloat(selectedTool.box.width) / 2;
  const toolbarScale = 1.2;
  const clampedToolbarOriginX = Math.max(
    0,
    Math.min(100, (toolCenterX - 50 / toolbarScale) / (1 - 1 / toolbarScale))
  );

  const visibleItems =
    filter === 'essentials'
      ? TOOLBAR_ITEMS.filter((t) => t.essential)
      : filter === 'all'
      ? TOOLBAR_ITEMS
      : TOOLBAR_ITEMS.filter((t) => t.category === filter);

  const handleSelect = (id: string) => {
    setSelectedId(id);
    onMarkToolExplored(id);
  };

  const renderLivePreview = (effect: ToolbarItemDoc['previewEffect']) => {
    if (effect === 'bullets') {
      return (
        <ul className="list-disc list-inside space-y-1 text-slate-800 text-sm">
          <li>Mercure (la plus proche du Soleil)</li>
          <li>Vénus</li>
          <li>La Terre</li>
        </ul>
      );
    }
    if (effect === 'numbers') {
      return (
        <ol className="list-decimal list-inside space-y-1 text-slate-800 text-sm">
          <li>Verser l’eau dans le bocal.</li>
          <li>Ajouter une cuillère de sel.</li>
          <li>Mélanger doucement.</li>
        </ol>
      );
    }
    if (effect === 'undo') {
      return (
        <div className="space-y-1 text-sm">
          <p className="text-slate-400 line-through">Phrase effacée par erreur</p>
          <p className="text-emerald-700 font-medium">
            ↶ Annuler la fait réapparaître tout de suite !
          </p>
        </div>
      );
    }

    const baseClasses =
      effect === 'align-center' ? 'text-center' : 'text-left';

    const spanClasses = [
      effect === 'bold' ? 'font-bold' : '',
      effect === 'italic' ? 'italic' : '',
      effect === 'underline' ? 'underline decoration-2 underline-offset-4' : '',
      effect === 'color-blue' ? 'text-[#1A73E8] font-semibold' : 'text-slate-900',
      effect === 'highlight' ? 'bg-yellow-200 px-1 rounded' : '',
      effect === 'size-large' ? 'text-xl font-bold' : 'text-base',
      effect === 'clear' ? 'font-normal not-italic no-underline text-slate-900' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return (
      <p className={`${baseClasses} transition-all duration-150`}>
        <span className={spanClasses}>
          La Terre tourne autour du Soleil en 365 jours.
        </span>
      </p>
    );
  };

  return (
    <section aria-labelledby="toolbar-explorer-title" className="space-y-4">
      <div className="flex flex-col gap-1.5 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1">
          <h2
            id="toolbar-explorer-title"
            className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance"
          >
            La barre d’outils bouton par bouton
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Clique sur une icône pour zoomer doucement dessus et observer son effet en direct.
          </p>
        </div>

        <span className="text-xs md:text-sm text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
          Boutons vus : <strong className="text-slate-900 dark:text-slate-100">{exploredTools.length}</strong> / {TOOLBAR_ITEMS.length}
        </span>
      </div>

      {/* Interactive Real Toolbar Screenshot with Zoom */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
          <span>
            Sélectionné : <strong className="text-[#1A73E8] dark:text-blue-400">{selectedTool.name}</strong>
          </span>
          <div
            role="group"
            aria-label="Zoom sur la barre d'outils"
            className="inline-flex items-center gap-1 p-0.5 bg-slate-100 dark:bg-slate-800 rounded-lg"
          >
            <button
              type="button"
              onClick={() => setIsZoomed(true)}
              className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                isZoomed
                  ? 'bg-white dark:bg-slate-900 text-[#1A73E8] dark:text-blue-400 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <ZoomIn className="w-3 h-3" />
              <span>Zoom bouton</span>
            </button>
            <button
              type="button"
              onClick={() => setIsZoomed(false)}
              className={`inline-flex items-center gap-1 px-2 py-1 text-xs font-medium rounded-md transition-colors cursor-pointer whitespace-nowrap ${
                !isZoomed
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 shadow-xs'
                  : 'text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <Maximize2 className="w-3 h-3" />
              <span>Toute la barre</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto pb-1">
          <div className="relative min-w-[960px] w-full aspect-[1917/67] bg-white rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div
              className="relative w-full h-full transition-transform duration-300 ease-out will-change-transform"
              style={{
                transformOrigin: `${clampedToolbarOriginX}% 50%`,
                transform: isZoomed ? `scale(${toolbarScale})` : 'scale(1)',
              }}
            >
              {!imgError ? (
                <img
                  src="./assets/aistudio/image_c05123b1.png"
                  alt="Capture en gros plan de la barre d'outils Google Docs"
                  className="w-full h-full object-fill select-none"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xs text-slate-500">
                  Barre d’outils Google Docs
                </div>
              )}

              {TOOLBAR_ITEMS.map((item) => {
                const active = item.id === selectedTool.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item.id)}
                    title={item.name}
                    aria-label={item.name}
                    style={{
                      left: item.box.left,
                      width: item.box.width,
                    }}
                    className={`absolute top-[14%] bottom-[14%] rounded-md transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1A73E8] ${
                      active
                        ? 'ring-2 ring-[#1A73E8] bg-[#1A73E8]/20 scale-110 shadow-sm z-20'
                        : 'hover:bg-[#1A73E8]/10 hover:ring-1 hover:ring-[#1A73E8]/60 z-10'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Digest Category Filters */}
        <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
          <span className="inline-flex items-center gap-1 text-xs text-slate-500 dark:text-slate-400 mr-1">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            Thème :
          </span>
          {CATEGORY_LABELS.map((cat) => {
            const active = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setFilter(cat.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-slate-900 dark:bg-[#1A73E8] text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Two-Zone Detail Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Digest Button Grid */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">
              {CATEGORY_LABELS.find((c) => c.id === filter)?.label} ({visibleItems.length})
            </h3>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Clique pour zoomer
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {visibleItems.map((item) => {
              const active = item.id === selectedTool.id;
              const visited = exploredTools.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`flex items-center justify-between gap-2 px-3 py-2 rounded-xl border text-left transition-colors cursor-pointer ${
                    active
                      ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                      : 'bg-[#F8FAFC] dark:bg-slate-800/70 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <span
                      className={`inline-flex items-center justify-center min-w-[2.5rem] h-7 px-1.5 rounded-md text-xs font-mono font-semibold shrink-0 ${
                        active
                          ? 'bg-white/20 text-white'
                          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-slate-100'
                      }`}
                    >
                      {item.symbol}
                    </span>
                    <span className="text-xs md:text-sm font-medium truncate">
                      {item.name}
                    </span>
                  </div>
                  {visited && !active && (
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                  )}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right: Magnified Lens + Explanation + Live Effect Preview */}
        <div className="lg:col-span-6 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-0.5">
              <span className="text-xs font-mono font-semibold text-[#1A73E8] dark:text-blue-400">
                Bouton : {selectedTool.symbol}
              </span>
              <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                {selectedTool.name}
              </h3>
            </div>

            {selectedTool.shortcut && (
              <div className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                <Keyboard className="w-4 h-4 text-slate-400" />
                <kbd className="font-mono font-semibold text-slate-900 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md px-2.5 py-1">
                  {selectedTool.shortcut}
                </kbd>
              </div>
            )}
          </div>

          <p className="text-sm md:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {selectedTool.explanation}
          </p>

          <div className="bg-[#F8FAFC] dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 space-y-2">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
              <Eye className="w-4 h-4 text-[#1A73E8] dark:text-blue-400" />
              <span>Aperçu de l’effet sur la feuille :</span>
            </div>
            <div className="bg-white border border-slate-200 rounded-lg p-3.5 min-h-[68px] flex items-center text-slate-900">
              <div className="w-full">{renderLivePreview(selectedTool.previewEffect)}</div>
            </div>
          </div>

          <div className="bg-[#F8FAFC] dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
              <GraduationCap className="w-4 h-4 text-[#1A73E8] dark:text-blue-400 shrink-0" />
              <span>Exemple concret</span>
            </div>
            <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300">
              {selectedTool.example}
            </p>
          </div>

          <div className="flex justify-end">
            <button
              type="button"
              onClick={onGoToPractice}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-semibold text-white bg-[#1A73E8] hover:bg-[#1557B0] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>Passer à l’atelier et au quiz</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
