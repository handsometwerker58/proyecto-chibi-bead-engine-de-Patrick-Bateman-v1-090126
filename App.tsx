
import React, { useState, useRef, useCallback } from 'react';
import { Upload, ImageIcon, Trash2, Zap, Download, Info, ChevronRight, Grid } from 'lucide-react';
import { generateBeadPattern } from './services/geminiService';
import { GridResponse, ProcessingState } from './types';
import BeadGrid from './components/BeadGrid';
import BOMTable from './components/BOMTable';

const App: React.FC = () => {
  const [image, setImage] = useState<string | null>(null);
  const [result, setResult] = useState<GridResponse | null>(null);
  const [state, setState] = useState<ProcessingState>({ status: 'idle' });
  const [zoom, setZoom] = useState(12);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setResult(null);
        setState({ status: 'idle' });
      };
      reader.readAsDataURL(file);
    }
  };

  const processImage = async () => {
    if (!image) return;
    
    setState({ status: 'loading', message: 'Analyzing cinematic details...' });
    try {
      // Remove data:image/jpeg;base64, prefix
      const base64Data = image.split(',')[1];
      const response = await generateBeadPattern(base64Data);
      setResult(response);
      setState({ status: 'success' });
    } catch (error) {
      console.error(error);
      setState({ 
        status: 'error', 
        message: error instanceof Error ? error.message : 'Failed to generate pattern. Please try again.' 
      });
    }
  };

  const clear = () => {
    setImage(null);
    setResult(null);
    setState({ status: 'idle' });
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const downloadJson = () => {
    if (!result) return;
    const blob = new Blob([JSON.stringify(result, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bead-pattern-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white shadow-lg rotate-3">
              <Zap size={24} fill="currentColor" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-gray-900 tracking-tight">ChibiBead <span className="text-indigo-600 italic">Engine</span></h1>
              <p className="text-xs text-gray-500 font-medium">Photo-to-Pixel Sprite Generator</p>
            </div>
          </div>
          <div className="hidden md:flex items-center gap-4 text-sm font-medium text-gray-600">
            <div className="flex items-center gap-1"><Grid size={16} /> 32x32 Grid</div>
            <div className="flex items-center gap-1"><Zap size={16} className="text-yellow-500" /> AI Powered</div>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-6xl mx-auto w-full p-4 md:p-8 space-y-8">
        {!image ? (
          <div className="flex flex-col items-center justify-center min-h-[60vh] text-center space-y-6">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-2xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="relative bg-white p-12 rounded-2xl border-2 border-dashed border-gray-200 hover:border-indigo-400 cursor-pointer transition-all hover:shadow-xl"
              >
                <Upload size={48} className="mx-auto text-indigo-500 mb-4" />
                <h3 className="text-lg font-semibold text-gray-900">Upload Cinematic Photo</h3>
                <p className="text-gray-500 text-sm mt-2 max-w-xs">
                  We'll transform your character into a perfect 32x32 Chibi bead pattern.
                </p>
                <input 
                  type="file" 
                  className="hidden" 
                  ref={fileInputRef} 
                  onChange={handleFileChange}
                  accept="image/*"
                />
              </div>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-2xl mt-8">
               <div className="p-4 bg-white rounded-xl border border-gray-100 flex flex-col items-center gap-2">
                 <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xs font-bold">1</div>
                 <span className="text-xs font-semibold text-gray-700">Upload Photo</span>
               </div>
               <div className="p-4 bg-white rounded-xl border border-gray-100 flex flex-col items-center gap-2">
                 <div className="w-8 h-8 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xs font-bold">2</div>
                 <span className="text-xs font-semibold text-gray-700">AI Processing</span>
               </div>
               <div className="p-4 bg-white rounded-xl border border-gray-100 flex flex-col items-center gap-2">
                 <div className="w-8 h-8 bg-pink-100 text-pink-600 rounded-full flex items-center justify-center text-xs font-bold">3</div>
                 <span className="text-xs font-semibold text-gray-700">Bead Counting</span>
               </div>
               <div className="p-4 bg-white rounded-xl border border-gray-100 flex flex-col items-center gap-2">
                 <div className="w-8 h-8 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xs font-bold">4</div>
                 <span className="text-xs font-semibold text-gray-700">Build Grid</span>
               </div>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left Column: Preview & Controls */}
            <div className="lg:col-span-4 space-y-6">
              <div className="bg-white rounded-2xl p-4 border border-gray-200 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 right-0 p-2">
                   <button 
                     onClick={clear}
                     className="p-2 bg-white/90 hover:bg-red-50 text-red-500 rounded-full shadow-sm transition-colors border"
                   >
                     <Trash2 size={18} />
                   </button>
                </div>
                <img src={image} alt="Original" className="w-full h-auto rounded-lg object-contain bg-gray-50" />
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-sm font-bold text-gray-900 flex items-center gap-2">
                    <ImageIcon size={16} className="text-indigo-500" /> Source Image
                  </span>
                </div>
              </div>

              {!result && (
                <button
                  onClick={processImage}
                  disabled={state.status === 'loading'}
                  className="w-full py-4 px-6 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-xl font-bold shadow-lg shadow-indigo-200 flex items-center justify-center gap-3 transition-all transform hover:-translate-y-1 active:scale-95"
                >
                  {state.status === 'loading' ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                      Processing...
                    </>
                  ) : (
                    <>
                      <Zap size={20} fill="currentColor" />
                      Generate Pattern
                    </>
                  )}
                </button>
              )}

              {state.status === 'error' && (
                <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium">
                  {state.message}
                </div>
              )}

              {result && (
                <div className="space-y-4">
                  <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-xl">
                    <h4 className="text-sm font-bold text-indigo-900 mb-1 flex items-center gap-2">
                      <Info size={16} /> Analysis
                    </h4>
                    <p className="text-sm text-indigo-700 leading-relaxed italic">
                      "{result.description}"
                    </p>
                  </div>
                  
                  <div className="flex flex-col gap-2">
                    <label className="text-xs font-bold text-gray-500 uppercase">Zoom Level</label>
                    <input 
                      type="range" min="8" max="24" value={zoom} 
                      onChange={(e) => setZoom(parseInt(e.target.value))}
                      className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                    />
                  </div>

                  <button
                    onClick={downloadJson}
                    className="w-full py-3 px-4 bg-gray-900 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-black transition-colors"
                  >
                    <Download size={18} />
                    Export Grid Data (JSON)
                  </button>
                </div>
              )}
            </div>

            {/* Right Column: Results Grid & BOM */}
            <div className="lg:col-span-8 space-y-8">
              {result ? (
                <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  <div className="flex flex-col items-center">
                    <div className="flex items-center gap-2 mb-4">
                      <div className="h-px w-8 bg-gray-200" />
                      <span className="pixel-font text-[10px] text-gray-400">VISUALIZATION</span>
                      <div className="h-px w-8 bg-gray-200" />
                    </div>
                    <BeadGrid grid={result.grid} zoom={zoom} />
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
                         BOM <span className="text-gray-400 font-normal text-sm">Bill of Materials</span>
                      </h3>
                      <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-bold rounded-full border border-green-200 uppercase">
                        Optimized
                      </span>
                    </div>
                    <BOMTable bom={result.bom} />
                  </div>
                </div>
              ) : (
                <div className="h-full min-h-[400px] flex flex-col items-center justify-center bg-gray-50 rounded-3xl border-2 border-dashed border-gray-200 text-gray-400 space-y-4">
                   {state.status === 'loading' ? (
                     <div className="flex flex-col items-center gap-6 p-8 text-center max-w-md">
                        <div className="relative">
                          <div className="w-24 h-24 border-8 border-indigo-100 border-t-indigo-500 rounded-full animate-spin"></div>
                          <div className="absolute inset-0 flex items-center justify-center">
                            <Zap size={32} className="text-indigo-500 animate-pulse" />
                          </div>
                        </div>
                        <div className="space-y-2">
                           <p className="text-lg font-bold text-gray-700">Generating Sprite Art</p>
                           <p className="text-sm text-gray-500 italic">"Scaling character to Chibi proportions, mapping colors to Perler palette, and calculating bead counts..."</p>
                        </div>
                     </div>
                   ) : (
                     <div className="text-center p-12">
                        <Grid size={48} className="mx-auto mb-4 opacity-20" />
                        <p className="text-sm font-medium">Your pattern visualization will appear here.</p>
                     </div>
                   )}
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t py-8 mt-12">
        <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-sm text-gray-500 font-medium">
            © 2024 ChibiBead Engine. All patterns are 32x32 sprites.
          </div>
          <div className="flex items-center gap-6">
            <a href="#" className="text-xs font-bold text-gray-400 uppercase tracking-widest hover:text-indigo-600 transition-colors">Documentation</a>
            <a href="#" className="text-xs font-bold text-gray-400 uppercase tracking-widest hover:text-indigo-600 transition-colors">Palette Specs</a>
            <a href="#" className="text-xs font-bold text-gray-400 uppercase tracking-widest hover:text-indigo-600 transition-colors">Community</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
