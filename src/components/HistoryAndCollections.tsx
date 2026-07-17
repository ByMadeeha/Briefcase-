import React, { useState } from 'react';
import { Product, SavedCollection } from '../types';
import { Heart, FolderOpen, History, Plus, Trash2, ExternalLink, Sparkles, FolderPlus, Share2 } from 'lucide-react';

interface HistoryAndCollectionsProps {
  favorites: string[]; // Product IDs
  history: string[];   // Product IDs
  collections: SavedCollection[];
  allProducts: Product[];
  darkMode: boolean;
  onSelectProduct: (product: Product) => void;
  onToggleFavorite: (id: string) => void;
  onCreateCollection: (name: string, description: string) => void;
  onDeleteCollection: (id: string) => void;
  onAddProductToCollection: (colId: string, prodId: string) => void;
  onRemoveProductFromCollection: (colId: string, prodId: string) => void;
  onClearHistory: () => void;
}

export default function HistoryAndCollections({
  favorites,
  history,
  collections,
  allProducts,
  darkMode,
  onSelectProduct,
  onToggleFavorite,
  onCreateCollection,
  onDeleteCollection,
  onAddProductToCollection,
  onRemoveProductFromCollection,
  onClearHistory
}: HistoryAndCollectionsProps) {
  const [activeTab, setActiveTab] = useState<'history' | 'favorites' | 'collections'>('favorites');
  const [newColName, setNewColName] = useState('');
  const [newColDesc, setNewColDesc] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Helper to map IDs back to full Product structures
  const getProductsFromIds = (ids: string[]) => {
    return ids
      .map(id => allProducts.find(p => p.id === id))
      .filter((p): p is Product => !!p);
  };

  const favoriteProducts = getProductsFromIds(favorites);
  const historyProducts = getProductsFromIds(history);

  const handleCreateColSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newColName.trim()) return;
    onCreateCollection(newColName.trim(), newColDesc.trim());
    setNewColName('');
    setNewColDesc('');
    setShowAddForm(false);
  };

  const handleShare = (p: Product) => {
    navigator.clipboard.writeText(`${window.location.origin}?product=${p.id}`);
    setCopiedId(p.id);
    setTimeout(() => {
      setCopiedId(null);
    }, 2500);
  };

  return (
    <div id="history-collections-panel" className={`rounded-2xl border p-5 md:p-6 ${
      darkMode ? 'bg-[#291C13] border-[#3F2B1E] text-boho' : 'bg-white border-[#E5E2DE] text-blackbean premium-shadow'
    } transition-all duration-300`}>
      
      {/* Navigation tabs */}
      <div className="grid grid-cols-3 gap-1.5 border-b border-[#E5E2DE] dark:border-[#3F2B1E] pb-4 mb-5">
        <button
          onClick={() => setActiveTab('favorites')}
          className={`py-2 px-1 rounded-xl text-[11px] font-mono font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'favorites'
              ? 'bg-walnut text-boho shadow-xs'
              : darkMode ? 'bg-blackbean border border-[#3F2B1E] hover:bg-[#2A1E14] text-camel' : 'bg-boho border border-[#E5E2DE] hover:bg-white text-walnut'
          }`}
        >
          <Heart className="w-3.5 h-3.5 shrink-0" /> Favs ({favorites.length})
        </button>

        <button
          onClick={() => setActiveTab('collections')}
          className={`py-2 px-1 rounded-xl text-[11px] font-mono font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'collections'
              ? 'bg-walnut text-boho shadow-xs'
              : darkMode ? 'bg-blackbean border border-[#3F2B1E] hover:bg-[#2A1E14] text-camel' : 'bg-boho border border-[#E5E2DE] hover:bg-white text-walnut'
          }`}
        >
          <FolderOpen className="w-3.5 h-3.5 shrink-0" /> Folders ({collections.length})
        </button>

        <button
          onClick={() => setActiveTab('history')}
          className={`py-2 px-1 rounded-xl text-[11px] font-mono font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
            activeTab === 'history'
              ? 'bg-walnut text-boho shadow-xs'
              : darkMode ? 'bg-blackbean border border-[#3F2B1E] hover:bg-[#2A1E14] text-camel' : 'bg-boho border border-[#E5E2DE] hover:bg-white text-walnut'
          }`}
        >
          <History className="w-3.5 h-3.5 shrink-0" /> Recents ({history.length})
        </button>
      </div>

      {/* 1. FAVORITES PANEL */}
      {activeTab === 'favorites' && (
        <div className="space-y-4 animate-fadeIn">
          {favoriteProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {favoriteProducts.map(p => (
                <div key={p.id} className={`p-4 rounded-xl border flex justify-between items-center transition-all ${
                  darkMode ? 'bg-blackbean border-[#3F2B1E]' : 'bg-boho/30 border-[#E5E2DE] hover:border-walnut'
                }`}>
                  <div className="cursor-pointer flex-1" onClick={() => onSelectProduct(p)}>
                    <span className="text-[9px] uppercase tracking-wider text-camel font-mono font-bold">{p.brand}</span>
                    <h4 className="text-sm font-serif font-bold text-blackbean dark:text-boho tracking-tight mt-0.5">{p.name}</h4>
                    <p className="text-[10px] text-[#5C4A3C] dark:text-boho/60 mt-1 uppercase font-mono font-semibold">{p.category}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleShare(p)}
                      title="Share visual page"
                      className={`p-2 rounded-lg transition-colors cursor-pointer relative ${
                        darkMode ? 'hover:bg-[#1F1610]' : 'hover:bg-boho'
                      }`}
                    >
                      <Share2 className="w-3.5 h-3.5 text-camel hover:text-walnut" />
                      {copiedId === p.id && (
                        <span className="absolute -top-7 right-0 bg-walnut text-boho text-[8px] font-mono px-1.5 py-0.5 rounded shadow-sm whitespace-nowrap">
                          Copied!
                        </span>
                      )}
                    </button>
                    <button
                      onClick={() => onToggleFavorite(p.id)}
                      className="p-1.5 rounded-lg text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                    >
                      ❤️
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-[#5C4A3C] dark:text-boho/60 text-xs">
              <p className="font-serif italic text-sm">No saved collection pieces yet.</p>
              <p className="text-[10px] opacity-70 mt-1">Tap the heart logo inside active briefs to catalog them.</p>
            </div>
          )}
        </div>
      )}

      {/* 2. RECENT HISTORY */}
      {activeTab === 'history' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono text-camel font-bold uppercase tracking-wider">Local session logs</span>
            {historyProducts.length > 0 && (
              <button
                onClick={onClearHistory}
                className="text-[10px] font-mono text-red-500 hover:underline flex items-center gap-1 cursor-pointer font-bold uppercase tracking-wider"
              >
                <Trash2 className="w-3 h-3" /> Wipe Archive Logs
              </button>
            )}
          </div>

          {historyProducts.length > 0 ? (
            <div className="space-y-2">
              {historyProducts.map((p, index) => (
                <div
                  key={`${p.id}-${index}`}
                  onClick={() => onSelectProduct(p)}
                  className={`p-3 rounded-xl border cursor-pointer hover:border-walnut transition-all flex justify-between items-center ${
                    darkMode ? 'bg-blackbean border-[#3F2B1E]' : 'bg-boho/30 border-[#E5E2DE] hover:bg-[#FAF6F0]'
                  }`}
                >
                  <div>
                    <span className="text-[9px] font-mono text-camel font-bold uppercase mr-2">{p.brand}</span>
                    <span className="text-xs font-sans font-semibold text-blackbean dark:text-boho">{p.name}</span>
                  </div>
                  <ExternalLink className="w-3.5 h-3.5 text-camel hover:text-walnut" />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-[#5C4A3C] dark:text-boho/60 text-xs">
              <p className="font-serif italic text-sm">No recently scanned product labels.</p>
            </div>
          )}
        </div>
      )}

      {/* 3. COLLECTIONS */}
      {activeTab === 'collections' && (
        <div className="space-y-4 animate-fadeIn">
          <div className="flex justify-between items-center">
            <span className="text-[10px] font-mono text-camel font-bold uppercase tracking-wider">Scientific Curations</span>
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="text-xs font-mono font-bold uppercase tracking-wider text-walnut dark:text-camel hover:underline flex items-center gap-1 cursor-pointer"
            >
              <FolderPlus className="w-4 h-4" /> Create Cabinet
            </button>
          </div>

          {showAddForm && (
            <form onSubmit={handleCreateColSubmit} className={`p-4 rounded-xl border space-y-3 ${
              darkMode ? 'bg-blackbean border-[#3F2B1E]' : 'bg-boho border-[#E5E2DE]'
            }`}>
              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase text-camel font-bold">Cabinet Name</label>
                <input
                  type="text"
                  required
                  value={newColName}
                  onChange={(e) => setNewColName(e.target.value)}
                  placeholder="e.g., Daily Cosmetic Formulations"
                  className={`w-full p-2.5 rounded-lg text-xs border focus:outline-none focus:ring-1 focus:ring-walnut ${
                    darkMode ? 'bg-[#1F1610] border-[#3F2B1E] text-boho' : 'bg-white border-[#E5E2DE] text-blackbean'
                  }`}
                />
              </div>

              <div className="space-y-1">
                <label className="text-[10px] font-mono uppercase text-camel font-bold">Scientific Description</label>
                <input
                  type="text"
                  value={newColDesc}
                  onChange={(e) => setNewColDesc(e.target.value)}
                  placeholder="e.g., Comparing chemical structures of family products."
                  className={`w-full p-2.5 rounded-lg text-xs border focus:outline-none focus:ring-1 focus:ring-walnut ${
                    darkMode ? 'bg-[#1F1610] border-[#3F2B1E] text-boho' : 'bg-white border-[#E5E2DE] text-blackbean'
                  }`}
                />
              </div>

              <div className="flex gap-2">
                <button type="submit" className="px-3.5 py-1.5 bg-walnut hover:bg-blackbean text-boho rounded-lg text-xs font-semibold cursor-pointer transition-colors">
                  Save Archive Cabinet
                </button>
                <button type="button" onClick={() => setShowAddForm(false)} className="px-3.5 py-1.5 bg-zinc-800 text-zinc-400 hover:bg-zinc-700 rounded-lg text-xs cursor-pointer">
                  Cancel
                </button>
              </div>
            </form>
          )}

          {collections.length > 0 ? (
            <div className="space-y-4">
              {collections.map(col => {
                const colProducts = getProductsFromIds(col.productIds);

                return (
                  <div key={col.id} className={`p-4 rounded-xl border ${
                    darkMode ? 'bg-blackbean border-[#3F2B1E]' : 'bg-boho/20 border-[#E5E2DE] shadow-xs'
                  }`}>
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h4 className="text-sm font-serif font-bold text-walnut dark:text-boho tracking-tight">{col.name}</h4>
                        <p className="text-[10px] text-[#5C4A3C] dark:text-boho/60 font-medium">{col.description || 'No description provided.'}</p>
                      </div>
                      <button
                        onClick={() => onDeleteCollection(col.id)}
                        className="p-1 rounded text-red-400 hover:bg-red-500/10 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {colProducts.length > 0 ? (
                      <div className="space-y-2 mt-3 pt-2 border-t border-[#E5E2DE] dark:border-[#3F2B1E]">
                        {colProducts.map(p => (
                          <div key={p.id} className="flex justify-between items-center text-xs">
                            <span onClick={() => onSelectProduct(p)} className="cursor-pointer hover:underline font-sans font-semibold text-blackbean dark:text-boho">
                              • {p.brand} {p.name}
                            </span>
                            <button
                              onClick={() => onRemoveProductFromCollection(col.id, p.id)}
                              className="text-[10px] font-mono text-camel hover:text-red-400 cursor-pointer uppercase font-bold"
                            >
                              Remove
                            </button>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <p className="text-[10px] text-zinc-400 italic mt-3">Cabinet drawer is currently empty.</p>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-8 text-[#5C4A3C] dark:text-boho/60 text-xs">
              <p className="font-serif italic text-sm">No custom curations created.</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
