const fs = require('fs');

const path = 'd:/Srinivas/DthWebsite/services.html';
let content = fs.readFileSync(path, 'utf8');

const newGrid = `      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- 1. Mobile Recharge -->
        <a href="recharge.html" class="relative rounded-3xl overflow-hidden shadow-lg group hover:shadow-2xl transition duration-500 h-[380px] cursor-pointer block">
          <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80" alt="Mobile Recharge" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" loading="lazy">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
          <div class="absolute bottom-6 left-6 right-6">
            <span class="inline-block px-4 py-1.5 bg-primary-600 text-white text-[11px] font-bold rounded-full mb-3 tracking-wider shadow-md">RECHARGE</span>
            <h3 class="text-2xl font-bold text-white tracking-tight">Mobile Recharge</h3>
          </div>
        </a>
        
        <!-- 2. DTH Recharge -->
        <a href="recharge.html" class="relative rounded-3xl overflow-hidden shadow-lg group hover:shadow-2xl transition duration-500 h-[380px] cursor-pointer block">
          <img src="https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80" alt="DTH Recharge" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" loading="lazy">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
          <div class="absolute bottom-6 left-6 right-6">
            <span class="inline-block px-4 py-1.5 bg-primary-600 text-white text-[11px] font-bold rounded-full mb-3 tracking-wider shadow-md">TV & DTH</span>
            <h3 class="text-2xl font-bold text-white tracking-tight">DTH Recharge</h3>
          </div>
        </a>
        
        <!-- 3. Bill Payments -->
        <a href="recharge.html" class="relative rounded-3xl overflow-hidden shadow-lg group hover:shadow-2xl transition duration-500 h-[380px] cursor-pointer block">
          <img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80" alt="Bill Payments" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" loading="lazy">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
          <div class="absolute bottom-6 left-6 right-6">
            <span class="inline-block px-4 py-1.5 bg-primary-600 text-white text-[11px] font-bold rounded-full mb-3 tracking-wider shadow-md">UTILITIES</span>
            <h3 class="text-2xl font-bold text-white tracking-tight">Bill Payments</h3>
          </div>
        </a>
        
        <!-- 4. FASTag -->
        <a href="recharge.html" class="relative rounded-3xl overflow-hidden shadow-lg group hover:shadow-2xl transition duration-500 h-[380px] cursor-pointer block">
          <img src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80" alt="FASTag Recharge" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" loading="lazy">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
          <div class="absolute bottom-6 left-6 right-6">
            <span class="inline-block px-4 py-1.5 bg-primary-600 text-white text-[11px] font-bold rounded-full mb-3 tracking-wider shadow-md">TOLL PAYMENTS</span>
            <h3 class="text-2xl font-bold text-white tracking-tight">FASTag Reload</h3>
          </div>
        </a>
        
        <!-- 5. AEPS Cashout -->
        <a href="contact.html" class="relative rounded-3xl overflow-hidden shadow-lg group hover:shadow-2xl transition duration-500 h-[380px] cursor-pointer block">
          <img src="https://images.unsplash.com/photo-1563013544-824ae1d704d3?auto=format&fit=crop&w=800&q=80" alt="AEPS Banking" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" loading="lazy">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
          <div class="absolute bottom-6 left-6 right-6">
            <span class="inline-block px-4 py-1.5 bg-primary-600 text-white text-[11px] font-bold rounded-full mb-3 tracking-wider shadow-md">BANKING</span>
            <h3 class="text-2xl font-bold text-white tracking-tight">AEPS Cashout</h3>
          </div>
        </a>
        
        <!-- 6. Money Transfer -->
        <a href="contact.html" class="relative rounded-3xl overflow-hidden shadow-lg group hover:shadow-2xl transition duration-500 h-[380px] cursor-pointer block">
          <img src="https://images.unsplash.com/photo-1616077168712-fc6c788db4af?auto=format&fit=crop&w=800&q=80" alt="Money Transfer" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" loading="lazy">
          <div class="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/20 to-transparent"></div>
          <div class="absolute bottom-6 left-6 right-6">
            <span class="inline-block px-4 py-1.5 bg-primary-600 text-white text-[11px] font-bold rounded-full mb-3 tracking-wider shadow-md">FINANCE</span>
            <h3 class="text-2xl font-bold text-white tracking-tight">Money Transfer</h3>
          </div>
        </a>
      </div>`;

const regex = /<div class="grid lg:grid-cols-2 xl:grid-cols-3 gap-10">[\s\S]*?(?=<\/div>\s*<\/div>\s*<\/section>\s*<!-- ==================== BENEFITS SECTION ==================== -->)/;
const match = content.match(regex);

if (match) {
  content = content.replace(match[0], newGrid + '\\n      ');
  fs.writeFileSync(path, content);
  console.log("Successfully replaced services grid with photo cards");
} else {
  console.log("Could not find the target grid block in services.html");
}
