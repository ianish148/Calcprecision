/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { 
  Calculator as CalculatorIcon, 
  History as HistoryIcon, 
  Settings, 
  X, 
  Minus, 
  Plus, 
  Percent, 
  ChevronRight,
  Monitor,
  Moon,
  Sun
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useCalculator } from './hooks/useCalculator';
import { CalculatorMode } from './types';

export default function App() {
  const [mode, setMode] = useState<CalculatorMode>('Basic');
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [precision, setPrecision] = useState(2);
  const [isSerif, setIsSerif] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.style.setProperty('--font-sans', isSerif ? '"Times New Roman", Times, serif' : 'Inter, sans-serif');
  }, [isSerif]);

  const toggleTheme = () => setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  const { 
    state, 
    handleInput, 
    handleOperator, 
    handleEqual, 
    handleClear, 
    handlePercent, 
    handleToggleSign,
    formatNumber
  } = useCalculator();

  return (
    <div id="app-root" className={`min-h-screen flex flex-col font-sans transition-colors duration-300`}>
      {/* Settings Sidebar Overlay */}
      <AnimatePresence>
        {isSettingsOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSettingsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[100]"
            />
            <motion.div 
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed right-0 top-0 h-full w-full max-w-[320px] bg-surface-bright border-l border-outline-variant/30 z-[101] p-8 shadow-2xl overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-10">
                <h2 className="text-2xl font-semibold text-primary">Settings</h2>
                <button onClick={() => setIsSettingsOpen(false)} className="p-2 hover:bg-surface-light rounded-full text-on-surface">
                  <X size={24} />
                </button>
              </div>

              <div className="space-y-8">
                <section>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 block mb-4">Calculation</label>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Rounding Precision</span>
                      <div className="flex items-center gap-3">
                        <button onClick={() => setPrecision(Math.max(0, precision - 1))} className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center">-</button>
                        <span className="font-mono w-4 text-center">{precision}</span>
                        <button onClick={() => setPrecision(Math.min(8, precision + 1))} className="w-8 h-8 rounded-lg bg-surface-container flex items-center justify-center">+</button>
                      </div>
                    </div>
                  </div>
                </section>

                <section>
                  <label className="text-[10px] font-bold uppercase tracking-widest text-primary/60 block mb-4">Display & Typography</label>
                  <div className="space-y-4">
                    <button 
                      onClick={toggleTheme}
                      className="w-full flex justify-between items-center p-3 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors text-sm"
                    >
                      <span>Theme Mode</span>
                      <div className="flex items-center gap-2 text-primary">
                        {theme === 'dark' ? <Moon size={16} /> : <Sun size={16} />}
                        <span className="capitalize">{theme}</span>
                      </div>
                    </button>
                    <button 
                      onClick={() => setIsSerif(!isSerif)}
                      className="w-full flex justify-between items-center p-3 rounded-xl bg-surface-container hover:bg-surface-container-high transition-colors text-sm"
                    >
                      <span>Classic Typeface</span>
                      <div className={`w-10 h-5 rounded-full relative transition-colors ${isSerif ? 'bg-primary' : 'bg-surface-container-highest'}`}>
                        <motion.div 
                          animate={{ x: isSerif ? 22 : 2 }}
                          className="absolute top-1 left-0 w-3 h-3 bg-white rounded-full shadow-sm"
                        />
                      </div>
                    </button>
                  </div>
                </section>

                <section className="pt-8 border-t border-outline-variant/20">
                  <p className="text-[10px] text-on-surface-variant/40 leading-relaxed italic">
                    CalcPrecision v1.2.0<br />
                    Powered by High-Precision Engine<br />
                    Professional Series 2026
                  </p>
                </section>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Top App Bar */}
      <header className="bg-surface border-b border-outline-variant/30 px-6 py-4 flex justify-between items-center z-50 sticky top-0 shadow-sm">
        <div className="flex items-center gap-6">
          <span className="text-2xl font-semibold text-primary tracking-tight">CalcPrecision</span>
          <nav className="hidden md:flex gap-2">
            {(['Basic', 'Scientific', 'History'] as CalculatorMode[]).map((m) => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`px-4 py-1.5 text-xs font-semibold tracking-wider uppercase transition-all duration-200 border-b-2 ${
                  mode === m 
                  ? 'text-primary border-primary bg-primary/5' 
                  : 'text-on-surface-variant border-transparent hover:text-on-surface hover:bg-surface-bright/50'
                }`}
              >
                {m}
              </button>
            ))}
          </nav>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => setMode(mode === 'History' ? 'Basic' : 'History')}
            className={`p-2.5 rounded-full transition-colors ${mode === 'History' ? 'text-primary bg-primary/10' : 'text-primary hover:bg-surface-bright'}`}
            title="History"
          >
            <HistoryIcon size={20} />
          </button>
          <button 
            onClick={() => setIsSettingsOpen(true)}
            className="p-2.5 rounded-full text-primary hover:bg-surface-bright transition-colors"
            title="Settings"
          >
            <Settings size={20} />
          </button>
        </div>
      </header>

      <main className="flex-grow flex flex-col lg:flex-row items-center justify-center p-6 lg:p-12 gap-12 bg-surface overflow-x-hidden">
        <AnimatePresence mode="wait">
          {mode === 'History' ? (
            <motion.div 
              key="history-mode"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-[500px] bg-surface-container-low rounded-3xl p-8 border border-outline-variant/20 shadow-2xl h-[600px] flex flex-col"
            >
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-primary">Calculation History</h2>
                <button onClick={handleClear} className="text-xs font-bold text-on-surface-variant hover:text-primary transition-colors uppercase tracking-widest">Clear All</button>
              </div>
              <div className="flex-grow overflow-y-auto space-y-4 custom-scrollbar pr-2">
                {state.history.length === 0 ? (
                  <div className="h-full flex flex-col items-center justify-center text-on-surface-variant/40 gap-4">
                    <HistoryIcon size={48} strokeWidth={1} />
                    <p>No history items yet</p>
                  </div>
                ) : (
                  state.history.map((item) => (
                    <div key={item.id} className="bg-surface-container-high p-4 rounded-2xl border border-outline-variant/10">
                      <p className="text-on-surface-variant text-xs mb-1 opacity-60">{item.timestamp.toLocaleTimeString()}</p>
                      <p className="text-on-surface-variant text-sm mb-1">{item.expression}</p>
                      <p className="text-primary text-xl font-bold tracking-tight font-mono">={item.result}</p>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              key="calc-container"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="w-full max-w-[440px] bg-surface-container-low rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] overflow-hidden border border-outline-variant/20 flex flex-col"
            >
              {/* Display Area */}
              <div className="p-8 flex flex-col items-end justify-end space-y-2 min-h-[180px] bg-surface-container-lowest display-inset relative">
                <div className="absolute top-4 left-6">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-primary/40">Mode: {mode}</span>
                </div>
                {/* Expression History */}
                <div className="text-on-surface-variant text-sm font-medium opacity-60 h-6">
                  {state.previousValue && `${formatNumber(state.previousValue, precision)} ${state.operator || ''}`}
                </div>
                {/* Main Readout */}
                <div className="w-full text-right overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div 
                      key={state.displayValue}
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={{
                        visible: { transition: { staggerChildren: 0.04, delayChildren: 0.1 } }
                      }}
                      className="flex justify-end items-baseline"
                    >
                      {formatNumber(state.displayValue, precision).split('').map((char, i) => (
                        <motion.span
                          key={`${state.displayValue}-${i}`}
                          variants={{
                            hidden: { opacity: 0, y: 15, scale: 0.4, rotate: -15, filter: "blur(4px)" },
                            visible: { 
                              opacity: 1, 
                              y: 0, 
                              scale: 1, 
                              rotate: 0,
                              filter: "blur(0px)",
                              transition: { type: "spring", stiffness: 400, damping: 25 }
                            }
                          }}
                          className="text-6xl font-semibold text-on-surface tracking-tighter inline-block font-mono"
                        >
                          {char === ',' ? <span className="mx-[-1px] font-mono">{char}</span> : char}
                        </motion.span>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Keypad */}
              <div className="p-6 bg-surface-container">
                <div className={`grid ${mode === 'Scientific' ? 'grid-cols-5' : 'grid-cols-4'} gap-3 transition-all duration-300`}>
                  {mode === 'Scientific' && (
                    <>
                      <CalcButton label="sin" onClick={() => {}} variant="utility" className="text-sm" />
                      <CalcButton label="cos" onClick={() => {}} variant="utility" className="text-sm" />
                      <CalcButton label="tan" onClick={() => {}} variant="utility" className="text-sm" />
                      <CalcButton label="log" onClick={() => {}} variant="utility" className="text-sm" />
                      <CalcButton label="ln" onClick={() => {}} variant="utility" className="text-sm" />
                    </>
                  )}
                  {/* Utility Row/Row 1 */}
                  <CalcButton label="AC" onClick={handleClear} variant="utility" />
                  <CalcButton label="+/-" onClick={handleToggleSign} variant="utility" />
                  <CalcButton label="%" onClick={() => handleOperator('%')} variant="utility" />
                  <CalcButton icon={<div className="text-2xl font-light">÷</div>} onClick={() => handleOperator('÷')} variant="operator" />
                  {mode === 'Scientific' && <CalcButton label="π" onClick={() => handleInput('3.14159')} variant="utility" />}

                  {/* Row 2 */}
                  <CalcButton label="7" onClick={() => handleInput('7')} />
                  <CalcButton label="8" onClick={() => handleInput('8')} />
                  <CalcButton label="9" onClick={() => handleInput('9')} />
                  <button onClick={() => handleOperator('×')} className="bg-surface-variant text-secondary hover:bg-secondary/10 h-16 rounded-xl flex items-center justify-center font-semibold text-lg key-shadow transition-all duration-150 active:shadow-inner active:shadow-black/50">
                    <div className="text-2xl font-light">×</div>
                  </button>
                  {mode === 'Scientific' && <CalcButton label="e" onClick={() => handleInput('2.71828')} variant="utility" />}

                  {/* Row 3 */}
                  <CalcButton label="4" onClick={() => handleInput('4')} />
                  <CalcButton label="5" onClick={() => handleInput('5')} />
                  <CalcButton label="6" onClick={() => handleInput('6')} />
                  <CalcButton icon={<Minus size={22} />} onClick={() => handleOperator('-')} variant="operator" />
                  {mode === 'Scientific' && <CalcButton label="^" onClick={() => handleOperator('^')} variant="utility" />}

                  {/* Row 4 */}
                  <CalcButton label="1" onClick={() => handleInput('1')} />
                  <CalcButton label="2" onClick={() => handleInput('2')} />
                  <CalcButton label="3" onClick={() => handleInput('3')} />
                  <CalcButton icon={<Plus size={22} />} onClick={() => handleOperator('+')} variant="operator" />
                  {mode === 'Scientific' && <CalcButton label="√" onClick={() => {}} variant="utility" />}

                  {/* Row 5 */}
                  <div className="col-span-2">
                    <CalcButton label="0" onClick={() => handleInput('0')} className="w-full" />
                  </div>
                  <CalcButton label="." onClick={() => handleInput('.')} />
                  <CalcButton label="=" onClick={handleEqual} variant="primary" />
                  {mode === 'Scientific' && <CalcButton label="!" onClick={() => {}} variant="utility" />}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Desktop History Sidebar */}
        <div className="hidden lg:flex flex-col w-[340px] gap-6 self-stretch py-4">
          <div className="flex items-center justify-between px-2">
            <h2 className="text-2xl font-semibold text-primary tracking-tight">Recent History</h2>
            <button className="text-[10px] uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors">Clear</button>
          </div>
          
          <div className="flex-grow space-y-3 overflow-y-auto pr-2 custom-scrollbar">
            <AnimatePresence initial={false}>
              {state.history.length === 0 ? (
                <div className="h-40 flex items-center justify-center border-2 border-dashed border-outline-variant/30 rounded-2xl text-on-surface-variant/40 text-sm">
                  No recent calculations
                </div>
              ) : (
                state.history.map((item) => (
                  <motion.div 
                    key={item.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="bg-surface-container-high border border-outline-variant/30 p-4 rounded-2xl hover:border-primary/50 transition-colors group"
                  >
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-[10px] font-bold text-on-surface-variant/60 uppercase tracking-wider">
                        {item.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      <ChevronRight size={14} className="text-primary/0 group-hover:text-primary transition-all translate-x-4 group-hover:translate-x-0" />
                    </div>
                    <p className="text-on-surface-variant font-medium text-sm mb-1">{item.expression} =</p>
                    <p className="text-primary text-xl font-bold tracking-tight">{item.result}</p>
                  </motion.div>
                ))
              ) }
            </AnimatePresence>
          </div>

          {/* Banner Card */}
          <div className="mt-auto rounded-3xl overflow-hidden relative h-[180px] border border-outline-variant/20 shadow-xl group">
            <img 
              alt="Financial workspace" 
              className="w-full h-full object-cover grayscale opacity-30 group-hover:scale-105 group-hover:opacity-40 transition-all duration-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCp4UhlyBTO4fVLinatav6T00Wyo3dLcEgID93zI0HJZ2ojjSr0g2ZQ1b77KBBR6_OphjYwqoLswdSd_0AZP83GlQRcZKfcqwWkWq5iNHXZkQNrsy1frsHUgvUAys6mDnoD-ixkvMTdYHdWJzAhL57JilCfWN2HYzUy_EB2FMD9u7IQhOiXmNkRmUa_XVVk4s4dtBI4EoX0Gzmj30zNf-ZqCehyrt2TJa-n0fgryVpK-UeH8eot8TaJdP2VoBe3ZZzGJ2T6XMOF4_s"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent flex flex-col justify-end p-6">
              <div className="flex items-center gap-2 mb-1">
                <Monitor size={14} className="text-primary" />
                <span className="text-[11px] font-bold text-primary uppercase tracking-[0.2em]">High Precision Engine</span>
              </div>
              <p className="text-on-surface text-sm font-medium opacity-80">Power User Mode Active</p>
            </div>
          </div>
        </div>
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="lg:hidden fixed bottom-10 left-1/2 -translate-x-1/2 w-[90%] max-w-[400px] z-50 flex justify-around items-center px-6 py-4 bg-surface-container-low/95 backdrop-blur-xl shadow-[0_10px_30px_rgba(0,0,0,0.4)] rounded-3xl border border-outline-variant/30">
        <NavButton 
          active={mode === 'Basic'} 
          onClick={() => setMode('Basic')} 
          icon={<CalculatorIcon size={20} />} 
          label="Basic" 
        />
        <NavButton 
          active={mode === 'Scientific'} 
          onClick={() => setMode('Scientific')} 
          icon={<Percent size={20} />} 
          label="Math" 
        />
        <NavButton 
          active={mode === 'History'} 
          onClick={() => setMode('History')} 
          icon={<HistoryIcon size={20} />} 
          label="History" 
        />
      </nav>
    </div>
  );
}

function CalcButton({ 
  label, 
  icon, 
  onClick, 
  variant = 'numeric',
  className = ''
}: { 
  label?: string; 
  icon?: React.ReactNode; 
  onClick: () => void; 
  variant?: 'numeric' | 'operator' | 'utility' | 'primary';
  className?: string;
}) {
  const variants = {
    numeric: 'bg-surface-bright text-on-surface hover:bg-surface-container-highest active:bg-surface-container-highest',
    operator: 'bg-surface-variant text-secondary hover:bg-secondary/10',
    utility: 'bg-surface-container-highest text-on-surface hover:bg-surface-bright',
    primary: 'bg-primary-container text-on-primary-container hover:brightness-110'
  };

  return (
    <motion.button
      whileTap={{ scale: 0.96, y: 1 }}
      onClick={onClick}
      className={`
        ${variants[variant]} 
        ${className} 
        h-16 rounded-xl flex items-center justify-center font-semibold text-lg key-shadow transition-all duration-150
        active:shadow-inner active:shadow-black/50
      `}
    >
      {icon ? icon : label}
    </motion.button>
  );
}

function NavButton({ 
  active, 
  onClick, 
  icon, 
  label 
}: { 
  active: boolean; 
  onClick: () => void; 
  icon: React.ReactNode; 
  label: string; 
}) {
  return (
    <button 
      onClick={onClick}
      className={`flex flex-col items-center gap-1.5 px-6 py-2 rounded-2xl transition-all duration-300 ${
        active 
        ? 'text-on-primary-container bg-primary-container/20 scale-105' 
        : 'text-on-surface-variant hover:text-primary'
      }`}
    >
      <motion.div
        animate={active ? { scale: [1, 1.2, 1], rotate: [0, 5, -5, 0] } : {}}
      >
        {icon}
      </motion.div>
      <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
    </button>
  );
}
