import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Product, Ingredient } from '../types';
import { Sparkles, Unlock, ShieldAlert, Pill, HelpCircle, ArrowRightLeft, GlassWater, Layers } from 'lucide-react';

interface BriefcaseModelProps {
  product: Product;
  darkMode: boolean;
  onSelectIngredient: (ingredient: Ingredient) => void;
  onToggleCompareMode?: () => void;
}

export default function BriefcaseModel({
  product,
  darkMode,
  onSelectIngredient,
  onToggleCompareMode
}: BriefcaseModelProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [isUnlocking, setIsUnlocking] = useState(false);
  const [zoomLevel, setZoomLevel] = useState(1);

  // Reset open state when product changes to keep it fresh
  useEffect(() => {
    setIsOpen(false);
    setIsUnlocking(false);
    setZoomLevel(1);
  }, [product]);

  const handleUnlock = () => {
    setIsUnlocking(true);
    setZoomLevel(1.15); // Slow camera zoom simulation
    
    // Satisfying mechanical unlock timeline
    setTimeout(() => {
      setIsOpen(true);
      setIsUnlocking(false);
      setZoomLevel(1.05); // Ease camera back slightly
    }, 1200);
  };

  const handleClose = () => {
    setIsOpen(false);
    setZoomLevel(1);
  };

  // Get illustrative fallback icons for ingredient compartments
  const getIngredientIcon = (name: string) => {
    const n = name.toLowerCase();
    if (n.includes('sugar')) return '🍬';
    if (n.includes('palm') || n.includes('oil')) return '💧';
    if (n.includes('hazelnut') || n.includes('nut')) return '🌰';
    if (n.includes('cocoa') || n.includes('chocolate')) return '🍫';
    if (n.includes('milk')) return '🥛';
    if (n.includes('water') || n.includes('purified')) return '💦';
    if (n.includes('aloe')) return '🌱';
    if (n.includes('extract') || n.includes('lavender')) return '🌿';
    if (n.includes('acetaminophen') || n.includes('paracetamol') || n.includes('active')) return '🧬';
    if (n.includes('zinc')) return '🪙';
    if (n.includes('vitamin') || n.includes('ascorbic')) return '🍊';
    return '🧪';
  };

  return (
    <div id={`briefcase-experience-${product.id}`} className="relative w-full flex flex-col items-center justify-center p-4">
      {/* Action Controller */}
      <div className="absolute top-2 right-4 flex items-center gap-3 z-30">
        {onToggleCompareMode && (
          <button
            onClick={onToggleCompareMode}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-mono transition-all ${
              darkMode 
                ? 'bg-[#1D1B1A] border-[#2D2A26] hover:bg-[#2D2A26] text-[#F9F8F6]' 
                : 'bg-white border-[#E5E2DE] hover:bg-[#EEEEEE] text-[#1A1A1A]'
            }`}
          >
            <ArrowRightLeft className="w-3.5 h-3.5 text-zinc-500" />
            Compare Product
          </button>
        )}
      </div>

      {/* Main viewport frame simulating slowly zooming camera */}
      <div 
        style={{ transform: `scale(${zoomLevel})` }}
        className="w-full max-w-2xl min-h-[460px] flex items-center justify-center relative transition-transform duration-[1200ms] ease-out mt-4"
      >
        <AnimatePresence mode="wait">
          {!isOpen ? (
            /* CLOSED VIEW - Elegant mechanical package setup */
            <motion.div
              key="closed"
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center max-w-sm w-full"
            >
              {/* Product Package Render */}
              <div className="relative group mb-8">
                {/* Visual tactile backdrop */}
                <div className="absolute inset-0 bg-camel/10 dark:bg-walnut/15 rounded-full blur-3xl group-hover:scale-105 transition-all duration-[1200ms] pointer-events-none" />
                
                <div className={`relative h-68 w-46 rounded-3xl border-2 overflow-hidden flex flex-col justify-between p-6 shadow-xl transition-all duration-[1000ms] ${
                  darkMode 
                    ? 'bg-[#291C13] border-[#3F2B1E] shadow-[#1F1610]/40' 
                    : 'bg-white border-[#E5E2DE] shadow-zinc-200/50'
                }`}>
                  <div className="text-left">
                    <span className="text-[9px] uppercase tracking-widest font-mono text-camel font-semibold">{product.brand}</span>
                    <h4 className="text-lg font-serif font-bold leading-snug tracking-tight text-blackbean dark:text-boho mt-0.5">{product.name}</h4>
                  </div>
                  
                  {/* Package Graphic Asset */}
                  <div className="my-2 flex justify-center items-center h-28 relative">
                    {product.imageUrl ? (
                      <img 
                        src={product.imageUrl} 
                        alt={product.name} 
                        referrerPolicy="no-referrer"
                        className="h-24 w-24 object-contain rounded-xl shadow-md border border-[#E5E2DE] dark:border-[#3F2B1E] group-hover:scale-105 transition-all duration-700" 
                      />
                    ) : (
                      <div className="w-16 h-16 rounded-full bg-boho dark:bg-blackbean flex items-center justify-center border border-dashed border-camel/30">
                        <Pill className="w-8 h-8 text-walnut" />
                      </div>
                    )}

                    {/* Laser scanning beam overlay in loop */}
                    <div className="absolute top-0 left-0 w-full h-0.5 bg-gradient-to-r from-transparent via-camel to-transparent opacity-60 animate-pulse" />
                  </div>

                  <div className="flex justify-between items-center text-[10px] font-mono text-camel dark:text-camel font-medium">
                    <span>Vol. 100%</span>
                    <span>{product.category}</span>
                  </div>
                </div>

                {/* Left/Right Briefcase Handle Grips - Luxury Leather Handle style */}
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 w-16 h-5 rounded-t-xl border border-walnut bg-walnut dark:bg-camel/80 shadow-md flex justify-center items-center">
                  <div className="w-10 h-2 rounded bg-[#2D1F16] dark:bg-blackbean opacity-80" />
                </div>
              </div>

              {/* Action Button */}
              <button
                disabled={isUnlocking}
                onClick={handleUnlock}
                className={`flex items-center gap-2 py-3 px-8 rounded-full font-sans font-medium tracking-tight text-sm shadow-md transition-all duration-700 cursor-pointer ${
                  isUnlocking
                    ? 'bg-camel/15 text-walnut border-none cursor-not-allowed'
                    : 'bg-walnut hover:bg-blackbean text-boho hover:scale-102 border-none shadow-walnut/10'
                }`}
              >
                <Unlock className={`w-4 h-4 ${isUnlocking ? 'animate-pulse' : ''}`} />
                {isUnlocking ? 'Decompressing locks...' : 'Unlock Briefcase'}
              </button>
              
              <p className="text-[10px] text-camel font-mono uppercase tracking-widest mt-4 font-semibold">
                Tap to physically open container
              </p>
            </motion.div>
          ) : (
            /* OPENED VIEW - Immersive Briefcase opening with custom compartments */
            <motion.div
              key="opened"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="w-full flex flex-col items-center"
            >
              {/* Splitted physical briefcase structure */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full">
                
                {/* Left Drawer Shelf: Product summary & details */}
                <div className={`p-6 rounded-2xl border flex flex-col justify-between ${
                  darkMode ? 'bg-[#291C13] border-[#3F2B1E] text-boho' : 'bg-white border-[#E5E2DE] text-blackbean shadow-sm'
                }`}>
                  <div>
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] font-mono text-camel font-semibold uppercase tracking-widest">{product.brand}</span>
                        <h3 className="text-xl font-serif font-bold tracking-tight mt-0.5 text-blackbean dark:text-boho">{product.name}</h3>
                      </div>
                      <span className={`text-[10px] font-mono px-2.5 py-1 rounded-full border ${
                        darkMode ? 'bg-blackbean border-[#3F2B1E] text-camel' : 'bg-boho border-[#E5E2DE] text-walnut font-medium'
                      }`}>
                        {product.packageType}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-4 border-t border-[#E5E2DE]/50 dark:border-[#3F2B1E]/40 pt-4">
                      <div>
                        <p className="text-[9px] font-mono text-camel uppercase tracking-wider font-semibold">Manufacturer</p>
                        <p className="text-xs font-sans font-medium text-blackbean dark:text-boho">{product.manufacturer}</p>
                      </div>
                      <div>
                        <p className="text-[9px] font-mono text-camel uppercase tracking-wider font-semibold">Product Category</p>
                        <p className="text-xs font-sans font-medium text-blackbean dark:text-boho">{product.category}</p>
                      </div>
                    </div>

                    {/* Nutrition or Medicine quick-stats panel if available */}
                    {product.nutrition && (
                      <div className="mt-5 space-y-2">
                        <p className="text-[10px] font-mono text-camel uppercase tracking-wider font-semibold">Nutritional Outline (Per 100g)</p>
                        <div className="grid grid-cols-4 gap-2 text-center text-xs">
                          <div className={`p-2 rounded-lg border ${darkMode ? 'bg-blackbean border-[#3F2B1E]' : 'bg-[#FAF6F0] border-[#E5E2DE]'}`}>
                            <p className="text-[8px] text-zinc-500">Calories</p>
                            <p className="font-mono font-bold text-walnut dark:text-camel">{product.nutrition.calories || 'N/A'}</p>
                          </div>
                          <div className={`p-2 rounded-lg border ${darkMode ? 'bg-blackbean border-[#3F2B1E]' : 'bg-[#FAF6F0] border-[#E5E2DE]'}`}>
                            <p className="text-[8px] text-zinc-500">Sugars</p>
                            <p className="font-mono font-bold text-walnut dark:text-camel">{product.nutrition.sugars || 'N/A'}</p>
                          </div>
                          <div className={`p-2 rounded-lg border ${darkMode ? 'bg-blackbean border-[#3F2B1E]' : 'bg-[#FAF6F0] border-[#E5E2DE]'}`}>
                            <p className="text-[8px] text-zinc-500">Fat</p>
                            <p className="font-mono font-bold text-walnut dark:text-camel">{product.nutrition.fat || 'N/A'}</p>
                          </div>
                          <div className={`p-2 rounded-lg border ${darkMode ? 'bg-blackbean border-[#3F2B1E]' : 'bg-[#FAF6F0] border-[#E5E2DE]'}`}>
                            <p className="text-[8px] text-zinc-500">Protein</p>
                            <p className="font-mono font-bold text-walnut dark:text-camel">{product.nutrition.protein || 'N/A'}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {product.medicineDetails && (
                      <div className="mt-5 space-y-2">
                        <p className="text-[10px] font-mono text-camel uppercase tracking-wider font-semibold">Medicine Clinical Info</p>
                        <div className={`p-3 rounded-lg border text-xs space-y-1.5 ${
                          darkMode ? 'bg-blackbean border-[#3F2B1E]' : 'bg-[#FAF6F0] border-[#E5E2DE] text-blackbean'
                        }`}>
                          <p><strong>Active:</strong> {product.medicineDetails.activeIngredients.map(a => `${a.name} (${a.dosage})`).join(', ')}</p>
                          <p><strong>Dose:</strong> {product.medicineDetails.dosageInstructions}</p>
                          <p className="text-red-600 font-mono text-[9px] mt-1 font-medium">⚠️ STRICTLY FOR EDUCATIONAL TRANSMISSION AND RESEARCH.</p>
                        </div>
                      </div>
                    )}
                  </div>

                  <button
                    onClick={handleClose}
                    className={`mt-6 w-full py-2.5 rounded-xl border font-sans font-semibold text-xs transition-colors cursor-pointer ${
                      darkMode
                        ? 'bg-blackbean border-[#3F2B1E] hover:bg-[#3F2B1E] text-boho'
                        : 'bg-boho border-[#E5E2DE] hover:bg-[#F2F1EE] text-walnut'
                    }`}
                  >
                    Close Cabinet
                  </button>
                </div>

                {/* Right Drawer Shelf: The raw scientific compartments (organized museum storage cabinet) */}
                <div className={`p-6 rounded-2xl border flex flex-col justify-between relative overflow-hidden ${
                  darkMode ? 'bg-[#291C13] border-[#3F2B1E] text-boho' : 'bg-white border-[#E5E2DE] text-blackbean shadow-sm'
                }`}>
                  <div className="absolute top-0 right-0 w-44 h-44 bg-camel/5 rounded-full blur-3xl pointer-events-none" />
                  
                  <div>
                    <h4 className="text-xs uppercase tracking-widest font-mono text-camel mb-4 flex items-center gap-1.5 font-bold">
                      <Sparkles className="w-3.5 h-3.5 text-camel animate-spin-slow" />
                      Evidence Compartments
                    </h4>
                    
                    {/* Grid of compartments with particle simulations styled like premium leather/wooden slots */}
                    <div className="grid grid-cols-2 gap-3">
                      {product.ingredients.map((ingredient, idx) => {
                        const icon = getIngredientIcon(ingredient.name);
                        const { type, color, count, visualName } = ingredient.materialRepresentation;
                        const slotNum = String(idx + 1).padStart(2, '0');

                        return (
                          <div
                            key={ingredient.id}
                            onClick={() => onSelectIngredient(ingredient)}
                            className={`p-3 rounded-xl border-2 border-dashed cursor-pointer hover:scale-[1.03] transition-all duration-[800ms] flex flex-col justify-between group h-32 relative overflow-hidden ${
                              darkMode 
                                ? 'bg-[#1F1610] border-[#3F2B1E] hover:border-camel hover:bg-[#2A1E14]' 
                                : 'bg-[#FAF6F0] border-[#D2C6B9] hover:border-walnut hover:bg-white'
                            }`}
                          >
                            <div className="flex justify-between items-start z-10">
                              <div className="flex flex-col items-start">
                                <span className="text-lg leading-none">{icon}</span>
                                <span className="text-[8px] font-mono text-camel font-semibold mt-1 uppercase">Slot {slotNum}</span>
                              </div>
                              <span className="text-[8px] font-mono uppercase text-camel group-hover:text-walnut dark:group-hover:text-camel font-bold transition-all">
                                Inspect ➔
                              </span>
                            </div>

                            {/* Particle/Object Realistic representation simulator inside compartment */}
                            <div className="absolute inset-0 top-6 flex items-center justify-center opacity-30 group-hover:opacity-75 transition-opacity overflow-hidden pointer-events-none">
                              {type === 'liquid' && (
                                <div className={`w-16 h-12 rounded-t-full absolute bottom-0 w-full ${color} animate-pulse`} />
                              )}
                              
                              {type === 'gel' && (
                                <div className={`w-14 h-14 rounded-full ${color} blur-xs animate-spin-slow`} />
                              )}

                              {type === 'oil' && (
                                <div className="flex gap-1.5">
                                  {Array.from({ length: 3 }).map((_, i) => (
                                    <div key={i} className={`w-3 h-3 rounded-full ${color} animate-bounce`} style={{ animationDelay: `${i * 150}ms` }} />
                                  ))}
                                </div>
                              )}

                              {type === 'grain' && (
                                <div className="flex flex-wrap justify-center gap-1 max-w-[80%]">
                                  {Array.from({ length: 15 }).map((_, i) => (
                                    <div key={i} className={`w-1 h-1 rounded-sm ${color}`} />
                                  ))}
                                </div>
                              )}

                              {type === 'powder' && (
                                <div className="flex flex-wrap justify-center gap-0.5 max-w-[90%] blur-[0.5px]">
                                  {Array.from({ length: 24 }).map((_, i) => (
                                    <div key={i} className={`w-0.5 h-0.5 rounded-full ${color}`} />
                                  ))}
                                </div>
                              )}

                              {type === 'solid-piece' && (
                                <div className="flex gap-2">
                                  {Array.from({ length: Math.min(count, 3) }).map((_, i) => (
                                    <div key={i} className={`w-6 h-6 rounded-lg ${color} shadow-sm animate-bounce`} style={{ animationDelay: `${i * 200}ms` }} />
                                  ))}
                                </div>
                              )}
                            </div>

                            <div className="z-10 mt-2">
                              <p className="text-[11px] font-sans font-bold truncate leading-tight text-blackbean dark:text-boho group-hover:text-walnut dark:group-hover:text-camel transition-colors">
                                {ingredient.name}
                              </p>
                              <p className="text-[9px] text-zinc-500 font-mono truncate">
                                {visualName}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <p className="text-[9px] text-camel font-mono text-center mt-4 font-semibold">
                    🔍 Select any evidence compartment to explore raw records.
                  </p>
                </div>
                
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
