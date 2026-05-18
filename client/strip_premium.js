import fs from 'fs';
import path from 'path';

function walk(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(function(file) {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) { 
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
  // strip glass
  content = content.replace(/\bglass\b/g, 'bg-white shadow-md border border-gray-300');
  
  // strip sidebar hover/active
  content = content.replace(/\bg-white\/5\b/g, 'bg-blue-100 text-blue-700');
  content = content.replace(/\bhover:bg-white\/3\b/g, 'hover:bg-gray-100 text-gray-700');
  
  // strip framer-motion
  content = content.replace(/import\s+\{\s*motion\s*\}\s+from\s+'framer-motion';?\n?/g, '');
  content = content.replace(/<motion\.div/g, '<div');
  content = content.replace(/<\/motion\.div>/g, '</div>');
  content = content.replace(/\s*whileHover=\{[^}]+\}\s*/g, ' ');

  // any dark classes
  content = content.replace(/\btext-slate-100\b/g, 'text-gray-900');
  content = content.replace(/\btext-slate-200\b/g, 'text-gray-800');
  content = content.replace(/\btext-slate-300\b/g, 'text-gray-700');
  content = content.replace(/\btext-slate-400\b/g, 'text-gray-600');
  
  // generic rounded
  content = content.replace(/\brounded-xl\b/g, 'rounded-md');
  
  fs.writeFileSync(f, content);
});

console.log('Premium styles stripped successfully!');
