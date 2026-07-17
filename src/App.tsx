import React, { useState, useEffect } from 'react';
import { EXAMPLE_PRODUCTS } from './data';
import { Product, Ingredient, SavedCollection } from './types';
import {
  Briefcase,
  Search,
  Sliders,
  HelpCircle,
  Eye,
  Heart,
  FolderPlus,
  RefreshCw,
  TrendingUp,
  Settings as SettingsIcon,
  ChevronLeft,
  Flame,
  ArrowRightLeft,
  Sparkles,
  Layers,
  BookOpen,
  Info
} from 'lucide-react';
import Scanner from './components/Scanner';
import BriefcaseModel from './components/BriefcaseModel';
import CompositionModel from './components/CompositionModel';
import IngredientDetail from './components/IngredientDetail';
import ProductComparison from './components/ProductComparison';
import HistoryAndCollections from './components/HistoryAndCollections';
import SettingsPanel from './components/SettingsPanel';

export default function App() {
  // --- STATE SYSTEM ---
  const [allProducts, setAllProducts] = useState<Product[]>(EXAMPLE_PRODUCTS);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  
  // Local persistence states
  const [favorites, setFavorites] = useState<string[]>([]);
  const [history, setHistory] = useState<string[]>([]);
  const [collections, setCollections] = useState<SavedCollection[]>([]);
  
  // App settings
  const [settings, setSettings] = useState({
    darkMode: true,
    textSize: 'md' as 'sm' | 'md' | 'lg' | 'xl',
    highContrast: false,
    language: 'en' as 'en' | 'es' | 'fr' | 'de',
    saveHistory: true
  });

  // Presentation States
  const [compositionMode, setCompositionMode] = useState<boolean>(false);
  const [compareMode, setCompareMode] = useState<boolean>(false);
  const [selectedIngredient, setSelectedIngredient] = useState<Ingredient | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [showSettings, setShowSettings] = useState<boolean>(false);
  const [showSaveFolderDropdown, setShowSaveFolderDropdown] = useState<boolean>(false);

  // --- LOCAL PERSISTENCE LOADER ---
  useEffect(() => {
    try {
      const storedFavorites = localStorage.getItem('briefcase_favorites');
      if (storedFavorites) setFavorites(JSON.parse(storedFavorites));

      const storedHistory = localStorage.getItem('briefcase_history');
      if (storedHistory) setHistory(JSON.parse(storedHistory));

      const storedCollections = localStorage.getItem('briefcase_collections');
      if (storedCollections) setCollections(JSON.parse(storedCollections));

      const storedSettings = localStorage.getItem('briefcase_settings');
      if (storedSettings) setSettings(JSON.parse(storedSettings));
    } catch (e) {
      console.warn('Failed to load storage values:', e);
    }
  }, []);

  // Sync to local storage on changes
  useEffect(() => {
    localStorage.setItem('briefcase_favorites', JSON.stringify(favorites));
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem('briefcase_history', JSON.stringify(history));
  }, [history]);

  useEffect(() => {
    localStorage.setItem('briefcase_collections', JSON.stringify(collections));
  }, [collections]);

  useEffect(() => {
    localStorage.setItem('briefcase_settings', JSON.stringify(settings));
  }, [settings]);

  // Check URL query parameters for direct shared links on boot
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const prodId = params.get('product');
    if (prodId) {
      const found = allProducts.find(p => p.id === prodId);
      if (found) {
        setActiveProduct(found);
        addToHistory(found.id);
      }
    }
  }, [allProducts]);

  // --- ACTIONS & MUTATORS ---
  const handleProductSelect = (product: Product) => {
    setActiveProduct(product);
    addToHistory(product.id);
    setCompareMode(false);
    setCompositionMode(false);
  };

  const addToHistory = (id: string) => {
    if (!settings.saveHistory) return;
    setHistory(prev => {
      const clean = prev.filter(x => x !== id);
      return [id, ...clean].slice(0, 15); // keep max 15
    });
  };

  const handleToggleFavorite = (id: string) => {
    setFavorites(prev => 
      prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]
    );
  };

  const handleCreateCollection = (name: string, description: string) => {
    const newCol: SavedCollection = {
      id: 'col-' + Date.now(),
      name,
      description,
      productIds: []
    };
    setCollections(prev => [...prev, newCol]);
  };

  const handleDeleteCollection = (id: string) => {
    setCollections(prev => prev.filter(x => x.id !== id));
  };

  const handleAddProductToCollection = (colId: string, prodId: string) => {
    setCollections(prev => prev.map(c => {
      if (c.id === colId) {
        if (c.productIds.includes(prodId)) return c;
        return { ...c, productIds: [...c.productIds, prodId] };
      }
      return c;
    }));
  };

  const handleRemoveProductFromCollection = (colId: string, prodId: string) => {
    setCollections(prev => prev.map(c => {
      if (c.id === colId) {
        return { ...c, productIds: c.productIds.filter(x => x !== prodId) };
      }
      return c;
    }));
  };

  const handleClearHistory = () => {
    setHistory([]);
    setFavorites([]);
    setCollections([]);
  };

  // Dynamic dynamic classification category list
  const CATEGORIES = [
    'All', 'Food', 'Drinks', 'Medicine', 'Supplements', 'Skincare', 'Cosmetics', 'Haircare', 'Cleaning products', 'Household products', 'Baby products', 'Pet products', 'Electronics'
  ];

  // Filter list based on selected tab on Homepage
  const filteredProducts = selectedCategory === 'All'
    ? allProducts
    : allProducts.filter(p => p.category === selectedCategory);

  // Text size classes map based on accessibility selection
  const getTextSizeClass = () => {
    if (settings.textSize === 'sm') return 'text-xs';
    if (settings.textSize === 'lg') return 'text-base';
    if (settings.textSize === 'xl') return 'text-lg';
    return 'text-sm'; // default
  };

  // --- DESIGN SYSTEM ADAPTER ---
  const isDark = settings.darkMode;
  const bgMain = isDark ? 'bg-blackbean text-boho' : 'bg-boho text-blackbean';
  const bgCard = isDark ? 'bg-[#291C13]/90 border-[#3F2B1E]' : 'bg-white border-[#E5E2DE] premium-shadow';
  const textHeading = isDark ? 'text-boho font-serif' : 'text-blackbean font-serif';
  const textBody = isDark ? 'text-boho/90' : 'text-blackbean/90';
  const accentBorder = isDark ? 'border-[#3F2B1E]' : 'border-[#E5E2DE]';

  return (
    <div className={`min-h-screen transition-all duration-[1200ms] font-sans ${bgMain} ${
      settings.highContrast ? 'border-4 border-blackbean dark:border-boho' : ''
    }`}>
      
      {/* GLOBAL HIGH-CONTRAST / ACCENT SOLID BAR */}
      <div className={`h-1 w-full ${isDark ? 'bg-camel' : 'bg-walnut'}`} />

      {/* HEADER NAVIGATION BAR (Fades into background when a product is open) */}
      <header className={`sticky top-0 z-40 border-b backdrop-blur-md px-6 py-4 flex justify-between items-center transition-all duration-[1000ms] ${
        activeProduct ? 'opacity-35 hover:opacity-100 focus-within:opacity-100' : 'opacity-100'
      } ${
        isDark ? 'bg-blackbean/90 border-[#3F2B1E]' : 'bg-white/90 border-[#E5E2DE]'
      }`}>
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => setActiveProduct(null)}>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-walnut text-boho rounded-lg flex items-center justify-center shadow-sm">
              <Briefcase className="w-4 h-4 text-boho" />
            </div>
            <span className="font-serif font-semibold tracking-wide text-lg text-blackbean dark:text-boho uppercase">BRIEFCASE</span>
          </div>
          <div className="h-4 w-px bg-walnut/20 dark:bg-boho/20 hidden sm:block"></div>
          <span className="text-[9px] font-mono tracking-widest text-camel dark:text-camel/80 uppercase hidden sm:block font-medium">Chemical Transparency Archive</span>
        </div>

        {/* Global Toolbar buttons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowSettings(true)}
            className={`p-2 rounded-xl border transition-all cursor-pointer ${
              isDark 
                ? 'bg-[#291C13] border-[#3F2B1E] text-boho hover:bg-[#3F2B1E]' 
                : 'bg-white border-[#E5E2DE] text-blackbean hover:bg-boho'
            }`}
          >
            <SettingsIcon className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* MAIN VIEW CONTROLLER */}
      <main className={`max-w-7xl mx-auto p-4 md:p-6 pb-24 ${getTextSizeClass()}`}>
        
        {/* VIEW 1: IMMERSIVE EXPERIENCE PAGE (when a product is active) */}
        {activeProduct ? (
          <div className="space-y-6">
            
            {/* SUB HEADER TOOLBAR */}
            <div className={`flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-4 rounded-2xl border ${bgCard}`}>
              <div className="flex items-center gap-3">
                <button
                  onClick={() => setActiveProduct(null)}
                  className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-sans font-medium border transition-colors cursor-pointer ${
                    isDark 
                      ? 'bg-[#1F1610] border-[#3F2B1E] text-boho/90 hover:bg-[#291C13]' 
                      : 'bg-boho border-[#E5E2DE] text-blackbean hover:bg-white'
                  }`}
                >
                  <ChevronLeft className="w-4 h-4" /> Archive Index
                </button>
                <div>
                  <h2 className="text-sm font-serif font-bold leading-none text-blackbean dark:text-boho text-lg">{activeProduct.brand}</h2>
                  <p className="text-xs text-camel mt-1 font-mono tracking-wider">{activeProduct.name}</p>
                </div>
              </div>

              {/* Action Buttons: Mode selectors, heart and collections */}
              <div className="flex flex-wrap items-center gap-2">
                
                {/* View Mode Switcher: Briefcase Compartments vs Composition Layers */}
                <button
                  onClick={() => setCompositionMode(false)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium border transition-all cursor-pointer flex items-center gap-1.5 ${
                    !compositionMode
                      ? 'bg-walnut text-boho border-transparent shadow-sm'
                      : isDark 
                        ? 'bg-[#1F1610] border-[#3F2B1E] text-boho/60 hover:bg-[#291C13]' 
                        : 'bg-boho border-[#E5E2DE] text-blackbean/70 hover:bg-white'
                  }`}
                >
                  <Briefcase className="w-3.5 h-3.5" /> Compartments
                </button>

                <button
                  onClick={() => setCompositionMode(true)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-mono font-medium border transition-all cursor-pointer flex items-center gap-1.5 ${
                    compositionMode
                      ? 'bg-walnut text-boho border-transparent shadow-sm'
                      : isDark 
                        ? 'bg-[#1F1610] border-[#3F2B1E] text-boho/60 hover:bg-[#291C13]' 
                        : 'bg-boho border-[#E5E2DE] text-blackbean/70 hover:bg-white'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" /> Specimen Layers
                </button>

                <div className={`w-[1px] h-6 ${isDark ? 'bg-[#3F2B1E]' : 'bg-[#E5E2DE]'} mx-1 hidden md:block`} />

                {/* Favorite Toggle button */}
                <button
                  onClick={() => handleToggleFavorite(activeProduct.id)}
                  className={`p-2 rounded-xl border transition-all cursor-pointer ${
                    favorites.includes(activeProduct.id)
                      ? 'bg-rose-500/10 border-rose-500/30 text-rose-600 dark:text-rose-400'
                      : isDark
                        ? 'bg-[#1F1610] border-[#3F2B1E] text-boho/60 hover:bg-[#291C13]'
                        : 'bg-boho border-[#E5E2DE] text-blackbean/70 hover:bg-white'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${favorites.includes(activeProduct.id) ? 'fill-rose-500 text-rose-500' : ''}`} />
                </button>

                {/* Save to Folder Collection Dropdown trigger */}
                <div className="relative">
                  <button
                    onClick={() => setShowSaveFolderDropdown(!showSaveFolderDropdown)}
                    className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-sans font-medium border transition-colors cursor-pointer ${
                      isDark
                        ? 'bg-[#1F1610] border-[#3F2B1E] text-boho/90 hover:bg-[#291C13]'
                        : 'bg-boho border-[#E5E2DE] text-blackbean/90 hover:bg-white'
                    }`}
                  >
                    <FolderPlus className="w-4 h-4" /> Educational Folder
                  </button>

                  {showSaveFolderDropdown && (
                    <div className={`absolute right-0 mt-2 w-52 rounded-xl border p-2 z-30 shadow-2xl ${
                      isDark ? 'bg-[#291C13] border-[#3F2B1E] text-boho' : 'bg-white border-[#E5E2DE] text-blackbean'
                    }`}>
                      <p className="text-[9px] font-mono text-camel uppercase p-1.5 font-semibold">Select Cabinet Drawer</p>
                      {collections.length > 0 ? (
                        <div className="space-y-1">
                          {collections.map(col => (
                            <button
                              key={col.id}
                              onClick={() => {
                                handleAddProductToCollection(col.id, activeProduct.id);
                                setShowSaveFolderDropdown(false);
                                alert(`Saved successfully inside folder: ${col.name}!`);
                              }}
                              className={`w-full text-left p-2 rounded-lg text-xs hover:bg-walnut hover:text-boho transition-colors cursor-pointer ${
                                col.productIds.includes(activeProduct.id) ? 'text-camel font-bold' : ''
                              }`}
                            >
                              📁 {col.name}
                            </button>
                          ))}
                        </div>
                      ) : (
                        <div className="p-1.5 text-center">
                          <p className="text-[10px] text-zinc-500 italic">No folders found.</p>
                          <button
                            onClick={() => {
                              setShowSaveFolderDropdown(false);
                              const name = prompt("Enter folder name:");
                              if (name) handleCreateCollection(name, "User defined folders");
                            }}
                            className="text-[10px] text-camel hover:underline block mt-1 mx-auto font-medium cursor-pointer"
                          >
                            Create Folder
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <div className={`w-[1px] h-6 ${isDark ? 'bg-[#3F2B1E]' : 'bg-[#E5E2DE]'} mx-1 hidden md:block`} />

                {/* Compare Mode switch */}
                <button
                  onClick={() => setCompareMode(!compareMode)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-sans font-medium border transition-colors cursor-pointer ${
                    compareMode
                      ? 'bg-walnut text-boho border-transparent shadow-sm'
                      : isDark
                        ? 'bg-[#1F1610] border-[#3F2B1E] text-boho/90 hover:bg-[#291C13]'
                        : 'bg-boho border-[#E5E2DE] text-blackbean/90 hover:bg-white'
                  }`}
                >
                  <ArrowRightLeft className="w-4 h-4" /> Compare Specimen
                </button>
              </div>
            </div>

            {/* EXPERIENCE CARD GRID LAYOUTS */}
            {compareMode ? (
              /* COMPARATIVE MULTI-PRODUCT BOARD */
              <div className={`p-4 rounded-3xl border ${
                settings.darkMode ? 'bg-[#1D1B1A]/40 border-[#2D2A26]' : 'bg-white border-[#E5E2DE]'
              }`}>
                <ProductComparison
                  productA={activeProduct}
                  allProducts={allProducts}
                  darkMode={settings.darkMode}
                  onClose={() => setCompareMode(false)}
                  onSelectIngredient={(ing) => setSelectedIngredient(ing)}
                />
              </div>
            ) : (
              /* INDIVIDUAL PRODUCT IMMERSIVE EXPLORATION */
              <div className="grid grid-cols-1 gap-6">
                
                {/* 1. COMPOSITION LAYERS MODE vs THE SIGNATURE BRIEFCASE COMPARTMENTS */}
                {compositionMode ? (
                  <div className={`p-6 rounded-3xl border flex items-center justify-center min-h-[460px] ${
                    settings.darkMode ? 'bg-[#1D1B1A]/40 border-[#2D2A26]' : 'bg-white border-[#E5E2DE]'
                  }`}>
                    <CompositionModel
                      product={activeProduct}
                      darkMode={settings.darkMode}
                      onSelectLayerName={(layerName) => {
                        const matched = activeProduct.ingredients.find(i => 
                          i.name.toLowerCase().includes(layerName.toLowerCase()) || 
                          layerName.toLowerCase().includes(i.name.toLowerCase())
                        );
                        if (matched) setSelectedIngredient(matched);
                      }}
                    />
                  </div>
                ) : (
                  <div className={`p-6 rounded-3xl border flex items-center justify-center min-h-[460px] ${
                    settings.darkMode ? 'bg-[#1D1B1A]/40 border-[#2D2A26]' : 'bg-white border-[#E5E2DE]'
                  }`}>
                    <BriefcaseModel
                      product={activeProduct}
                      darkMode={settings.darkMode}
                      onSelectIngredient={(ing) => setSelectedIngredient(ing)}
                      onToggleCompareMode={() => setCompareMode(true)}
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          /* VIEW 2: HOMEPAGE (when no product is active) */
          <div className="space-y-12">
            
            {/* HERO BANNER BLOCK */}
            <div className="text-center max-w-2xl mx-auto space-y-4 pt-4">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-camel/15 text-walnut border border-camel/30 text-[10px] font-mono uppercase tracking-widest font-semibold shadow-xs">
                <Sparkles className="w-3.5 h-3.5 animate-spin-slow text-walnut" /> Discover the Evidence
              </div>
              <h2 className="text-4xl md:text-5xl font-serif font-bold tracking-tight leading-tight text-blackbean dark:text-boho">
                Inspect What You're Actually Buying
              </h2>
              <p className="text-[#5C4A3C] dark:text-boho/80 text-sm leading-relaxed max-w-lg mx-auto font-sans font-light">
                Briefcase is an educational visualization space that translates complex ingredient labels into satisfying, premium interactive physical models.
              </p>
            </div>

            {/* SCANNING & SEARCH SUITE */}
            <Scanner
              onIdentify={handleProductSelect}
              allProducts={allProducts}
              darkMode={settings.darkMode}
              categories={CATEGORIES}
              onSelectCategory={setSelectedCategory}
              selectedCategory={selectedCategory}
            />

            {/* PRODUCT SHELF GRID FILTERS */}
            <div className="space-y-4">
              <h3 className="text-xs font-mono uppercase tracking-widest text-camel dark:text-camel flex items-center gap-1.5 font-semibold">
                <BookOpen className="w-4 h-4 text-walnut dark:text-camel" /> Active Product Library ({filteredProducts.length})
              </h3>
              
              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                  {filteredProducts.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => handleProductSelect(p)}
                      className={`p-5 rounded-2xl border cursor-pointer hover:scale-[1.02] hover:border-walnut dark:hover:border-camel transition-all duration-500 flex flex-col justify-between h-44 relative overflow-hidden group ${
                        isDark 
                          ? 'bg-[#291C13] border-[#3F2B1E] hover:shadow-xl hover:shadow-[#1F1610]/50' 
                          : 'bg-white border-[#E5E2DE] hover:shadow-lg shadow-zinc-200/10'
                      }`}
                    >
                      <div className="z-10">
                        <span className="text-[10px] font-mono text-camel dark:text-camel font-semibold uppercase tracking-widest">{p.brand}</span>
                        <h4 className="text-base font-serif font-bold tracking-tight mt-0.5 group-hover:text-walnut dark:group-hover:text-camel group-hover:underline transition-colors text-blackbean dark:text-boho">
                          {p.name}
                        </h4>
                        <p className="text-[10px] text-zinc-500 dark:text-zinc-400 mt-1 uppercase font-mono">{p.category}</p>
                      </div>

                      {/* Visual representations inside card */}
                      <div className="absolute right-4 bottom-4 w-12 h-12 rounded-xl bg-boho dark:bg-[#1F1610] flex items-center justify-center border border-[#E5E2DE] dark:border-[#3F2B1E] opacity-90 group-hover:opacity-100 transition-all duration-500 group-hover:scale-110">
                        {p.imageUrl ? (
                          <img src={p.imageUrl} referrerPolicy="no-referrer" alt={p.name} className="w-10 h-10 object-contain rounded" />
                        ) : (
                          <span className="text-sm">🧪</span>
                        )}
                      </div>

                      <div className="text-[9px] font-mono text-zinc-500 dark:text-zinc-400 uppercase border-t border-[#E5E2DE]/50 dark:border-[#3F2B1E]/30 pt-2 z-10 flex justify-between items-center">
                        <span className="font-semibold text-walnut dark:text-camel">{p.ingredients.length} Compartments</span>
                        <span className="group-hover:translate-x-1 transition-transform duration-300">View Details ➔</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-[#5C4A3C] dark:text-boho/60 text-sm italic">
                  No active formulations found in this category. Use search query to dynamically classify!
                </div>
              )}
            </div>

            {/* USER RECENT LOGS, FAVORITES, COLLECTIONS */}
            <div className="pt-6">
              <HistoryAndCollections
                favorites={favorites}
                history={history}
                collections={collections}
                allProducts={allProducts}
                darkMode={settings.darkMode}
                onSelectProduct={handleProductSelect}
                onToggleFavorite={handleToggleFavorite}
                onCreateCollection={handleCreateCollection}
                onDeleteCollection={handleDeleteCollection}
                onAddProductToCollection={handleAddProductToCollection}
                onRemoveProductFromCollection={handleRemoveProductFromCollection}
                onClearHistory={handleClearHistory}
              />
            </div>

          </div>
        )}
      </main>

      {/* DETAILED INGREDIENT CHEMISTRY DRAWER SIDE SHEET */}
      {selectedIngredient && (
        <IngredientDetail
          ingredient={selectedIngredient}
          darkMode={settings.darkMode}
          onClose={() => setSelectedIngredient(null)}
        />
      )}

      {/* SYSTEM PREFERENCES PANEL OVERLAY */}
      {showSettings && (
        <SettingsPanel
          settings={settings}
          onUpdateSettings={setSettings}
          onClearHistory={handleClearHistory}
          onClose={() => setShowSettings(false)}
        />
      )}

      {/* MINI FOOTER CREDITS */}
      <footer className={`py-8 text-center text-[10px] font-mono border-t mt-12 ${
        settings.darkMode ? 'border-[#2D2A26] bg-[#0D0C0B] text-zinc-500' : 'border-[#E5E2DE] bg-white/50 text-[#9CA3AF] italic'
      }`}>
        <p>© {new Date().getFullYear()} BRIEFCASE Systems Inc. • Educational Formulation Platform</p>
        <p className="mt-1 opacity-75">Visualizing evidence to encourage organic understanding and curiosity.</p>
      </footer>

    </div>
  );
}
