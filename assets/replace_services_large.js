const fs = require('fs');

const path = 'd:/Srinivas/DthWebsite/services.html';
let content = fs.readFileSync(path, 'utf8');

const newGrid = `      <div class="grid lg:grid-cols-2 xl:grid-cols-3 gap-10">
        <!-- 1. Recharge Services -->
        <div class="glass-card rounded-[2rem] shadow-lg border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:-translate-y-2 duration-500 transition-all group overflow-hidden flex flex-col h-full bg-white dark:bg-slate-900/80">
          <div class="h-64 overflow-hidden relative">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10 opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
            <img src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=800&q=80" alt="Mobile Recharge" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" loading="lazy">
            <div class="absolute bottom-6 left-8 right-8 z-20 transform group-hover:-translate-y-2 transition duration-500">
              <h3 class="text-2xl font-bold text-white mb-1">Recharge Services</h3>
              <p class="text-primary-400 text-sm font-medium tracking-wide">PREPAID & POSTPAID</p>
            </div>
          </div>
          <div class="p-8 flex-1 flex flex-col justify-between">
            <p class="text-slate-600 dark:text-slate-300 text-base mb-8 leading-relaxed">Complete prepaid & postpaid recharges for Jio, Airtel, Vi, and BSNL connections. Auto-fetches active plans and updates balance instantly.</p>
            <a href="recharge.html" class="w-full text-center bg-gradient-to-r from-primary-600 to-secondary-500 text-white font-semibold py-3.5 rounded-xl transition block shadow-md hover:shadow-lg hover:from-primary-500 hover:to-secondary-400 transform hover:-translate-y-0.5">Select Service</a>
          </div>
        </div>
        
        <!-- 2. DTH Recharge -->
        <div class="glass-card rounded-[2rem] shadow-lg border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:-translate-y-2 duration-500 transition-all group overflow-hidden flex flex-col h-full bg-white dark:bg-slate-900/80">
          <div class="h-64 overflow-hidden relative">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10 opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
            <img src="https://images.unsplash.com/photo-1593784991095-a205069470b6?auto=format&fit=crop&w=800&q=80" alt="DTH Recharge" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" loading="lazy">
            <div class="absolute bottom-6 left-8 right-8 z-20 transform group-hover:-translate-y-2 transition duration-500">
              <h3 class="text-2xl font-bold text-white mb-1">DTH Recharge</h3>
              <p class="text-primary-400 text-sm font-medium tracking-wide">TV ENTERTAINMENT</p>
            </div>
          </div>
          <div class="p-8 flex-1 flex flex-col justify-between">
            <p class="text-slate-600 dark:text-slate-300 text-base mb-8 leading-relaxed">Direct satellite TV bouquet renewals and channel management for Tata Play, Dish TV, Sun Direct, and d2h.</p>
            <a href="recharge.html" class="w-full text-center bg-gradient-to-r from-primary-600 to-secondary-500 text-white font-semibold py-3.5 rounded-xl transition block shadow-md hover:shadow-lg hover:from-primary-500 hover:to-secondary-400 transform hover:-translate-y-0.5">Select Service</a>
          </div>
        </div>
        
        <!-- 3. Bill Payments -->
        <div class="glass-card rounded-[2rem] shadow-lg border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:-translate-y-2 duration-500 transition-all group overflow-hidden flex flex-col h-full bg-white dark:bg-slate-900/80">
          <div class="h-64 overflow-hidden relative">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10 opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
            <img src="https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=800&q=80" alt="Bill Payments" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" loading="lazy">
            <div class="absolute bottom-6 left-8 right-8 z-20 transform group-hover:-translate-y-2 transition duration-500">
              <h3 class="text-2xl font-bold text-white mb-1">Bill Payments</h3>
              <p class="text-primary-400 text-sm font-medium tracking-wide">UTILITIES & BROADBAND</p>
            </div>
          </div>
          <div class="p-8 flex-1 flex flex-col justify-between">
            <p class="text-slate-600 dark:text-slate-300 text-base mb-8 leading-relaxed">Pay utility bills including electricity, municipal water, piped cooking gas, insurance premiums, and broadband connections.</p>
            <a href="recharge.html" class="w-full text-center bg-gradient-to-r from-primary-600 to-secondary-500 text-white font-semibold py-3.5 rounded-xl transition block shadow-md hover:shadow-lg hover:from-primary-500 hover:to-secondary-400 transform hover:-translate-y-0.5">Select Service</a>
          </div>
        </div>
        
        <!-- 4. FASTag -->
        <div class="glass-card rounded-[2rem] shadow-lg border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:-translate-y-2 duration-500 transition-all group overflow-hidden flex flex-col h-full bg-white dark:bg-slate-900/80">
          <div class="h-64 overflow-hidden relative">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10 opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
            <img src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&w=800&q=80" alt="FASTag Recharge" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" loading="lazy">
            <div class="absolute bottom-6 left-8 right-8 z-20 transform group-hover:-translate-y-2 transition duration-500">
              <h3 class="text-2xl font-bold text-white mb-1">FASTag Toll Payments</h3>
              <p class="text-primary-400 text-sm font-medium tracking-wide">HIGHWAY TOLL TAGS</p>
            </div>
          </div>
          <div class="p-8 flex-1 flex flex-col justify-between">
            <p class="text-slate-600 dark:text-slate-300 text-base mb-8 leading-relaxed">Instantly reload vehicle highway toll tags for NHAI checkpoints. Prevents long lines and handles instant updates.</p>
            <a href="recharge.html" class="w-full text-center bg-gradient-to-r from-primary-600 to-secondary-500 text-white font-semibold py-3.5 rounded-xl transition block shadow-md hover:shadow-lg hover:from-primary-500 hover:to-secondary-400 transform hover:-translate-y-0.5">Select Service</a>
          </div>
        </div>
        
        <!-- 5. AEPS Cashout -->
        <div class="glass-card rounded-[2rem] shadow-lg border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:-translate-y-2 duration-500 transition-all group overflow-hidden flex flex-col h-full bg-white dark:bg-slate-900/80">
          <div class="h-64 overflow-hidden relative">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10 opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
            <img src="https://images.unsplash.com/photo-1563013544-824ae1d704d3?auto=format&fit=crop&w=800&q=80" alt="AEPS Banking" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" loading="lazy">
            <div class="absolute bottom-6 left-8 right-8 z-20 transform group-hover:-translate-y-2 transition duration-500">
              <h3 class="text-2xl font-bold text-white mb-1">AEPS Aadhaar Banking</h3>
              <p class="text-primary-400 text-sm font-medium tracking-wide">CASH WITHDRAWAL & BALANCE</p>
            </div>
          </div>
          <div class="p-8 flex-1 flex flex-col justify-between">
            <p class="text-slate-600 dark:text-slate-300 text-base mb-8 leading-relaxed">Aadhaar Enabled Payment System allows retailers to help local customers withdraw cash, check balance, or print mini statements.</p>
            <a href="contact.html" class="w-full text-center bg-white dark:bg-slate-800 text-primary-600 dark:text-primary-400 border-2 border-slate-200 dark:border-slate-700 font-semibold py-3.5 rounded-xl transition block shadow-sm hover:shadow-md hover:border-primary-500 transform hover:-translate-y-0.5">Inquire Partner</a>
          </div>
        </div>
        
        <!-- 6. Money Transfer -->
        <div class="glass-card rounded-[2rem] shadow-lg border border-slate-100 dark:border-slate-800 hover:shadow-2xl hover:-translate-y-2 duration-500 transition-all group overflow-hidden flex flex-col h-full bg-white dark:bg-slate-900/80">
          <div class="h-64 overflow-hidden relative">
            <div class="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent z-10 opacity-80 group-hover:opacity-100 transition-opacity duration-500"></div>
            <img src="https://images.unsplash.com/photo-1616077168712-fc6c788db4af?auto=format&fit=crop&w=800&q=80" alt="Money Transfer" class="w-full h-full object-cover group-hover:scale-110 transition duration-700" loading="lazy">
            <div class="absolute bottom-6 left-8 right-8 z-20 transform group-hover:-translate-y-2 transition duration-500">
              <h3 class="text-2xl font-bold text-white mb-1">Domestic Money Transfer</h3>
              <p class="text-primary-400 text-sm font-medium tracking-wide">IMPS & NEFT SETTLEMENT</p>
            </div>
          </div>
          <div class="p-8 flex-1 flex flex-col justify-between">
            <p class="text-slate-600 dark:text-slate-300 text-base mb-8 leading-relaxed">Safe IMPS/NEFT money remittance directly into any active bank account in India. Settles in seconds.</p>
            <a href="contact.html" class="w-full text-center bg-white dark:bg-slate-800 text-primary-600 dark:text-primary-400 border-2 border-slate-200 dark:border-slate-700 font-semibold py-3.5 rounded-xl transition block shadow-sm hover:shadow-md hover:border-primary-500 transform hover:-translate-y-0.5">Inquire Partner</a>
          </div>
        </div>
      </div>`;

// Replace from '<div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">' to '<!-- ==================== BENEFITS SECTION ===================='
const regex = /<div class="grid (?:md|lg):grid-cols-\d.*?>[\s\S]*?(?=<\/div>\s*<\/div>\s*<\/section>\s*<!-- ==================== BENEFITS SECTION ==================== -->)/;
const match = content.match(regex);

if (match) {
  content = content.replace(match[0], newGrid + '\\n      ');
  fs.writeFileSync(path, content);
  console.log("Successfully replaced services grid with large modern cards");
} else {
  console.log("Could not find the target grid block in services.html");
}
