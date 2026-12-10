const fs = require('fs');
let content = fs.readFileSync('src/components/CalculatorView.tsx', 'utf8');

content = content.replace(/xl:flex-row/g, 'lg:flex-row');
content = content.replace(/xl:w-5\/12/g, 'lg:w-5/12');
content = content.replace(/xl:w-7\/12/g, 'lg:w-7/12');

fs.writeFileSync('src/components/CalculatorView.tsx', content);
