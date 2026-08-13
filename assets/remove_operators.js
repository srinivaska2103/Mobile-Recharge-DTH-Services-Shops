const fs = require('fs');
const path = require('path');
const dir = 'd:/Srinivas/DthWebsite';

const files = fs.readdirSync(dir).filter(f => f.endsWith('.html'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');

  // Remove operators links (from desktop nav, mobile nav, footer)
  // using regex to match the anchor and its wrapper if present
  content = content.replace(/<a[^>]*href="operators\.html"[^>]*>Operators<\/a>\s*/gi, '');
  content = content.replace(/<li>\s*<\/li>\s*/gi, ''); // in case we left empty lis

  if (file === 'recharge.html') {
    // Remove the image
    content = content.replace(/<!-- Recharge Hero Right Side Image -->[\s\S]*?<div class="glass-card/g, '<div class="glass-card');

    // Add footer
    if (!content.includes('Antigravity Team.')) {
      content = content.replace(/<\/main>/, `</main>\n\n  <footer class="mt-auto border-t border-slate-200 dark:border-slate-800 text-center py-6 text-xs text-slate-500 dark:text-slate-400">\n    <p>&copy; 2026 NexRecharge. All Rights Reserved. Designed by Antigravity Team.</p>\n  </footer>`);
    }
  }

  fs.writeFileSync(filePath, content);
});
console.log('Update complete');
