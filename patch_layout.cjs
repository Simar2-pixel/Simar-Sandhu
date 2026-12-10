const fs = require('fs');

const dir = 'src/components/lab/';
const files = fs.readdirSync(dir).filter(f => f.endsWith('.tsx'));

for (const file of files) {
  const filepath = dir + file;
  let content = fs.readFileSync(filepath, 'utf8');
  
  if (content.includes('lg:col-span-4') && !content.includes('order-2')) {
    content = content.replace(/className="lg:col-span-4 /g, 'className="lg:col-span-4 order-2 lg:order-2 ');
  }
  
  if (content.includes('lg:col-span-8') && !content.includes('order-1')) {
    content = content.replace(/className="lg:col-span-8 /g, 'className="lg:col-span-8 order-1 lg:order-1 ');
  }
  
  // also handle CircuitPractical & OpticsPractical if they have similar layouts
  if (content.includes('lg:col-span-3') && !content.includes('order-2')) {
    content = content.replace(/className="lg:col-span-3 /g, 'className="lg:col-span-3 order-2 lg:order-2 ');
  }
  if (content.includes('lg:col-span-9') && !content.includes('order-1')) {
    content = content.replace(/className="lg:col-span-9 /g, 'className="lg:col-span-9 order-1 lg:order-1 ');
  }
  
  fs.writeFileSync(filepath, content);
}
console.log('Layout patched for all lab components');
