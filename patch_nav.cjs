const fs = require('fs');

let content = fs.readFileSync('src/components/Navigation.tsx', 'utf8');

if (!content.includes('ClipboardList')) {
  content = content.replace("Settings, Bookmark, HelpCircle", "Settings, Bookmark, HelpCircle, ClipboardList");
}

const targetNav = `<button
          onClick={() => setActiveTab('settings')}
          className={\`p-3 rounded-xl transition-all duration-200 \${activeTab === 'settings' ? 'bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'}\`}
          title="Settings"
        >
          <Settings className="w-6 h-6" />
        </button>`;

const replacementNav = `<button
          onClick={() => setActiveTab('settings')}
          className={\`p-3 rounded-xl transition-all duration-200 \${activeTab === 'settings' ? 'bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'}\`}
          title="Settings"
        >
          <Settings className="w-6 h-6" />
        </button>
        <button
          onClick={() => setActiveTab('audit')}
          className={\`p-3 rounded-xl transition-all duration-200 \${activeTab === 'audit' ? 'bg-slate-100 dark:bg-slate-800 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800/50'}\`}
          title="Audit"
        >
          <ClipboardList className="w-6 h-6" />
        </button>`;

if (!content.includes('ClipboardList className=')) {
  content = content.replace(targetNav, replacementNav);
  
  // also add to mobile nav
  const targetMobileNav = `className={\`flex flex-col items-center justify-center w-full h-full space-y-1 \${activeTab === 'settings' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}\`}`;
  
  const replacementMobileNav = `className={\`flex flex-col items-center justify-center w-full h-full space-y-1 \${activeTab === 'settings' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}\`}
          >
            <Settings className={\`w-5 h-5 \${activeTab === 'settings' ? 'animate-pulse-slow' : ''}\`} />
            <span className="text-[10px] font-bold">Settings</span>
          </button>
          
          <button 
            onClick={() => setActiveTab('audit')} 
            className={\`flex flex-col items-center justify-center w-full h-full space-y-1 \${activeTab === 'audit' ? 'text-blue-600 dark:text-blue-400' : 'text-slate-400'}\`}`;
            
  // We can just add it before the settings block, but let's just make it simple.
  content = content.replace(targetMobileNav, replacementMobileNav);
  fs.writeFileSync('src/components/Navigation.tsx', content);
}

