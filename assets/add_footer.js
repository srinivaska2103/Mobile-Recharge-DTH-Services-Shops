const fs = require('fs');
const path = require('path');
const dir = 'd:/Srinivas/DthWebsite';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  // Normalize the copyright string across all existing footers if they exist
  content = content.replace(/&copy;\s*2026\s*NexRecharge\.\s*All\s*Rights\s*Reserved\.\s*Designed\s*by\s*Antigravity\s*Team\./g, '&copy; 2026 NexRecharge. All Rights Reserved.');

  // For the pages that don't have a footer yet, we'll inject it before the scripts
  if (['404.html', 'comingsoon.html', 'login.html', 'signup.html'].includes(file)) {
    if (!content.includes('<footer')) {
      // Remove empty footer placeholder if exists
      content = content.replace(/<!-- Empty Footer Segment[\s\S]*?<\/div>\s*/, '');
      
      const footerHtml = `
  <footer class="mt-auto border-t border-slate-200 dark:border-slate-800 text-center py-6 text-xs text-slate-500 dark:text-slate-400">
    <p>&copy; 2026 NexRecharge. All Rights Reserved.</p>
  </footer>
`;
      // Insert right before <!-- Scripts --> or </body>
      if (content.includes('<!-- Scripts -->')) {
        content = content.replace('<!-- Scripts -->', footerHtml + '\n  <!-- Scripts -->');
      } else {
        content = content.replace('</body>', footerHtml + '\n</body>');
      }
    }
  }

  fs.writeFileSync(filePath, content);
});
console.log('Update complete');
