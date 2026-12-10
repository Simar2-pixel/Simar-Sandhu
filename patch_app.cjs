const fs = require('fs');
let app = fs.readFileSync('src/App.tsx', 'utf8');

// replace imports
app = app.replace("import Navigation from './components/Navigation';", "import WebsiteHeader from './components/WebsiteHeader';\nimport WebsiteFooter from './components/WebsiteFooter';");

const oldRender = `  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-sans flex transition-colors duration-200">
      
      {/* Navigation drawer (Responsive Sidebar & Bottom Bar) */}
      <Navigation 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'chapters') setSelectedChapterId(null);
        }} 
        theme={theme}
        setTheme={setTheme}
      />

      {/* Main Viewport Container */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Header toolbar */}
        <header className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 py-4 px-6 md:px-8 sticky top-0 flex items-center justify-between z-10 shrink-0 transition-colors duration-200">
          <div className="flex items-center space-x-3.5">
            <div className="w-10 h-10 bg-blue-600/10 dark:bg-blue-600/20 text-blue-600 rounded-xl flex items-center justify-center font-black">
              {activeTab === 'dashboard' && 'H'}
              {activeTab === 'chapters' && 'C'}
              {activeTab === 'calculator' && 'Σ'}
              {activeTab === 'practice' && 'P'}
              {activeTab === 'flashcards' && 'F'}
              {activeTab === 'lab' && 'L'}
              {activeTab === 'favorites' && 'B'}
              {activeTab === 'settings' && 'S'}
            </div>
            <div>
              <h2 className="text-base font-extrabold text-slate-900 dark:text-white capitalize">
                {activeTab === 'favorites' ? 'Bookmarks' : activeTab}
              </h2>
              <p className="text-[10px] text-slate-500 dark:text-slate-400 font-bold uppercase tracking-wider">
                {activeTab === 'dashboard' && 'Hub Overview'}
                {activeTab === 'chapters' && 'Theory & Derivations'}
                {activeTab === 'calculator' && 'Solve-for variables'}
                {activeTab === 'practice' && 'Challenge challenges'}
                {activeTab === 'flashcards' && 'Active recalling'}
                {activeTab === 'lab' && 'Interactive Experiment Lab'}
                {activeTab === 'favorites' && 'Saved studies'}
                {activeTab === 'settings' && 'Configuration Panel'}
              </p>
            </div>
          </div>

          {/* Quick Stats Toolbar (Bookmarks Indicator & Settings) */}
          <div className="flex items-center space-x-3">
            <button
              onClick={() => setActiveTab('favorites')}
              className="p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-750 transition-all flex items-center space-x-1.5"
              aria-label="Bookmarks"
            >
              <Heart className="w-4.5 h-4.5 text-rose-500 fill-rose-500/10" />
              <span className="text-xs font-bold hidden sm:inline">{progress.favorites.chapterIds.length} Saved</span>
            </button>
            <button
              onClick={() => setActiveTab('settings')}
              className="md:hidden p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-750 transition-all"
              aria-label="Settings"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z"></path><circle cx="12" cy="12" r="3"></circle></svg>
            </button>
          </div>
        </header>

        {/* Main Content Area with elegant scrolling */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 bg-slate-50/50 dark:bg-slate-950/20 transition-colors duration-200">
          <div className="max-w-6xl mx-auto">`;

const newRender = `  return (
    <div className="min-h-screen bg-slate-50 dark:bg-[#040814] text-slate-900 dark:text-slate-100 font-sans flex flex-col transition-colors duration-200 overflow-x-hidden selection:bg-blue-500/30">
      
      {/* Subtle Background Pattern */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] dark:opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(var(--slate-900) 1px, transparent 1px), linear-gradient(90deg, var(--slate-900) 1px, transparent 1px)', backgroundSize: '64px 64px' }}></div>
      <div className="fixed inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-blue-100/20 via-slate-50/0 to-slate-50/0 dark:from-blue-900/10 dark:via-[#040814]/0 dark:to-[#040814]/0"></div>

      <WebsiteHeader 
        activeTab={activeTab} 
        setActiveTab={(tab) => {
          setActiveTab(tab);
          if (tab === 'chapters') setSelectedChapterId(null);
        }} 
        theme={theme}
        setTheme={setTheme}
      />

      <main className="flex-1 w-full relative z-0">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 md:py-12">`;

app = app.replace(oldRender, newRender);

const oldFooter = `          </div>
        </main>
      </div>
    </div>
  );
}`;

const newFooter = `          </div>
      </main>

      <WebsiteFooter setActiveTab={setActiveTab} />
    </div>
  );
}`;

app = app.replace(oldFooter, newFooter);

fs.writeFileSync('src/App.tsx', app);
