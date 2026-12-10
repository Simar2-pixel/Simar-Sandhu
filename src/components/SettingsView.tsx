import React from 'react';
import { 
  Settings, 
  Trash2, 
  Info, 
  ToggleLeft, 
  ToggleRight, 
  Sun, 
  Moon
} from 'lucide-react';

interface SettingsViewProps {
  theme: 'light' | 'dark';
  setTheme: (theme: 'light' | 'dark') => void;
  onResetProgress: () => void;
  completedCount: number;
}

export default function SettingsView({
  theme,
  setTheme,
  onResetProgress,
  completedCount
}: SettingsViewProps) {
  
  const [dynamicCalculations, setDynamicCalculations] = React.useState(true);

  return (
    <div className="space-y-6 pb-20 md:pb-6 max-w-xl">
      {/* Title */}
      <div>
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 dark:text-white">Settings</h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm font-semibold mt-1">
          Customize your experience and manage local study logs.
        </p>
      </div>

      {/* Main Settings Panel */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl divide-y divide-slate-100 dark:divide-slate-800 overflow-hidden shadow-sm">
        {/* Toggle Theme option */}
        <div className="p-5 flex items-center justify-between">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Dark & Light Mode</h4>
            <p className="text-xs text-slate-500">Enable deep eye-comfort themes.</p>
          </div>
          <button
            onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            className="flex items-center space-x-2 px-4 py-2 bg-slate-50 dark:bg-slate-950 hover:bg-slate-100 dark:hover:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl text-xs font-black text-slate-800 dark:text-slate-200 transition-colors"
          >
            {theme === 'light' ? (
              <>
                <Moon className="w-4 h-4 text-blue-600" />
                <span>Switch to Dark</span>
              </>
            ) : (
              <>
                <Sun className="w-4 h-4 text-orange-500" />
                <span>Switch to Light</span>
              </>
            )}
          </button>
        </div>

        {/* Dynamic Calculations toggle */}
        <div className="p-5 flex items-center justify-between">
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-slate-900 dark:text-white">Dynamic Step Substitution</h4>
            <p className="text-xs text-slate-500">Inject active values inside mathematics explanations.</p>
          </div>
          <button
            onClick={() => setDynamicCalculations(!dynamicCalculations)}
            className="text-slate-500 dark:text-slate-400 transition-colors"
            aria-label="Toggle Dynamic Calculations"
          >
            {dynamicCalculations ? (
              <ToggleRight className="w-11 h-11 text-blue-600 fill-blue-600/10 stroke-[1.5]" />
            ) : (
              <ToggleLeft className="w-11 h-11 text-slate-300 dark:text-slate-700 stroke-[1.5]" />
            )}
          </button>
        </div>
      </div>

      {/* Danger Zone */}
      <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 rounded-3xl p-6 shadow-sm space-y-4">
        <div>
          <h3 className="text-base font-black text-rose-600 dark:text-rose-500">Danger Zone</h3>
          <p className="text-xs text-slate-500 mt-1">This action clears all local progress data permanently.</p>
        </div>
        <button
          onClick={() => {
            if (confirm('Are you absolutely sure you want to reset all progress, favorite folders, and quiz statistics?')) {
              onResetProgress();
              alert('Study logs have been successfully wiped.');
            }
          }}
          className="inline-flex items-center bg-rose-50 hover:bg-rose-100 dark:bg-rose-950/20 dark:hover:bg-rose-950/40 text-rose-600 hover:text-rose-700 dark:text-rose-400 px-5 py-3 rounded-xl text-xs font-black border border-rose-100 dark:border-rose-950/30 transition-all shadow-sm"
        >
          <Trash2 className="w-4 h-4 mr-1.5" />
          Clear Study History
        </button>
      </div>

      {/* Info Card */}
      <div className="bg-slate-50 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800 p-5 rounded-3xl flex items-start space-x-3.5 text-slate-500 dark:text-slate-400 text-xs font-semibold">
        <Info className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
        <div className="space-y-1">
          <p className="text-slate-700 dark:text-slate-300">Physix Version 1.0.0 (Web Platform)</p>
          <p className="leading-relaxed">All studies are stored securely in your web browser's client storage mechanism. They persist across tab and iframe sessions.</p>
        </div>
      </div>
    </div>
  );
}
