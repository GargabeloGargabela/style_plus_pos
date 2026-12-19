// =========================================================================
    // 1. STATE & STORAGE
    // =========================================================================
    const STORAGE_KEY = 'styleplus_pwa_state_v2';
    const FB_CONFIG_KEY = 'styleplus_firebase_config_v1';

    const DEFAULT_STATE = {
      settings: {
        storeName: 'ستايل بلس للملابس',
        phone: '01012345678',
        address: 'الجيزة - شارع الهرم الرئيسي',
        footerNote: 'الاستبدال والاسترجاع خلال 14 يوماً بالفاتورة وبحالة الشراء.',
        logoDataUrl: ''
      },
      categories: ['تيشيرتات', 'بناطيل', 'قمصان', 'شتوي', 'جواكت'],
      products: [
        { id: 'p1', sku: 'ST-101', name: 'تيشيرت قطن أوفر سايز', category: 'تيشيرتات', size: 'L', color: 'أسود', supplierName: 'مصنع النيل للملابس', buyPrice: 220, sellPrice: 380, stock: 24 },
        { id: 'p2', sku: 'ST-102', name: 'بنطلون جينز سليم فيت', category: 'بناطيل', size: '32', color: 'أزرق غامق', supplierName: 'شركة الدلتا جينز', buyPrice: 390, sellPrice: 650, stock: 15 },
        { id: 'p3', sku: 'ST-103', name: 'قميص كتان صيفي', category: 'قمصان', size: 'XL', color: 'أبيض', supplierName: 'مصنع النيل للملابس', buyPrice: 280, sellPrice: 490, stock: 12 },
        { id: 'p4', sku: 'ST-104', name: 'هودي شتوي مبطن', category: 'شتوي', size: 'M', color: 'رمادي', supplierName: 'مصنع النيل للملابس', buyPrice: 420, sellPrice: 720, stock: 8 },
        { id: 'p5', sku: 'ST-105', name: 'جاكيت دنيم كلاسيك', category: 'جواكت', size: 'L', color: 'أزرق فاتح', supplierName: 'شركة الدلتا جينز', buyPrice: 550, sellPrice: 920, stock: 5 }
      ],
      suppliers: [
        { id: 'sup1', name: 'مصنع النيل للملابس', phone: '01122334455', debt: 0 },
        { id: 'sup2', name: 'شركة الدلتا جينز', phone: '01233445566', debt: 2500 }
      ],
      purchases: [
        {
          id: 'pur1',
          date: '2026-12-01',
          supplierId: 'sup1',
          supplierName: 'مصنع النيل للملابس',
          items: [{ productId: 'p1', name: 'تيشيرت قطن أوفر سايز', qty: 20, unitCost: 220 }, { productId: 'p3', name: 'قميص كتان صيفي', qty: 12, unitCost: 280 }],
          itemsCount: 32,
          total: 7760,
          paid: 7760,
          remaining: 0,
          paymentStatus: 'paid',
          note: 'تيشيرت قطن أوفر سايز (20) + قميص كتان صيفي (12)'
        },
        {
          id: 'pur2',
          date: '2026-12-04',
          supplierId: 'sup2',
          supplierName: 'شركة الدلتا جينز',
          items: [{ productId: 'p2', name: 'بنطلون جينز سليم فيت', qty: 10, unitCost: 390 }],
          itemsCount: 10,
          total: 3900,
          paid: 1400,
          remaining: 2500,
          paymentStatus: 'credit',
          note: 'بنطلون جينز سليم فيت (10)'
        }
      ],
      customers: [
        { id: 'c1', name: 'أحمد محمود', phone: '01098765432', totalSpent: 1030, debt: 200, lastVisit: '2026-12-05' },
        { id: 'c2', name: 'سارة علي', phone: '01155667788', totalSpent: 650, debt: 0, lastVisit: '2026-12-06' }
      ],
      sales: [
        {
          id: 'INV-1001',
          date: '2026-12-05',
          customerId: 'c1',
          customerName: 'أحمد محمود',
          customerPhone: '01098765432',
          sellerRole: 'seller',
          items: [
            { productId: 'p1', name: 'تيشيرت قطن أوفر سايز', qty: 1, price: 380 },
            { productId: 'p2', name: 'بنطلون جينز سليم فيت', qty: 1, price: 650 }
          ],
          subtotal: 1030,
          discount: 0,
          total: 1030,
          paid: 830,
          remaining: 200
        }
      ],
      expenses: [
        { id: 'e1', date: '2026-12-01', category: 'مشتريات بضاعة', title: 'فاتورة شراء: مصنع النيل للملابس', amount: 7760, type: 'expense' },
        { id: 'e2', date: '2026-12-02', category: 'كهرباء', title: 'فاتورة كهرباء شهر ديسمبر', amount: 1450, type: 'expense' },
        { id: 'e3', date: '2026-12-03', category: 'مياه', title: 'فاتورة مياه المحل', amount: 220, type: 'expense' },
        { id: 'e4', date: '2026-12-04', category: 'مشتريات بضاعة', title: 'دفعة شراء: شركة الدلتا جينز', amount: 1400, type: 'expense' },
        { id: 'e5', date: '2026-12-05', category: 'مبيعات', title: 'تحصيل فاتورة INV-1001 - أحمد محمود', amount: 830, type: 'income' }
      ],
      staff: [
        { id: 'st1', name: 'كريم حسن', roleTitle: 'مدير محل', baseSalary: 7500, advances: 500, paidThisMonth: 2000, lastPaid: '2026-12-04' },
        { id: 'st2', name: 'يوسف طارق', roleTitle: 'بائع / كاشير', baseSalary: 5000, advances: 300, paidThisMonth: 0, lastPaid: '' }
      ]
    };

    let state = loadState();
    let currentRole = null;
    let currentTab = 'pos';
    let cart = [];
    let financeChartInstance = null;
    let activeQrScanner = null;

    const uiFilters = {
      posSearch: '',
      posCategory: 'الكل',
      invSearch: '',
      invCategory: 'الكل',
      qrSearch: '',
      qrCategory: 'الكل',
      qrSelected: {},
      purSubTab: 'invoices', // 'invoices' | 'suppliers'
      purSearch: '',
      colSearch: '',
      finSearch: '',
      finType: 'all',
      crmSearch: ''
    };

    function loadState() {
      try {
        const raw = localStorage.getItem(STORAGE_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (!Array.isArray(parsed.categories)) {
            parsed.categories = [...new Set([...DEFAULT_STATE.categories, ...(parsed.products || []).map(p => p.category)])];
          }
          (parsed.suppliers || []).forEach(s => { if (typeof s.debt !== 'number') s.debt = 0; });
          (parsed.staff || []).forEach(st => { if (typeof st.paidThisMonth !== 'number') st.paidThisMonth = 0; });
          return parsed;
        }
      } catch (e) {}
      return JSON.parse(JSON.stringify(DEFAULT_STATE));
    }

    function saveState() {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch (e) {}
    }

    function fmtEGP(num) {
      return Number(num || 0).toLocaleString('en-US') + ' ج.م';
    }

    function todayStr() {
      return new Date().toISOString().slice(0, 10);
    }

    function esc(str) {
      return String(str ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
    }

    function normalizeEgyptPhone(phone) {
      let clean = String(phone || '').replace(/\D/g, '');
      if (clean.startsWith('0')) clean = '20' + clean.slice(1);
      else if (!clean.startsWith('20') && clean.length === 10) clean = '20' + clean;
      return clean;
    }

    function showToast(msg, type = 'success') {
      const container = document.getElementById('toast-container');
      const el = document.createElement('div');
      const colors = type === 'error' ? 'bg-rose-600 text-white' : type === 'info' ? 'bg-slate-800 text-white' : 'bg-emerald-600 text-white';
      el.className = `${colors} px-4 py-3 rounded-2xl shadow-xl text-sm font-bold flex items-center justify-between gap-2 pointer-events-auto transition-all`;
      el.innerHTML = `<span>${esc(msg)}</span>`;
      container.appendChild(el);
      setTimeout(() => {
        el.style.opacity = '0';
        setTimeout(() => el.remove(), 250);
      }, 2800);
    }

    // Bulletproof A4 PDF Generator (fixes blank pages on mobile/modals)
    async function generateA4PdfBlob(elementId) {
      const srcEl = document.getElementById(elementId);
      if (!srcEl || !window.html2canvas || !window.jspdf) return null;
      if (document.fonts && document.fonts.ready) {
        try { await document.fonts.ready; } catch (e) {}
      }
      const host = document.createElement('div');
      host.style.cssText = 'position:fixed;left:-9999px;top:0;width:794px;background:#ffffff;padding:24px;z-index:-1;direction:rtl;';
      const clone = srcEl.cloneNode(true);
      clone.style.width = '100%';
      clone.style.maxWidth = '746px';
      clone.style.margin = '0 auto';
      clone.style.boxShadow = 'none';
      clone.style.border = 'none';
      host.appendChild(clone);
      document.body.appendChild(host);
      await new Promise(r => setTimeout(r, 120));
      try {
        const canvas = await html2canvas(host, {
          scale: 1.5,
          useCORS: true,
          backgroundColor: '#ffffff',
          scrollX: 0,
          scrollY: 0,
          windowWidth: 794
        });
        const imgData = canvas.toDataURL('image/jpeg', 0.95);
        const { jsPDF } = window.jspdf;
        const pdf = new jsPDF({ orientation: 'p', unit: 'mm', format: 'a4' });
        const pdfW = pdf.internal.pageSize.getWidth();
        const pdfH = (canvas.height * pdfW) / canvas.width;
        pdf.addImage(imgData, 'JPEG', 0, 0, pdfW, Math.min(pdfH, pdf.internal.pageSize.getHeight()));
        return pdf;
      } finally {
        host.remove();
      }
    }

    // =========================================================================
    // 2. NAVIGATION & RBAC
    // =========================================================================
    const ALL_TABS = [
      { id: 'pos', label: 'البيع والفواتير', shortLabel: 'البيع', icon: 'shopping-bag', title: 'نقطة البيع (POS)', subtitle: 'إصدار الفواتير A4 وخصم المخزون تلقائياً', roles: ['owner', 'manager', 'seller'] },
      { id: 'inventory', label: 'المخزن وطباعة QR', shortLabel: 'المخزن', icon: 'package', title: 'المخزن وملصقات QR', subtitle: 'إدارة القطع والأقسام وطباعة ورق A4', roles: ['owner', 'manager'] },
      { id: 'purchases', label: 'المشتريات والموردين', shortLabel: 'المشتريات', icon: 'truck', title: 'المشتريات وحسابات الموردين', subtitle: 'فواتير متعددة الأصناف وسداد الآجل للموردين', roles: ['owner', 'manager'] },
      { id: 'collections', label: 'التحصيلات (الآجل)', shortLabel: 'التحصيلات', icon: 'wallet', title: 'قسم التحصيلات', subtitle: 'متابعة مديونيات العملاء وتسجيل الدفعات', roles: ['owner', 'manager'] },
      { id: 'finance', label: 'الماليات والرواتب', shortLabel: 'الماليات', icon: 'bar-chart-3', title: 'الماليات والمصاريف والرواتب', subtitle: 'الإيرادات، المصروفات، وسُلف ودفعات الرواتب', roles: ['owner', 'manager'] },
      { id: 'crm', label: 'العملاء والواتساب', shortLabel: 'واتساب', icon: 'message-circle', title: 'العملاء وحملات الواتساب', subtitle: 'إدارة العملاء وإرسال العروض والخصومات', roles: ['owner', 'manager'] },
      { id: 'settings', label: 'إعدادات المحل', shortLabel: 'الإعدادات', icon: 'settings', title: 'إعدادات المحل والنظام', subtitle: 'اللوجو، بيانات الفاتورة، وربط Firebase', roles: ['owner'] }
    ];

    function getAllowedTabs() {
      return ALL_TABS.filter(t => t.roles.includes(currentRole));
    }

    function roleLabel(role) {
      if (role === 'owner') return 'صاحب المحل';
      if (role === 'manager') return 'مدير المحل';
      return 'بائع / كاشير';
    }

    function loginAs(role) {
      currentRole = role;
      cart = [];
      currentTab = getAllowedTabs()[0].id;
      document.getElementById('auth-screen').classList.add('hidden');
      document.getElementById('app-shell').classList.remove('hidden');
      syncBranding();
      renderNavigation();
      renderCurrentTab();
      showToast(`تم الدخول بحساب: ${roleLabel(role)}`);
    }

    function logout() {
      currentRole = null;
      document.getElementById('app-shell').classList.add('hidden');
      document.getElementById('auth-screen').classList.remove('hidden');
      lucide.createIcons();
    }

    function syncBranding() {
      const s = state.settings;
      document.getElementById('auth-store-name').textContent = s.storeName;
      document.getElementById('sidebar-store-name').textContent = s.storeName;
      document.getElementById('sidebar-role-badge').textContent = roleLabel(currentRole);
      document.getElementById('mobile-role-badge').textContent = roleLabel(currentRole);

      const logoHtml = s.logoDataUrl
        ? `<img src="${esc(s.logoDataUrl)}" class="w-full h-full object-cover" alt="Logo" />`
        : `<i data-lucide="shirt" class="w-5 h-5"></i>`;

      document.getElementById('sidebar-logo').innerHTML = logoHtml;
      document.getElementById('mobile-header-logo').innerHTML = logoHtml;
      document.getElementById('auth-logo-box').innerHTML = s.logoDataUrl
        ? `<img src="${esc(s.logoDataUrl)}" class="w-full h-full object-cover" alt="Logo" />`
        : `<i data-lucide="shirt" class="w-8 h-8"></i>`;
    }

    function renderNavigation() {
      const allowed = getAllowedTabs();
      document.getElementById('desktop-nav').innerHTML = allowed.map(t => {
        const active = t.id === currentTab;
        return `
          <button data-nav-tab="${t.id}" class="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-semibold transition ${active ? 'bg-indigo-600 text-white shadow-md shadow-indigo-900/30' : 'text-slate-300 hover:bg-slate-800 hover:text-white'}">
            <i data-lucide="${t.icon}" class="w-4 h-4 shrink-0"></i>
            <span class="truncate">${t.label}</span>
          </button>
        `;
      }).join('');

      const mobileNav = document.getElementById('mobile-bottom-nav');
      if (allowed.length <= 4) {
        mobileNav.innerHTML = allowed.map(t => {
          const active = t.id === currentTab;
          return `
            <button data-nav-tab="${t.id}" class="flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl transition ${active ? 'text-indigo-600 font-bold' : 'text-slate-500'}">
              <i data-lucide="${t.icon}" class="w-5 h-5 mb-0.5"></i>
              <span class="text-[11px] truncate">${t.shortLabel}</span>
            </button>
          `;
        }).join('');
      } else {
        const primaryTabs = allowed.slice(0, 4);
        const extraTabs = allowed.slice(4);
        const isExtraActive = extraTabs.some(t => t.id === currentTab);
        mobileNav.innerHTML = primaryTabs.map(t => {
          const active = t.id === currentTab;
          return `
            <button data-nav-tab="${t.id}" class="flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl transition ${active ? 'text-indigo-600 font-bold' : 'text-slate-500'}">
              <i data-lucide="${t.icon}" class="w-5 h-5 mb-0.5"></i>
              <span class="text-[11px] truncate">${t.shortLabel}</span>
            </button>
          `;
        }).join('') + `
          <button id="btn-mobile-more" class="flex-1 flex flex-col items-center justify-center py-1.5 rounded-xl transition ${isExtraActive ? 'text-indigo-600 font-bold' : 'text-slate-500'}">
            <i data-lucide="layout-grid" class="w-5 h-5 mb-0.5"></i>
            <span class="text-[11px]">المزيد</span>
          </button>
        `;
        document.getElementById('mobile-more-items').innerHTML = extraTabs.map(t => {
          const active = t.id === currentTab;
          return `
            <button data-nav-tab="${t.id}" class="flex items-center gap-2.5 p-3 rounded-2xl border text-right transition ${active ? 'border-indigo-500 bg-indigo-50 text-indigo-700 font-bold' : 'border-slate-200 text-slate-700'}">
              <i data-lucide="${t.icon}" class="w-5 h-5 shrink-0"></i>
              <span class="text-xs font-bold">${t.label}</span>
            </button>
          `;
        }).join('');
      }
      lucide.createIcons();
    }

    function switchTab(tabId) {
      if (!getAllowedTabs().some(t => t.id === tabId)) return;
      currentTab = tabId;
      document.getElementById('mobile-more-sheet').classList.add('hidden');
      renderNavigation();
      renderCurrentTab();
    }

    function renderCurrentTab() {
      const tabObj = ALL_TABS.find(t => t.id === currentTab);
      if (tabObj) {
        document.getElementById('page-title').textContent = tabObj.title;
        document.getElementById('page-subtitle').textContent = tabObj.subtitle;
      }
      const main = document.getElementById('main-content');
      if (currentTab === 'pos') renderPOS(main);
      else if (currentTab === 'inventory') renderInventory(main);
      else if (currentTab === 'purchases') renderPurchases(main);
      else if (currentTab === 'collections') renderCollections(main);
      else if (currentTab === 'finance') renderFinance(main);
      else if (currentTab === 'crm') renderCRM(main);
      else if (currentTab === 'settings') renderSettings(main);
      lucide.createIcons();
    }

    // =========================================================================
    // 3. MODAL & CONFIRMATION SYSTEM
    // =========================================================================
    function stopActiveScanner() {
      if (activeQrScanner) {
        try {
          activeQrScanner.stop().then(() => activeQrScanner.clear()).catch(() => {});
        } catch (e) {}
        activeQrScanner = null;
      }
    }

    function openModal(title, htmlContent) {
      stopActiveScanner();
      document.getElementById('modal-title').textContent = title;
      document.getElementById('modal-body').innerHTML = htmlContent;
      document.getElementById('app-modal').classList.remove('hidden');
      lucide.createIcons();
    }

    function closeModal() {
      stopActiveScanner();
      document.getElementById('app-modal').classList.add('hidden');
      document.getElementById('modal-body').innerHTML = '';
    }

    function openConfirmModal(title, message, onConfirm) {
      openModal(title, `
        <div class="space-y-4">
          <p class="text-sm text-slate-700 font-semibold">${esc(message)}</p>
          <div class="flex gap-2">
            <button id="confirm-yes-btn" class="flex-1 py-2.5 rounded-xl bg-rose-600 text-white font-bold text-xs hover:bg-rose-700">تأكيد الحذف</button>
            <button id="confirm-no-btn" class="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200">إلغاء</button>
          </div>
        </div>
      `);
      document.getElementById('confirm-no-btn').addEventListener('click', closeModal);
      document.getElementById('confirm-yes-btn').addEventListener('click', () => {
        onConfirm();
        closeModal();
      });
    }

    // =========================================================================
    // 4. TAB 1: POS (WITH CAMERA QR SCANNER + MANUAL INPUT)
    // =========================================================================
    function renderPOS(container) {
      const categories = ['الكل', ...state.categories];
      const q = uiFilters.posSearch.trim().toLowerCase();
      const filtered = state.products.filter(p => {
        const matchCat = uiFilters.posCategory === 'الكل' || p.category === uiFilters.posCategory;
        const matchQ = !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.color.toLowerCase().includes(q) || p.size.toLowerCase().includes(q);
        return matchCat && matchQ;
      });
      const subtotal = cart.reduce((s, item) => s + item.price * item.qty, 0);

      container.innerHTML = `
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-4">
          <div class="lg:col-span-7 space-y-3">
            <div class="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
              <div class="flex gap-2">
                <div class="relative flex-1">
                  <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2"></i>
                  <input id="pos-search-input" type="text" value="${esc(uiFilters.posSearch)}" placeholder="ابحث بالاسم أو كود القطعة (QR)..." class="w-full pr-9 pl-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none" />
                </div>
                <button id="btn-pos-qr-scan" class="px-3.5 py-2.5 rounded-xl bg-indigo-50 text-indigo-700 font-bold text-xs flex items-center gap-1.5 hover:bg-indigo-100 shrink-0">
                  <i data-lucide="qr-code" class="w-4 h-4"></i>
                  <span>سكان كاميرا / QR</span>
                </button>
              </div>
              <div class="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
                ${categories.map(cat => `
                  <button data-pos-cat="${esc(cat)}" class="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${uiFilters.posCategory === cat ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'}">${esc(cat)}</button>
                `).join('')}
              </div>
            </div>

            <div class="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
              ${filtered.length === 0 ? `<div class="col-span-full bg-white rounded-2xl p-8 text-center text-slate-400 text-sm border border-dashed border-slate-200">لا توجد قطع مطابقة للبحث</div>` : filtered.map(p => `
                <button data-add-cart="${p.id}" ${p.stock <= 0 ? 'disabled' : ''} class="text-right bg-white p-3 rounded-2xl border border-slate-200 hover:border-indigo-500 hover:shadow-md transition flex flex-col justify-between disabled:opacity-50 disabled:cursor-not-allowed">
                  <div>
                    <div class="flex items-center justify-between gap-1 mb-1">
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">${esc(p.sku)}</span>
                      <span class="text-[10px] font-bold ${p.stock > 3 ? 'text-emerald-600' : p.stock > 0 ? 'text-amber-600' : 'text-rose-600'}">متاح: ${p.stock}</span>
                    </div>
                    <h4 class="font-bold text-xs sm:text-sm text-slate-900 line-clamp-2">${esc(p.name)}</h4>
                    <p class="text-[11px] text-slate-500 mt-0.5">${esc(p.size)} • ${esc(p.color)}</p>
                  </div>
                  <div class="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between">
                    <span class="font-extrabold text-indigo-600 text-sm">${fmtEGP(p.sellPrice)}</span>
                    <span class="w-7 h-7 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
                      <i data-lucide="plus" class="w-4 h-4"></i>
                    </span>
                  </div>
                </button>
              `).join('')}
            </div>
          </div>

          <div class="lg:col-span-5">
            <div class="bg-white rounded-2xl border border-slate-200 shadow-xs p-4 space-y-4 lg:sticky lg:top-20">
              <div class="flex items-center justify-between border-b border-slate-100 pb-3">
                <h3 class="font-extrabold text-base flex items-center gap-2">
                  <i data-lucide="receipt" class="w-5 h-5 text-indigo-600"></i>
                  <span>فاتورة البيع الحالية</span>
                </h3>
                ${cart.length > 0 ? `<button id="btn-clear-cart" class="text-xs font-bold text-rose-600 hover:underline">تفريغ</button>` : ''}
              </div>

              <div class="space-y-2 max-h-60 overflow-y-auto">
                ${cart.length === 0 ? `
                  <div class="py-8 text-center text-slate-400 text-xs">اضغط على أي قطعة أو امسح الـ QR لإضافتها للفاتورة</div>
                ` : cart.map(item => `
                  <div class="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
                    <div class="min-w-0 flex-1">
                      <div class="font-bold text-xs text-slate-900 truncate">${esc(item.name)}</div>
                      <div class="text-[10px] text-slate-500">${esc(item.size || '—')} • ${esc(item.color || '—')} | ${fmtEGP(item.price)} للقطعة</div>
                    </div>
                    <div class="flex items-center gap-1.5">
                      <button data-cart-dec="${item.productId}" class="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold">-</button>
                      <span class="w-6 text-center text-xs font-bold">${item.qty}</span>
                      <button data-cart-inc="${item.productId}" class="w-7 h-7 rounded-lg bg-white border border-slate-200 flex items-center justify-center font-bold">+</button>
                    </div>
                    <div class="text-xs font-extrabold text-slate-900 w-16 text-left">${fmtEGP(item.price * item.qty)}</div>
                  </div>
                `).join('')}
              </div>

              <div class="space-y-2.5 pt-2 border-t border-slate-100">
                <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  <div class="relative">
                    <label class="block text-[11px] font-bold text-slate-600 mb-1">اسم الزبون (اكتب للبحث أو أضف جديد) *</label>
                    <input id="pos-cust-name" type="text" autocomplete="off" placeholder="اكتب أول حروف الاسم..." class="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none" />
                    <div id="pos-cust-dropdown" class="hidden absolute z-40 left-0 right-0 mt-1 bg-white border border-slate-200 rounded-xl shadow-xl max-h-44 overflow-y-auto divide-y divide-slate-100"></div>
                  </div>
                  <div>
                    <label class="block text-[11px] font-bold text-slate-600 mb-1">رقم الواتساب / الموبايل *</label>
                    <input id="pos-cust-phone" type="tel" placeholder="010xxxxxxxx" class="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none" />
                  </div>
                </div>

                <div class="grid grid-cols-2 gap-2">
                  <div>
                    <label class="block text-[11px] font-bold text-slate-600 mb-1">خصم (ج.م)</label>
                    <input id="pos-discount" type="number" min="0" value="0" class="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none" />
                  </div>
                  <div>
                    <label class="block text-[11px] font-bold text-slate-600 mb-1">المدفوع الآن (ج.م)</label>
                    <input id="pos-paid" type="number" min="0" value="${subtotal}" class="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none" />
                  </div>
                </div>

                <div class="bg-slate-900 text-white p-3.5 rounded-2xl space-y-1">
                  <div class="flex justify-between text-xs text-slate-300">
                    <span>الإجمالي قبل الخصم</span>
                    <span>${fmtEGP(subtotal)}</span>
                  </div>
                  <div class="flex justify-between text-sm font-extrabold">
                    <span>الصافي المطلوب</span>
                    <span id="pos-net-total">${fmtEGP(subtotal)}</span>
                  </div>
                  <div id="pos-remaining-row" class="hidden flex justify-between text-xs text-amber-300 font-bold pt-1 border-t border-slate-700">
                    <span>متبقي آجل (يتحول للتحصيلات)</span>
                    <span id="pos-remaining-val">0 ج.م</span>
                  </div>
                </div>

                <button id="btn-complete-sale" class="w-full py-3 rounded-2xl bg-indigo-600 hover:bg-indigo-700 text-white font-extrabold text-sm shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 transition">
                  <i data-lucide="check-circle" class="w-5 h-5"></i>
                  <span>حفظ الفاتورة وإصدار A4</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      `;

      const discInput = document.getElementById('pos-discount');
      const paidInput = document.getElementById('pos-paid');
      function updateTotals() {
        const disc = Math.max(0, Number(discInput.value || 0));
        const net = Math.max(0, subtotal - disc);
        document.getElementById('pos-net-total').textContent = fmtEGP(net);
        const paid = Math.max(0, Number(paidInput.value || 0));
        const rem = Math.max(0, net - paid);
        const remRow = document.getElementById('pos-remaining-row');
        if (rem > 0) {
          remRow.classList.remove('hidden');
          document.getElementById('pos-remaining-val').textContent = fmtEGP(rem);
        } else {
          remRow.classList.add('hidden');
        }
      }
      discInput.addEventListener('input', () => {
        const net = Math.max(0, subtotal - Math.max(0, Number(discInput.value || 0)));
        paidInput.value = net;
        updateTotals();
      });
      paidInput.addEventListener('input', updateTotals);

      const custNameInp = document.getElementById('pos-cust-name');
      const custPhoneInp = document.getElementById('pos-cust-phone');
      const custDropdown = document.getElementById('pos-cust-dropdown');

      function renderCustDropdown(query) {
        const qStr = String(query || '').trim().toLowerCase();
        const matches = state.customers.filter(c => !qStr || c.name.toLowerCase().includes(qStr) || c.phone.includes(qStr)).slice(0, 8);
        if (matches.length === 0 && !qStr) {
          custDropdown.classList.add('hidden');
          return;
        }
        let html = matches.map(c => `
          <button type="button" data-pick-cust="${c.id}" class="w-full px-3 py-2 text-right hover:bg-indigo-50 flex items-center justify-between text-xs">
            <span class="font-bold text-slate-900">${esc(c.name)}</span>
            <span class="text-slate-500">${esc(c.phone)}</span>
          </button>
        `).join('');
        if (qStr && !matches.some(m => m.name.toLowerCase() === qStr)) {
          html += `<div class="px-3 py-2 text-[11px] text-indigo-700 font-bold bg-indigo-50/60">+ سيتم حفظ "${esc(query)}" كعميل جديد عند إصدار الفاتورة</div>`;
        }
        custDropdown.innerHTML = html;
        custDropdown.classList.remove('hidden');
        custDropdown.querySelectorAll('[data-pick-cust]').forEach(btn => {
          btn.addEventListener('click', () => {
            const c = state.customers.find(x => x.id === btn.dataset.pickCust);
            if (c) {
              custNameInp.value = c.name;
              custPhoneInp.value = c.phone;
            }
            custDropdown.classList.add('hidden');
          });
        });
      }

      custNameInp.addEventListener('focus', () => renderCustDropdown(custNameInp.value));
      custNameInp.addEventListener('input', () => renderCustDropdown(custNameInp.value));
      document.addEventListener('click', ev => {
        if (!ev.target.closest('#pos-cust-name') && !ev.target.closest('#pos-cust-dropdown')) {
          custDropdown.classList.add('hidden');
        }
      });
    }

    function openQRScannerModal() {
      openModal('سكان كاميرا QR أو إدخال الكود يدوياً', `
        <div class="space-y-4">
          <div class="bg-slate-900 rounded-2xl p-3 text-center space-y-2.5">
            <div id="qr-reader" class="w-full rounded-xl overflow-hidden"></div>
            <div id="qr-cam-status" class="text-xs text-slate-300">اضغط لتشغيل كاميرا الموبايل أو اللابتوب لمسح الـ QR</div>
            <button id="btn-start-qr-cam" type="button" class="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 inline-flex items-center gap-1.5">
              <i data-lucide="camera" class="w-4 h-4"></i>
              <span>تشغيل كاميرا السكان</span>
            </button>
          </div>

          <div class="relative flex py-1 items-center">
            <div class="flex-grow border-t border-slate-200"></div>
            <span class="shrink mx-3 text-xs font-bold text-slate-400">أو إدخال يدوي / اسكانر USB</span>
            <div class="flex-grow border-t border-slate-200"></div>
          </div>

          <form id="qr-scan-form" class="flex gap-2">
            <input id="qr-scan-input" required placeholder="اكتب كود القطعة مثل ST-101" class="flex-1 px-3 py-2.5 text-sm rounded-xl border border-slate-200" autofocus />
            <button type="submit" class="px-4 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs shrink-0">إضافة</button>
          </form>
        </div>
      `);

      function addBySku(code) {
        const clean = String(code || '').trim().toLowerCase();
        const prod = state.products.find(p => p.sku.toLowerCase() === clean);
        if (!prod) {
          showToast(`الكود "${code}" غير موجود في المخزن`, 'error');
          return false;
        }
        if (prod.stock <= 0) {
          showToast(`القطعة "${prod.name}" نفدت من المخزن`, 'error');
          return false;
        }
        const existing = cart.find(c => c.productId === prod.id);
        if (existing) {
          if (existing.qty >= prod.stock) {
            showToast('الكمية وصلت للحد المتاح في المخزن', 'error');
            return false;
          }
          existing.qty++;
        } else {
          cart.push({ productId: prod.id, name: prod.name, size: prod.size, color: prod.color, price: prod.sellPrice, qty: 1 });
        }
        closeModal();
        renderCurrentTab();
        showToast(`تمت إضافة ${prod.name} للفاتورة`);
        return true;
      }

      document.getElementById('qr-scan-form').addEventListener('submit', ev => {
        ev.preventDefault();
        addBySku(document.getElementById('qr-scan-input').value);
      });

      document.getElementById('btn-start-qr-cam').addEventListener('click', async () => {
        const statusEl = document.getElementById('qr-cam-status');
        if (!window.Html5Qrcode) {
          statusEl.textContent = 'مكتبة الكاميرا غير محملة حالياً، استخدم الإدخال اليدوي بالأسفل.';
          return;
        }
        try {
          statusEl.textContent = 'جاري فتح الكاميرا...';
          activeQrScanner = new Html5Qrcode('qr-reader');
          await activeQrScanner.start(
            { facingMode: 'environment' },
            { fps: 10, qrbox: { width: 220, height: 220 } },
            (decodedText) => {
              addBySku(decodedText);
            },
            () => {}
          );
          statusEl.textContent = 'وجّه الكاميرا نحو ملصق الـ QR Code';
          document.getElementById('btn-start-qr-cam').classList.add('hidden');
        } catch (err) {
          statusEl.textContent = 'تعذر الوصول للكاميرا (تأكد من السماح بصلاحية الكاميرا أو استخدم الإدخال اليدوي).';
          activeQrScanner = null;
        }
      });
    }

    function openA4InvoiceModal(sale) {
      const s = state.settings;
      const logoImg = s.logoDataUrl
        ? `<img src="${esc(s.logoDataUrl)}" class="w-16 h-16 rounded-xl object-cover border border-slate-200" />`
        : `<div class="w-14 h-14 rounded-xl bg-slate-900 text-white flex items-center justify-center font-extrabold text-xl">S</div>`;

      const invoiceHtml = `
        <div id="a4-invoice-doc" dir="rtl" lang="ar" style="direction: rtl; text-align: right; unicode-bidi: embed; font-family: 'Cairo', sans-serif;" class="a4-preview p-4 sm:p-6 border border-slate-200 rounded-2xl bg-white text-slate-900">
          <div class="flex items-start justify-between border-b-2 border-slate-900 pb-4 mb-4">
            <div class="flex items-center gap-3">
              ${logoImg}
              <div>
                <h2 class="text-xl font-extrabold text-slate-900">${esc(s.storeName)}</h2>
                <p class="text-xs text-slate-600">${esc(s.address)}</p>
                <p class="text-xs text-slate-600">تليفون: ${esc(s.phone)}</p>
              </div>
            </div>
            <div class="text-left">
              <div class="text-xs font-bold text-slate-500">فاتورة مبيعات (A4)</div>
              <div class="text-base font-extrabold text-indigo-700">${esc(sale.id)}</div>
              <div class="text-xs text-slate-500">${esc(sale.date)}</div>
            </div>
          </div>

          <div class="bg-slate-50 p-3 rounded-xl mb-4 grid grid-cols-2 gap-2 text-xs" dir="rtl">
            <div class="text-right"><span class="font-bold text-slate-500">العميل: </span><span class="font-bold text-slate-900">${esc(sale.customerName)}</span></div>
            <div class="text-left"><span class="font-bold text-slate-500">الموبايل: </span><span class="font-bold text-slate-900" dir="ltr">${esc(sale.customerPhone)}</span></div>
          </div>

          <table class="w-full text-xs border-collapse mb-4">
            <thead>
              <tr class="bg-slate-900 text-white">
                <th class="p-2.5 text-right rounded-tr-lg">الصنف</th>
                <th class="p-2.5 text-center">الكمية</th>
                <th class="p-2.5 text-center">السعر</th>
                <th class="p-2.5 text-left rounded-tl-lg">الإجمالي</th>
              </tr>
            </thead>
            <tbody>
              ${sale.items.map(it => `
                <tr class="border-b border-slate-200">
                  <td class="p-2.5">
                    <div class="font-bold text-slate-900">${esc(it.name)}</div>
                    ${(it.size || it.color) ? `<div class="text-[10px] text-slate-500">${esc(it.size || '')}${(it.size && it.color) ? ' • ' : ''}${esc(it.color || '')}</div>` : ''}
                  </td>
                  <td class="p-2.5 text-center">${it.qty}</td>
                  <td class="p-2.5 text-center">${fmtEGP(it.price)}</td>
                  <td class="p-2.5 text-left font-bold">${fmtEGP(it.price * it.qty)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div class="flex flex-col items-end space-y-1.5 text-xs border-t border-slate-200 pt-3" dir="rtl">
            <div class="w-full sm:w-64 flex justify-between"><span>الإجمالي</span><span class="font-bold">${fmtEGP(sale.subtotal)}</span></div>
            ${sale.discount > 0 ? `<div class="w-full sm:w-64 flex justify-between text-rose-600"><span>الخصم</span><span class="font-bold">- ${fmtEGP(sale.discount)}</span></div>` : ''}
            <div class="w-full sm:w-64 flex justify-between text-sm font-extrabold text-slate-900 pt-1 border-t border-slate-200"><span>الصافي</span><span>${fmtEGP(sale.total)}</span></div>
            <div class="w-full sm:w-64 flex justify-between text-emerald-700"><span>المدفوع</span><span class="font-bold">${fmtEGP(sale.paid)}</span></div>
            ${sale.remaining > 0 ? `<div class="w-full sm:w-64 flex justify-between text-amber-700 font-bold"><span>المتبقي (آجل)</span><span>${fmtEGP(sale.remaining)}</span></div>` : ''}
          </div>

          <div class="mt-6 pt-3 border-t border-dashed border-slate-300 text-center text-[11px] text-slate-500">
            ${esc(s.footerNote)}
          </div>
        </div>

        <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5 mt-4">
          <button id="btn-inv-save-pdf" class="py-2.5 px-4 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-2 hover:bg-slate-800">
            <i data-lucide="download" class="w-4 h-4"></i>
            <span>حفظ PDF (A4)</span>
          </button>
          <button id="btn-inv-print" class="py-2.5 px-4 rounded-xl bg-slate-100 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 hover:bg-slate-200">
            <i data-lucide="printer" class="w-4 h-4"></i>
            <span>طباعة A4</span>
          </button>
          <button id="btn-inv-whatsapp" class="py-2.5 px-4 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center justify-center gap-2 hover:bg-emerald-700">
            <i data-lucide="message-circle" class="w-4 h-4"></i>
            <span>إرسال واتساب دايركت</span>
          </button>
        </div>
      `;

      openModal(`فاتورة رقم ${sale.id}`, invoiceHtml);

      document.getElementById('btn-inv-print').addEventListener('click', () => {
        document.getElementById('print-area').innerHTML = document.getElementById('a4-invoice-doc').outerHTML;
        window.print();
      });

      document.getElementById('btn-inv-save-pdf').addEventListener('click', async () => {
        showToast('جاري تجهيز ملف الـ PDF...', 'info');
        const pdf = await generateA4PdfBlob('a4-invoice-doc');
        if (pdf) {
          pdf.save(`${sale.id}.pdf`);
          showToast('تم تنزيل الفاتورة بصيغة PDF A4');
        } else {
          showToast('استخدم زر طباعة A4 واختر Save as PDF', 'info');
        }
      });

      document.getElementById('btn-inv-whatsapp').addEventListener('click', async () => {
        const itemsText = sale.items.map(i => `• ${i.name}${(i.size || i.color) ? ` (${i.size || ''} ${i.color || ''})` : ''} (${i.qty} × ${i.price} ج.م)`).join('\n');
        const msg = `مرحباً ${sale.customerName}، شكراً لتسوقك من *${s.storeName}* 🛍️\n` +
          `رقم الفاتورة: ${sale.id}\nالتاريخ: ${sale.date}\n\n` +
          `الأصناف:\n${itemsText}\n\n` +
          `الإجمالي: ${fmtEGP(sale.total)}\n` +
          `المدفوع: ${fmtEGP(sale.paid)}\n` +
          (sale.remaining > 0 ? `المتبقي: ${fmtEGP(sale.remaining)}\n` : '') +
          `\nنسعد بخدمتكم دائماً!`;

        if (navigator.canShare) {
          try {
            const pdf = await generateA4PdfBlob('a4-invoice-doc');
            if (pdf) {
              const pdfBlob = pdf.output('blob');
              const file = new File([pdfBlob], `${sale.id}.pdf`, { type: 'application/pdf' });
              if (navigator.canShare({ files: [file] })) {
                await navigator.share({ files: [file], title: `فاتورة ${sale.id}`, text: msg });
                return;
              }
            }
          } catch (e) {}
        }

        const phone = normalizeEgyptPhone(sale.customerPhone);
        window.open(`https://wa.me/${phone}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
      });
    }

    // =========================================================================
    // 5. TAB 2: INVENTORY (CATEGORY DROPDOWN + SUPPLIER LINK + A4 QR)
    // =========================================================================
    function renderInventory(container) {
      const categories = ['الكل', ...state.categories];
      const q = uiFilters.invSearch.trim().toLowerCase();
      const filtered = state.products.filter(p => {
        const matchCat = uiFilters.invCategory === 'الكل' || p.category === uiFilters.invCategory;
        const matchQ = !q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.color.toLowerCase().includes(q) || p.size.toLowerCase().includes(q) || (p.supplierName || '').toLowerCase().includes(q);
        return matchCat && matchQ;
      });

      container.innerHTML = `
        <div class="space-y-4">
          <div class="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row gap-2.5 justify-between">
            <div class="relative flex-1">
              <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2"></i>
              <input id="inv-search-input" type="text" value="${esc(uiFilters.invSearch)}" placeholder="ابحث في المخزن بالاسم، الكود، المقاس، أو المورد..." class="w-full pr-9 pl-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none" />
            </div>
            <div class="flex gap-2">
              <button id="btn-open-qr-print" class="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-slate-800">
                <i data-lucide="qr-code" class="w-4 h-4"></i>
                <span>طباعة QR (A4)</span>
              </button>
              <button id="btn-add-product" class="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center justify-center gap-1.5 hover:bg-indigo-700">
                <i data-lucide="plus" class="w-4 h-4"></i>
                <span>إضافة صنف</span>
              </button>
            </div>
          </div>

          <div class="flex gap-1.5 overflow-x-auto no-scrollbar">
            ${categories.map(cat => `
              <button data-inv-cat="${esc(cat)}" class="px-3 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition ${uiFilters.invCategory === cat ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'}">${esc(cat)}</button>
            `).join('')}
          </div>

          <div class="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
            <div class="overflow-x-auto">
              <table class="w-full text-xs sm:text-sm text-right">
                <thead class="bg-slate-50 border-b border-slate-200 text-slate-600">
                  <tr>
                    <th class="p-3">الكود</th>
                    <th class="p-3">الصنف والمورد</th>
                    <th class="p-3">المقاس / اللون</th>
                    <th class="p-3">متوسط التكلفة</th>
                    <th class="p-3">البيع</th>
                    <th class="p-3">المكسب المتوقع</th>
                    <th class="p-3">الرصيد</th>
                    <th class="p-3 text-center">إجراء</th>
                  </tr>
                </thead>
                <tbody class="divide-y divide-slate-100">
                  ${filtered.length === 0 ? `<tr><td colspan="8" class="p-8 text-center text-slate-400">لا توجد أصناف مطابقة</td></tr>` : filtered.map(p => {
                    const unitProfit = p.sellPrice - p.buyPrice;
                    const stockProfit = unitProfit * p.stock;
                    return `
                    <tr class="hover:bg-slate-50">
                      <td class="p-3 font-bold text-indigo-600 whitespace-nowrap">${esc(p.sku)}</td>
                      <td class="p-3">
                        <div class="font-bold text-slate-900">${esc(p.name)}</div>
                        <div class="text-[11px] text-slate-400">${esc(p.category)} • ${esc(p.supplierName || 'غير محدد')}</div>
                      </td>
                      <td class="p-3 text-slate-600 whitespace-nowrap">${esc(p.size)} / ${esc(p.color)}</td>
                      <td class="p-3 text-slate-500 whitespace-nowrap">${fmtEGP(p.buyPrice)}</td>
                      <td class="p-3 font-bold text-slate-900 whitespace-nowrap">${fmtEGP(p.sellPrice)}</td>
                      <td class="p-3 whitespace-nowrap">
                        <div class="font-extrabold text-xs ${unitProfit >= 0 ? 'text-emerald-600' : 'text-rose-600'}">+${fmtEGP(unitProfit)} / قطعة</div>
                        <div class="text-[10px] text-slate-400">للمخزون: ${fmtEGP(stockProfit)}</div>
                      </td>
                      <td class="p-3 whitespace-nowrap">
                        <span class="px-2.5 py-1 rounded-full text-xs font-bold ${p.stock > 5 ? 'bg-emerald-50 text-emerald-700' : p.stock > 0 ? 'bg-amber-50 text-amber-700' : 'bg-rose-50 text-rose-700'}">${p.stock}</span>
                      </td>
                      <td class="p-3 text-center whitespace-nowrap">
                        <button data-edit-product="${p.id}" class="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-indigo-600" title="تعديل">
                          <i data-lucide="edit-3" class="w-4 h-4"></i>
                        </button>
                      </td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      `;
    }

    function openProductModal(product = null) {
      const isEdit = Boolean(product);
      const currentCat = product?.category || state.categories[0] || 'تيشيرتات';
      const currentSup = product?.supplierName || '';

      openModal(isEdit ? 'تعديل بيانات الصنف' : 'إضافة صنف جديد للمخزن', `
        <form id="product-form" class="space-y-3">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">اسم القطعة *</label>
              <input name="name" required value="${esc(product?.name || '')}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">القسم *</label>
              <div class="flex gap-1.5">
                <select id="prod-cat-select" name="category" class="flex-1 px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white">
                  ${state.categories.map(c => `<option value="${esc(c)}" ${c === currentCat ? 'selected' : ''}>${esc(c)}</option>`).join('')}
                  <option value="__new__">+ إضافة قسم جديد...</option>
                </select>
                <button type="button" id="btn-toggle-new-cat" class="px-2.5 py-2 rounded-xl bg-indigo-50 text-indigo-700 font-bold text-xs hover:bg-indigo-100 shrink-0">+ قسم</button>
              </div>
              <div id="new-cat-box" class="hidden mt-2 flex gap-1.5">
                <input id="new-cat-input" type="text" placeholder="اسم القسم الجديد..." class="flex-1 px-3 py-1.5 text-xs rounded-xl border border-indigo-300 focus:outline-none" />
                <button type="button" id="btn-save-new-cat" class="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold">إضافة</button>
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-indigo-700 mb-1">سعر البيع للعميل (ج.م) *</label>
              <input name="sellPrice" type="number" required min="0" value="${product?.sellPrice ?? 350}" class="w-full px-3 py-2 text-sm font-bold rounded-xl border-2 border-indigo-200 focus:border-indigo-500 focus:outline-none" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">كود QR / SKU</label>
              <input name="sku" value="${esc(product?.sku || 'ST-' + (100 + state.products.length + 1))}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
            </div>
            ${isEdit ? `
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">المقاس</label>
                <input name="size" value="${esc(product?.size || '—')}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">اللون</label>
                <input name="color" value="${esc(product?.color || '—')}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">الكمية المتاحة</label>
                <input name="stock" type="number" min="0" value="${product?.stock ?? 0}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">متوسط تكلفة الشراء (ج.م)</label>
                <input name="buyPrice" type="number" min="0" value="${product?.buyPrice ?? 0}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
              </div>
            ` : `
              <div class="sm:col-span-2 bg-indigo-50/70 border border-indigo-100 rounded-xl p-3 text-xs text-indigo-800">
                سيتم حفظ الصنف كتعريف جاهز في الكتالوج، وعند تسجيل فاتورة الشراء من المورد ستختار الألوان والمقاسات والكميات وتدخل المخزن فوراً.
              </div>
            `}
          </div>
          <button type="submit" class="w-full py-3 rounded-xl bg-indigo-600 text-white font-bold text-sm hover:bg-indigo-700">حفظ الصنف</button>
        </form>
      `);

      const catSelect = document.getElementById('prod-cat-select');
      const newCatBox = document.getElementById('new-cat-box');
      const newCatInput = document.getElementById('new-cat-input');

      catSelect.addEventListener('change', () => {
        if (catSelect.value === '__new__') {
          newCatBox.classList.remove('hidden');
          newCatInput.focus();
        }
      });
      document.getElementById('btn-toggle-new-cat').addEventListener('click', () => {
        newCatBox.classList.toggle('hidden');
        if (!newCatBox.classList.contains('hidden')) newCatInput.focus();
      });
      document.getElementById('btn-save-new-cat').addEventListener('click', () => {
        const val = newCatInput.value.trim();
        if (!val) return showToast('اكتب اسم القسم أولاً', 'error');
        if (!state.categories.includes(val)) {
          state.categories.push(val);
          saveState();
        }
        const opt = document.createElement('option');
        opt.value = val;
        opt.textContent = val;
        catSelect.insertBefore(opt, catSelect.lastElementChild);
        catSelect.value = val;
        newCatInput.value = '';
        newCatBox.classList.add('hidden');
        showToast(`تمت إضافة قسم "${val}"`);
      });

      document.getElementById('product-form').addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(e.target);
        let selectedCat = String(fd.get('category')).trim();
        if (selectedCat === '__new__') selectedCat = state.categories[0] || 'عام';
        const obj = {
          id: product?.id || 'p' + Date.now(),
          sku: String(fd.get('sku')).trim(),
          name: String(fd.get('name')).trim(),
          category: selectedCat,
          supplierName: product?.supplierName || '',
          size: isEdit ? String(fd.get('size') || '—').trim() : '—',
          color: isEdit ? String(fd.get('color') || '—').trim() : '—',
          buyPrice: isEdit ? Number(fd.get('buyPrice') || 0) : 0,
          sellPrice: Number(fd.get('sellPrice')),
          stock: isEdit ? Number(fd.get('stock') || 0) : 0
        };
        if (isEdit) {
          const idx = state.products.findIndex(x => x.id === product.id);
          if (idx > -1) state.products[idx] = obj;
        } else {
          state.products.unshift(obj);
        }
        saveState();
        closeModal();
        renderCurrentTab();
        showToast(isEdit ? 'تم تحديث الصنف بنجاح' : 'تمت إضافة الصنف للمخزن');
      });
    }

    function openQRPrintModal() {
      const cats = ['الكل', ...state.categories];
      openModal('تجهيز وطباعة ورق A4 بالـ QR Code', `
        <div class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2">
            <input id="qr-modal-search" type="text" value="${esc(uiFilters.qrSearch)}" placeholder="بحث في الأصناف للطباعة..." class="px-3 py-2 text-xs rounded-xl border border-slate-200" />
            <select id="qr-modal-cat" class="px-3 py-2 text-xs rounded-xl border border-slate-200">
              ${cats.map(c => `<option value="${esc(c)}" ${uiFilters.qrCategory === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
            </select>
          </div>
          <div id="qr-select-list" class="max-h-56 overflow-y-auto divide-y divide-slate-100 border border-slate-200 rounded-xl"></div>
          <button id="btn-generate-qr-sheet" class="w-full py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800">معاينة وطباعة ورقة A4</button>
          <div id="qr-sheet-preview" class="hidden border border-slate-300 rounded-xl p-4 bg-white"></div>
        </div>
      `);

      function renderQRList() {
        const q = document.getElementById('qr-modal-search').value.trim().toLowerCase();
        const cat = document.getElementById('qr-modal-cat').value;
        const list = state.products.filter(p => (cat === 'الكل' || p.category === cat) && (!q || p.name.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q)));
        const box = document.getElementById('qr-select-list');
        box.innerHTML = list.map(p => {
          const copies = uiFilters.qrSelected[p.id] ?? 0;
          return `
            <div class="p-2.5 flex items-center justify-between gap-2 text-xs">
              <div>
                <div class="font-bold text-slate-900">${esc(p.name)} (${esc(p.size)})</div>
                <div class="text-slate-400">${esc(p.sku)} • ${fmtEGP(p.sellPrice)}</div>
              </div>
              <div class="flex items-center gap-1.5">
                <span class="text-slate-500">العدد:</span>
                <input data-qr-qty="${p.id}" type="number" min="0" max="50" value="${copies}" class="w-16 px-2 py-1 rounded-lg border border-slate-200 text-center font-bold" />
              </div>
            </div>
          `;
        }).join('');
        box.querySelectorAll('[data-qr-qty]').forEach(inp => {
          inp.addEventListener('input', e => {
            uiFilters.qrSelected[e.target.dataset.qrQty] = Math.max(0, Number(e.target.value || 0));
          });
        });
      }
      renderQRList();
      document.getElementById('qr-modal-search').addEventListener('input', renderQRList);
      document.getElementById('qr-modal-cat').addEventListener('change', renderQRList);

      document.getElementById('btn-generate-qr-sheet').addEventListener('click', () => {
        const labels = [];
        state.products.forEach(p => {
          const count = uiFilters.qrSelected[p.id] || 0;
          for (let i = 0; i < count; i++) labels.push(p);
        });
        if (labels.length === 0) return showToast('حدد عدد الملصقات لصنف واحد على الأقل', 'error');
        const preview = document.getElementById('qr-sheet-preview');
        preview.classList.remove('hidden');
        preview.innerHTML = `
          <div class="flex items-center justify-between mb-3 pb-2 border-b border-slate-200">
            <span class="text-xs font-bold text-slate-700">معاينة A4 (${labels.length} ملصق)</span>
            <button id="btn-print-qr-now" class="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-bold">طباعة الآن</button>
          </div>
          <div id="qr-a4-grid" class="grid grid-cols-3 sm:grid-cols-4 gap-3">
            ${labels.map((p, idx) => `
              <div class="border border-dashed border-slate-400 rounded-lg p-2 flex flex-col items-center text-center bg-white">
                <div class="text-[10px] font-extrabold text-slate-900 truncate w-full">${esc(state.settings.storeName)}</div>
                <div id="qr-code-box-${idx}" class="my-1.5"></div>
                <div class="text-[10px] font-bold text-slate-800 truncate w-full">${esc(p.name)}</div>
                <div class="text-[10px] text-slate-500">${esc(p.size)} • ${esc(p.sku)}</div>
                <div class="text-xs font-extrabold text-slate-900 mt-0.5">${fmtEGP(p.sellPrice)}</div>
              </div>
            `).join('')}
          </div>
        `;
        if (window.QRCode) {
          labels.forEach((p, idx) => {
            new QRCode(document.getElementById(`qr-code-box-${idx}`), { text: p.sku, width: 64, height: 64, correctLevel: QRCode.CorrectLevel.M });
          });
        }
        document.getElementById('btn-print-qr-now').addEventListener('click', () => {
          document.getElementById('print-area').innerHTML = document.getElementById('qr-a4-grid').outerHTML;
          window.print();
        });
      });
    }

    // =========================================================================
    // 6. TAB 3: MULTI-ITEM PURCHASES & SUPPLIERS (DEBT + EDIT/DELETE)
    // =========================================================================
    function renderPurchases(container) {
      const q = uiFilters.purSearch.trim().toLowerCase();
      const totalSupplierDebt = state.suppliers.reduce((s, sup) => s + (sup.debt || 0), 0);
      const filteredInvoices = state.purchases.filter(p => !q || p.supplierName.toLowerCase().includes(q) || (p.note || '').toLowerCase().includes(q) || p.date.includes(q));
      const filteredSuppliers = state.suppliers.filter(s => !q || s.name.toLowerCase().includes(q) || (s.phone || '').includes(q));

      container.innerHTML = `
        <div class="space-y-4">
          <div class="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-center justify-between">
            <div>
              <div class="text-xs font-bold text-rose-800">إجمالي المديونية الآجلة المستحقة للموردين</div>
              <div class="text-2xl font-extrabold text-rose-900 mt-0.5">${fmtEGP(totalSupplierDebt)}</div>
            </div>
            <i data-lucide="truck" class="w-8 h-8 text-rose-600"></i>
          </div>

          <div class="bg-white p-3.5 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row gap-2.5 justify-between">
            <div class="relative flex-1">
              <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2"></i>
              <input id="pur-search-input" type="text" value="${esc(uiFilters.purSearch)}" placeholder="ابحث باسم المورد أو الأصناف أو التاريخ..." class="w-full pr-9 pl-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:border-indigo-500 focus:outline-none" />
            </div>
            <div class="flex gap-2">
              <button id="btn-add-supplier" class="px-3.5 py-2.5 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-slate-800">
                <i data-lucide="user-plus" class="w-4 h-4"></i>
                <span>إضافة مورد</span>
              </button>
              <button id="btn-new-purchase" class="px-4 py-2.5 rounded-xl bg-indigo-600 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-indigo-700">
                <i data-lucide="plus" class="w-4 h-4"></i>
                <span>فاتورة شراء جديدة</span>
              </button>
            </div>
          </div>

          <!-- Sub-tabs -->
          <div class="flex gap-2">
            <button data-pur-tab="invoices" class="px-4 py-2 rounded-xl text-xs font-bold transition ${uiFilters.purSubTab === 'invoices' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'}">فواتير المشتريات (${filteredInvoices.length})</button>
            <button data-pur-tab="suppliers" class="px-4 py-2 rounded-xl text-xs font-bold transition ${uiFilters.purSubTab === 'suppliers' ? 'bg-slate-900 text-white' : 'bg-white border border-slate-200 text-slate-600'}">حسابات الموردين (${filteredSuppliers.length})</button>
          </div>

          ${uiFilters.purSubTab === 'invoices' ? `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${filteredInvoices.length === 0 ? `<div class="col-span-full bg-white p-8 rounded-2xl text-center text-slate-400 text-sm">لا توجد فواتير مشتريات</div>` : filteredInvoices.map(p => `
                <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex justify-between items-start gap-3">
                  <div>
                    <div class="flex items-center gap-2 flex-wrap">
                      <span class="font-extrabold text-sm text-slate-900">${esc(p.supplierName)}</span>
                      <span class="text-[10px] font-bold px-2 py-0.5 rounded-full ${p.remaining === 0 ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}">
                        ${p.remaining === 0 ? 'مسددة بالكامل' : `متبقي آجل: ${fmtEGP(p.remaining)}`}
                      </span>
                    </div>
                    <p class="text-xs text-slate-600 mt-1">${esc(p.note || 'توريد بضاعة')} • إجمالي ${p.itemsCount} قطعة</p>
                    <p class="text-[11px] text-slate-400 mt-1">${esc(p.date)} • المدفوع: ${fmtEGP(p.paid ?? p.total)}</p>
                  </div>
                  <div class="text-left shrink-0 flex flex-col items-end gap-1.5">
                    <div class="font-extrabold text-rose-600 text-sm">${fmtEGP(p.total)}</div>
                    <button data-view-pur="${p.id}" class="px-2.5 py-1 rounded-lg bg-slate-900 text-white font-bold text-[11px] hover:bg-slate-800 flex items-center gap-1">
                      <i data-lucide="printer" class="w-3 h-3"></i>
                      <span>عرض / PDF</span>
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
          ` : `
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${filteredSuppliers.length === 0 ? `<div class="col-span-full bg-white p-8 rounded-2xl text-center text-slate-400 text-sm">لا يوجد موردين</div>` : filteredSuppliers.map(sup => `
                <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between gap-3">
                  <div>
                    <div class="font-extrabold text-sm text-slate-900">${esc(sup.name)}</div>
                    <div class="text-xs text-slate-500 mt-0.5">${esc(sup.phone || 'بدون رقم')}</div>
                    <div class="text-xs font-extrabold mt-1.5 ${sup.debt > 0 ? 'text-rose-600' : 'text-emerald-600'}">
                      ${sup.debt > 0 ? `مستحق للمورد: ${fmtEGP(sup.debt)}` : 'لا توجد مستحقات'}
                    </div>
                  </div>
                  <div class="flex flex-col gap-1.5 items-end">
                    ${sup.debt > 0 ? `<button data-pay-supplier="${sup.id}" class="px-3 py-1.5 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700">سداد دفعة</button>` : ''}
                    <div class="flex gap-1">
                      <button data-edit-supplier="${sup.id}" class="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:text-indigo-600" title="تعديل"><i data-lucide="edit-3" class="w-4 h-4"></i></button>
                      <button data-del-supplier="${sup.id}" class="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100" title="حذف"><i data-lucide="trash-2" class="w-4 h-4"></i></button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </div>
      `;
    }

    function openSupplierModal(supplier = null) {
      const isEdit = Boolean(supplier);
      openModal(isEdit ? 'تعديل بيانات المورد' : 'إضافة مورد جديد', `
        <form id="supplier-form" class="space-y-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">اسم المورد *</label>
            <input name="name" required value="${esc(supplier?.name || '')}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">رقم الموبايل</label>
            <input name="phone" value="${esc(supplier?.phone || '')}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">رصيد مستحق للمورد (آجل) ج.م</label>
            <input name="debt" type="number" min="0" value="${supplier?.debt ?? 0}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
          </div>
          <button type="submit" class="w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-sm hover:bg-slate-800">حفظ المورد</button>
        </form>
      `);
      document.getElementById('supplier-form').addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const obj = {
          id: supplier?.id || 'sup' + Date.now(),
          name: String(fd.get('name')).trim(),
          phone: String(fd.get('phone')).trim(),
          debt: Math.max(0, Number(fd.get('debt') || 0))
        };
        if (isEdit) {
          const idx = state.suppliers.findIndex(x => x.id === supplier.id);
          if (idx > -1) state.suppliers[idx] = obj;
        } else {
          state.suppliers.unshift(obj);
        }
        saveState();
        closeModal();
        renderCurrentTab();
        showToast(isEdit ? 'تم تحديث بيانات المورد' : 'تمت إضافة المورد');
      });
    }

    function openPaySupplierModal(sup) {
      openModal(`سداد دفعة للمورد: ${sup.name}`, `
        <form id="pay-sup-form" class="space-y-3">
          <div class="p-3 rounded-xl bg-rose-50 text-xs flex justify-between">
            <span>إجمالي المستحق للمورد:</span>
            <span class="font-extrabold text-rose-700">${fmtEGP(sup.debt)}</span>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">المبلغ المدفوع الآن (ج.م) *</label>
            <input name="amount" type="number" required min="1" max="${sup.debt}" value="${sup.debt}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
          </div>
          <button type="submit" class="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700">تأكيد السداد والخصم من الماليات</button>
        </form>
      `);
      document.getElementById('pay-sup-form').addEventListener('submit', e => {
        e.preventDefault();
        const amount = Number(new FormData(e.target).get('amount'));
        sup.debt = Math.max(0, sup.debt - amount);
        state.expenses.unshift({
          id: 'e' + Date.now(),
          date: todayStr(),
          category: 'سداد موردين',
          title: `سداد دفعة للمورد: ${sup.name}`,
          amount,
          type: 'expense'
        });
        saveState();
        closeModal();
        renderCurrentTab();
        showToast(`تم سداد ${fmtEGP(amount)} للمورد وتسميعها في الماليات`);
      });
    }

    function openPurchaseModal() {
      const uniqueModels = [];
      const seenNames = new Set();
      state.products.forEach(p => {
        if (!seenNames.has(p.name)) {
          seenNames.add(p.name);
          uniqueModels.push(p);
        }
      });
      const firstModel = uniqueModels[0];
      function getSizesForCategory(cat) {
        const c = String(cat || '').trim();
        if (c.includes('بنطلون') || c.includes('بناطيل') || c.includes('جينز') || c.includes('شورت')) {
          return ['30', '32', '34', '36', '38'];
        }
        return ['M', 'L', 'XL', '2XL', '3XL'];
      }
      function makeEmptyColor(cat, defaultColor = 'أسود') {
        const szList = getSizesForCategory(cat);
        const sizes = {};
        szList.forEach(sz => { sizes[sz] = 0; });
        return { color: defaultColor, sizes, customSize: '', customQty: 0 };
      }

      let purchaseItems = firstModel ? [{
        modelName: firstModel.name,
        category: firstModel.category,
        unitCost: firstModel.buyPrice || 200,
        sellPrice: firstModel.sellPrice,
        colors: [makeEmptyColor(firstModel.category, firstModel.color && firstModel.color !== '—' ? firstModel.color : 'أسود')]
      }] : [];

      openModal('فاتورة شراء (أصناف + ألوان ومقاسات)', `
        <form id="purchase-form" class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">المورد *</label>
              <select id="pur-supplier-select" name="supplierId" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200 bg-white">
                ${state.suppliers.map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">تاريخ الفاتورة</label>
              <input name="date" type="date" value="${todayStr()}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
            </div>
          </div>

          <div class="space-y-2.5">
            <div class="flex items-center justify-between">
              <label class="text-xs font-extrabold text-slate-800">الأصناف وتوزيع الألوان والمقاسات (بنفس سعر الشراء)</label>
              <button type="button" id="btn-add-pur-row" class="px-3 py-1 rounded-lg bg-indigo-50 text-indigo-700 font-bold text-xs hover:bg-indigo-100">+ إضافة صنف آخر</button>
            </div>
            <div id="pur-rows-container" class="space-y-3 max-h-72 overflow-y-auto"></div>
          </div>

          <div class="bg-slate-50 p-3.5 rounded-2xl border border-slate-200 space-y-2.5">
            <div class="flex justify-between text-xs text-slate-600">
              <span>إجمالي عدد القطع:</span>
              <span id="pur-total-qty" class="font-bold">0 قطعة</span>
            </div>
            <div class="flex justify-between text-sm font-extrabold text-slate-900">
              <span>إجمالي الفاتورة:</span>
              <span id="pur-grand-total">0 ج.م</span>
            </div>
            <div class="grid grid-cols-2 gap-2">
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">المدفوع الآن (ج.م)</label>
                <input id="pur-paid-input" name="paid" type="number" min="0" value="0" class="w-full px-3 py-2 text-xs rounded-xl border border-slate-200 bg-white" />
              </div>
              <div>
                <label class="block text-[11px] font-bold text-slate-600 mb-1">المتبقي آجل للمورد</label>
                <div id="pur-rem-display" class="px-3 py-2 text-xs font-extrabold text-rose-600 bg-rose-50 rounded-xl">0 ج.م</div>
              </div>
            </div>
          </div>

          <button type="submit" class="w-full py-3 rounded-xl bg-indigo-600 text-white font-bold text-sm hover:bg-indigo-700">حفظ الفاتورة وحساب متوسط التكلفة والمخزن</button>
        </form>
      `);

      const rowsContainer = document.getElementById('pur-rows-container');
      const paidInput = document.getElementById('pur-paid-input');

      function getItemTotalQty(item) {
        const szList = getSizesForCategory(item.category);
        return item.colors.reduce((sum, c) => {
          const stdSum = szList.reduce((s, sz) => s + Number(c.sizes[sz] || 0), 0);
          const customSum = (c.customSize && Number(c.customQty) > 0) ? Number(c.customQty) : 0;
          return sum + stdSum + customSum;
        }, 0);
      }

      function updatePurTotals(autoFillPaid = false) {
        const totalQty = purchaseItems.reduce((s, it) => s + getItemTotalQty(it), 0);
        const total = purchaseItems.reduce((s, it) => s + (getItemTotalQty(it) * Number(it.unitCost || 0)), 0);
        document.getElementById('pur-total-qty').textContent = `${totalQty} قطعة`;
        document.getElementById('pur-grand-total').textContent = fmtEGP(total);
        if (autoFillPaid) paidInput.value = total;
        const paid = Math.min(total, Math.max(0, Number(paidInput.value || 0)));
        const rem = Math.max(0, total - paid);
        document.getElementById('pur-rem-display').textContent = fmtEGP(rem);
      }

      function renderPurRows(autoFillPaid = false) {
        rowsContainer.innerHTML = purchaseItems.map((item, iIdx) => {
          const itemQty = getItemTotalQty(item);
          return `
            <div class="p-3 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2.5">
              <div class="flex flex-wrap items-center gap-2">
                <select data-pur-model="${iIdx}" class="flex-1 min-w-[140px] px-2.5 py-1.5 text-xs font-bold rounded-lg border border-slate-200 bg-white">
                  ${uniqueModels.map(m => `<option value="${esc(m.name)}" ${m.name === item.modelName ? 'selected' : ''}>${esc(m.name)}</option>`).join('')}
                </select>
                <div class="flex items-center gap-1">
                  <span class="text-[11px] font-bold text-rose-700">شراء المورد:</span>
                  <input data-pur-cost="${iIdx}" type="number" min="0" value="${item.unitCost}" class="w-20 px-2 py-1 text-xs font-bold rounded-lg border border-rose-200 bg-white text-center" />
                </div>
                <div class="flex items-center gap-1">
                  <span class="text-[11px] font-bold text-indigo-700">بيع للعميل:</span>
                  <input data-pur-sell="${iIdx}" type="number" min="0" value="${item.sellPrice}" class="w-20 px-2 py-1 text-xs font-bold rounded-lg border border-indigo-200 bg-white text-center" />
                </div>
                <span class="text-[11px] font-bold text-slate-700 bg-white border border-slate-200 px-2 py-1 rounded-lg">${itemQty} قطعة</span>
                ${purchaseItems.length > 1 ? `<button type="button" data-pur-del-item="${iIdx}" class="p-1 text-rose-500 hover:bg-rose-50 rounded-lg"><i data-lucide="trash-2" class="w-4 h-4"></i></button>` : ''}
              </div>

              <div class="space-y-2">
                ${item.colors.map((cObj, cIdx) => `
                  <div class="p-2.5 rounded-xl bg-white border border-slate-200 space-y-2">
                    <div class="flex items-center justify-between gap-2">
                      <div class="flex items-center gap-1.5 flex-1">
                        <span class="text-[11px] font-bold text-slate-600">اللون:</span>
                        <input data-pur-color="${iIdx}:${cIdx}" type="text" value="${esc(cObj.color)}" placeholder="مثال: أسود" class="w-28 px-2 py-1 text-xs font-bold rounded-lg border border-slate-200" />
                      </div>
                      ${item.colors.length > 1 ? `<button type="button" data-pur-del-color="${iIdx}:${cIdx}" class="text-[11px] text-rose-600 font-bold">حذف اللون</button>` : ''}
                    </div>
                    <div class="grid grid-cols-5 gap-1.5 text-center">
                      ${getSizesForCategory(item.category).map(sz => `
                        <div>
                          <div class="text-[10px] font-bold text-slate-500 mb-0.5">${sz}</div>
                          <input data-pur-sz="${iIdx}:${cIdx}:${sz}" type="number" min="0" value="${cObj.sizes[sz] || 0}" class="w-full px-1 py-1 text-xs font-bold rounded-lg border border-slate-200 text-center" />
                        </div>
                      `).join('')}
                    </div>
                    <div class="flex items-center gap-2 pt-1 border-t border-slate-100">
                      <span class="text-[10px] text-slate-400">مقاس آخر (مثل 32):</span>
                      <input data-pur-csz="${iIdx}:${cIdx}" type="text" value="${esc(cObj.customSize)}" placeholder="المقاس" class="w-16 px-2 py-1 text-[11px] rounded-lg border border-slate-200 text-center" />
                      <input data-pur-cqty="${iIdx}:${cIdx}" type="number" min="0" value="${cObj.customQty || 0}" placeholder="العدد" class="w-16 px-2 py-1 text-[11px] rounded-lg border border-slate-200 text-center font-bold" />
                    </div>
                  </div>
                `).join('')}
                <button type="button" data-pur-add-color="${iIdx}" class="text-xs font-bold text-emerald-700 hover:underline">+ إضافة لون آخر لهذا الصنف</button>
              </div>
            </div>
          `;
        }).join('');
        lucide.createIcons();
        updatePurTotals(autoFillPaid);

        rowsContainer.querySelectorAll('[data-pur-model]').forEach(sel => {
          sel.addEventListener('change', e => {
            const i = Number(e.target.dataset.purModel);
            const m = uniqueModels.find(x => x.name === e.target.value);
            if (m) {
              purchaseItems[i].modelName = m.name;
              purchaseItems[i].category = m.category;
              purchaseItems[i].unitCost = m.buyPrice || 200;
              purchaseItems[i].sellPrice = m.sellPrice;
              purchaseItems[i].colors = [makeEmptyColor(m.category, 'أسود')];
            }
            renderPurRows(true);
          });
        });
        rowsContainer.querySelectorAll('[data-pur-cost]').forEach(inp => {
          inp.addEventListener('input', e => {
            purchaseItems[Number(e.target.dataset.purCost)].unitCost = Math.max(0, Number(e.target.value || 0));
            updatePurTotals(true);
          });
        });
        rowsContainer.querySelectorAll('[data-pur-sell]').forEach(inp => {
          inp.addEventListener('input', e => {
            purchaseItems[Number(e.target.dataset.purSell)].sellPrice = Math.max(0, Number(e.target.value || 0));
          });
        });
        rowsContainer.querySelectorAll('[data-pur-del-item]').forEach(btn => {
          btn.addEventListener('click', e => {
            purchaseItems.splice(Number(e.currentTarget.dataset.purDelItem), 1);
            renderPurRows(true);
          });
        });
        rowsContainer.querySelectorAll('[data-pur-add-color]').forEach(btn => {
          btn.addEventListener('click', e => {
            const i = Number(e.currentTarget.dataset.purAddColor);
            purchaseItems[i].colors.push(makeEmptyColor(purchaseItems[i].category, 'أبيض'));
            renderPurRows(false);
          });
        });
        rowsContainer.querySelectorAll('[data-pur-del-color]').forEach(btn => {
          btn.addEventListener('click', e => {
            const [i, c] = e.currentTarget.dataset.purDelColor.split(':').map(Number);
            purchaseItems[i].colors.splice(c, 1);
            renderPurRows(true);
          });
        });
        rowsContainer.querySelectorAll('[data-pur-color]').forEach(inp => {
          inp.addEventListener('input', e => {
            const [i, c] = e.target.dataset.purColor.split(':').map(Number);
            purchaseItems[i].colors[c].color = e.target.value;
          });
        });
        rowsContainer.querySelectorAll('[data-pur-sz]').forEach(inp => {
          inp.addEventListener('input', e => {
            const [i, c, sz] = e.target.dataset.purSz.split(':');
            purchaseItems[Number(i)].colors[Number(c)].sizes[sz] = Math.max(0, Number(e.target.value || 0));
            updatePurTotals(true);
          });
        });
        rowsContainer.querySelectorAll('[data-pur-csz]').forEach(inp => {
          inp.addEventListener('input', e => {
            const [i, c] = e.target.dataset.purCsz.split(':').map(Number);
            purchaseItems[i].colors[c].customSize = e.target.value;
          });
        });
        rowsContainer.querySelectorAll('[data-pur-cqty]').forEach(inp => {
          inp.addEventListener('input', e => {
            const [i, c] = e.target.dataset.purCqty.split(':').map(Number);
            purchaseItems[i].colors[c].customQty = Math.max(0, Number(e.target.value || 0));
            updatePurTotals(true);
          });
        });
      }

      renderPurRows(true);
      paidInput.addEventListener('input', () => updatePurTotals(false));
      document.getElementById('btn-add-pur-row').addEventListener('click', () => {
        if (!firstModel) return;
        purchaseItems.push({
          modelName: firstModel.name,
          category: firstModel.category,
          unitCost: firstModel.buyPrice || 200,
          sellPrice: firstModel.sellPrice,
          colors: [makeEmptyColor(firstModel.category, 'أسود')]
        });
        renderPurRows(true);
      });

      document.getElementById('purchase-form').addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(e.target);
        const sup = state.suppliers.find(s => s.id === fd.get('supplierId'));
        if (!sup) return showToast('اختر المورد', 'error');

        const date = fd.get('date') || todayStr();
        const totalQty = purchaseItems.reduce((s, it) => s + getItemTotalQty(it), 0);
        if (totalQty <= 0) return showToast('أدخل كمية واحدة على الأقل في المقاسات', 'error');

        const total = purchaseItems.reduce((s, it) => s + (getItemTotalQty(it) * Number(it.unitCost || 0)), 0);
        const paid = Math.min(total, Math.max(0, Number(paidInput.value || 0)));
        const remaining = Math.max(0, total - paid);

        const summaryNotes = [];
        const detailedLineItems = [];
        purchaseItems.forEach(item => {
          const itemCost = Number(item.unitCost || 0);
          const szList = getSizesForCategory(item.category);
          item.colors.forEach(cObj => {
            const colorName = (cObj.color || 'افتراضي').trim();
            const sizeEntries = szList.map(sz => [sz, Number(cObj.sizes[sz] || 0)]);
            if (cObj.customSize && Number(cObj.customQty) > 0) {
              sizeEntries.push([cObj.customSize.trim(), Number(cObj.customQty)]);
            }
            sizeEntries.forEach(([sz, qty]) => {
              if (qty <= 0) return;
              summaryNotes.push(`${item.modelName} (${colorName} - ${sz}: ${qty})`);
              detailedLineItems.push({ name: `${item.modelName} (${colorName} - ${sz})`, qty, unitCost: itemCost });
              // Remove placeholder template row if present
              state.products = state.products.filter(p => !(p.name.trim() === item.modelName.trim() && p.size === '—' && p.stock === 0));
              let prod = state.products.find(p =>
                p.name.trim() === item.modelName.trim() &&
                p.color.trim() === colorName &&
                p.size.trim().toLowerCase() === sz.toLowerCase()
              );
              if (prod) {
                const oldTotal = prod.stock * prod.buyPrice;
                const newTotal = qty * itemCost;
                prod.buyPrice = Math.round((oldTotal + newTotal) / (prod.stock + qty));
                prod.sellPrice = Number(item.sellPrice || prod.sellPrice);
                prod.stock += qty;
                const existingSups = (prod.supplierName || '').split('،').map(x => x.trim()).filter(Boolean);
                if (!existingSups.includes(sup.name)) existingSups.push(sup.name);
                prod.supplierName = existingSups.join('، ');
              } else {
                state.products.unshift({
                  id: 'p' + Date.now() + Math.floor(Math.random() * 1000),
                  sku: 'ST-' + (100 + state.products.length + 1),
                  name: item.modelName,
                  category: item.category,
                  size: sz,
                  color: colorName,
                  supplierName: sup.name,
                  buyPrice: itemCost,
                  sellPrice: item.sellPrice,
                  stock: qty
                });
              }
            });
          });
        });

        if (remaining > 0) sup.debt = (sup.debt || 0) + remaining;

        const purObj = {
          id: 'PUR-' + (100 + state.purchases.length + 1),
          date,
          supplierId: sup.id,
          supplierName: sup.name,
          items: detailedLineItems,
          itemsCount: totalQty,
          total,
          paid,
          remaining,
          paymentStatus: remaining === 0 ? 'paid' : 'credit',
          note: summaryNotes.join(' | ')
        };
        state.purchases.unshift(purObj);

        if (paid > 0) {
          state.expenses.unshift({
            id: 'e' + Date.now(),
            date,
            category: 'مشتريات بضاعة',
            refType: 'purchase',
            refId: purObj.id,
            title: `فاتورة شراء: ${sup.name}`,
            amount: paid,
            type: 'expense'
          });
        }

        saveState();
        closeModal();
        renderCurrentTab();
        showToast('تم حفظ الفاتورة وتحديث المخزن ومتوسط التكلفة والمكسب');
      });
    }

    function openSupplierInvoiceModal(pur) {
      const s = state.settings;
      const logoImg = s.logoDataUrl
        ? `<img src="${esc(s.logoDataUrl)}" class="w-16 h-16 rounded-xl object-cover border border-slate-200" />`
        : `<div class="w-14 h-14 rounded-xl bg-slate-900 text-white flex items-center justify-center font-extrabold text-xl">S</div>`;
      const itemsList = (pur.items && pur.items.length > 0)
        ? pur.items
        : [{ name: pur.note || 'توريد بضاعة', qty: pur.itemsCount, unitCost: Math.round(pur.total / Math.max(1, pur.itemsCount)) }];

      openModal(`فاتورة مورد ${pur.id}`, `
        <div id="pur-a4-doc" dir="rtl" lang="ar" style="direction: rtl; text-align: right; unicode-bidi: embed; font-family: 'Cairo', sans-serif;" class="a4-preview p-4 sm:p-6 border border-slate-200 rounded-2xl bg-white text-slate-900">
          <div class="flex items-start justify-between border-b-2 border-slate-900 pb-4 mb-4">
            <div class="flex items-center gap-3">
              ${logoImg}
              <div>
                <h2 class="text-xl font-extrabold text-slate-900">${esc(s.storeName)}</h2>
                <p class="text-xs text-slate-600">${esc(s.address)}</p>
                <p class="text-xs text-slate-600">تليفون: ${esc(s.phone)}</p>
              </div>
            </div>
            <div class="text-left">
              <div class="text-xs font-bold text-slate-500">فاتورة مشتريات من مورد (A4)</div>
              <div class="text-base font-extrabold text-rose-700">${esc(pur.id)}</div>
              <div class="text-xs text-slate-500">${esc(pur.date)}</div>
            </div>
          </div>

          <div class="bg-slate-50 p-3 rounded-xl mb-4 flex justify-between text-xs">
            <div><span class="font-bold text-slate-500">المورد: </span><span class="font-bold">${esc(pur.supplierName)}</span></div>
            <div><span class="font-bold text-slate-500">إجمالي القطع: </span><span class="font-bold">${pur.itemsCount} قطعة</span></div>
          </div>

          <table class="w-full text-xs border-collapse mb-4">
            <thead>
              <tr class="bg-slate-900 text-white">
                <th class="p-2.5 text-right rounded-tr-lg">الصنف / اللون / المقاس</th>
                <th class="p-2.5 text-center">الكمية</th>
                <th class="p-2.5 text-center">سعر الشراء</th>
                <th class="p-2.5 text-left rounded-tl-lg">الإجمالي</th>
              </tr>
            </thead>
            <tbody>
              ${itemsList.map(it => `
                <tr class="border-b border-slate-200">
                  <td class="p-2.5 font-bold">${esc(it.name)}</td>
                  <td class="p-2.5 text-center">${it.qty}</td>
                  <td class="p-2.5 text-center">${fmtEGP(it.unitCost)}</td>
                  <td class="p-2.5 text-left font-bold">${fmtEGP(it.qty * it.unitCost)}</td>
                </tr>
              `).join('')}
            </tbody>
          </table>

          <div class="flex flex-col items-end space-y-1.5 text-xs border-t border-slate-200 pt-3">
            <div class="w-full sm:w-64 flex justify-between text-sm font-extrabold text-slate-900"><span>إجمالي الفاتورة</span><span>${fmtEGP(pur.total)}</span></div>
            <div class="w-full sm:w-64 flex justify-between text-emerald-700"><span>المدفوع للمورد</span><span class="font-bold">${fmtEGP(pur.paid ?? pur.total)}</span></div>
            ${(pur.remaining || 0) > 0 ? `<div class="w-full sm:w-64 flex justify-between text-rose-700 font-bold"><span>المتبقي آجل للمورد</span><span>${fmtEGP(pur.remaining)}</span></div>` : ''}
          </div>
        </div>

        <div class="grid grid-cols-2 gap-2.5 mt-4">
          <button id="btn-pur-save-pdf" class="py-2.5 px-4 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-2 hover:bg-slate-800">
            <i data-lucide="download" class="w-4 h-4"></i>
            <span>حفظ PDF (A4)</span>
          </button>
          <button id="btn-pur-print" class="py-2.5 px-4 rounded-xl bg-slate-100 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 hover:bg-slate-200">
            <i data-lucide="printer" class="w-4 h-4"></i>
            <span>طباعة A4</span>
          </button>
        </div>
      `);

      document.getElementById('btn-pur-print').addEventListener('click', () => {
        document.getElementById('print-area').innerHTML = document.getElementById('pur-a4-doc').outerHTML;
        window.print();
      });

      document.getElementById('btn-pur-save-pdf').addEventListener('click', async () => {
        showToast('جاري تجهيز ملف الـ PDF...', 'info');
        const pdf = await generateA4PdfBlob('pur-a4-doc');
        if (pdf) {
          pdf.save(`${pur.id}.pdf`);
          showToast('تم تنزيل فاتورة المورد بصيغة PDF A4');
        }
      });
    }

    // =========================================================================
    // 7. TAB 4: COLLECTIONS
    // =========================================================================
    function renderCollections(container) {
      const q = uiFilters.colSearch.trim().toLowerCase();
      const debtors = state.customers.filter(c => c.debt > 0 && (!q || c.name.toLowerCase().includes(q) || c.phone.includes(q)));
      const totalDebt = state.customers.reduce((s, c) => s + (c.debt || 0), 0);

      container.innerHTML = `
        <div class="space-y-4">
          <div class="bg-amber-50 border border-amber-200 rounded-2xl p-4 flex items-center justify-between">
            <div>
              <div class="text-xs font-bold text-amber-800">إجمالي المبالغ المطلوب تحصيلها من العملاء</div>
              <div class="text-2xl font-extrabold text-amber-900 mt-0.5">${fmtEGP(totalDebt)}</div>
            </div>
            <i data-lucide="wallet" class="w-8 h-8 text-amber-600"></i>
          </div>

          <div class="relative">
            <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2"></i>
            <input id="col-search-input" type="text" value="${esc(uiFilters.colSearch)}" placeholder="ابحث باسم العميل أو رقم الموبايل..." class="w-full pr-9 pl-3 py-2.5 text-sm bg-white rounded-2xl border border-slate-200 focus:border-indigo-500 focus:outline-none" />
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${debtors.length === 0 ? `<div class="col-span-full bg-white p-8 rounded-2xl text-center text-slate-400 text-sm">لا توجد مبالغ متأخرة على العملاء</div>` : debtors.map(c => `
              <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between gap-3">
                <div>
                  <div class="font-extrabold text-sm text-slate-900">${esc(c.name)}</div>
                  <div class="text-xs text-slate-500 mt-0.5">${esc(c.phone)} • آخر تعامل: ${esc(c.lastVisit)}</div>
                  <div class="text-sm font-extrabold text-rose-600 mt-1.5">المتبقي: ${fmtEGP(c.debt)}</div>
                </div>
                <div class="flex flex-col gap-1.5">
                  <button data-collect-cust="${c.id}" class="px-3.5 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700">تحصيل دفعة</button>
                  <a href="https://wa.me/${normalizeEgyptPhone(c.phone)}?text=${encodeURIComponent(`مرحباً ${c.name}، تذكير ودي من ${state.settings.storeName} بوجود رصيد متبقي بقيمة ${fmtEGP(c.debt)}.`)}" target="_blank" rel="noopener noreferrer" class="px-3.5 py-1.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-[11px] text-center hover:bg-slate-200">تذكير واتساب</a>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function openCollectModal(cust) {
      openModal(`تحصيل دفعة من: ${cust.name}`, `
        <form id="collect-form" class="space-y-3">
          <div class="p-3 rounded-xl bg-slate-50 text-xs flex justify-between">
            <span>إجمالي المديونية الحالية:</span>
            <span class="font-extrabold text-rose-600">${fmtEGP(cust.debt)}</span>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">المبلغ المحصل الآن (ج.م) *</label>
            <input name="amount" type="number" required min="1" max="${cust.debt}" value="${cust.debt}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
          </div>
          <button type="submit" class="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700">تأكيد التحصيل وإضافة للماليات</button>
        </form>
      `);
      document.getElementById('collect-form').addEventListener('submit', e => {
        e.preventDefault();
        const amount = Number(new FormData(e.target).get('amount'));
        cust.debt = Math.max(0, cust.debt - amount);
        state.expenses.unshift({
          id: 'e' + Date.now(),
          date: todayStr(),
          category: 'تحصيلات آجل',
          title: `تحصيل دفعة من العميل: ${cust.name}`,
          amount,
          type: 'income'
        });
        saveState();
        closeModal();
        renderCurrentTab();
        showToast(`تم تحصيل ${fmtEGP(amount)} وتسميعها في الماليات`);
      });
    }

    // =========================================================================
    // 8. TAB 5: FINANCIALS & PARTIAL SALARY PAYMENTS + STAFF EDIT/DELETE
    // =========================================================================
    function renderFinance(container) {
      const totalIncome = state.expenses.filter(e => e.type === 'income').reduce((s, e) => s + e.amount, 0);
      const totalExpense = state.expenses.filter(e => e.type === 'expense').reduce((s, e) => s + e.amount, 0);
      const netProfit = totalIncome - totalExpense;

      const q = uiFilters.finSearch.trim().toLowerCase();
      const filteredLog = state.expenses.filter(e => {
        const matchType = uiFilters.finType === 'all' || e.type === uiFilters.finType;
        const matchQ = !q || e.title.toLowerCase().includes(q) || e.category.toLowerCase().includes(q);
        return matchType && matchQ;
      });

      container.innerHTML = `
        <div class="space-y-5">
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
              <div class="text-xs font-bold text-slate-500">إجمالي الإيرادات (مبيعات + تحصيلات)</div>
              <div class="text-xl font-extrabold text-emerald-600 mt-1">${fmtEGP(totalIncome)}</div>
            </div>
            <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
              <div class="text-xs font-bold text-slate-500">إجمالي المصروفات (مشتريات + تشغيل + رواتب)</div>
              <div class="text-xl font-extrabold text-rose-600 mt-1">${fmtEGP(totalExpense)}</div>
            </div>
            ${currentRole === 'owner' ? `
              <div class="bg-slate-900 text-white p-4 rounded-2xl shadow-xs">
                <div class="text-xs font-bold text-slate-300">صافي الرصيد المالي (للمالك فقط)</div>
                <div class="text-xl font-extrabold mt-1 ${netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'}">${fmtEGP(netProfit)}</div>
              </div>
            ` : `
              <div class="bg-slate-100 p-4 rounded-2xl border border-slate-200 flex items-center justify-center text-xs font-bold text-slate-500">
                صافي الأرباح متاح لصاحب المحل فقط
              </div>
            `}
          </div>

          <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs">
            <h3 class="font-bold text-sm text-slate-900 mb-3">تحليل الإيرادات والمصروفات</h3>
            <div class="relative h-60">
              <canvas id="finance-chart"></canvas>
            </div>
          </div>

          <!-- Staff Salaries & Partial Payments -->
          <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div class="flex items-center justify-between flex-wrap gap-2">
              <h3 class="font-extrabold text-sm text-slate-900">الرواتب والسُلف (صرف جزئي أو كامل)</h3>
              <div class="flex gap-2">
                <button id="btn-reset-staff-month" class="px-3 py-1.5 rounded-xl bg-slate-100 text-slate-700 text-xs font-bold hover:bg-slate-200">تصفير شهر جديد</button>
                <button id="btn-add-staff" class="px-3 py-1.5 rounded-xl bg-slate-900 text-white text-xs font-bold">+ موظف</button>
              </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
              ${state.staff.map(st => {
                const paid = st.paidThisMonth || 0;
                const remainingSalary = Math.max(0, st.baseSalary - st.advances - paid);
                return `
                  <div class="p-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2.5">
                    <div class="flex justify-between items-start gap-2">
                      <div>
                        <div class="font-extrabold text-sm text-slate-900">${esc(st.name)}</div>
                        <div class="text-[11px] text-slate-500">${esc(st.roleTitle)}</div>
                        <div class="flex gap-1 mt-1.5">
                          <button data-edit-staff="${st.id}" class="p-1 rounded-lg bg-white border border-slate-200 text-slate-600 hover:text-indigo-600" title="تعديل"><i data-lucide="edit-3" class="w-3.5 h-3.5"></i></button>
                          <button data-del-staff="${st.id}" class="p-1 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100" title="حذف"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                        </div>
                      </div>
                      <div class="text-left text-xs space-y-0.5">
                        <div>الأساسي: <span class="font-bold">${fmtEGP(st.baseSalary)}</span></div>
                        <div class="text-rose-600">سُلف/خصم: <span class="font-bold">${fmtEGP(st.advances)}</span></div>
                        <div class="text-indigo-600">مصروف له: <span class="font-bold">${fmtEGP(paid)}</span></div>
                        <div class="text-emerald-700 font-extrabold pt-0.5 border-t border-slate-200">المتبقي: ${fmtEGP(remainingSalary)}</div>
                      </div>
                    </div>
                    <div class="flex gap-2">
                      <button data-staff-advance="${st.id}" class="flex-1 py-2 rounded-xl bg-amber-100 text-amber-900 font-bold text-xs hover:bg-amber-200">تسجيل سلفة</button>
                      <button data-staff-pay="${st.id}" class="flex-1 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700">صرف راتب / جزء</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          </div>

          <!-- Expenses Log -->
          <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <div class="flex flex-col sm:flex-row gap-2 justify-between">
              <div class="relative flex-1">
                <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2"></i>
                <input id="fin-search-input" type="text" value="${esc(uiFilters.finSearch)}" placeholder="ابحث في المصاريف (كهرباء، مياه، رواتب، موردين)..." class="w-full pr-9 pl-3 py-2 text-xs rounded-xl border border-slate-200" />
              </div>
              <div class="flex flex-wrap gap-2">
                <select id="fin-type-filter" class="px-3 py-2 text-xs rounded-xl border border-slate-200">
                  <option value="all" ${uiFilters.finType === 'all' ? 'selected' : ''}>الكل</option>
                  <option value="income" ${uiFilters.finType === 'income' ? 'selected' : ''}>إيرادات فقط</option>
                  <option value="expense" ${uiFilters.finType === 'expense' ? 'selected' : ''}>مصروفات فقط</option>
                </select>
                <button id="btn-export-fin-excel" class="px-3.5 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs hover:bg-emerald-700 flex items-center gap-1.5">
                  <i data-lucide="file-spreadsheet" class="w-4 h-4"></i>
                  <span>تصدير Excel</span>
                </button>
                <button id="btn-add-expense" class="px-4 py-2 rounded-xl bg-rose-600 text-white font-bold text-xs hover:bg-rose-700">+ مصروف جديد</button>
              </div>
            </div>

            <div class="divide-y divide-slate-100">
              ${filteredLog.length === 0 ? `<div class="py-6 text-center text-slate-400 text-xs">لا توجد عمليات مطابقة للبحث</div>` : filteredLog.map(e => `
                <div class="py-2.5 flex items-center justify-between gap-2 text-xs">
                  <div class="min-w-0 flex-1">
                    <span class="font-bold text-slate-900 block truncate">${esc(e.title)}</span>
                    <div class="text-[11px] text-slate-400">${esc(e.category)} • ${esc(e.date)}</div>
                  </div>
                  <div class="flex items-center gap-2 shrink-0">
                    <span class="font-extrabold whitespace-nowrap ${e.type === 'income' ? 'text-emerald-600' : 'text-rose-600'}">
                      ${e.type === 'income' ? '+' : '-'} ${fmtEGP(e.amount)}
                    </span>
                    <button data-view-fin="${e.id}" class="px-2.5 py-1.5 rounded-lg bg-slate-100 text-slate-700 hover:bg-slate-900 hover:text-white font-bold text-[11px] flex items-center gap-1 transition" title="عرض / طباعة PDF">
                      <i data-lucide="printer" class="w-3.5 h-3.5"></i>
                      <span>PDF</span>
                    </button>
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </div>
      `;

      const ctx = document.getElementById('finance-chart');
      if (ctx && window.Chart) {
        if (financeChartInstance) financeChartInstance.destroy();
        financeChartInstance = new Chart(ctx, {
          type: 'bar',
          data: {
            labels: ['الإيرادات', 'المصروفات', ...(currentRole === 'owner' ? ['الصافي'] : [])],
            datasets: [{
              label: 'جنيه مصري',
              data: [totalIncome, totalExpense, ...(currentRole === 'owner' ? [netProfit] : [])],
              backgroundColor: ['#10b981', '#f43f5e', ...(currentRole === 'owner' ? ['#4f46e5'] : [])],
              borderRadius: 10
            }]
          },
          options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } } }
        });
      }
    }

    function openExpenseReceiptModal(exp) {
      const s = state.settings;
      openModal(`إيصال عملية مالية`, `
        <div id="exp-a4-doc" dir="rtl" lang="ar" style="direction: rtl; text-align: right; unicode-bidi: embed; font-family: 'Cairo', sans-serif;" class="a4-preview p-5 border border-slate-200 rounded-2xl bg-white text-slate-900 space-y-4">
          <div class="flex justify-between items-center border-b-2 border-slate-900 pb-3">
            <div>
              <h2 class="text-lg font-extrabold">${esc(s.storeName)}</h2>
              <p class="text-xs text-slate-500">${esc(s.address)} • ${esc(s.phone)}</p>
            </div>
            <div class="text-left">
              <div class="text-xs font-bold text-slate-500">${exp.type === 'income' ? 'إيصال استلام نقدية' : 'سند صرف مالي'}</div>
              <div class="text-xs text-slate-500">${esc(exp.date)}</div>
            </div>
          </div>
          <div class="bg-slate-50 p-4 rounded-xl space-y-2 text-xs">
            <div class="flex justify-between"><span class="text-slate-500 font-bold">البند</span><span class="font-bold">${esc(exp.category)}</span></div>
            <div class="flex justify-between"><span class="text-slate-500 font-bold">البيان</span><span class="font-bold">${esc(exp.title)}</span></div>
            <div class="flex justify-between text-sm font-extrabold pt-2 border-t border-slate-200"><span>المبلغ</span><span>${fmtEGP(exp.amount)}</span></div>
          </div>
        </div>
        <div class="grid grid-cols-2 gap-2.5 mt-4">
          <button id="btn-exp-save-pdf" class="py-2.5 px-4 rounded-xl bg-slate-900 text-white font-bold text-xs flex items-center justify-center gap-2 hover:bg-slate-800">
            <i data-lucide="download" class="w-4 h-4"></i>
            <span>حفظ PDF (A4)</span>
          </button>
          <button id="btn-exp-print" class="py-2.5 px-4 rounded-xl bg-slate-100 text-slate-800 font-bold text-xs flex items-center justify-center gap-2 hover:bg-slate-200">
            <i data-lucide="printer" class="w-4 h-4"></i>
            <span>طباعة A4</span>
          </button>
        </div>
      `);
      document.getElementById('btn-exp-print').addEventListener('click', () => {
        document.getElementById('print-area').innerHTML = document.getElementById('exp-a4-doc').outerHTML;
        window.print();
      });
      document.getElementById('btn-exp-save-pdf').addEventListener('click', async () => {
        const pdf = await generateA4PdfBlob('exp-a4-doc');
        if (pdf) {
          pdf.save(`receipt-${exp.date}.pdf`);
          showToast('تم تنزيل الإيصال بصيغة PDF');
        }
      });
    }

    function openExpenseModal() {
      openModal('إضافة مصروف تشغيل', `
        <form id="expense-form" class="space-y-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">البند *</label>
            <select name="category" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200">
              <option value="كهرباء">كهرباء</option>
              <option value="مياه">مياه</option>
              <option value="إيجار">إيجار</option>
              <option value="نقل وشحن">نقل وشحن</option>
              <option value="صيانة ونظافة">صيانة ونظافة</option>
              <option value="أخرى">أخرى</option>
            </select>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">البيان / الوصف *</label>
            <input name="title" required placeholder="مثال: فاتورة كهرباء شهر ديسمبر" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">المبلغ (ج.م) *</label>
            <input name="amount" type="number" required min="1" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
          </div>
          <button type="submit" class="w-full py-3 rounded-xl bg-rose-600 text-white font-bold text-sm hover:bg-rose-700">حفظ المصروف</button>
        </form>
      `);
      document.getElementById('expense-form').addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(e.target);
        state.expenses.unshift({
          id: 'e' + Date.now(),
          date: todayStr(),
          category: fd.get('category'),
          title: String(fd.get('title')).trim(),
          amount: Number(fd.get('amount')),
          type: 'expense'
        });
        saveState();
        closeModal();
        renderCurrentTab();
        showToast('تم تسجيل المصروف بنجاح');
      });
    }

    function openStaffModal(staffMember = null) {
      const isEdit = Boolean(staffMember);
      openModal(isEdit ? 'تعديل بيانات الموظف' : 'إضافة موظف جديد', `
        <form id="staff-form" class="space-y-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">اسم الموظف *</label>
            <input name="name" required value="${esc(staffMember?.name || '')}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">الوظيفة *</label>
            <input name="roleTitle" required value="${esc(staffMember?.roleTitle || '')}" placeholder="مثال: بائع" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">المرتب الأساسي (ج.م) *</label>
            <input name="baseSalary" type="number" required min="1" value="${staffMember?.baseSalary ?? 5000}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
          </div>
          ${isEdit ? `
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">السُلف المسجلة (ج.م)</label>
              <input name="advances" type="number" min="0" value="${staffMember?.advances ?? 0}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
            </div>
          ` : ''}
          <button type="submit" class="w-full py-3 rounded-xl bg-slate-900 text-white font-bold text-sm">حفظ</button>
        </form>
      `);
      document.getElementById('staff-form').addEventListener('submit', ev => {
        ev.preventDefault();
        const fd = new FormData(ev.target);
        if (isEdit) {
          staffMember.name = String(fd.get('name')).trim();
          staffMember.roleTitle = String(fd.get('roleTitle')).trim();
          staffMember.baseSalary = Number(fd.get('baseSalary'));
          staffMember.advances = Math.max(0, Number(fd.get('advances') || 0));
        } else {
          state.staff.push({
            id: 'st' + Date.now(),
            name: String(fd.get('name')).trim(),
            roleTitle: String(fd.get('roleTitle')).trim(),
            baseSalary: Number(fd.get('baseSalary')),
            advances: 0,
            paidThisMonth: 0,
            lastPaid: ''
          });
        }
        saveState();
        closeModal();
        renderCurrentTab();
        showToast(isEdit ? 'تم تحديث بيانات الموظف' : 'تمت إضافة الموظف');
      });
    }

    function openStaffAdvanceModal(staffMember) {
      openModal(`تسجيل سلفة / خصم على: ${staffMember.name}`, `
        <form id="advance-form" class="space-y-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">قيمة السلفة أو الخصم (ج.م) *</label>
            <input name="amount" type="number" required min="1" placeholder="مثال: 300" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
          </div>
          <button type="submit" class="w-full py-3 rounded-xl bg-amber-600 text-white font-bold text-sm hover:bg-amber-700">تسجيل الخصم على المرتب</button>
        </form>
      `);
      document.getElementById('advance-form').addEventListener('submit', e => {
        e.preventDefault();
        const amount = Number(new FormData(e.target).get('amount'));
        staffMember.advances += amount;
        state.expenses.unshift({
          id: 'e' + Date.now(),
          date: todayStr(),
          category: 'سُلف موظفين',
          title: `سلفة للموظف: ${staffMember.name}`,
          amount,
          type: 'expense'
        });
        saveState();
        closeModal();
        renderCurrentTab();
        showToast(`تم تسجيل سلفة ${fmtEGP(amount)} وتخصم تلقائياً من راتبه`);
      });
    }

    function openStaffPayModal(staffMember) {
      const paid = staffMember.paidThisMonth || 0;
      const remaining = Math.max(0, staffMember.baseSalary - staffMember.advances - paid);
      openModal(`صرف راتب / دفعة لـ: ${staffMember.name}`, `
        <form id="pay-staff-form" class="space-y-3">
          <div class="p-3 rounded-xl bg-slate-50 text-xs space-y-1">
            <div class="flex justify-between"><span>المرتب الأساسي:</span><span class="font-bold">${fmtEGP(staffMember.baseSalary)}</span></div>
            <div class="flex justify-between text-rose-600"><span>السُلف المخصومة:</span><span class="font-bold">- ${fmtEGP(staffMember.advances)}</span></div>
            <div class="flex justify-between text-indigo-600"><span>المصروف سابقاً هذا الشهر:</span><span class="font-bold">- ${fmtEGP(paid)}</span></div>
            <div class="flex justify-between text-emerald-700 font-extrabold pt-1 border-t border-slate-200"><span>المتبقي المستحق:</span><span>${fmtEGP(remaining)}</span></div>
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">المبلغ المصروف الآن (يمكن صرف جزء من المرتب) *</label>
            <input name="amount" type="number" required min="1" value="${remaining > 0 ? remaining : 500}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
          </div>
          <button type="submit" class="w-full py-3 rounded-xl bg-emerald-600 text-white font-bold text-sm hover:bg-emerald-700">تأكيد الصرف والخصم من الماليات</button>
        </form>
      `);
      document.getElementById('pay-staff-form').addEventListener('submit', e => {
        e.preventDefault();
        const amount = Number(new FormData(e.target).get('amount'));
        staffMember.paidThisMonth = (staffMember.paidThisMonth || 0) + amount;
        staffMember.lastPaid = todayStr();
        state.expenses.unshift({
          id: 'e' + Date.now(),
          date: todayStr(),
          category: 'رواتب',
          title: `دفعة راتب للموظف: ${staffMember.name}`,
          amount,
          type: 'expense'
        });
        saveState();
        closeModal();
        renderCurrentTab();
        showToast(`تم صرف ${fmtEGP(amount)} لـ ${staffMember.name} وتسميعها في الماليات`);
      });
    }

    // =========================================================================
    // 9. TAB 6: CRM & WHATSAPP CAMPAIGNS (EDIT & DELETE CUSTOMERS)
    // =========================================================================
    function renderCRM(container) {
      const q = uiFilters.crmSearch.trim().toLowerCase();
      const filtered = state.customers.filter(c => !q || c.name.toLowerCase().includes(q) || c.phone.includes(q));

      container.innerHTML = `
        <div class="space-y-4">
          <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 class="font-extrabold text-sm text-slate-900 flex items-center gap-2">
              <i data-lucide="megaphone" class="w-4 h-4 text-emerald-600"></i>
              <span>تجهيز حملة عروض وخصومات عبر واتساب</span>
            </h3>
            <div class="flex flex-wrap gap-2">
              <button type="button" data-wa-tpl="eid" class="px-3 py-1.5 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 font-bold text-xs hover:bg-amber-100">🌙 تهنئة عيد</button>
              <button type="button" data-wa-tpl="season" class="px-3 py-1.5 rounded-xl bg-indigo-50 text-indigo-800 border border-indigo-200 font-bold text-xs hover:bg-indigo-100">🏷️ خصومات الصيف / الشتاء</button>
              <button type="button" data-wa-tpl="vip" class="px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-800 border border-emerald-200 font-bold text-xs hover:bg-emerald-100">⭐ عرض لعملائنا المميزين</button>
            </div>
            <textarea id="crm-campaign-msg" rows="3" class="w-full p-3 text-xs sm:text-sm rounded-xl border border-slate-200 focus:border-emerald-500 focus:outline-none">أهلاً بك يا {name} في ${esc(state.settings.storeName)}! 🎉 خصم خاص 20% على التشكيلة الجديدة لفترة محدودة.</textarea>
            <div class="relative">
              <i data-lucide="search" class="w-4 h-4 text-slate-400 absolute right-3 top-1/2 -translate-y-1/2"></i>
              <input id="crm-search-input" type="text" value="${esc(uiFilters.crmSearch)}" placeholder="ابحث باسم العميل أو رقم الموبايل..." class="w-full pr-9 pl-3 py-2.5 text-sm rounded-xl border border-slate-200" />
            </div>
          </div>

          <div class="grid grid-cols-1 md:grid-cols-2 gap-3">
            ${filtered.length === 0 ? `<div class="col-span-full bg-white p-8 rounded-2xl text-center text-slate-400 text-sm">لا يوجد عملاء مطابقين</div>` : filtered.map(c => `
              <div class="bg-white p-4 rounded-2xl border border-slate-200 shadow-xs flex items-center justify-between gap-3">
                <div>
                  <div class="font-extrabold text-sm text-slate-900">${esc(c.name)}</div>
                  <div class="text-xs text-slate-500">${esc(c.phone)} • مشتريات: ${fmtEGP(c.totalSpent)}</div>
                  ${c.debt > 0 ? `<div class="text-[11px] font-bold text-rose-600 mt-0.5">عليه آجل: ${fmtEGP(c.debt)}</div>` : ''}
                </div>
                <div class="flex flex-col gap-1.5 items-end shrink-0">
                  <button data-send-wa="${c.id}" class="px-3.5 py-2 rounded-xl bg-emerald-600 text-white font-bold text-xs flex items-center gap-1.5 hover:bg-emerald-700">
                    <i data-lucide="send" class="w-3.5 h-3.5"></i>
                    <span>إرسال العرض</span>
                  </button>
                  <div class="flex gap-1">
                    <button data-edit-cust="${c.id}" class="p-1.5 rounded-lg bg-slate-100 text-slate-600 hover:text-indigo-600" title="تعديل"><i data-lucide="edit-3" class="w-3.5 h-3.5"></i></button>
                    <button data-del-cust="${c.id}" class="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-100" title="حذف"><i data-lucide="trash-2" class="w-3.5 h-3.5"></i></button>
                  </div>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    function openCustomerModal(cust) {
      openModal(`تعديل بيانات العميل: ${cust.name}`, `
        <form id="cust-edit-form" class="space-y-3">
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">اسم العميل *</label>
            <input name="name" required value="${esc(cust.name)}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">رقم الموبايل / الواتساب *</label>
            <input name="phone" required value="${esc(cust.phone)}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
          </div>
          <div>
            <label class="block text-xs font-bold text-slate-700 mb-1">الرصيد المتبقي (آجل) ج.م</label>
            <input name="debt" type="number" min="0" value="${cust.debt || 0}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
          </div>
          <button type="submit" class="w-full py-3 rounded-xl bg-indigo-600 text-white font-bold text-sm hover:bg-indigo-700">حفظ التعديلات</button>
        </form>
      `);
      document.getElementById('cust-edit-form').addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(e.target);
        cust.name = String(fd.get('name')).trim();
        cust.phone = String(fd.get('phone')).trim();
        cust.debt = Math.max(0, Number(fd.get('debt') || 0));
        saveState();
        closeModal();
        renderCurrentTab();
        showToast('تم تحديث بيانات العميل');
      });
    }

    // =========================================================================
    // 10. TAB 7: SETTINGS
    // =========================================================================
    function renderSettings(container) {
      const s = state.settings;
      let savedFb = '';
      try { savedFb = localStorage.getItem(FB_CONFIG_KEY) || ''; } catch (e) {}

      container.innerHTML = `
        <div class="max-w-2xl space-y-5">
          <form id="settings-form" class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h3 class="font-extrabold text-base text-slate-900">بيانات المحل وهوية الفواتير (A4)</h3>
            <div class="flex items-center gap-4">
              <div id="settings-logo-preview" class="w-16 h-16 rounded-2xl bg-slate-100 border border-slate-200 flex items-center justify-center overflow-hidden shrink-0">
                ${s.logoDataUrl ? `<img src="${esc(s.logoDataUrl)}" class="w-full h-full object-cover" />` : `<i data-lucide="image" class="w-6 h-6 text-slate-400"></i>`}
              </div>
              <div class="flex-1">
                <label class="block text-xs font-bold text-slate-700 mb-1">رفع لوجو المحل</label>
                <input id="settings-logo-file" type="file" accept="image/*" class="text-xs text-slate-500 file:ml-3 file:py-1.5 file:px-3 file:rounded-lg file:border-0 file:bg-indigo-50 file:text-indigo-700 file:font-bold" />
              </div>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">اسم المحل</label>
                <input name="storeName" value="${esc(s.storeName)}" required class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
              </div>
              <div>
                <label class="block text-xs font-bold text-slate-700 mb-1">رقم التليفون</label>
                <input name="phone" value="${esc(s.phone)}" required class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
              </div>
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">العنوان (يظهر في الفاتورة)</label>
              <input name="address" value="${esc(s.address)}" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200" />
            </div>
            <div>
              <label class="block text-xs font-bold text-slate-700 mb-1">تذييل الفاتورة</label>
              <textarea name="footerNote" rows="2" class="w-full px-3 py-2 text-sm rounded-xl border border-slate-200">${esc(s.footerNote)}</textarea>
            </div>
            <button type="submit" class="w-full py-3 rounded-xl bg-indigo-600 text-white font-bold text-sm hover:bg-indigo-700">حفظ بيانات المحل</button>
          </form>

          <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 class="font-extrabold text-base text-slate-900">النسخ الاحتياطي الأوفلاين والمزامنة على ملف محلي</h3>
            <p class="text-xs text-slate-500">احتفظ بنسخة كاملة من بيانات المحل على جهازك أو اربط ملفاً للمزامنة بضغطة زر واسترجعها في أي وقت.</p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button type="button" id="btn-export-backup" class="py-2.5 px-4 rounded-xl bg-indigo-50 text-indigo-700 font-bold text-xs hover:bg-indigo-100 flex items-center justify-center gap-1.5">
                <i data-lucide="download" class="w-4 h-4"></i>
                <span>تنزيل نسخة احتياطية (Backup)</span>
              </button>
              <label class="py-2.5 px-4 rounded-xl bg-emerald-50 text-emerald-700 font-bold text-xs hover:bg-emerald-100 flex items-center justify-center gap-1.5 cursor-pointer">
                <i data-lucide="upload" class="w-4 h-4"></i>
                <span>استرجاع من ملف (Restore)</span>
                <input id="input-restore-backup" type="file" accept=".json,application/json" class="hidden" />
              </label>
              <button type="button" id="btn-link-sync-file" class="py-2.5 px-4 rounded-xl bg-slate-900 text-white font-bold text-xs hover:bg-slate-800 flex items-center justify-center gap-1.5">
                <i data-lucide="link" class="w-4 h-4"></i>
                <span>ربط ملف للمزامنة (Sync)</span>
              </button>
              <button type="button" id="btn-sync-now" class="py-2.5 px-4 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 font-bold text-xs hover:bg-amber-100 flex items-center justify-center gap-1.5">
                <i data-lucide="refresh-cw" class="w-4 h-4"></i>
                <span>مزامنة وحفظ الآن</span>
              </button>
            </div>
            <div id="sync-file-status" class="text-[11px] text-slate-500"></div>
          </div>

          <div class="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs space-y-3">
            <h3 class="font-extrabold text-base text-slate-900">إدارة بيانات التطبيق</h3>
            <div class="flex flex-wrap gap-2">
              <button id="btn-reset-demo" class="flex-1 py-2.5 px-4 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs hover:bg-slate-200">استعادة البيانات التجريبية</button>
              <button id="btn-clean-start" class="flex-1 py-2.5 px-4 rounded-xl bg-rose-600 text-white font-bold text-xs hover:bg-rose-700">مسح كل البيانات المؤقتة (بدء على نظافة)</button>
            </div>
          </div>
        </div>
      `;

      document.getElementById('settings-logo-file').addEventListener('change', e => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => {
          state.settings.logoDataUrl = ev.target.result;
          saveState();
          syncBranding();
          renderCurrentTab();
          showToast('تم تحديث اللوجو بنجاح');
        };
        reader.readAsDataURL(file);
      });

      document.getElementById('settings-form').addEventListener('submit', e => {
        e.preventDefault();
        const fd = new FormData(e.target);
        state.settings.storeName = String(fd.get('storeName')).trim();
        state.settings.phone = String(fd.get('phone')).trim();
        state.settings.address = String(fd.get('address')).trim();
        state.settings.footerNote = String(fd.get('footerNote')).trim();
        saveState();
        syncBranding();
        showToast('تم حفظ إعدادات المحل');
      });



      document.getElementById('btn-reset-demo').addEventListener('click', () => {
        state = JSON.parse(JSON.stringify(DEFAULT_STATE));
        saveState();
        syncBranding();
        renderCurrentTab();
        showToast('تمت استعادة البيانات التجريبية الافتراضية');
      });

      document.getElementById('btn-clean-start').addEventListener('click', () => {
        openConfirmModal('مسح كل البيانات المؤقتة', 'سيتم حذف جميع الأصناف التجريبية والمبيعات والمشتريات والمصاريف والعملاء والموردين والموظفين لتبدأ المحل على نظافة (مع الاحتفاظ باسم المحل واللوجو). هل أنت متأكد؟', () => {
          state.products = [];
          state.suppliers = [];
          state.purchases = [];
          state.customers = [];
          state.sales = [];
          state.expenses = [];
          state.staff = [];
          saveState();
          renderCurrentTab();
          showToast('تم مسح البيانات المؤقتة بنجاح — جاهز للبدء على نظافة!');
        });
      });

      function downloadBackupJson() {
        const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `styleplus-backup-${todayStr()}.json`;
        a.click();
        URL.revokeObjectURL(a.href);
      }

      document.getElementById('btn-export-backup').addEventListener('click', () => {
        downloadBackupJson();
        showToast('تم تنزيل ملف النسخة الاحتياطية');
      });

      document.getElementById('input-restore-backup').addEventListener('change', e => {
        const file = e.target.files?.[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = ev => {
          try {
            const imported = JSON.parse(ev.target.result);
            if (!imported || !imported.settings || !Array.isArray(imported.products)) {
              return showToast('ملف النسخة الاحتياطية غير صالح', 'error');
            }
            state = imported;
            saveState();
            syncBranding();
            renderCurrentTab();
            showToast('تمت استعادة كافة البيانات من الملف بنجاح');
          } catch (err) {
            showToast('تعذر قراءة الملف', 'error');
          }
        };
        reader.readAsText(file);
      });

      async function saveHandleToIDB(handle) {
        return new Promise(resolve => {
          try {
            const req = indexedDB.open('styleplus_sync_db', 1);
            req.onupgradeneeded = () => req.result.createObjectStore('handles');
            req.onsuccess = () => {
              const tx = req.result.transaction('handles', 'readwrite');
              tx.objectStore('handles').put(handle, 'syncFile');
              tx.oncomplete = () => resolve(true);
            };
            req.onerror = () => resolve(false);
          } catch (e) { resolve(false); }
        });
      }

      async function getHandleFromIDB() {
        return new Promise(resolve => {
          try {
            const req = indexedDB.open('styleplus_sync_db', 1);
            req.onupgradeneeded = () => req.result.createObjectStore('handles');
            req.onsuccess = () => {
              const tx = req.result.transaction('handles', 'readonly');
              const getReq = tx.objectStore('handles').get('syncFile');
              getReq.onsuccess = () => resolve(getReq.result || null);
              getReq.onerror = () => resolve(null);
            };
            req.onerror = () => resolve(null);
          } catch (e) { resolve(null); }
        });
      }

      async function writeToFileHandle(handle) {
        if (handle.queryPermission) {
          const perm = await handle.queryPermission({ mode: 'readwrite' });
          if (perm !== 'granted') {
            const reqPerm = await handle.requestPermission({ mode: 'readwrite' });
            if (reqPerm !== 'granted') throw new Error('PERMISSION_DENIED');
          }
        }
        const writable = await handle.createWritable();
        await writable.write(JSON.stringify(state, null, 2));
        await writable.close();
      }

      document.getElementById('btn-link-sync-file').addEventListener('click', async () => {
        const statusEl = document.getElementById('sync-file-status');
        if (!window.showSaveFilePicker) {
          statusEl.textContent = 'متصفحك الحالي لا يدعم الكتابة المباشرة على نفس الملف. استخدم زر "تنزيل نسخة احتياطية" بالأعلى.';
          showToast('المزامنة المباشرة على نفس الملف مدعومة في Chrome/Edge على الكمبيوتر والأندرويد', 'info');
          return;
        }
        try {
          const handle = await window.showSaveFilePicker({
            suggestedName: 'styleplus-sync-backup.json',
            types: [{ description: 'JSON Backup', accept: { 'application/json': ['.json'] } }]
          });
          window._syncFileHandle = handle;
          await saveHandleToIDB(handle);
          await writeToFileHandle(handle);
          statusEl.textContent = `تم ربط الملف "${handle.name}" وسيتم التحديث (Overwrite) عليه مباشرة ✅`;
          showToast('تم ربط ملف المزامنة بنجاح');
        } catch (err) {
          if (err && err.name === 'AbortError') return;
          statusEl.textContent = 'نافذة المعاينة الحالية تمنع فتح مجلدات الجهاز لأسباب أمنية؛ عند فتح التطبيق كصفحة مستقلة أو على Firebase ستعمل نافذة اختيار الفولدر والكتابة على نفس الملف مباشرة.';
          showToast('افتح التطبيق في نافذة مستقلة أو على Firebase لاستخدام الحفظ المباشر في نفس الملف', 'info');
        }
      });

      document.getElementById('btn-sync-now').addEventListener('click', async () => {
        const statusEl = document.getElementById('sync-file-status');
        let handle = window._syncFileHandle || await getHandleFromIDB();
        if (!handle) {
          statusEl.textContent = 'لم يتم ربط ملف مزامنة بعد. اضغط "ربط ملف للمزامنة" أولاً أو استخدم "تنزيل نسخة احتياطية".';
          showToast('اربط ملف مزامنة أولاً', 'info');
          return;
        }
        try {
          window._syncFileHandle = handle;
          await writeToFileHandle(handle);
          statusEl.textContent = `تم تحديث نفس الملف "${handle.name}" (Overwrite) الساعة ${new Date().toLocaleTimeString('ar-EG')} ✅`;
          showToast('تمت المزامنة والكتابة على نفس الملف بنجاح');
        } catch (err) {
          statusEl.textContent = 'تعذر الكتابة المباشرة على الملف. أعد ربط الملف أو استخدم تنزيل نسخة احتياطية.';
          showToast('تعذر التحديث المباشر على الملف', 'error');
        }
      });
    }

    // =========================================================================
    // 11. GLOBAL EVENT DELEGATION
    // =========================================================================
    document.addEventListener('click', e => {
      const roleBtn = e.target.closest('[data-role-login]');
      if (roleBtn) return loginAs(roleBtn.dataset.roleLogin);

      const navBtn = e.target.closest('[data-nav-tab]');
      if (navBtn) return switchTab(navBtn.dataset.navTab);

      if (e.target.closest('#btn-mobile-more')) {
        document.getElementById('mobile-more-sheet').classList.remove('hidden');
        return;
      }
      if (e.target.id === 'mobile-more-backdrop') {
        document.getElementById('mobile-more-sheet').classList.add('hidden');
        return;
      }
      if (e.target.closest('#btn-logout-desktop') || e.target.closest('#btn-logout-mobile')) return logout();
      if (e.target.closest('#modal-close-btn') || e.target.id === 'modal-backdrop') return closeModal();

      // POS actions
      const posCat = e.target.closest('[data-pos-cat]');
      if (posCat) { uiFilters.posCategory = posCat.dataset.posCat; return renderCurrentTab(); }

      const addCartBtn = e.target.closest('[data-add-cart]');
      if (addCartBtn) {
        const prod = state.products.find(p => p.id === addCartBtn.dataset.addCart);
        if (!prod || prod.stock <= 0) return;
        const existing = cart.find(c => c.productId === prod.id);
        if (existing) {
          if (existing.qty >= prod.stock) return showToast('الكمية وصلت للحد المتاح في المخزن', 'error');
          existing.qty++;
        } else {
          cart.push({ productId: prod.id, name: prod.name, size: prod.size, color: prod.color, price: prod.sellPrice, qty: 1 });
        }
        return renderCurrentTab();
      }

      const incBtn = e.target.closest('[data-cart-inc]');
      if (incBtn) {
        const item = cart.find(c => c.productId === incBtn.dataset.cartInc);
        const prod = state.products.find(p => p.id === incBtn.dataset.cartInc);
        if (item && prod && item.qty < prod.stock) item.qty++;
        return renderCurrentTab();
      }
      const decBtn = e.target.closest('[data-cart-dec]');
      if (decBtn) {
        const idx = cart.findIndex(c => c.productId === decBtn.dataset.cartDec);
        if (idx > -1) {
          cart[idx].qty--;
          if (cart[idx].qty <= 0) cart.splice(idx, 1);
        }
        return renderCurrentTab();
      }
      if (e.target.closest('#btn-clear-cart')) { cart = []; return renderCurrentTab(); }
      if (e.target.closest('#btn-pos-qr-scan')) return openQRScannerModal();

      if (e.target.closest('#btn-complete-sale')) {
        if (cart.length === 0) return showToast('أضف قطعة واحدة على الأقل للفاتورة', 'error');
        const custName = document.getElementById('pos-cust-name').value.trim();
        const custPhone = document.getElementById('pos-cust-phone').value.trim();
        if (!custName || !custPhone) return showToast('يرجى إدخال اسم ورقم تليفون الزبون', 'error');

        const subtotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
        const discount = Math.max(0, Number(document.getElementById('pos-discount').value || 0));
        const total = Math.max(0, subtotal - discount);
        const paid = Math.min(total, Math.max(0, Number(document.getElementById('pos-paid').value || 0)));
        const remaining = Math.max(0, total - paid);

        cart.forEach(item => {
          const prod = state.products.find(p => p.id === item.productId);
          if (prod) prod.stock = Math.max(0, prod.stock - item.qty);
        });

        let cust = state.customers.find(c => c.phone === custPhone);
        if (!cust) {
          cust = { id: 'c' + Date.now(), name: custName, phone: custPhone, totalSpent: 0, debt: 0, lastVisit: todayStr() };
          state.customers.unshift(cust);
        }
        cust.name = custName;
        cust.totalSpent += total;
        cust.debt += remaining;
        cust.lastVisit = todayStr();

        const sale = {
          id: 'INV-' + (1000 + state.sales.length + 1),
          date: todayStr(),
          customerId: cust.id,
          customerName: custName,
          customerPhone: custPhone,
          sellerRole: currentRole,
          items: JSON.parse(JSON.stringify(cart)),
          subtotal,
          discount,
          total,
          paid,
          remaining
        };
        state.sales.unshift(sale);

        if (paid > 0) {
          state.expenses.unshift({
            id: 'e' + Date.now(),
            date: todayStr(),
            category: 'مبيعات',
            refType: 'sale',
            refId: sale.id,
            title: `فاتورة بيع ${sale.id} - ${custName}`,
            amount: paid,
            type: 'income'
          });
        }

        cart = [];
        saveState();
        renderCurrentTab();
        openA4InvoiceModal(sale);
        return;
      }

      // Inventory actions
      const invCat = e.target.closest('[data-inv-cat]');
      if (invCat) { uiFilters.invCategory = invCat.dataset.invCat; return renderCurrentTab(); }
      if (e.target.closest('#btn-add-product')) return openProductModal(null);
      const editProd = e.target.closest('[data-edit-product]');
      if (editProd) {
        const prod = state.products.find(p => p.id === editProd.dataset.editProduct);
        if (prod) return openProductModal(prod);
      }
      if (e.target.closest('#btn-open-qr-print')) return openQRPrintModal();

      // Purchases & Suppliers actions
      const purTab = e.target.closest('[data-pur-tab]');
      if (purTab) { uiFilters.purSubTab = purTab.dataset.purTab; return renderCurrentTab(); }
      if (e.target.closest('#btn-new-purchase')) return openPurchaseModal();
      const viewPur = e.target.closest('[data-view-pur]');
      if (viewPur) {
        const pur = state.purchases.find(p => p.id === viewPur.dataset.viewPur);
        if (pur) return openSupplierInvoiceModal(pur);
      }
      if (e.target.closest('#btn-add-supplier')) return openSupplierModal(null);
      const editSup = e.target.closest('[data-edit-supplier]');
      if (editSup) {
        const sup = state.suppliers.find(s => s.id === editSup.dataset.editSupplier);
        if (sup) return openSupplierModal(sup);
      }
      const delSup = e.target.closest('[data-del-supplier]');
      if (delSup) {
        const sup = state.suppliers.find(s => s.id === delSup.dataset.delSupplier);
        if (sup) {
          openConfirmModal('حذف مورد', `هل تريد حذف المورد "${sup.name}"؟`, () => {
            state.suppliers = state.suppliers.filter(s => s.id !== sup.id);
            saveState();
            renderCurrentTab();
            showToast('تم حذف المورد');
          });
        }
        return;
      }
      const paySup = e.target.closest('[data-pay-supplier]');
      if (paySup) {
        const sup = state.suppliers.find(s => s.id === paySup.dataset.paySupplier);
        if (sup) return openPaySupplierModal(sup);
      }

      // Collections actions
      const colBtn = e.target.closest('[data-collect-cust]');
      if (colBtn) {
        const cust = state.customers.find(c => c.id === colBtn.dataset.collectCust);
        if (cust) return openCollectModal(cust);
      }

      // Finance & Staff actions
      if (e.target.closest('#btn-add-expense')) return openExpenseModal();
      if (e.target.closest('#btn-export-fin-excel')) {
        const rows = state.expenses.map(ex => ({
          'التاريخ': ex.date,
          'النوع': ex.type === 'income' ? 'إيراد' : 'مصروف',
          'البند': ex.category,
          'البيان': ex.title,
          'المبلغ (ج.م)': ex.amount,
          'رقم مرجعي': ex.refId || ''
        }));
        if (window.XLSX) {
          const ws = XLSX.utils.json_to_sheet(rows);
          const wb = XLSX.utils.book_new();
          wb.Workbook = { Views: [{ RTL: true }] };
          XLSX.utils.book_append_sheet(wb, ws, 'العمليات المالية');
          XLSX.writeFile(wb, `styleplus-financials-${todayStr()}.xlsx`);
          showToast('تم تصدير العمليات المالية إلى ملف Excel');
        } else {
          showToast('تعذر تحميل مكتبة Excel', 'error');
        }
        return;
      }
      const viewFinBtn = e.target.closest('[data-view-fin]');
      if (viewFinBtn) {
        const exp = state.expenses.find(x => x.id === viewFinBtn.dataset.viewFin);
        if (!exp) return;
        if (exp.refType === 'sale' && exp.refId) {
          const sale = state.sales.find(s => s.id === exp.refId);
          if (sale) return openA4InvoiceModal(sale);
        }
        if (exp.refType === 'purchase' && exp.refId) {
          const pur = state.purchases.find(p => p.id === exp.refId);
          if (pur) return openSupplierInvoiceModal(pur);
        }
        // Fallback match by title (e.g. demo INV-1001)
        const invMatch = exp.title.match(/INV-\d+/);
        if (invMatch) {
          const sale = state.sales.find(s => s.id === invMatch[0]);
          if (sale) return openA4InvoiceModal(sale);
        }
        return openExpenseReceiptModal(exp);
      }
      if (e.target.closest('#btn-add-staff')) return openStaffModal(null);
      if (e.target.closest('#btn-reset-staff-month')) {
        openConfirmModal('تصفير رواتب الشهر', 'سيتم تصفير السُلف والمصروف هذا الشهر لجميع الموظفين لبداية شهر جديد، هل أنت متأكد؟', () => {
          state.staff.forEach(st => { st.advances = 0; st.paidThisMonth = 0; });
          saveState();
          renderCurrentTab();
          showToast('تم تصفير حسابات الشهر للموظفين');
        });
        return;
      }
      const editStaff = e.target.closest('[data-edit-staff]');
      if (editStaff) {
        const st = state.staff.find(x => x.id === editStaff.dataset.editStaff);
        if (st) return openStaffModal(st);
      }
      const delStaff = e.target.closest('[data-del-staff]');
      if (delStaff) {
        const st = state.staff.find(x => x.id === delStaff.dataset.delStaff);
        if (st) {
          openConfirmModal('حذف موظف', `هل تريد حذف الموظف "${st.name}"؟`, () => {
            state.staff = state.staff.filter(x => x.id !== st.id);
            saveState();
            renderCurrentTab();
            showToast('تم حذف الموظف');
          });
        }
        return;
      }
      const advBtn = e.target.closest('[data-staff-advance]');
      if (advBtn) {
        const st = state.staff.find(x => x.id === advBtn.dataset.staffAdvance);
        if (st) return openStaffAdvanceModal(st);
      }
      const payStaffBtn = e.target.closest('[data-staff-pay]');
      if (payStaffBtn) {
        const st = state.staff.find(x => x.id === payStaffBtn.dataset.staffPay);
        if (st) return openStaffPayModal(st);
      }

      // CRM Customer Edit/Delete & WhatsApp
      const editCust = e.target.closest('[data-edit-cust]');
      if (editCust) {
        const cust = state.customers.find(c => c.id === editCust.dataset.editCust);
        if (cust) return openCustomerModal(cust);
      }
      const delCust = e.target.closest('[data-del-cust]');
      if (delCust) {
        const cust = state.customers.find(c => c.id === delCust.dataset.delCust);
        if (cust) {
          openConfirmModal('حذف عميل', `هل تريد حذف العميل "${cust.name}"؟`, () => {
            state.customers = state.customers.filter(c => c.id !== cust.id);
            saveState();
            renderCurrentTab();
            showToast('تم حذف العميل');
          });
        }
        return;
      }
      const tplBtn = e.target.closest('[data-wa-tpl]');
      if (tplBtn) {
        const sName = state.settings.storeName;
        const tplType = tplBtn.dataset.waTpl;
        const box = document.getElementById('crm-campaign-msg');
        if (box) {
          if (tplType === 'eid') {
            box.value = `كل عام وأنتم بخير يا {name} بمناسبة العيد! 🌙✨ أسرة ${sName} تتمنى لكم عيداً سعيداً، ويسعدنا تشريفكم للاستفادة من تشكيلة العيد الجديدة بخصم خاص.`;
          } else if (tplType === 'season') {
            box.value = `أهلاً بك يا {name} في ${sName}! 🏷️🔥 بدأت الآن تخفيضات الموسم (صيف / شتاء) بخصومات تصل إلى 30% على جميع القطع لفترة محدودة. مستنيينك تنورنا!`;
          } else if (tplType === 'vip') {
            box.value = `عميلنا المميز {name} ⭐ تقديراً لتعاملك الدائم مع ${sName}، ليك خصم VIP خاص 25% + هدية إضافية عند زيارتك القادمة للمحل!`;
          }
          showToast('تم تجهيز نص الرسالة بنجاح');
        }
        return;
      }

      const waBtn = e.target.closest('[data-send-wa]');
      if (waBtn) {
        const cust = state.customers.find(c => c.id === waBtn.dataset.sendWa);
        if (cust) {
          const tpl = document.getElementById('crm-campaign-msg').value;
          const msg = tpl.replace(/\{name\}/g, cust.name);
          window.open(`https://wa.me/${normalizeEgyptPhone(cust.phone)}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener,noreferrer');
        }
      }
    });

    document.addEventListener('input', e => {
      const id = e.target.id;
      const map = {
        'pos-search-input': 'posSearch',
        'inv-search-input': 'invSearch',
        'pur-search-input': 'purSearch',
        'col-search-input': 'colSearch',
        'fin-search-input': 'finSearch',
        'crm-search-input': 'crmSearch'
      };
      if (map[id]) {
        const pos = e.target.selectionStart;
        uiFilters[map[id]] = e.target.value;
        renderCurrentTab();
        const el = document.getElementById(id);
        if (el) { el.focus(); el.setSelectionRange(pos, pos); }
      }
    });

    document.addEventListener('change', e => {
      if (e.target.id === 'fin-type-filter') {
        uiFilters.finType = e.target.value;
        renderCurrentTab();
      }
    });

    window.addEventListener('DOMContentLoaded', () => {
      syncBranding();
      lucide.createIcons();
    });