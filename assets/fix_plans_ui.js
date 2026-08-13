const fs = require('fs');
const path = 'd:/Srinivas/DthWebsite/plans.html';

let content = fs.readFileSync(path, 'utf8');

// Update the generated card class to be fully responsive and interactive
content = content.replace(
  'card.className = "glass-card rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col justify-between h-[340px] hover:shadow-md transition reveal-scale active";',
  'card.className = "glass-card rounded-2xl p-6 shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col justify-between h-full hover:shadow-xl hover:-translate-y-1 duration-300 transition-all group relative overflow-hidden reveal-scale active";'
);

fs.writeFileSync(path, content);
console.log('Fixed cards in plans.html');
