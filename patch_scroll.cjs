const fs = require('fs');
let content = fs.readFileSync('src/App.tsx', 'utf8');

if (!content.includes('window.scrollTo(0, 0)')) {
  const insertIndex = content.indexOf('return (');
  
  const scrollHook = `
  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0);
    }
  }, [activeTab, selectedChapterId, selectedFormula]);

  `;
  
  content = content.substring(0, insertIndex) + scrollHook + content.substring(insertIndex);
  fs.writeFileSync('src/App.tsx', content);
}
