const fs = require('fs');
const path = require('path');
const dir = 'd:/Srinivas/DthWebsite';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Regex to find the Plans list item in the footer (identifiable by being next to the Plans text in a li)
  // We'll target specifically the '<li><a href="plans.html" class="hover:text-white transition">Plans</a></li>'
  const target = '<li><a href="plans.html" class="hover:text-white transition">Plans</a></li>';
  const replacement = '<li><a href="plans.html" class="hover:text-white transition">Plans</a></li>\n          <li><a href="operators.html" class="hover:text-white transition">Operators</a></li>';
  
  // Make sure we only add it if it's not already there (which it shouldn't be, but just in case)
  if (content.includes(target) && !content.includes('<li><a href="operators.html" class="hover:text-white transition">Operators</a></li>')) {
    content = content.replace(target, replacement);
    fs.writeFileSync(filePath, content);
  }
});
console.log('Operators added back to footer Quick Links');
