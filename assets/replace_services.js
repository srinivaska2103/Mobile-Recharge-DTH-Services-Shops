const fs = require('fs');

const path = 'd:/Srinivas/DthWebsite/services.html';
let content = fs.readFileSync(path, 'utf8');

const newGrid = `      <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        <!-- 1. Recharge Services -->
        <div class="glass-card rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 duration-300 transition-all group overflow-hidden flex flex-col h-full bg-white dark:bg-slate-800">
          <div class="h-48 overflow-hidden relative">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
            <img src="assets/s1" alt="Mobile Recharge" class="w-full h-full object-cover group-hover:scale-110 transition duration-500" loading="lazy">
            <h3 class="absolute bottom-4 left-6 text-xl font-bold text-white z-20">Recharge Services</h3>
          </div>
          <div class="p-6 flex-1 flex flex-col justify-between">
            <p class="text-slate-600 dark:text-slate-300 text-sm mb-6">Complete prepaid & postpaid recharges for Jio, Airtel, Vi, and BSNL connections. Auto-fetches active plans and updates balance instantly.</p>
            <a href="recharge.html" class="w-full text-center bg-gradient-to-r from-primary-600 to-secondary-500 text-white font-medium py-2.5 rounded-xl transition block text-sm shadow hover:shadow-lg">Select Service</a>
          </div>
        </div>
        
        <!-- 2. DTH Recharge -->
        <div class="glass-card rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 duration-300 transition-all group overflow-hidden flex flex-col h-full bg-white dark:bg-slate-800">
          <div class="h-48 overflow-hidden relative">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
            <img src="assets/s2" alt="DTH Recharge" class="w-full h-full object-cover group-hover:scale-110 transition duration-500" loading="lazy">
            <h3 class="absolute bottom-4 left-6 text-xl font-bold text-white z-20">DTH Recharge</h3>
          </div>
          <div class="p-6 flex-1 flex flex-col justify-between">
            <p class="text-slate-600 dark:text-slate-300 text-sm mb-6">Direct satellite TV bouquet renewals and channel management for Tata Play, Dish TV, Sun Direct, and d2h.</p>
            <a href="recharge.html" class="w-full text-center bg-gradient-to-r from-primary-600 to-secondary-500 text-white font-medium py-2.5 rounded-xl transition block text-sm shadow hover:shadow-lg">Select Service</a>
          </div>
        </div>
        
        <!-- 3. Bill Payments -->
        <div class="glass-card rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 duration-300 transition-all group overflow-hidden flex flex-col h-full bg-white dark:bg-slate-800">
          <div class="h-48 overflow-hidden relative">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
            <img src="assets/s3" alt="Bill Payments" class="w-full h-full object-cover group-hover:scale-110 transition duration-500" loading="lazy">
            <h3 class="absolute bottom-4 left-6 text-xl font-bold text-white z-20">Bill Payments</h3>
          </div>
          <div class="p-6 flex-1 flex flex-col justify-between">
            <p class="text-slate-600 dark:text-slate-300 text-sm mb-6">Pay utility bills including electricity, municipal water, piped cooking gas, insurance premiums, and broadband connections.</p>
            <a href="recharge.html" class="w-full text-center bg-gradient-to-r from-primary-600 to-secondary-500 text-white font-medium py-2.5 rounded-xl transition block text-sm shadow hover:shadow-lg">Select Service</a>
          </div>
        </div>
        
        <!-- 4. FASTag -->
        <div class="glass-card rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 duration-300 transition-all group overflow-hidden flex flex-col h-full bg-white dark:bg-slate-800">
          <div class="h-48 overflow-hidden relative">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
            <img src="assets/s4" alt="FASTag Recharge" class="w-full h-full object-cover group-hover:scale-110 transition duration-500" loading="lazy">
            <h3 class="absolute bottom-4 left-6 text-xl font-bold text-white z-20">FASTag Toll Payments</h3>
          </div>
          <div class="p-6 flex-1 flex flex-col justify-between">
            <p class="text-slate-600 dark:text-slate-300 text-sm mb-6">Instantly reload vehicle highway toll tags for NHAI checkpoints. Prevents long lines and handles instant updates.</p>
            <a href="recharge.html" class="w-full text-center bg-gradient-to-r from-primary-600 to-secondary-500 text-white font-medium py-2.5 rounded-xl transition block text-sm shadow hover:shadow-lg">Select Service</a>
          </div>
        </div>
        
        <!-- 5. AEPS Cashout -->
        <div class="glass-card rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 duration-300 transition-all group overflow-hidden flex flex-col h-full bg-white dark:bg-slate-800">
          <div class="h-48 overflow-hidden relative">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
            <img src="assets/s5" alt="AEPS Banking" class="w-full h-full object-cover group-hover:scale-110 transition duration-500" loading="lazy">
            <h3 class="absolute bottom-4 left-6 text-xl font-bold text-white z-20">AEPS Aadhaar Banking</h3>
          </div>
          <div class="p-6 flex-1 flex flex-col justify-between">
            <p class="text-slate-600 dark:text-slate-300 text-sm mb-6">Aadhaar Enabled Payment System allows retailers to help local customers withdraw cash, check balance, or print mini statements.</p>
            <a href="contact.html" class="w-full text-center bg-white dark:bg-slate-800 text-primary-600 dark:text-primary-400 border border-slate-200 dark:border-slate-700 font-medium py-2.5 rounded-xl transition block text-sm shadow-sm hover:shadow-md hover:border-primary-500">Inquire Partner</a>
          </div>
        </div>
        
        <!-- 6. Money Transfer -->
        <div class="glass-card rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 hover:shadow-xl hover:-translate-y-1 duration-300 transition-all group overflow-hidden flex flex-col h-full bg-white dark:bg-slate-800">
          <div class="h-48 overflow-hidden relative">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent z-10"></div>
            <img src="assets/s6" alt="Money Transfer" class="w-full h-full object-cover group-hover:scale-110 transition duration-500" loading="lazy">
            <h3 class="absolute bottom-4 left-6 text-xl font-bold text-white z-20">Domestic Money Transfer</h3>
          </div>
          <div class="p-6 flex-1 flex flex-col justify-between">
            <p class="text-slate-600 dark:text-slate-300 text-sm mb-6">Safe IMPS/NEFT money remittance directly into any active bank account in India. Settles in seconds.</p>
            <a href="contact.html" class="w-full text-center bg-white dark:bg-slate-800 text-primary-600 dark:text-primary-400 border border-slate-200 dark:border-slate-700 font-medium py-2.5 rounded-xl transition block text-sm shadow-sm hover:shadow-md hover:border-primary-500">Inquire Partner</a>
          </div>
        </div>
      </div>`;

// Replace from '<div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">' to '<!-- ==================== BENEFITS SECTION ===================='
const regex = /<div class="grid md:grid-cols-2 lg:grid-cols-4 gap-8">[\s\S]*?(?=<\/div>\s*<\/div>\s*<\/section>\s*<!-- ==================== BENEFITS SECTION ==================== -->)/;
const match = content.match(regex);

if (match) {
  content = content.replace(match[0], newGrid + '\\n      ');
  fs.writeFileSync(path, content);
  console.log("Successfully replaced services grid");
} else {
  console.log("Could not find the target grid block in services.html");
}
