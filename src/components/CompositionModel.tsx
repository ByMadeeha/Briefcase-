import React from 'react';
import { Product, CompositionLayer } from '../types';
import { Info, HelpCircle } from 'lucide-react';

interface CompositionModelProps {
  product: Product;
  darkMode: boolean;
  onSelectLayerName?: (layerName: string) => void;
}

export default function CompositionModel({ product, darkMode, onSelectLayerName }: CompositionModelProps) {
  // Compute container outline based on package type or category
  const getPackageShapeClass = () => {
    const name = product.name.toLowerCase();
    const pkg = product.packageType.toLowerCase();
    
    if (product.category === 'Medicine' || name.includes('capsule') || name.includes('pill')) {
      return 'rounded-full h-80 w-36 border-4'; // Capsule shape
    }
    if (name.includes('shampoo') || name.includes('bottle') || product.category === 'Haircare') {
      return 'rounded-t-3xl rounded-b-xl h-80 w-40 border-4'; // Shampoo bottle shape
    }
    if (name.includes('spread') || name.includes('jar')) {
      return 'rounded-2xl h-72 w-52 border-4'; // Glass jar shape
    }
    return 'rounded-xl h-80 w-44 border-4'; // Generic bottle/packet
  };

  // Safe search of layer's match inside raw ingredients list to open info card
  const handleLayerClick = (layer: CompositionLayer) => {
    if (onSelectLayerName) {
      onSelectLayerName(layer.name);
    }
  };

  return (
    <div id={`composition-${product.id}`} className="flex flex-col items-center justify-center p-4">
      <div className="text-center mb-6">
        <span className="text-[10px] font-mono font-bold uppercase tracking-widest px-3 py-1.5 rounded-full bg-camel/15 text-camel border border-camel/30">
          🧪 Composition Translucent View
        </span>
        <h3 className="text-lg font-serif font-bold tracking-tight mt-2 text-blackbean dark:text-boho">
          Visualizing constituent volumes
        </h3>
        <p className="text-xs text-[#5C4A3C] dark:text-boho/70 max-w-sm mx-auto mt-1">
          Each stacked slice corresponds to the approximate weight order list on the official label.
        </p>
      </div>

      {/* Package Outliner Wrapper */}
      <div className="relative flex flex-col md:flex-row items-center justify-center gap-8 w-full max-w-md my-4">
        {/* Transparent glass envelope simulating bottle or jar */}
        <div
          className={`relative overflow-hidden flex flex-col-reverse transition-all duration-500 shadow-xl backdrop-blur-xs ${getPackageShapeClass()} ${
            darkMode 
              ? 'border-camel bg-blackbean shadow-black/80' 
              : 'border-walnut bg-[#FAF6F0]/50 shadow-walnut/10'
          }`}
        >
          {/* Stacked layers, rendered from bottom up (reversed array order to accumulate) */}
          {product.compositionLayers.map((layer, index) => {
            const heightPercent = layer.percentage;

            return (
              <div
                key={index}
                onClick={() => handleLayerClick(layer)}
                style={{ height: `${heightPercent}%` }}
                className={`relative w-full group cursor-pointer transition-all duration-300 hover:brightness-110 flex flex-col justify-center items-center ${layer.color} border-t border-white/15`}
              >
                {/* Visual texture effect overlays depending on materialType */}
                {layer.materialType === 'liquid' && (
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-white/15 pointer-events-none" />
                )}
                
                {layer.materialType === 'oil' && (
                  <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-white/10 to-transparent pointer-events-none" />
                )}

                {layer.materialType === 'grain' && (
                  <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:12px_12px] pointer-events-none" />
                )}

                {layer.materialType === 'powder' && (
                  <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#fff_1px,transparent_1.5px)] [background-size:6px_6px] pointer-events-none" />
                )}

                {/* Text identifier label overlay */}
                <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute inset-0 bg-black/60 flex flex-col justify-center items-center text-center p-2 z-10">
                  <p className="text-white text-[11px] font-sans font-bold tracking-tight">
                    {layer.name}
                  </p>
                  <p className="text-camel text-[10px] font-mono font-bold">
                    ~{layer.percentage}%
                  </p>
                </div>

                {/* Minimalist marker inside when not hovered (only if space allows) */}
                {heightPercent >= 10 && (
                  <div className="text-center select-none pointer-events-none text-white z-2 drop-shadow-md">
                    <p className="text-[10px] font-sans font-bold tracking-tight truncate max-w-[120px]">
                      {layer.name}
                    </p>
                    <p className="text-[8px] font-mono font-semibold opacity-95">
                      {layer.percentage}%
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Dynamic floating tooltips - integrated adjacent */}
        <div className="flex flex-col gap-2 scale-95 md:scale-100 max-w-[180px] w-full border-l-2 border-camel/30 pl-4 py-2 self-stretch justify-center">
          <p className="text-[10px] font-mono uppercase tracking-widest text-camel font-bold mb-1">
            Ingredient Legend
          </p>
          {product.compositionLayers.map((layer, index) => (
            <div
              key={index}
              onClick={() => handleLayerClick(layer)}
              className="flex items-center gap-2 text-xs font-sans text-[#5C4A3C] dark:text-boho/80 hover:text-walnut dark:hover:text-camel cursor-pointer transition-colors"
            >
              <div className={`w-3.5 h-3.5 rounded-sm ${layer.color} border border-white/20 shrink-0 shadow-xs`} />
              <span className="truncate max-w-[130px] font-medium">{layer.name} ({layer.percentage}%)</span>
            </div>
          ))}
        </div>
      </div>

      {/* Layer description details block */}
      <div className={`mt-6 p-4 rounded-xl border max-w-sm w-full ${
        darkMode ? 'bg-blackbean border-[#3F2B1E]' : 'bg-[#FAF6F0] border-[#E5E2DE] premium-shadow'
      }`}>
        <p className="text-xs font-sans font-bold mb-2 text-walnut dark:text-camel flex items-center gap-1 uppercase tracking-wide">
          <Info className="w-3.5 h-3.5 text-camel" /> Quick Observation
        </p>
        <p className="text-xs leading-relaxed text-blackbean dark:text-boho font-serif">
          {product.compositionLayers[0] && (
            <>The primary ingredient by weight order is <strong className="text-walnut dark:text-camel font-sans">{product.compositionLayers[0].name}</strong>, accounting for approximately {product.compositionLayers[0].percentage}% of the product's total volume.</>
          )}
        </p>
      </div>

      {/* Educational Disclaimer - MANDATORY */}
      <div className="mt-6 text-center max-w-lg mx-auto">
        <p className="text-[10px] italic text-[#5C4A3C] dark:text-boho/60 leading-relaxed font-sans px-4">
          ⚠️ <strong className="font-semibold text-camel">Educational Estimate Disclaimer:</strong> This visual layer map represents educated estimates formulated on standard industry databases, public ingredient sequencing mandates, and visual density approximations, rather than exact proprietary trade-secret recipes.
        </p>
      </div>
    </div>
  );
}
