const fs = require('fs');
const path = 'd:/Srinivas/DthWebsite/operators.html';

let content = fs.readFileSync(path, 'utf8');

// Replace the fixed height and basic hover with full height and modern hover effect
content = content.replace(/h-\[360px\] hover:shadow-md transition/g, 'h-full hover:shadow-xl hover:-translate-y-1 duration-300 transition-all group relative overflow-hidden');
content = content.replace(/h-\[340px\] hover:shadow-md transition/g, 'h-full hover:shadow-xl hover:-translate-y-1 duration-300 transition-all group relative overflow-hidden');

// Remove the fixed heights and overflow on the description paragraphs
content = content.replace(/h-24 overflow-hidden mb-4/g, 'mb-6 leading-relaxed flex-grow');
content = content.replace(/h-20 overflow-hidden mb-4/g, 'mb-6 leading-relaxed flex-grow');

// Upgrade the button style slightly to make it pop more on hover
content = content.replace(/hover:bg-primary-100 dark:hover:bg-primary-900\/30 transition text-sm/g, 'hover:bg-primary-500 hover:text-white dark:hover:bg-primary-500 dark:hover:text-white transition-all text-sm mt-auto shadow-sm group-hover:shadow-md');

fs.writeFileSync(path, content);
console.log('Cards updated to modern UI');
