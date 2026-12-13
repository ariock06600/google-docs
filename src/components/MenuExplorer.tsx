import { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  FolderOpen,
  GraduationCap,
  Keyboard,
  Maximize2,
  Star,
  ZoomIn,
} from 'lucide-react';
import { MENU_SECTIONS, MenuItemDoc, MenuSection } from '../data/googleDocsContent';

interface MenuExplorerProps {
  exploredMenus: string[];
  onMarkMenuExplored: (menuId: string) => void;
  onGoToToolbar: () => void;
}

export function MenuExplorer({
  exploredMenus,
  onMarkMenuExplored,
  onGoToToolbar,
}: MenuExplorerProps) {
  const [activeMenuId, setActiveMenuId] = useState<MenuSection['id']>('fichier');
  const activeMenu =
    MENU_SECTIONS.find((m) => m.id === activeMenuId) ?? MENU_SECTIONS[0];

  const [selectedItemId, setSelectedItemId] = useState<string>(
    activeMenu.items[0].id
  );
  const [isZoomed, setIsZoomed] = useState<boolean>(true);
  const [imgError, setImgError] = useState(false);

  const selectedItem: MenuItemDoc =
    activeMenu.items.find((it) => it.id === selectedItemId) ??
    activeMenu.items[0];

  const rowCenterY =
    parseFloat(selectedItem.band.top) + parseFloat(selectedItem.band.height) / 2;
  const menuScale = 1.09;
  const clampedOriginY = Math.max(
    0,
    Math.min(100, (rowCenterY - 50 / menuScale) / (1 - 1 / menuScale))
  );

  const handleSelectMenu = (menuId: MenuSection['id']) => {
    setActiveMenuId(menuId);
    setImgError(false);
    const nextMenu = MENU_SECTIONS.find((m) => m.id === menuId)!;
    setSelectedItemId(nextMenu.items[0].id);
    onMarkMenuExplored(menuId);
  };

  const handleSelectItem = (itemId: string) => {
    setSelectedItemId(itemId);
    onMarkMenuExplored(activeMenu.id);
  };

  return (
    <section aria-labelledby="menu-explorer-title" className="space-y-4">
      <div className="flex flex-col gap-1.5 md:flex-row md:items-end md:justify-between">
        <div className="space-y-1">
          <h2
            id="menu-explorer-title"
            className="text-xl md:text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100 text-balance"
          >
            Explorer les 6 menus de Google Docs
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Choisis un menu, puis clique sur une ligne de la capture pour zoomer doucement dessus et voir son rôle.
          </p>
        </div>

        <span className="text-xs md:text-sm text-slate-500 dark:text-slate-400 tabular-nums shrink-0">
          Menus visités : <strong className="text-slate-900 dark:text-slate-100">{exploredMenus.length}</strong> / {MENU_SECTIONS.length}
        </span>
      </div>

      {/* Menu Selector Tabs */}
      <div
        role="tablist"
        aria-label="Choisir un menu Google Docs"
        className="flex flex-wrap items-center gap-1.5 p-1.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl"
      >
        {MENU_SECTIONS.map((menu) => {
          const isActive = menu.id === activeMenu.id;
          const isVisited = exploredMenus.includes(menu.id);
          return (
            <button
              key={menu.id}
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelectMenu(menu.id)}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1A73E8] ${
                isActive
                  ? 'bg-[#1A73E8] text-white'
                  : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              <span>{menu.name}</span>
              {isVisited && !isActive && (
                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
              )}
            </button>
          );
        })}
      </div>

      {/* Main 2-Zone Sandbox */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Left: Real Dropdown Screenshot with smooth zoom on selected line */}
        <div className="lg:col-span-5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 flex flex-col items-center gap-3">
          <div className="w-full flex items-center justify-between gap-2">
            <span className="text-xs text-slate-500 dark:text-slate-400">
              Menu « {activeMenu.name} »
            </span>
            <div
              role="group"
              aria-label="Zoom sur le menu"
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
                <span>Zoom</span>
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
                <span>Entier</span>
              </button>
            </div>
          </div>

          <div className="relative w-full max-w-[356px] p-2.5 bg-white rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden">
            <div
              className="relative w-full transition-transform duration-300 ease-out will-change-transform"
              style={{
                aspectRatio: activeMenu.aspectRatio,
                transformOrigin: `50% ${clampedOriginY}%`,
                transform: isZoomed ? `scale(${menuScale})` : 'scale(1)',
              }}
            >
              {!imgError ? (
                <img
                  src={activeMenu.imageSrc}
                  alt={`Capture du menu ${activeMenu.name} dans Google Docs`}
                  className="w-full h-full object-fill select-none"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center text-slate-500 gap-2">
                  <FolderOpen className="w-7 h-7 text-slate-400" />
                  <p className="text-sm font-medium text-slate-700">
                    Menu {activeMenu.name}
                  </p>
                </div>
              )}

              {activeMenu.items.map((item) => {
                const isSelected = item.id === selectedItem.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectItem(item.id)}
                    aria-label={`${activeMenu.name} : ${item.label}`}
                    style={{
                      top: item.band.top,
                      height: item.band.height,
                      left: activeMenu.rowLeft,
                      right: activeMenu.rowRight,
                    }}
                    className={`absolute rounded-md transition-all duration-200 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#1A73E8] ${
                      isSelected
                        ? 'ring-2 ring-[#1A73E8] bg-[#1A73E8]/15 scale-[1.03] shadow-sm z-20'
                        : 'hover:bg-[#1A73E8]/10 hover:ring-1 hover:ring-[#1A73E8]/50 z-10'
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Digest Explanation + All Commands */}
        <div className="lg:col-span-7 space-y-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-4">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div className="space-y-0.5">
                <p className="text-xs font-medium text-[#1A73E8] dark:text-blue-400">
                  {activeMenu.name} → {selectedItem.label}
                </p>
                <h3 className="text-xl font-bold text-slate-900 dark:text-slate-100">
                  {selectedItem.label}
                </h3>
              </div>

              {selectedItem.shortcut && (
                <div className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-400">
                  <Keyboard className="w-4 h-4 text-slate-400" />
                  <kbd className="font-mono font-semibold text-slate-900 dark:text-slate-100 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md px-2.5 py-1">
                    {selectedItem.shortcut}
                  </kbd>
                </div>
              )}
            </div>

            <p className="text-sm md:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {selectedItem.explanation}
            </p>

            {selectedItem.isGreyedNote && (
              <div className="bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800/70 rounded-xl p-3 flex items-start gap-2.5 text-xs md:text-sm text-amber-950 dark:text-amber-200">
                <AlertCircle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold">Pourquoi c’est grisé ? </span>
                  <span>{selectedItem.isGreyedNote}</span>
                </div>
              </div>
            )}

            <div className="bg-[#F8FAFC] dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 rounded-xl p-3.5 space-y-1">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-900 dark:text-slate-100">
                <GraduationCap className="w-4 h-4 text-[#1A73E8] dark:text-blue-400 shrink-0" />
                <span>Exemple concret</span>
              </div>
              <p className="text-xs md:text-sm text-slate-700 dark:text-slate-300">
                {selectedItem.example}
              </p>
            </div>
          </div>

          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100">
                Menu {activeMenu.name} — toutes les commandes ({activeMenu.items.length})
              </h4>
              <span className="text-xs text-slate-500 dark:text-slate-400">
                {activeMenu.tagline}
              </span>
            </div>
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-300">
              {activeMenu.intro}
            </p>

            <div className="flex flex-wrap gap-1.5 pt-1">
              {activeMenu.items.map((item) => {
                const active = item.id === selectedItem.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelectItem(item.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer whitespace-nowrap ${
                      active
                        ? 'bg-[#1A73E8] text-white border-[#1A73E8]'
                        : 'bg-[#F8FAFC] dark:bg-slate-800 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-700'
                    }`}
                  >
                    {item.essential && (
                      <Star
                        className={`w-3 h-3 shrink-0 ${
                          active
                            ? 'text-amber-200 fill-amber-200'
                            : 'text-amber-500 fill-amber-500'
                        }`}
                      />
                    )}
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 flex items-center justify-between gap-2">
              <span className="text-xs text-slate-500 dark:text-slate-400">
                ★ = commandes les plus utilisées
              </span>
              <button
                type="button"
                onClick={onGoToToolbar}
                className="inline-flex items-center gap-1 px-3.5 py-2 text-xs md:text-sm font-semibold text-[#1A73E8] dark:text-blue-300 bg-blue-50 dark:bg-blue-950/60 hover:bg-blue-100 dark:hover:bg-blue-950 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>Barre d’outils</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
