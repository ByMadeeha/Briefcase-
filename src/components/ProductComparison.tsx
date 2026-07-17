import React, { useState } from 'react';
import { Product, Ingredient } from '../types';
import { Sparkles, Info, HelpCircle, ArrowLeft, ArrowRightLeft, Check, AlertTriangle, ShieldCheck } from 'lucide-react';
import CompositionModel from './CompositionModel';

interface ProductComparisonProps {
  productA: Product;
  allProducts: Product[];
  darkMode: boolean;
  onClose: () => void;
  onSelectIngredient: (ingredient: Ingredient) => void;
}

export default function ProductComparison({
  productA,
  allProducts,
  darkMode,
  onClose,
  onSelectIngredient
}: ProductComparisonProps) {
  // Select product B to compare
  const candidateProducts = allProducts.filter(p => p.id !== productA.id);
  const [productB, setProductB] = useState<Product | null>(candidateProducts[0] || null);

  // Compute shared and unique ingredients
  const getSharedAndUnique = () => {
    if (!productB) return { shared: [], uniqueA: [], uniqueB: [] };

    const namesA = productA.ingredients.map(i => i.name.toLowerCase().trim());
    const namesB = productB.ingredients.map(i => i.name.toLowerCase().trim());

    const shared: string[] = [];
    const uniqueA: Ingredient[] = [];
    const uniqueB: Ingredient[] = [];

    productA.ingredients.forEach(ing => {
      const isShared = namesB.some(name => ing.name.toLowerCase().trim().includes(name) || name.includes(ing.name.toLowerCase().trim()));
      if (isShared) {
        shared.push(ing.name);
      } else {
        uniqueA.push(ing);
      }
    });

    productB.ingredients.forEach(ing => {
      const isShared = namesA.some(name => ing.name.toLowerCase().trim().includes(name) || name.includes(ing.name.toLowerCase().trim()));
      if (!isShared) {
        uniqueB.push(ing);
      }
    });

    return { shared, uniqueA, uniqueB };
  };

  const { shared, uniqueA, uniqueB } = getSharedAndUnique();

  return (
    <div id="comparison-view" className="w-full flex flex-col p-4 md:p-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 border-b border-[#E5E2DE] dark:border-[#3F2B1E] pb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={onClose}
            className={`p-2.5 rounded-xl transition-colors cursor-pointer ${
              darkMode 
                ? 'bg-blackbean text-camel border border-[#3F2B1E] hover:bg-[#2A1E14]' 
                : 'bg-boho text-walnut border border-[#E5E2DE] hover:bg-white premium-shadow'
            }`}
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <span className="text-[10px] font-mono uppercase tracking-widest text-camel font-bold">Educational Benchmarks</span>
            <h2 className="text-2xl font-serif font-bold tracking-tight mt-0.5 text-blackbean dark:text-boho">Product Comparison</h2>
          </div>
        </div>

        {/* Product selector for slot B */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-mono text-camel font-bold uppercase tracking-wider">Compare With:</span>
          <select
            value={productB?.id || ''}
            onChange={(e) => {
              const selected = allProducts.find(p => p.id === e.target.value);
              if (selected) setProductB(selected);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-sans border focus:outline-none focus:ring-1 focus:ring-walnut ${
              darkMode ? 'bg-blackbean border-[#3F2B1E] text-boho' : 'bg-white border-[#E5E2DE] text-blackbean'
            }`}
          >
            {candidateProducts.map(p => (
              <option key={p.id} value={p.id}>
                {p.brand} - {p.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {productB ? (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* PRODUCT A */}
          <div className={`p-5 rounded-2xl border ${
            darkMode ? 'bg-[#291C13] border-[#3F2B1E]' : 'bg-white border-[#E5E2DE] premium-shadow'
          }`}>
            <div className="flex justify-between items-center mb-6">
              <div>
                <span className="text-[10px] font-mono text-camel font-bold uppercase">{productA.brand}</span>
                <h3 className="text-lg font-serif font-bold tracking-tight text-blackbean dark:text-boho">{productA.name}</h3>
              </div>
              <span className={`text-xs px-2.5 py-0.5 rounded-full font-mono font-bold ${
                darkMode ? 'bg-blackbean text-camel' : 'bg-[#FAF6F0] text-walnut border border-[#E5E2DE]'
              }`}>
                {productA.category}
              </span>
            </div>

            {/* Render Transparent Layer Model A */}
            <div className={`rounded-xl p-4 mb-6 ${darkMode ? 'bg-blackbean/50 border border-[#3F2B1E]' : 'bg-[#FAF6F0]/60'}`}>
              <CompositionModel 
                product={productA} 
                darkMode={darkMode} 
                onSelectLayerName={(layerName) => {
                  const matched = productA.ingredients.find(i => i.name.toLowerCase().includes(layerName.toLowerCase()) || layerName.toLowerCase().includes(i.name.toLowerCase()));
                  if (matched) onSelectIngredient(matched);
                }}
              />
            </div>

            {/* Quick Specs A */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-mono text-camel uppercase tracking-wider font-bold">Formulation Stats</h4>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className={`p-3 rounded-lg ${darkMode ? 'bg-blackbean border border-[#3F2B1E]' : 'bg-[#FAF6F0]'}`}>
                  <p className="text-camel text-[10px] font-mono font-bold uppercase">Manufacturer</p>
                  <p className="font-sans font-bold text-blackbean dark:text-boho">{productA.manufacturer}</p>
                </div>
                <div className={`p-3 rounded-lg ${darkMode ? 'bg-blackbean border border-[#3F2B1E]' : 'bg-[#FAF6F0]'}`}>
                  <p className="text-camel text-[10px] font-mono font-bold uppercase">Package Materials</p>
                  <p className="font-sans font-bold text-blackbean dark:text-boho">{productA.packageType}</p>
                </div>
              </div>
            </div>
          </div>

          {/* PRODUCT B */}
          <div className={`p-5 rounded-2xl border ${
            darkMode ? 'bg-[#291C13] border-[#3F2B1E]' : 'bg-white border-[#E5E2DE] premium-shadow'
          }`}>
            <div className="flex justify-between items-center mb-6">
              <div>
                <span className="text-[10px] font-mono text-camel font-bold uppercase">{productB.brand}</span>
                <h3 className="text-lg font-serif font-bold tracking-tight text-blackbean dark:text-boho">{productB.name}</h3>
              </div>
              <span className={`text-xs px-2.5 py-0.5 rounded-full font-mono font-bold ${
                darkMode ? 'bg-blackbean text-camel' : 'bg-[#FAF6F0] text-walnut border border-[#E5E2DE]'
              }`}>
                {productB.category}
              </span>
            </div>

            {/* Render Transparent Layer Model B */}
            <div className={`rounded-xl p-4 mb-6 ${darkMode ? 'bg-blackbean/50 border border-[#3F2B1E]' : 'bg-[#FAF6F0]/60'}`}>
              <CompositionModel 
                product={productB} 
                darkMode={darkMode} 
                onSelectLayerName={(layerName) => {
                  const matched = productB.ingredients.find(i => i.name.toLowerCase().includes(layerName.toLowerCase()) || layerName.toLowerCase().includes(i.name.toLowerCase()));
                  if (matched) onSelectIngredient(matched);
                }}
              />
            </div>

            {/* Quick Specs B */}
            <div className="space-y-4">
              <h4 className="text-[10px] font-mono text-camel uppercase tracking-wider font-bold">Formulation Stats</h4>
              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className={`p-3 rounded-lg ${darkMode ? 'bg-blackbean border border-[#3F2B1E]' : 'bg-[#FAF6F0]'}`}>
                  <p className="text-camel text-[10px] font-mono font-bold uppercase">Manufacturer</p>
                  <p className="font-sans font-bold text-blackbean dark:text-boho">{productB.manufacturer}</p>
                </div>
                <div className={`p-3 rounded-lg ${darkMode ? 'bg-blackbean border border-[#3F2B1E]' : 'bg-[#FAF6F0]'}`}>
                  <p className="text-camel text-[10px] font-mono font-bold uppercase">Package Materials</p>
                  <p className="font-sans font-bold text-blackbean dark:text-boho">{productB.packageType}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        <div className="text-center py-12">
          <p className="text-[#5C4A3C] text-sm font-serif italic">Add other products to compare side-by-side.</p>
        </div>
      )}

      {/* DETAILED VISUAL INTERSECTION INTELLIGENCE */}
      {productB && (
        <div className={`p-6 rounded-2xl border ${
          darkMode ? 'bg-blackbean border-[#3F2B1E]' : 'bg-white border-[#E5E2DE] premium-shadow'
        } space-y-6`}>
          <div className="flex items-center gap-2 border-b border-[#E5E2DE] dark:border-[#3F2B1E] pb-3">
            <Sparkles className="w-4 h-4 text-camel animate-spin-slow" />
            <h4 className="text-sm uppercase tracking-wider font-mono font-bold text-walnut dark:text-camel">Visual Matrix Intelligence</h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Shared Ingredients */}
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-wider text-camel flex items-center gap-1.5 font-bold">
                <Check className="w-4 h-4 text-emerald-600" /> Shared Ingredients ({shared.length})
              </p>
              <div className="space-y-1.5">
                {shared.length > 0 ? (
                  shared.map((name, i) => (
                    <div key={i} className={`p-2.5 rounded-lg text-xs flex items-center justify-between border ${
                      darkMode ? 'bg-blackbean/40 border-[#3F2B1E] text-boho' : 'bg-[#FAF6F0] border-[#E5E2DE] text-blackbean'
                    }`}>
                      <span className="font-medium">{name}</span>
                      <span className="text-[9px] font-mono text-camel uppercase font-bold">Common</span>
                    </div>
                  ))
                ) : (
                  <p className="text-[#5C4A3C] text-xs italic font-serif">No common ingredient matches found.</p>
                )}
              </div>
            </div>

            {/* Unique to Product A */}
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-wider text-[#5C4A3C] dark:text-boho/80 font-bold">
                ⭐ Unique to {productA.brand} ({uniqueA.length})
              </p>
              <div className="space-y-1.5">
                {uniqueA.length > 0 ? (
                  uniqueA.map((ing) => (
                    <div
                      key={ing.id}
                      onClick={() => onSelectIngredient(ing)}
                      className={`p-2.5 rounded-lg text-xs cursor-pointer hover:border-walnut transition-all flex items-center justify-between border ${
                        darkMode ? 'bg-[#1F1610] border-[#3F2B1E] text-boho hover:bg-[#2A1E14]' : 'bg-white border-[#E5E2DE] text-blackbean hover:bg-boho'
                      }`}
                    >
                      <span className="font-semibold">{ing.name}</span>
                      <span className="text-[9px] font-mono text-camel uppercase font-bold hover:underline">Inspect</span>
                    </div>
                  ))
                ) : (
                  <p className="text-[#5C4A3C] text-xs italic font-serif">Perfect composition match.</p>
                )}
              </div>
            </div>

            {/* Unique to Product B */}
            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-wider text-[#5C4A3C] dark:text-boho/80 font-bold">
                ⭐ Unique to {productB.brand} ({uniqueB.length})
              </p>
              <div className="space-y-1.5">
                {uniqueB.length > 0 ? (
                  uniqueB.map((ing) => (
                    <div
                      key={ing.id}
                      onClick={() => onSelectIngredient(ing)}
                      className={`p-2.5 rounded-lg text-xs cursor-pointer hover:border-walnut transition-all flex items-center justify-between border ${
                        darkMode ? 'bg-[#1F1610] border-[#3F2B1E] text-boho hover:bg-[#2A1E14]' : 'bg-white border-[#E5E2DE] text-blackbean hover:bg-boho'
                      }`}
                    >
                      <span className="font-semibold">{ing.name}</span>
                      <span className="text-[9px] font-mono text-camel uppercase font-bold hover:underline">Inspect</span>
                    </div>
                  ))
                ) : (
                  <p className="text-[#5C4A3C] text-xs italic font-serif">Perfect composition match.</p>
                )}
              </div>
            </div>
          </div>

          {/* Quick Allergen & Medical Alert Intersection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-[#E5E2DE] dark:border-[#3F2B1E] pt-5">
            <div className={`p-4 rounded-xl border flex items-start gap-3 ${
              darkMode ? 'bg-red-950/10 border-red-900/30 text-red-200' : 'bg-red-50/50 border-red-100 text-red-900'
            }`}>
              <AlertTriangle className="w-5 h-5 text-red-500 shrink-0 mt-0.5 animate-pulse" />
              <div>
                <p className="text-xs font-sans font-bold text-red-600 dark:text-red-400 uppercase tracking-wider">Allergen Risk Profiles</p>
                <div className="text-[11px] text-[#5C4A3C] dark:text-boho/80 mt-1 space-y-1 font-serif">
                  <p><strong>{productA.brand}:</strong> {productA.ingredients.flatMap(i => i.potentialAllergies).join(', ') || 'No allergens cataloged'}</p>
                  <p><strong>{productB.brand}:</strong> {productB.ingredients.flatMap(i => i.potentialAllergies).join(', ') || 'No allergens cataloged'}</p>
                </div>
              </div>
            </div>

            <div className={`p-4 rounded-xl border flex items-start gap-3 ${
              darkMode ? 'bg-[#1F1610] border-[#3F2B1E]' : 'bg-[#FAF6F0] border-[#E5E2DE]'
            }`}>
              <ShieldCheck className="w-5 h-5 text-camel shrink-0 mt-0.5" />
              <div>
                <p className="text-xs font-sans font-bold text-[#5C4A3C] dark:text-boho/90 uppercase tracking-wider">Composition Overview</p>
                <p className="text-xs text-[#5C4A3C] dark:text-boho/70 mt-1 leading-relaxed font-serif">
                  Comparing labels reveals that {productA.brand} relies on <strong className="text-walnut dark:text-camel font-sans">{productA.compositionLayers[0]?.name || 'N/A'}</strong> as its primary constituent, whereas {productB.brand} contains mostly <strong className="text-walnut dark:text-camel font-sans">{productB.compositionLayers[0]?.name || 'N/A'}</strong>.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
