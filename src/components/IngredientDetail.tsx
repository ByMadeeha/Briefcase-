import React from 'react';
import { Ingredient } from '../types';
import { Compass, BookOpen, ShieldAlert, Leaf, HelpCircle, Award, Sparkles, Scale } from 'lucide-react';

interface IngredientDetailProps {
  ingredient: Ingredient;
  onClose: () => void;
  darkMode: boolean;
}

export default function IngredientDetail({ ingredient, onClose, darkMode }: IngredientDetailProps) {
  return (
    <div id={`detail-overlay-${ingredient.id}`} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-end">
      <div
        id={`detail-panel-${ingredient.id}`}
        className={`h-full w-full max-w-xl border-l flex flex-col shadow-2xl transition-all duration-300 ${
          darkMode ? 'bg-[#291C13] border-[#3F2B1E] text-boho' : 'bg-[#FAF6F0] border-[#E5E2DE] text-blackbean'
        }`}
      >
        {/* Header */}
        <div className="flex justify-between items-start p-6 border-b border-[#E5E2DE] dark:border-[#3F2B1E]">
          <div>
            <span className={`inline-block text-[10px] uppercase font-mono tracking-widest px-3 py-1.5 rounded-full font-bold ${
              ingredient.origin === 'natural' 
                ? 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-300 border border-emerald-500/30' 
                : ingredient.origin === 'synthetic' 
                  ? 'bg-camel/15 text-camel border border-camel/30' 
                  : 'bg-walnut/15 text-walnut dark:text-camel border border-walnut/30'
            }`}>
              {ingredient.origin === 'natural' ? '🍃 Natural Origin' : ingredient.origin === 'synthetic' ? '🔬 Synthetic Origin' : '⚡ Plant Derived'}
            </span>
            <h2 className="text-2xl font-serif font-bold tracking-tight mt-2 text-blackbean dark:text-boho">{ingredient.name}</h2>
            <p className="text-xs text-camel font-mono mt-1 uppercase tracking-wider font-bold">{ingredient.purpose}</p>
          </div>
          <button
            onClick={onClose}
            className={`p-2.5 rounded-xl transition-all hover:scale-105 cursor-pointer text-lg ${darkMode ? 'hover:bg-blackbean text-boho' : 'hover:bg-white text-blackbean premium-shadow'}`}
          >
            ✕
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 gap-4">
            <div className={`p-4 rounded-xl border ${darkMode ? 'bg-blackbean border-[#3F2B1E]' : 'bg-white border-[#E5E2DE] premium-shadow'}`}>
              <div className="flex items-center gap-1.5 text-camel mb-1">
                <Compass className="w-3.5 h-3.5" />
                <span className="text-[10px] uppercase tracking-wider font-mono font-bold">Purpose</span>
              </div>
              <p className="text-sm font-sans font-bold text-blackbean dark:text-boho">{ingredient.purpose}</p>
            </div>
            <div className={`p-4 rounded-xl border ${darkMode ? 'bg-blackbean border-[#3F2B1E]' : 'bg-white border-[#E5E2DE] premium-shadow'}`}>
              <div className="flex items-center gap-1.5 text-camel mb-1">
                <Scale className="w-3.5 h-3.5" />
                <span className="text-[10px] uppercase tracking-wider font-mono font-bold">Safety Rating</span>
              </div>
              <p className="text-sm font-sans font-bold text-blackbean dark:text-boho">Educational Base</p>
            </div>
          </div>

          {/* Plain explanation vs Scientific Explanation */}
          <div className="space-y-4">
            <div className={`p-5 rounded-2xl border relative overflow-hidden ${darkMode ? 'bg-blackbean border-[#3F2B1E]' : 'bg-white border-[#E5E2DE] premium-shadow'}`}>
              <div className="absolute top-0 right-0 w-32 h-32 bg-camel/5 rounded-full blur-2xl pointer-events-none" />
              <div className="flex items-center gap-2 mb-2 text-walnut dark:text-camel">
                <BookOpen className="w-4 h-4" />
                <h4 className="text-xs uppercase tracking-wider font-mono font-bold">Plain-Language Overview</h4>
              </div>
              <p className="text-sm leading-relaxed text-[#5C4A3C] dark:text-boho/90 font-serif">{ingredient.plainExplanation}</p>
            </div>

            <div className={`p-5 rounded-2xl border ${darkMode ? 'bg-[#1F1610]/40 border-[#3F2B1E]' : 'bg-[#FAF6F0] border-[#E5E2DE]'}`}>
              <div className="flex items-center gap-2 mb-2 text-camel">
                <Award className="w-4 h-4" />
                <h4 className="text-xs uppercase tracking-wider font-mono font-bold">Scientific Breakdown</h4>
              </div>
              <p className="text-xs leading-relaxed text-walnut dark:text-boho/80 font-mono font-medium">{ingredient.scientificExplanation}</p>
            </div>
          </div>

          {/* Common Uses */}
          {ingredient.commonUses && ingredient.commonUses.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs uppercase tracking-wider text-camel font-mono font-bold">Other Common Applications</h4>
              <div className="flex flex-wrap gap-2">
                {ingredient.commonUses.map((use, index) => (
                  <span
                    key={index}
                    className={`text-xs px-3 py-1.5 rounded-lg border font-medium ${
                      darkMode ? 'bg-blackbean border-[#3F2B1E] text-boho/95' : 'bg-white border-[#E5E2DE] text-walnut'
                    }`}
                  >
                    {use}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Health Considerations */}
          <div className="space-y-2">
            <h4 className="text-xs uppercase tracking-wider text-camel font-mono font-bold flex items-center gap-1.5">
              <ShieldAlert className="w-3.5 h-3.5" /> Health Considerations
            </h4>
            <div className={`p-4 rounded-xl border ${darkMode ? 'bg-blackbean/50 border-[#3F2B1E]' : 'bg-[#FAF6F0] border-[#E5E2DE]'}`}>
              <p className="text-xs leading-relaxed text-[#5C4A3C] dark:text-boho/80 font-serif">{ingredient.healthConsiderations}</p>
            </div>
          </div>

          {/* Potential Allergies */}
          {ingredient.potentialAllergies && ingredient.potentialAllergies.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-xs uppercase tracking-wider text-camel font-mono font-bold">Potential Allergies / Triggers</h4>
              <div className="flex flex-wrap gap-1.5">
                {ingredient.potentialAllergies.map((allergy, index) => (
                  <span
                    key={index}
                    className="text-xs px-3 py-1.5 rounded-full bg-red-500/10 border border-red-500/25 text-red-700 dark:text-red-400 font-sans font-semibold"
                  >
                    ⚠️ {allergy}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Environmental Impact */}
          <div className="space-y-2">
            <h4 className="text-xs uppercase tracking-wider text-camel font-mono font-bold flex items-center gap-1.5">
              <Leaf className="w-3.5 h-3.5 text-emerald-600" /> Environmental & Sourcing footprint
            </h4>
            <p className="text-xs leading-relaxed text-[#5C4A3C] dark:text-boho/80 font-serif">{ingredient.environmentalImpact}</p>
          </div>

          {/* Fun/Interesting Fact */}
          {ingredient.interestingFact && (
            <div className={`p-5 rounded-2xl border border-dashed relative overflow-hidden ${
              darkMode ? 'bg-blackbean border-[#3F2B1E]' : 'bg-white border-[#E5E2DE] premium-shadow'
            }`}>
              <div className="flex items-center gap-1.5 text-camel mb-2">
                <Sparkles className="w-4 h-4" />
                <h4 className="text-xs uppercase tracking-wider font-mono font-bold">Curiosity Snippet</h4>
              </div>
              <p className="text-sm italic text-[#5C4A3C] dark:text-boho font-serif leading-relaxed">
                "{ingredient.interestingFact}"
              </p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className={`p-4 border-t text-[10px] text-center font-mono font-bold tracking-wider uppercase ${
          darkMode ? 'border-[#3F2B1E] text-camel/60' : 'border-[#E5E2DE] text-[#5C4A3C]'
        }`}>
          Briefcase Science Registry • Educational Visualization Purpose Only
        </div>
      </div>
    </div>
  );
}
