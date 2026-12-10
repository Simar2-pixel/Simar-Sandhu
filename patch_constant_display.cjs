const fs = require('fs');
let content = fs.readFileSync('src/components/CalculatorView.tsx', 'utf8');

const oldBlock = `<div className="text-[10px] text-slate-500 font-mono mt-0.5">Unit: {v.unit || 'None'}</div>`;
const newBlock = `<div className="text-[10px] text-slate-500 font-mono mt-0.5 flex flex-col gap-0.5">
                        <span>Unit: {v.unit || 'None'}</span>
                        {v.isConstant && (
                          <span className="text-blue-600 dark:text-blue-400 font-bold">Value: {formatScientific(v.defaultValue)}</span>
                        )}
                      </div>`;

content = content.replace(oldBlock, newBlock);
fs.writeFileSync('src/components/CalculatorView.tsx', content);
