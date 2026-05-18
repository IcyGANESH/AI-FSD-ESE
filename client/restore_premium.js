import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory() && !file.includes('node_modules')) { 
      results = results.concat(walk(file));
    } else if (file.endsWith('.jsx')) { 
      results.push(file);
    }
  });
  return results;
}

const files = walk('./src');
files.forEach(f => {
  let content = fs.readFileSync(f, 'utf8');
  
  // restore glass
  content = content.replace(/bg-white shadow-md border border-gray-300/g, 'glass');
  
  // restore sidebar hover/active
  content = content.replace(/bg-blue-100 text-blue-700/g, 'bg-white/5');
  content = content.replace(/hover:bg-gray-100 text-gray-700/g, 'hover:bg-white/3');
  
  // restore text colors
  content = content.replace(/text-gray-900/g, 'text-slate-100');
  content = content.replace(/text-gray-800/g, 'text-slate-200');
  content = content.replace(/text-gray-700/g, 'text-slate-300');
  content = content.replace(/text-gray-600/g, 'text-slate-400');
  
  // restore generic rounded
  content = content.replace(/rounded-md/g, 'rounded-xl');
  
  fs.writeFileSync(f, content);
});

console.log('Premium styles restored successfully!');
