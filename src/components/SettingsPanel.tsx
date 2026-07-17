import React, { useState } from 'react';
import { Settings, Eye, Sliders, RefreshCw, Trash2, ShieldCheck, Languages, Check } from 'lucide-react';

interface SettingsPanelProps {
  settings: {
    darkMode: boolean;
    textSize: 'sm' | 'md' | 'lg' | 'xl';
    highContrast: boolean;
    language: 'en' | 'es' | 'fr' | 'de';
    saveHistory: boolean;
  };
  onUpdateSettings: (updater: (prev: any) => any) => void;
  onClearHistory: () => void;
  onClose: () => void;
}

const LANGUAGES = [
  { code: 'en', label: 'English (US)' },
  { code: 'es', label: 'Español' },
  { code: 'fr', label: 'Français' },
  { code: 'de', label: 'Deutsch' }
];

export default function SettingsPanel({
  settings,
  onUpdateSettings,
  onClearHistory,
  onClose
}: SettingsPanelProps) {
  const [showClearedMessage, setShowClearedMessage] = useState(false);

  const toggleDarkMode = () => {
    onUpdateSettings((prev) => ({ ...prev, darkMode: !prev.darkMode }));
  };

  const toggleHighContrast = () => {
    onUpdateSettings((prev) => ({ ...prev, highContrast: !prev.highContrast }));
  };

  const setLanguage = (lang: 'en' | 'es' | 'fr' | 'de') => {
    onUpdateSettings((prev) => ({ ...prev, language: lang }));
  };

  const setTextSize = (size: 'sm' | 'md' | 'lg' | 'xl') => {
    onUpdateSettings((prev) => ({ ...prev, textSize: size }));
  };

  const toggleSaveHistory = () => {
    onUpdateSettings((prev) => ({ ...prev, saveHistory: !prev.saveHistory }));
  };

  const handleClearHistory = () => {
    onClearHistory();
    setShowClearedMessage(true);
    setTimeout(() => {
      setShowClearedMessage(false);
    }, 3500);
  };

  return (
    <div id="settings-panel-overlay" className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fade-in">
      <div id="settings-container" className={`w-full max-w-lg rounded-2xl border ${settings.darkMode ? 'bg-[#291C13] border-[#3F2B1E] text-boho' : 'bg-[#FAF6F0] border-[#E5E2DE] text-blackbean'} shadow-2xl p-6 transition-all duration-300 relative`}>
        
        {/* Cleared Success Feedback micro-toast */}
        {showClearedMessage && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 bg-[#C59B6D] text-[#1F1610] px-4 py-2 rounded-lg font-sans font-bold text-xs flex items-center gap-1.5 shadow-lg z-20 animate-bounce">
            <Check className="w-4 h-4 shrink-0" />
            <span>Search history & collections successfully cleared.</span>
          </div>
        )}

        <div className="flex justify-between items-center border-b border-[#E5E2DE] dark:border-[#3F2B1E] pb-4 mb-5">
          <div className="flex items-center gap-2">
            <Settings className="w-5 h-5 text-camel" />
            <h2 className="text-xl font-serif font-bold tracking-tight">System Settings</h2>
          </div>
          <button
            onClick={onClose}
            className={`p-2 rounded-xl transition-all hover:scale-105 cursor-pointer text-sm font-bold ${settings.darkMode ? 'hover:bg-blackbean text-boho' : 'hover:bg-white text-blackbean premium-shadow'}`}
          >
            ✕
          </button>
        </div>

        <div className="space-y-6 max-h-[70vh] overflow-y-auto pr-2">
          {/* Theme Mode */}
          <div className="space-y-2">
            <h3 className="text-[10px] font-mono uppercase tracking-widest text-camel font-bold">Visual Aesthetic</h3>
            <div className="flex justify-between items-center">
              <div>
                <p className="font-sans font-bold text-sm">Dark Mode Canvas</p>
                <p className="text-xs text-[#5C4A3C] dark:text-boho/75">Eye-safe warm mahogany palette for nocturnal archiving</p>
              </div>
              <button
                onClick={toggleDarkMode}
                className={`relative inline-flex h-6.5 w-12 items-center rounded-full transition-colors focus:outline-none cursor-pointer border ${settings.darkMode ? 'bg-camel border-camel' : 'bg-walnut border-walnut'}`}
              >
                <span
                  className={`inline-block h-4.5 w-4.5 transform rounded-full transition-transform ${settings.darkMode ? 'bg-blackbean translate-x-6' : 'bg-boho translate-x-1'}`}
                />
              </button>
            </div>
          </div>

          {/* High Contrast */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <div>
                <p className="font-sans font-bold text-sm">High Contrast Outlines</p>
                <p className="text-xs text-[#5C4A3C] dark:text-boho/75">Sharpens division vectors and typography weight profiles</p>
              </div>
              <button
                onClick={toggleHighContrast}
                className={`relative inline-flex h-6.5 w-12 items-center rounded-full transition-colors focus:outline-none cursor-pointer border ${settings.highContrast ? 'bg-camel border-camel' : 'bg-[#E5E2DE] dark:bg-[#3F2B1E] border-transparent'}`}
              >
                <span
                  className={`inline-block h-4.5 w-4.5 transform rounded-full transition-transform ${settings.highContrast ? 'bg-blackbean translate-x-6' : 'bg-white translate-x-1'}`}
                />
              </button>
            </div>
          </div>

          {/* Accessibility Font Size */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-mono uppercase tracking-widest text-camel font-bold">Typography Scale</h3>
            <div className="grid grid-cols-4 gap-2">
              {(['sm', 'md', 'lg', 'xl'] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => setTextSize(size)}
                  className={`py-2 px-3 rounded-lg font-sans text-xs font-bold capitalize transition-all border cursor-pointer ${
                    settings.textSize === size
                      ? 'bg-walnut border-walnut text-boho dark:bg-camel dark:border-camel dark:text-blackbean shadow-sm'
                      : settings.darkMode
                        ? 'bg-blackbean border-[#3F2B1E] hover:bg-[#2A1E14] text-boho/80'
                        : 'bg-white border-[#E5E2DE] hover:bg-boho text-walnut premium-shadow'
                  }`}
                >
                  {size === 'sm' ? 'Small' : size === 'md' ? 'Default' : size === 'lg' ? 'Large' : 'Huge'}
                </button>
              ))}
            </div>
          </div>

          {/* Language Selection */}
          <div className="space-y-3">
            <h3 className="text-[10px] font-mono uppercase tracking-widest text-camel font-bold flex items-center gap-1">
              <Languages className="w-3.5 h-3.5" /> Language / Idioma
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {LANGUAGES.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => setLanguage(lang.code as any)}
                  className={`flex items-center justify-between py-2.5 px-3 rounded-lg font-sans text-xs font-bold transition-all border cursor-pointer ${
                    settings.language === lang.code
                      ? 'bg-walnut border-walnut text-boho dark:bg-camel dark:border-camel dark:text-blackbean'
                      : settings.darkMode
                        ? 'bg-blackbean border-[#3F2B1E] hover:bg-[#2A1E14] text-boho/80'
                        : 'bg-white border-[#E5E2DE] hover:bg-boho text-walnut premium-shadow'
                  }`}
                >
                  <span>{lang.label}</span>
                  {settings.language === lang.code && <Check className="w-4 h-4 text-camel dark:text-blackbean" />}
                </button>
              ))}
            </div>
          </div>

          {/* Privacy & History */}
          <div className="space-y-3 border-t border-[#E5E2DE] dark:border-[#3F2B1E] pt-4">
            <h3 className="text-[10px] font-mono uppercase tracking-widest text-camel font-bold">Data & Privacy</h3>
            
            <div className="flex justify-between items-center mb-3">
              <div>
                <p className="font-sans font-bold text-sm">Cache Scan Logs</p>
                <p className="text-xs text-[#5C4A3C] dark:text-boho/75">Preserve temporary educational search history on this client</p>
              </div>
              <button
                onClick={toggleSaveHistory}
                className={`relative inline-flex h-6.5 w-12 items-center rounded-full transition-colors focus:outline-none cursor-pointer border ${settings.saveHistory ? 'bg-camel border-camel' : 'bg-[#E5E2DE] dark:bg-[#3F2B1E] border-transparent'}`}
              >
                <span
                  className={`inline-block h-4.5 w-4.5 transform rounded-full transition-transform ${settings.saveHistory ? 'bg-blackbean translate-x-6' : 'bg-white translate-x-1'}`}
                />
              </button>
            </div>

            <div className={`p-4 rounded-xl border ${settings.darkMode ? 'bg-blackbean/40 border-[#3F2B1E]' : 'bg-[#FAF6F0] border-[#E5E2DE]'} flex items-start justify-between gap-3`}>
              <div className="flex gap-2">
                <ShieldCheck className="w-5 h-5 text-emerald-600 shrink-0" />
                <div>
                  <p className="text-xs font-sans font-bold text-blackbean dark:text-boho">Local Science Privacy Promise</p>
                  <p className="text-[10px] text-[#5C4A3C] dark:text-boho/70 mt-1 leading-relaxed font-serif">
                    Your briefcase searches, ingredient comparisons, and camera mock images are strictly contained within your browser's private local sandbox. No telemetry cookies are stored.
                  </p>
                </div>
              </div>
            </div>

            <button
              onClick={handleClearHistory}
              className="w-full flex items-center justify-center gap-2 py-3 rounded-xl border border-red-500/35 hover:bg-red-500/10 text-red-600 font-sans font-bold text-xs uppercase tracking-wider transition-all cursor-pointer"
            >
              <Trash2 className="w-4 h-4 text-red-500" />
              Clear Local History & Collections
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
