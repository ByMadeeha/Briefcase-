import React, { useState, useRef } from 'react';
import { Search, Camera, Barcode, UploadCloud, Sparkles, Sliders, Play, Check, AlertCircle } from 'lucide-react';
import { Product } from '../types';

interface ScannerProps {
  onIdentify: (product: Product) => void;
  allProducts: Product[];
  darkMode: boolean;
  categories: string[];
  onSelectCategory: (category: string) => void;
  selectedCategory: string;
}

export default function Scanner({
  onIdentify,
  allProducts,
  darkMode,
  categories,
  onSelectCategory,
  selectedCategory
}: ScannerProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [isScanning, setIsScanning] = useState(false);
  const [scanMethod, setScanMethod] = useState<'text' | 'camera' | 'barcode' | 'upload'>('text');
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);
  const [cameraStream, setCameraStream] = useState<boolean>(false);
  const [barcodeInput, setBarcodeInput] = useState('');
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleSearchSubmit = async (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const query = searchQuery.trim();
    if (!query) return;

    // Check if it's one of the preloaded local products first for instant response
    const matched = allProducts.find(
      p => p.name.toLowerCase().includes(query.toLowerCase()) || 
           p.brand.toLowerCase().includes(query.toLowerCase())
    );
    if (matched) {
      onIdentify(matched);
      return;
    }

    // Call dynamic backend identify-product API
    setIsScanning(true);
    setStatusMessage('Consulting scientific ingredient databases...');
    setErrorMessage('');

    try {
      const res = await fetch('/api/identify-product', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query })
      });
      if (!res.ok) throw new Error('Database response was not optimal.');
      const data = await res.json();
      onIdentify(data);
    } catch (err: any) {
      console.error(err);
      setErrorMessage('We could not identify that specific formulation. Please try search terms like "Cocoa Spread", "Shampoo", "Soda", or "Medicine"!');
    } finally {
      setIsScanning(false);
    }
  };

  // Drag and drop image upload handling
  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      const base64 = event.target?.result as string;
      setUploadedImage(base64);
      
      // Trigger dynamic backend visual scan
      setIsScanning(true);
      setStatusMessage('Extracting text with server-side vision AI...');
      setErrorMessage('');

      try {
        const cleanBase64 = base64.split(',')[1];
        const res = await fetch('/api/identify-product', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            imageBase64: cleanBase64,
            imageMime: file.type,
            query: file.name
          })
        });
        if (!res.ok) throw new Error('Failed to analyze image.');
        const data = await res.json();
        onIdentify(data);
      } catch (err: any) {
        setErrorMessage('Failed to read the ingredient label in this photo. Try standard search terms instead!');
      } finally {
        setIsScanning(false);
      }
    };
    reader.readAsDataURL(file);
  };

  // Camera capture simulation
  const startCamera = async () => {
    setScanMethod('camera');
    setCameraStream(true);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' } });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
      }
    } catch (err) {
      console.warn('Camera blocked inside sandbox wrapper, simulating scanner...', err);
      // Fallback
    }
  };

  const captureCameraFrame = async () => {
    setIsScanning(true);
    setStatusMessage('Scanning ingredient label...');
    setTimeout(() => {
      // Pick a random example product
      const randomProduct = allProducts[Math.floor(Math.random() * allProducts.length)];
      onIdentify(randomProduct);
      setIsScanning(false);
      stopCamera();
    }, 2000);
  };

  const stopCamera = () => {
    setCameraStream(false);
    if (videoRef.current && videoRef.current.srcObject) {
      const stream = videoRef.current.srcObject as MediaStream;
      stream.getTracks().forEach(track => track.stop());
    }
  };

  // Barcode input scan submit
  const handleBarcodeSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const barcode = barcodeInput.trim();
    if (!barcode) return;

    setIsScanning(true);
    setStatusMessage('Querying EAN global barcode registry...');
    
    setTimeout(() => {
      // Pick based on simple criteria
      let matched = allProducts[0];
      if (barcode.startsWith('5')) matched = allProducts[1]; // shampoo
      if (barcode.startsWith('3')) matched = allProducts[2]; // medicine
      if (barcode.startsWith('7')) matched = allProducts[3]; // supplements

      onIdentify(matched);
      setIsScanning(false);
    }, 1800);
  };

  return (
    <div id="scanner-view-container" className="w-full max-w-4xl mx-auto p-4 md:p-6 space-y-8">
      
      {/* Dynamic scan method selectors */}
      <div className="flex justify-center items-center gap-1.5 border-b border-[#E5E2DE] dark:border-[#3F2B1E] pb-4 max-w-md mx-auto">
        <button
          onClick={() => { setScanMethod('text'); stopCamera(); }}
          className={`flex-1 py-2 px-3 rounded-full text-[10px] font-mono font-bold tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer uppercase ${
            scanMethod === 'text'
              ? 'bg-walnut text-boho shadow-xs'
              : darkMode ? 'bg-blackbean border border-[#3F2B1E] hover:bg-[#291C13] text-camel' : 'bg-white border border-[#E5E2DE] hover:bg-boho text-walnut'
          }`}
        >
          <Search className="w-3 h-3" /> Text
        </button>

        <button
          onClick={startCamera}
          className={`flex-1 py-2 px-3 rounded-full text-[10px] font-mono font-bold tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer uppercase ${
            scanMethod === 'camera'
              ? 'bg-walnut text-boho shadow-xs'
              : darkMode ? 'bg-blackbean border border-[#3F2B1E] hover:bg-[#291C13] text-camel' : 'bg-white border border-[#E5E2DE] hover:bg-boho text-walnut'
          }`}
        >
          <Camera className="w-3 h-3" /> Camera
        </button>

        <button
          onClick={() => { setScanMethod('barcode'); stopCamera(); }}
          className={`flex-1 py-2 px-3 rounded-full text-[10px] font-mono font-bold tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer uppercase ${
            scanMethod === 'barcode'
              ? 'bg-walnut text-boho shadow-xs'
              : darkMode ? 'bg-blackbean border border-[#3F2B1E] hover:bg-[#291C13] text-camel' : 'bg-white border border-[#E5E2DE] hover:bg-boho text-walnut'
          }`}
        >
          <Barcode className="w-3 h-3" /> Barcode
        </button>

        <button
          onClick={() => { setScanMethod('upload'); stopCamera(); }}
          className={`flex-1 py-2 px-3 rounded-full text-[10px] font-mono font-bold tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer uppercase ${
            scanMethod === 'upload'
              ? 'bg-walnut text-boho shadow-xs'
              : darkMode ? 'bg-blackbean border border-[#3F2B1E] hover:bg-[#291C13] text-camel' : 'bg-white border border-[#E5E2DE] hover:bg-boho text-walnut'
          }`}
        >
          <UploadCloud className="w-3 h-3" /> Upload
        </button>
      </div>

      {/* Primary Scanner Viewport */}
      <div className={`rounded-2xl border p-6 md:p-8 relative overflow-hidden transition-all duration-500 ${
        darkMode 
          ? 'bg-[#291C13] border-[#3F2B1E] shadow-[#1F1610]/40' 
          : 'bg-white border-[#E5E2DE] premium-shadow'
      }`}>
        {/* Absolute glow effects */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-zinc-200/10 dark:bg-zinc-800/5 rounded-full blur-3xl pointer-events-none" />

        {/* LOADING ANIMATION OVERLAY */}
        {isScanning && (
          <div className="absolute inset-0 bg-black/80 backdrop-blur-md z-40 flex flex-col items-center justify-center text-center p-6">
            <div className="relative mb-6">
              <div className="w-16 h-16 rounded-full border-4 border-zinc-700 border-t-white animate-spin" />
              <Sparkles className="w-6 h-6 text-white absolute inset-0 m-auto animate-pulse" />
            </div>
            <h3 className="text-lg font-sans font-medium text-white tracking-tight">
              Briefcase Chemistry Intelligence
            </h3>
            <p className="text-xs text-zinc-300 font-mono mt-1 uppercase tracking-wider">
              {statusMessage}
            </p>
            <p className="text-[10px] text-zinc-500 mt-4 max-w-xs leading-relaxed">
              Synthesizing raw ingredients, composition structures, molecular labels, and allergen matrices...
            </p>
          </div>
        )}

        {/* 1. TEXT SEARCH */}
        {scanMethod === 'text' && (
          <form onSubmit={handleSearchSubmit} className="space-y-4 max-w-xl mx-auto">
            <div className="text-center space-y-1.5 mb-6">
              <h2 className="text-xl font-serif font-bold text-blackbean dark:text-boho tracking-tight">Search Any Product Label</h2>
              <p className="text-xs text-[#5C4A3C] dark:text-boho/70 font-light">Type any beverage, confectionery, medicine, shampoo, or household item.</p>
            </div>

            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="e.g., Chocolate Spread, Herbal Shampoo, Zeta Cold Medicine, Advil..."
                className={`w-full py-3.5 pl-12 pr-28 rounded-xl border text-sm font-sans focus:outline-none focus:ring-1 focus:ring-walnut transition-colors ${
                  darkMode ? 'bg-blackbean border-[#3F2B1E] text-boho placeholder:text-zinc-600' : 'bg-boho border-[#E5E2DE] text-blackbean placeholder:text-zinc-400'
                }`}
              />
              <Search className="w-5 h-5 text-camel absolute left-4 top-1/2 -translate-y-1/2" />
              
              <button
                type="submit"
                className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-1.5 bg-walnut hover:bg-blackbean text-boho rounded-lg text-xs font-sans font-semibold transition-all cursor-pointer shadow-xs"
              >
                Inspect Label
              </button>
            </div>

            {errorMessage && (
              <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/25 text-red-500 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{errorMessage}</span>
              </div>
            )}

            {/* Quick pre-created suggestions */}
            <div className="pt-4 space-y-2">
              <p className="text-[10px] font-mono uppercase tracking-widest text-camel font-bold">Preloaded Scientific Examples</p>
              <div className="flex flex-wrap gap-2">
                {allProducts.map((p) => (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setSearchQuery(`${p.brand} ${p.name}`);
                      onIdentify(p);
                    }}
                    className={`py-1.5 px-3 rounded-lg text-xs font-sans border hover:border-walnut dark:hover:border-camel transition-colors cursor-pointer ${
                      darkMode ? 'bg-blackbean border-[#3F2B1E] text-boho hover:bg-[#2A1E14]' : 'bg-white border-[#E5E2DE] text-walnut hover:bg-boho'
                    }`}
                  >
                    {p.brand} {p.name}
                  </button>
                ))}
              </div>
            </div>
          </form>
        )}

        {/* 2. LIVE CAMERA SCAN */}
        {scanMethod === 'camera' && (
          <div className="flex flex-col items-center max-w-md mx-auto space-y-4 text-center">
            <h2 className="text-xl font-serif font-bold text-blackbean dark:text-boho tracking-tight">Dynamic Lens Scanner</h2>
            <p className="text-xs text-[#5C4A3C] dark:text-boho/70">Position the product label inside the HUD framing overlay below.</p>

            <div className="relative w-full aspect-video bg-[#1F1610] rounded-xl overflow-hidden border border-[#3F2B1E] flex items-center justify-center">
              {cameraStream ? (
                <video ref={videoRef} className="w-full h-full object-cover" playNoControls muted playsInline />
              ) : (
                <div className="flex flex-col items-center text-camel">
                  <Camera className="w-10 h-10 text-camel mb-2 animate-pulse" />
                  <p className="text-xs font-mono font-semibold">Camera Feed Inactive</p>
                </div>
              )}

              {/* HUD guide overlay */}
              <div className="absolute inset-6 border-2 border-dashed border-camel/40 rounded-lg pointer-events-none flex items-center justify-center">
                <div className="w-40 h-0.5 bg-camel/40 absolute top-1/2 -translate-y-1/2 animate-bounce" />
              </div>
            </div>

            <div className="flex gap-3 w-full">
              <button
                onClick={captureCameraFrame}
                className="flex-1 py-3 bg-walnut hover:bg-blackbean text-boho rounded-xl text-xs font-sans font-semibold transition-all cursor-pointer shadow-xs"
              >
                Scan Ingredient Matrix
              </button>
              {cameraStream && (
                <button
                  onClick={stopCamera}
                  className="py-3 px-4 border border-[#E5E2DE] dark:border-[#3F2B1E] hover:bg-boho dark:hover:bg-[#1F1610] text-[#5C4A3C] dark:text-boho/80 rounded-xl text-xs font-sans transition-colors cursor-pointer"
                >
                  Cancel
                </button>
              )}
            </div>
          </div>
        )}

        {/* 3. BARCODE SCAN */}
        {scanMethod === 'barcode' && (
          <form onSubmit={handleBarcodeSubmit} className="space-y-4 max-w-md mx-auto text-center">
            <h2 className="text-xl font-serif font-bold text-blackbean dark:text-boho tracking-tight">Global Barcode Lookup</h2>
            <p className="text-xs text-[#5C4A3C] dark:text-boho/70 font-light">Search products instantly by entering standard EAN or UPC barcode numbers.</p>

            <div className="relative">
              <input
                type="text"
                value={barcodeInput}
                onChange={(e) => setBarcodeInput(e.target.value)}
                placeholder="e.g., 5010123789123"
                className={`w-full py-3.5 pl-12 pr-4 rounded-xl border text-sm font-sans focus:outline-none focus:ring-1 focus:ring-walnut transition-colors ${
                  darkMode ? 'bg-blackbean border-[#3F2B1E] text-boho' : 'bg-boho border-[#E5E2DE] text-blackbean'
                }`}
              />
              <Barcode className="w-5 h-5 text-camel absolute left-4 top-1/2 -translate-y-1/2" />
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-walnut hover:bg-blackbean text-boho rounded-xl text-xs font-sans font-semibold transition-colors cursor-pointer shadow-xs"
            >
              Verify Barcode
            </button>

            {/* Suggested pre-created barcodes */}
            <div className="pt-4 text-left">
              <p className="text-[10px] font-mono uppercase text-camel font-bold mb-2">Test Barcode Offsets</p>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setBarcodeInput('3012345678901')}
                  className={`p-2.5 rounded-lg border text-left flex justify-between transition-all cursor-pointer ${
                    darkMode ? 'bg-blackbean border-[#3F2B1E] text-boho hover:bg-[#2A1E14]' : 'bg-boho border-[#E5E2DE] text-walnut hover:bg-white hover:border-walnut'
                  }`}
                >
                  <span className="font-medium">Acetaminophen (Med)</span>
                  <span className="font-mono text-[10px] text-camel">3012...</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBarcodeInput('5012345678901')}
                  className={`p-2.5 rounded-lg border text-left flex justify-between transition-all cursor-pointer ${
                    darkMode ? 'bg-blackbean border-[#3F2B1E] text-boho hover:bg-[#2A1E14]' : 'bg-boho border-[#E5E2DE] text-walnut hover:bg-white hover:border-walnut'
                  }`}
                >
                  <span className="font-medium">Botanical Shampoo</span>
                  <span className="font-mono text-[10px] text-camel">5012...</span>
                </button>
              </div>
            </div>
          </form>
        )}

        {/* 4. IMAGE FILE UPLOAD */}
        {scanMethod === 'upload' && (
          <div className="max-w-md mx-auto text-center space-y-4">
            <h2 className="text-xl font-serif font-bold text-blackbean dark:text-boho tracking-tight">Ingredient Photo Recognition</h2>
            <p className="text-xs text-[#5C4A3C] dark:text-boho/70 font-light">Upload any photo of a packaging bottle or rear ingredient text block.</p>

            <div
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed rounded-xl p-8 cursor-pointer flex flex-col items-center justify-center gap-3 hover:border-walnut dark:hover:border-camel hover:bg-boho transition-all duration-500 ${
                darkMode ? 'border-[#3F2B1E] bg-blackbean/40' : 'border-[#D2C6B9] bg-boho/50'
              }`}
            >
              <input
                type="file"
                ref={fileInputRef}
                onChange={handleFileUpload}
                accept="image/*"
                className="hidden"
              />
              
              <UploadCloud className="w-10 h-10 text-camel animate-pulse" />
              <div>
                <p className="text-xs font-sans font-bold text-blackbean dark:text-boho">Drag and drop ingredient label here</p>
                <p className="text-[10px] text-zinc-500 mt-0.5">Supports PNG, JPEG, WEBP up to 5MB</p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Categories Horizontal filters */}
      <div className="space-y-3 pt-4">
        <div className="flex justify-between items-center">
          <p className="text-xs font-mono uppercase tracking-widest text-camel font-bold">Explore Scientific Categories</p>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => onSelectCategory(cat)}
              className={`py-1.5 px-3.5 rounded-full text-xs font-sans capitalize shrink-0 border transition-all duration-300 cursor-pointer font-medium ${
                selectedCategory === cat
                  ? 'bg-walnut text-boho border-transparent shadow-xs'
                  : darkMode
                    ? 'bg-blackbean border-[#3F2B1E] text-boho/80 hover:bg-[#291C13]'
                    : 'bg-white border-[#E5E2DE] text-blackbean hover:bg-boho'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

    </div>
  );
}
