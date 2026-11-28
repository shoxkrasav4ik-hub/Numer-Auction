/**
 * AUTO NUMBER AUCTION - CORE APPLICATION LOGIC
 * Stack: Vanilla JS + jQuery + Bootstrap 5 + LocalStorage
 */

$(document).ready(function () {
    // =========================================================
    // 1. CONSTANTS & UZBEKISTAN REGIONS DATA
    // =========================================================
    const STORAGE_KEYS = {
        PLATES: 'uz_auto_auction_plates_v2',
        CART: 'uz_auto_auction_cart_v2'
    };

    const UZ_REGIONS = [
        { name: 'Toshkent shahri', code: '01' },
        { name: 'Toshkent viloyati', code: '10' },
        { name: 'Samarqand', code: '30' },
        { name: 'Buxoro', code: '80' },
        { name: 'Andijon', code: '60' },
        { name: 'Farg‘ona', code: '40' },
        { name: 'Namangan', code: '50' },
        { name: 'Qashqadaryo', code: '70' },
        { name: 'Surxondaryo', code: '75' },
        { name: 'Jizzax', code: '25' },
        { name: 'Sirdaryo', code: '20' },
        { name: 'Navoiy', code: '85' },
        { name: 'Xorazm', code: '90' },
        { name: 'Qoraqalpog‘iston Respublikasi', code: '95' }
    ];

  
    const INITIAL_PLATES = [
        { id: 1, number: '01 A 777 AA', price: 850000000, seller: 'Sardor Rahimov', phone: '+998 90 111 77 77', region: 'Toshkent shahri', category: 'Eng qimmat', description: 'Shaxsiy avtomobil uchun eng nufuzli kombinatsiya. Hujjatlar 1 soat ichida YHXBB orqali rasmiylashtiriladi.' },
        { id: 2, number: '01 B 001 BB', price: 620000000, seller: 'Jamshid Karimov', phone: '+998 93 500 01 01', region: 'Toshkent shahri', category: 'Eng qimmat', description: 'Birinchi raqam va bir xil harflar uyg‘unligi. Premium avtomobillar uchun ideal.' },
        { id: 3, number: '01 777 AAA', price: 790000000, seller: 'Otabek Tursunov', phone: '+998 97 777 00 01', region: 'Toshkent shahri', category: 'VIP raqamlar', description: 'Yuridik shaxslar uchun mos keluvchi uchta yettilik seriyasi.' },
        { id: 4, number: '30 A 888 AA', price: 410000000, seller: 'Farrux Alimov', phone: '+998 91 333 88 88', region: 'Samarqand', category: 'VIP raqamlar', description: 'Samarqand viloyatidagi eng xaridorgir va omadli sakkizliklar kombinatsiyasi.' },
        { id: 5, number: '80 B 999 BB', price: 380000000, seller: 'Dilshod Ergashev', phone: '+998 90 711 99 99', region: 'Buxoro', category: 'VIP raqamlar', description: 'Buxoro shahrida turgan holda tez fursatda nomingizga o‘tkazib beriladi.' },
        { id: 6, number: '10 Z 700 ZZ', price: 295000000, seller: 'Rustam Qodirov', phone: '+998 94 600 70 00', region: 'Toshkent viloyati', category: 'VIP raqamlar', description: 'Toshkent viloyati uchun eksklyuziv Z seriyali shaxsiy raqam.' },
        { id: 7, number: '60 A 555 AA', price: 340000000, seller: 'Behzod Xolmatov', phone: '+998 93 444 55 55', region: 'Andijon', category: 'Eng qimmat', description: 'Andijonlik avto-ishqibozlar uchun noyob uchta beshlik.' },
        { id: 8, number: '40 M 007 MM', price: 310000000, seller: 'Ulug‘bek Nosirov', phone: '+998 90 303 00 07', region: 'Farg‘ona', category: 'VIP raqamlar', description: 'Agent 007 uslubidagi maxsus M seriyali shaxsiy davlat raqami.' },
        { id: 9, number: '50 K 111 KK', price: 275000000, seller: 'Shoxrux Mirzayev', phone: '+998 91 202 11 11', region: 'Namangan', category: 'VIP raqamlar', description: 'Namangan bo‘yicha toza va chiroyli kombinatsiya.' },
        { id: 10, number: '70 D 333 DD', price: 240000000, seller: 'Azizbek Bozorov', phone: '+998 99 888 33 33', region: 'Qashqadaryo', category: 'VIP raqamlar', description: 'Qarshi shahrida rasmiylashtiriladi, hech qanday qarzdorlik yo‘q.' },
        { id: 11, number: '75 S 001 SS', price: 260000000, seller: 'Bobur Xudoyberdiyev', phone: '+998 91 555 01 75', region: 'Surxondaryo', category: 'VIP raqamlar', description: 'Surxondaryo viloyati uchun 001 seriyali premium shaxsiy raqam.' },
        { id: 12, number: '25 A 222 AA', price: 215000000, seller: 'Sanjar Ismoilov', phone: '+998 93 321 22 22', region: 'Jizzax', category: 'VIP raqamlar', description: 'Jizzax viloyati uchun bir xil raqam va harflar.' },
        { id: 13, number: '20 H 444 HH', price: 195000000, seller: 'Davron Abdullayev', phone: '+998 90 404 44 44', region: 'Sirdaryo', category: 'O‘rtacha narx', description: 'Guliston shahrida joylashgan, narxi kelishiladi.' },
        { id: 14, number: '85 N 800 NN', price: 145000000, seller: 'Kamoliddin Fayziyev', phone: '+998 93 521 80 00', region: 'Navoiy', category: 'O‘rtacha narx', description: 'Navoiy viloyati uchun chiroyli 800 kombinatsiyasi.' },
        { id: 15, number: '90 X 900 XX', price: 185000000, seller: 'Quvonchbek Matyoqubov', phone: '+998 91 990 90 00', region: 'Xorazm', category: 'O‘rtacha narx', description: 'Urganch shahrida rasmiylashtiriladi. Tez va ishonchli.' },
        { id: 16, number: '95 R 100 RR', price: 165000000, seller: 'Timur Jumaniyazov', phone: '+998 90 707 95 00', region: 'Qoraqalpog‘iston Respublikasi', category: 'O‘rtacha narx', description: 'Nukus shahridan eksklyuziv 100 raqami.' },
        { id: 17, number: '01 L 505 LL', price: 130000000, seller: 'Akmal Vohidov', phone: '+998 97 450 05 05', region: 'Toshkent shahri', category: 'O‘rtacha narx', description: 'Ko‘zgu (zerkalniy) raqam va bir xil L harflari.' },
        { id: 18, number: '01 P 707 PP', price: 175000000, seller: 'Murodjon Zokirov', phone: '+998 90 909 07 07', region: 'Toshkent shahri', category: 'O‘rtacha narx', description: 'Yangi avlod sedani uchun juda yarashadigan shaxsiy raqam.' },
        { id: 19, number: '30 C 303 CC', price: 110000000, seller: 'Anvar Samadov', phone: '+998 93 303 30 30', region: 'Samarqand', category: 'O‘rtacha narx', description: '30 hudud kodi bilan 303 raqamining ajoyib uyg‘unligi.' },
        { id: 20, number: '80 F 808 FF', price: 98000000, seller: 'Sherzod Hamroyev', phone: '+998 91 408 08 08', region: 'Buxoro', category: 'O‘rtacha narx', description: '80 hudud kodi va 808 raqami. Juda esda qolarli.' },
        { id: 21, number: '01 T 121 TT', price: 65000000, seller: 'Eldor Sobirov', phone: '+998 94 121 01 01', region: 'Toshkent shahri', category: 'O‘rtacha narx', description: 'Hamyonbop narxdagi ko‘zgu kombinatsiya.' },
        { id: 22, number: '10 B 010 BB', price: 155000000, seller: 'Jasur Yo‘ldoshev', phone: '+998 90 110 10 10', region: 'Toshkent viloyati', category: 'O‘rtacha narx', description: '10 hudud va 010 raqami birgalikda juda chiroyli ko‘rinadi.' },
        { id: 23, number: '40 A 404 AA', price: 92000000, seller: 'Nodirbek G‘aniyev', phone: '+998 91 654 04 04', region: 'Farg‘ona', category: 'O‘rtacha narx', description: 'Farg‘ona shahrida turibdi, darhol o‘tkazib beriladi.' },
        { id: 24, number: '60 D 060 DD', price: 88000000, seller: 'Ilhomjon Usmonov', phone: '+998 93 260 60 60', region: 'Andijon', category: 'O‘rtacha narx', description: '60 viloyat kodi bilan 060 simmetrik raqami.' },
        { id: 25, number: '01 K 250 KK', price: 28000000, seller: 'Zafar Normurodov', phone: '+998 99 412 25 00', region: 'Toshkent shahri', category: 'Eng arzon', description: 'Kundalik haydash uchun chiroyli juft harfli shaxsiy raqam.' },
        { id: 26, number: '30 M 450 MM', price: 22000000, seller: 'Bahodir Shukurov', phone: '+998 91 533 45 00', region: 'Samarqand', category: 'Eng arzon', description: 'Samarqand viloyati uchun arzon va chiroyli variant.' },
        { id: 27, number: '50 A 320 AA', price: 19500000, seller: 'Olimjon Hakimov', phone: '+998 94 320 50 50', region: 'Namangan', category: 'Eng arzon', description: 'Bir xil AA harflari va yaxlit 320 soni.' },
        { id: 28, number: '70 B 510 BB', price: 16000000, seller: 'Tohir Ro‘ziyev', phone: '+998 90 615 51 00', region: 'Qashqadaryo', category: 'Eng arzon', description: 'Hamyonbop narxda BB seriyali shaxsiy raqam.' },
        { id: 29, number: '85 C 120 CC', price: 14000000, seller: 'Alisher Rajabov', phone: '+998 93 433 12 00', region: 'Navoiy', category: 'Eng arzon', description: 'Navoiy shahridan arzon narxdagi chiroyli raqam.' },
        { id: 30, number: '90 E 210 EE', price: 15000000, seller: 'Mansur O‘razov', phone: '+998 91 912 21 00', region: 'Xorazm', category: 'Eng arzon', description: 'Xorazm viloyati uchun hamyonbop taklif.' },
        { id: 31, number: '25 S 350 SS', price: 17500000, seller: 'Doston Mavlonov', phone: '+998 94 570 35 00', region: 'Jizzax', category: 'Eng arzon', description: 'Yaxlit son va bir xil harflar.' },
        { id: 32, number: '95 K 710 KK', price: 13500000, seller: 'Ruslan Berdiyev', phone: '+998 90 595 71 00', region: 'Qoraqalpog‘iston Respublikasi', category: 'Eng arzon', description: 'Eng arzon narxdagi sifatli shaxsiy davlat raqami.' }
    ];


    let platesData = loadPlatesFromStorage();
    let cartItems = loadCartFromStorage();

    let filterState = {
        category: 'all',
        region: 'all',
        search: '',
        sort: 'default'
    };

    const detailsModal = new bootstrap.Modal(document.getElementById('plateDetailsModal'));
    const toastInstance = new bootstrap.Toast(document.getElementById('liveToast'), { delay: 3000 });

    function loadPlatesFromStorage() {
        const saved = localStorage.getItem(STORAGE_KEYS.PLATES);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed) && parsed.length > 0) return parsed;
            } catch (e) {
                console.error('LocalStorage plates parsing error:', e);
            }
        }
        localStorage.setItem(STORAGE_KEYS.PLATES, JSON.stringify(INITIAL_PLATES));
        return [...INITIAL_PLATES];
    }

    function savePlatesToStorage() {
        localStorage.setItem(STORAGE_KEYS.PLATES, JSON.stringify(platesData));
    }

    function loadCartFromStorage() {
        const saved = localStorage.getItem(STORAGE_KEYS.CART);
        if (saved) {
            try {
                const parsed = JSON.parse(saved);
                if (Array.isArray(parsed)) return parsed;
            } catch (e) {
                console.error('LocalStorage cart parsing error:', e);
            }
        }
        return [];
    }

    function saveCartToStorage() {
        localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cartItems));
    }


    function formatPriceUZS(amount) {
        return new Intl.NumberFormat('uz-UZ').format(amount) + " so'm";
    }


    function parsePlateParts(fullNumber) {
        const cleaned = fullNumber.trim().toUpperCase().replace(/\s+/g, ' ');

        
        const privateMatch = cleaned.match(/^(\d{2})\s*([A-Z])\s*(\d{3})\s*([A-Z]{2})$/);
        if (privateMatch) {
            return {
                type: 'private',
                regionCode: privateMatch[1],
                firstLetter: privateMatch[2],
                digits: privateMatch[3],
                lastLetters: privateMatch[4]
            };
        }

        // 2. Yuridik shaxs raqami: "01 777 AAA"
        const legalMatch = cleaned.match(/^(\d{2})\s*(\d{3})\s*([A-Z]{3})$/);
        if (legalMatch) {
            return {
                type: 'legal',
                regionCode: legalMatch[1],
                digits: legalMatch[2],
                lastLetters: legalMatch[3]
            };
        }

        // Zaxira holat
        const parts = cleaned.split(' ');
        return {
            type: 'fallback',
            regionCode: parts[0] || '01',
            body: parts.slice(1).join(' ') || 'A 777 AA'
        };
    }

    function buildPlateHTML(fullNumber, isLarge = false) {
        const parsed = parsePlateParts(fullNumber);
        let centerSegmentsHTML = '';

        if (parsed.type === 'private') {
            centerSegmentsHTML = `
                <div class="plate-body-segments">
                    <span class="plate-letter-single">${escapeHtml(parsed.firstLetter)}</span>
                    <span class="plate-digits">${escapeHtml(parsed.digits)}</span>
                    <span class="plate-letters-double">${escapeHtml(parsed.lastLetters)}</span>
                </div>
            `;
        } else if (parsed.type === 'legal') {
            centerSegmentsHTML = `
                <div class="plate-body-segments">
                    <span class="plate-digits">${escapeHtml(parsed.digits)}</span>
                    <span class="plate-letters-double">${escapeHtml(parsed.lastLetters)}</span>
                </div>
            `;
        } else {
            centerSegmentsHTML = `
                <div class="plate-body-segments">
                    <span class="plate-digits">${escapeHtml(parsed.body)}</span>
                </div>
            `;
        }

        return `
            <div class="uz-plate ${isLarge ? 'uz-plate-lg' : ''} mx-auto">
                <div class="plate-region">${escapeHtml(parsed.regionCode)}</div>
                <div class="plate-divider"></div>
                ${centerSegmentsHTML}
                <div class="plate-flag-box">
                    <div class="uz-flag-mini">
                        <span class="f-blue"></span>
                        <span class="f-red"></span>
                        <span class="f-white"></span>
                        <span class="f-red"></span>
                        <span class="f-green"></span>
                    </div>
                    <span class="uz-code">UZ</span>
                </div>
            </div>
        `;
    }

    function getCategoryBadgeClass(category) {
        switch (category) {
            case 'VIP raqamlar': return 'badge-cat-vip';
            case 'Eng qimmat': return 'badge-cat-expensive';
            case 'O‘rtacha narx': return 'badge-cat-medium';
            case 'Eng arzon': return 'badge-cat-cheap';
            default: return 'badge-cat-vip';
        }
    }

    function escapeHtml(text) {
        const div = document.createElement('div');
        div.textContent = text;
        return div.innerHTML;
    }

    function showToast(message, type = 'success') {
        const iconMap = {
            success: '<i class="bi bi-check-circle-fill text-crimson fs-5"></i>',
            warning: '<i class="bi bi-exclamation-triangle-fill text-warning fs-5"></i>',
            danger: '<i class="bi bi-x-circle-fill text-danger fs-5"></i>'
        };
        $('#toastMessageBody').html(`${iconMap[type] || iconMap.success}<span>${message}</span>`);
        toastInstance.show();
    }

    function initRegionsUI() {
        const $regionsGrid = $('#regionsGrid');
        const $regionFilterSelect = $('#regionSelectFilter');
        const $sellRegionSelect = $('#sellRegionSelect');

        $regionsGrid.empty();

        UZ_REGIONS.forEach(reg => {
            const count = platesData.filter(p => p.region === reg.name).length;

            $regionsGrid.append(`
                <div class="col-6 col-sm-4 col-md-3 col-lg-2">
                    <button type="button" class="region-chip-btn" data-region="${reg.name}">
                        <span class="text-truncate small fw-semibold me-1">${reg.name}</span>
                        <span class="region-code-pill">${reg.code}</span>
                    </button>
                </div>
            `);

            $regionFilterSelect.append(`<option value="${reg.name}">${reg.code} - ${reg.name} (${count})</option>`);
            $sellRegionSelect.append(`<option value="${reg.name}" data-code="${reg.code}">${reg.code} - ${reg.name}</option>`);
        });
    }

    function refreshRegionCounts() {
        const $regionFilterSelect = $('#regionSelectFilter');
        const currentVal = $regionFilterSelect.val();
        $regionFilterSelect.find('option:not(:first)').remove();

        UZ_REGIONS.forEach(reg => {
            const count = platesData.filter(p => p.region === reg.name).length;
            $regionFilterSelect.append(`<option value="${reg.name}">${reg.code} - ${reg.name} (${count})</option>`);
        });
        $regionFilterSelect.val(currentVal);
        $('#totalNumbersStat').text(`${platesData.length}+`);
    }


    function getFilteredAndSortedPlates() {
        let result = [...platesData];

        if (filterState.category !== 'all') {
            result = result.filter(item => item.category === filterState.category);
        }

        if (filterState.region !== 'all') {
            result = result.filter(item => item.region === filterState.region);
        }

        if (filterState.search.trim() !== '') {
            const q = filterState.search.trim().toLowerCase();
            const numericQuery = q.replace(/\s+/g, '');

            result = result.filter(item => {
                const matchNumber = item.number.toLowerCase().includes(q) || item.number.toLowerCase().replace(/\s+/g, '').includes(numericQuery);
                const matchRegion = item.region.toLowerCase().includes(q);
                const matchSeller = item.seller.toLowerCase().includes(q);
                const matchPrice = item.price.toString().includes(numericQuery) || formatPriceUZS(item.price).toLowerCase().includes(q);
                return matchNumber || matchRegion || matchSeller || matchPrice;
            });
        }

        if (filterState.sort === 'asc') {
            result.sort((a, b) => a.price - b.price);
        } else if (filterState.sort === 'desc') {
            result.sort((a, b) => b.price - a.price);
        }

        return result;
    }

    function renderPlates() {
        const filtered = getFilteredAndSortedPlates();
        const $grid = $('#platesGrid');
        const $noResults = $('#noResultsBox');

        $('#resultsCount').text(filtered.length);
        renderActiveFilterBadges();
        syncFilterControlsUI();

        $grid.empty();

        if (filtered.length === 0) {
            $noResults.removeClass('d-none');
            return;
        }

        $noResults.addClass('d-none');

        filtered.forEach(plate => {
            const isInCart = cartItems.some(c => c.id === plate.id);
            const badgeClass = getCategoryBadgeClass(plate.category);
            const parsedType = parsePlateParts(plate.number).type;
            const plateTypeLabel = parsedType === 'legal' ? 'Yuridik' : 'Shaxsiy';

            const cardHtml = `
                <div class="col-md-6 col-lg-4 col-xl-3">
                    <div class="plate-card">
                        <div>
                            <div class="d-flex justify-content-between align-items-center gap-2 mb-3">
                                <span class="badge ${badgeClass} rounded-pill px-2.5 py-1 fw-semibold" style="font-size: 0.72rem;">
                                    ${escapeHtml(plate.category)}
                                </span>
                                <span class="text-secondary small text-truncate" title="${escapeHtml(plate.region)}">
                                    <i class="bi bi-geo-alt-fill text-crimson me-1"></i>${escapeHtml(plate.region)}
                                </span>
                            </div>

                            <div class="plate-showcase-area">
                                ${buildPlateHTML(plate.number)}
                                <div class="mt-2">
                                    <span class="text-secondary" style="font-size: 0.7rem; letter-spacing: 0.5px;">
                                        <i class="bi bi-car-front me-1 text-crimson"></i>${plateTypeLabel} avtoraqam
                                    </span>
                                </div>
                            </div>

                            <div class="mb-3">
                                <div class="text-secondary small">Narxi:</div>
                                <div class="fs-5 fw-800 text-crimson">${formatPriceUZS(plate.price)}</div>
                            </div>

                            <div class="d-flex align-items-center gap-2 text-light-muted small mb-3 pb-2 border-bottom border-secondary border-opacity-25">
                                <i class="bi bi-person-circle text-secondary fs-6"></i>
                                <span class="text-truncate">${escapeHtml(plate.seller)}</span>
                            </div>
                        </div>

                        <div class="d-grid gap-2">
                            <button type="button" class="btn ${isInCart ? 'btn-dark border border-crimson-subtle text-crimson' : 'btn-crimson'} btn-sm py-2 fw-bold rounded-3 add-to-cart-btn" data-id="${plate.id}">
                                ${isInCart 
                                    ? '<i class="bi bi-check2-all me-1"></i> Savatchada' 
                                    : '<i class="bi bi-bag-plus-fill me-1"></i> Savatchaga qo‘shish'}
                            </button>
                            <button type="button" class="btn btn-outline-light btn-sm py-2 rounded-3 view-details-btn" data-id="${plate.id}">
                                <i class="bi bi-eye me-1"></i> Batafsil
                            </button>
                        </div>
                    </div>
                </div>
            `;
            $grid.append(cardHtml);
        });
    }

    function syncFilterControlsUI() {
        $('.category-pill').removeClass('active');
        $(`.category-pill[data-category="${filterState.category}"]`).addClass('active');

        $('.region-chip-btn').removeClass('active');
        if (filterState.region !== 'all') {
            $(`.region-chip-btn[data-region="${filterState.region}"]`).addClass('active');
        }

        $('#regionSelectFilter').val(filterState.region);
        $('#priceSortSelect').val(filterState.sort);
        if ($('#liveSearchInput').val() !== filterState.search) {
            $('#liveSearchInput').val(filterState.search);
        }
    }

    function renderActiveFilterBadges() {
        const $container = $('#activeFilterBadges');
        $container.empty();

        if (filterState.category !== 'all') {
            $container.append(`
                <span class="badge bg-dark border border-crimson-subtle text-crimson py-1.5 px-2.5">
                    Kategoriya: ${escapeHtml(filterState.category)}
                    <i class="bi bi-x-circle ms-1 clear-single-filter" data-type="category" style="cursor:pointer;"></i>
                </span>
            `);
        }

        if (filterState.region !== 'all') {
            $container.append(`
                <span class="badge bg-dark border border-crimson-subtle text-crimson py-1.5 px-2.5">
                    Hudud: ${escapeHtml(filterState.region)}
                    <i class="bi bi-x-circle ms-1 clear-single-filter" data-type="region" style="cursor:pointer;"></i>
                </span>
            `);
        }

        if (filterState.search.trim() !== '') {
            $container.append(`
                <span class="badge bg-dark border border-crimson-subtle text-crimson py-1.5 px-2.5">
                    Qidiruv: "${escapeHtml(filterState.search)}"
                    <i class="bi bi-x-circle ms-1 clear-single-filter" data-type="search" style="cursor:pointer;"></i>
                </span>
            `);
        }
    }

    function resetAllFilters() {
        filterState = {
            category: 'all',
            region: 'all',
            search: '',
            sort: 'default'
        };
        $('#heroSearchInput').val('');
        $('#liveSearchInput').val('');
        renderPlates();
    }

    // =========================================================
    // 6. SHOPPING CART MANAGEMENT
    // =========================================================
    function addToCart(plateId) {
        const plate = platesData.find(p => p.id === plateId);
        if (!plate) return;

        const exists = cartItems.some(item => item.id === plateId);
        if (exists) {
            showToast(`"${plate.number}" raqami allaqachon savatchada mavjud!`, 'warning');
            return;
        }

        cartItems.push(plate);
        saveCartToStorage();
        renderCart();
        renderPlates();
        showToast(`"${plate.number}" savatchaga qo‘shildi!`, 'success');
    }

    function removeFromCart(plateId) {
        const removed = cartItems.find(item => item.id === plateId);
        cartItems = cartItems.filter(item => item.id !== plateId);
        saveCartToStorage();
        renderCart();
        renderPlates();
        if (removed) {
            showToast(`"${removed.number}" savatchadan o‘chirildi.`, 'danger');
        }
    }

    function renderCart() {
        const count = cartItems.length;
        $('#cartBadge').text(count);
        $('#offcanvasCartCount').text(count);

        const $container = $('#cartItemsContainer');
        const $footer = $('#cartFooterSummary');
        $container.empty();

        if (count === 0) {
            $footer.addClass('d-none');
            $container.html(`
                <div class="h-100 d-flex flex-column align-items-center justify-content-center text-center py-5">
                    <div class="empty-icon-circle mb-3">
                        <i class="bi bi-bag-x text-crimson fs-1"></i>
                    </div>
                    <h5 class="brand-font fw-bold text-white">Savatchangiz bo‘sh</h5>
                    <p class="text-secondary small px-3 mb-4">
                        Hali birorta ham davlat raqami tanlanmagan. Auksion katalogidan o‘zingizga yoqqan raqamni qo‘shing.
                    </p>
                    <button type="button" class="btn btn-crimson-outline rounded-pill px-4" data-bs-dismiss="offcanvas">
                        Raqamlarni ko‘rish
                    </button>
                </div>
            `);
            return;
        }

        $footer.removeClass('d-none');
        let totalSum = 0;

        cartItems.forEach(item => {
            totalSum += Number(item.price);
            $container.append(`
                <div class="cart-item-card">
                    <div class="d-flex justify-content-between align-items-start gap-2 mb-2">
                        <div>
                            <span class="badge bg-dark text-crimson border border-secondary border-opacity-25 mb-1">${escapeHtml(item.region)}</span>
                            <div class="fw-bold font-monospace fs-5 text-white">${escapeHtml(item.number)}</div>
                        </div>
                        <button type="button" class="btn btn-sm btn-outline-danger border-0 remove-cart-item-btn" data-id="${item.id}" title="O‘chirish">
                            <i class="bi bi-trash3-fill"></i>
                        </button>
                    </div>
                    <div class="d-flex justify-content-between align-items-center pt-2 border-top border-secondary border-opacity-25">
                        <small class="text-secondary">${escapeHtml(item.seller)}</small>
                        <span class="fw-bold text-crimson">${formatPriceUZS(item.price)}</span>
                    </div>
                </div>
            `);
        });

        $('#cartTotalItemsText').text(`${count} ta`);
        $('#cartTotalPrice').text(formatPriceUZS(totalSum));
    }


    function openDetailsModal(plateId) {
        const plate = platesData.find(p => p.id === plateId);
        if (!plate) return;

        const isInCart = cartItems.some(c => c.id === plate.id);
        const badgeClass = getCategoryBadgeClass(plate.category);
        const parsed = parsePlateParts(plate.number);

        let breakdownHtml = '';
        if (parsed.type === 'private') {
            breakdownHtml = `
                <div class="d-flex justify-content-center gap-2 mt-2 flex-wrap">
                    <span class="badge bg-dark border border-secondary border-opacity-25 text-light">Hudud: <b class="text-crimson">${parsed.regionCode}</b></span>
                    <span class="badge bg-dark border border-secondary border-opacity-25 text-light">1-harf: <b class="text-crimson">${parsed.firstLetter}</b></span>
                    <span class="badge bg-dark border border-secondary border-opacity-25 text-light">Raqam: <b class="text-white">${parsed.digits}</b></span>
                    <span class="badge bg-dark border border-secondary border-opacity-25 text-light">Seriya: <b class="text-crimson">${parsed.lastLetters}</b></span>
                </div>
            `;
        }

        $('#plateDetailsBody').html(`
            <div class="text-center mb-4 p-3 rounded-4 bg-dark-subtle-box border border-secondary border-opacity-25">
                ${buildPlateHTML(plate.number, true)}
                ${breakdownHtml}
                <div class="mt-3">
                    <span class="badge ${badgeClass} rounded-pill px-3 py-1">${escapeHtml(plate.category)}</span>
                </div>
            </div>

            <div class="row g-3 mb-3">
                <div class="col-6">
                    <div class="p-3 rounded-3 bg-dark-subtle-box border border-secondary border-opacity-25 h-100">
                        <small class="text-secondary d-block">Narxi</small>
                        <span class="fw-800 text-crimson fs-6">${formatPriceUZS(plate.price)}</span>
                    </div>
                </div>
                <div class="col-6">
                    <div class="p-3 rounded-3 bg-dark-subtle-box border border-secondary border-opacity-25 h-100">
                        <small class="text-secondary d-block">Hudud</small>
                        <span class="fw-semibold text-white">${escapeHtml(plate.region)}</span>
                    </div>
                </div>
                <div class="col-6">
                    <div class="p-3 rounded-3 bg-dark-subtle-box border border-secondary border-opacity-25 h-100">
                        <small class="text-secondary d-block">Sotuvchi</small>
                        <span class="fw-semibold text-white">${escapeHtml(plate.seller)}</span>
                    </div>
                </div>
                <div class="col-6">
                    <div class="p-3 rounded-3 bg-dark-subtle-box border border-secondary border-opacity-25 h-100">
                        <small class="text-secondary d-block">Telefon raqam</small>
                        <a href="tel:${escapeHtml(plate.phone)}" class="fw-semibold text-crimson text-decoration-none">${escapeHtml(plate.phone)}</a>
                    </div>
                </div>
            </div>

            <div class="p-3 rounded-3 bg-dark-subtle-box border border-secondary border-opacity-25">
                <small class="text-secondary d-block mb-1">Qo‘shimcha ma’lumot</small>
                <p class="mb-0 text-light-muted small">${escapeHtml(plate.description)}</p>
            </div>
        `);

        const $modalCartBtn = $('#modalAddToCartBtn');
        $modalCartBtn.data('id', plate.id);
        if (isInCart) {
            $modalCartBtn.removeClass('btn-crimson').addClass('btn-dark border border-crimson-subtle text-crimson').html('<i class="bi bi-check2-all me-1"></i> Savatchada mavjud');
        } else {
            $modalCartBtn.removeClass('btn-dark border border-crimson-subtle text-crimson').addClass('btn-crimson').html('<i class="bi bi-bag-plus me-1"></i> Savatchaga qo‘shish');
        }

        detailsModal.show();
    }

    $('#heroSearchForm').on('submit', function (e) {
        e.preventDefault();
        const query = $('#heroSearchInput').val();
        filterState.search = query;
        $('#liveSearchInput').val(query);
        renderPlates();
        document.getElementById('marketplace').scrollIntoView({ behavior: 'smooth' });
    });

    $('#liveSearchInput').on('input', function () {
        filterState.search = $(this).val();
        renderPlates();
    });

    $('#clearSearchBtn').on('click', function () {
        filterState.search = '';
        $('#liveSearchInput').val('');
        $('#heroSearchInput').val('');
        renderPlates();
    });

    $(document).on('click', '.category-pill', function () {
        filterState.category = $(this).data('category');
        renderPlates();
    });

    $('.nav-filter-link').on('click', function () {
        const type = $(this).data('filter-type');
        if (type === 'all') {
            filterState.category = 'all';
        } else if (type === 'category') {
            filterState.category = $(this).data('filter-value');
        }
        renderPlates();
        const navbarCollapse = document.getElementById('navbarNavContent');
        if (navbarCollapse.classList.contains('show')) {
            bootstrap.Collapse.getInstance(navbarCollapse).hide();
        }
    });

    $(document).on('click', '.region-chip-btn', function () {
        const clickedRegion = $(this).data('region');
        filterState.region = (filterState.region === clickedRegion) ? 'all' : clickedRegion;
        renderPlates();
        document.getElementById('marketplace').scrollIntoView({ behavior: 'smooth' });
    });

    $('#regionSelectFilter').on('change', function () {
        filterState.region = $(this).val();
        renderPlates();
    });

    $('#priceSortSelect').on('change', function () {
        filterState.sort = $(this).val();
        renderPlates();
    });

    $(document).on('click', '.clear-single-filter', function () {
        const type = $(this).data('type');
        if (type === 'category') filterState.category = 'all';
        if (type === 'region') filterState.region = 'all';
        if (type === 'search') {
            filterState.search = '';
            $('#liveSearchInput').val('');
            $('#heroSearchInput').val('');
        }
        renderPlates();
    });

    $('#resetAllFiltersBtn, #resetSearchEmptyBtn').on('click', resetAllFilters);

    $(document).on('click', '.add-to-cart-btn', function () {
        const id = Number($(this).data('id'));
        addToCart(id);
    });

    $(document).on('click', '.view-details-btn', function () {
        const id = Number($(this).data('id'));
        openDetailsModal(id);
    });

    $('#modalAddToCartBtn').on('click', function () {
        const id = Number($(this).data('id'));
        addToCart(id);
        detailsModal.hide();
    });

    $(document).on('click', '.remove-cart-item-btn', function () {
        const id = Number($(this).data('id'));
        removeFromCart(id);
    });

    $('#clearCartBtn').on('click', function () {
        cartItems = [];
        saveCartToStorage();
        renderCart();
        renderPlates();
        showToast('Savatcha tozalandi.', 'warning');
    });

    $('#checkoutBtn').on('click', function () {
        if (cartItems.length === 0) return;
        const count = cartItems.length;
        cartItems = [];
        saveCartToStorage();
        renderCart();
        renderPlates();
        const offcanvasEl = document.getElementById('cartOffcanvas');
        bootstrap.Offcanvas.getInstance(offcanvasEl).hide();
        showToast(`Tabriklaymiz! ${count} ta raqam uchun buyurtmangiz qabul qilindi. Operatorlarimiz tez orada bog‘lanishadi.`, 'success');
    });

    function updateSellPreview() {
        const code = $('#sellRegionSelect').find(':selected').data('code') || '01';
        const firstLetter = ($('#sellFirstLetterInput').val() || 'Z').toUpperCase();
        const digits = $('#sellDigitsInput').val() || '707';
        const lastLetters = ($('#sellLastLettersInput').val() || 'ZZ').toUpperCase();

        $('#previewRegionCode').text(code);
        $('#previewFirstLetter').text(firstLetter);
        $('#previewDigits').text(digits);
        $('#previewLastLetters').text(lastLetters);
    }

    // Faqat lotin harflariga ruxsat berish (1-harf va 2-harf)
    $('#sellFirstLetterInput, #sellLastLettersInput').on('input', function () {
        this.value = this.value.replace(/[^a-zA-Z]/g, '').toUpperCase();
        updateSellPreview();
    });

    // Faqat raqamlarga ruxsat berish (3 ta raqam)
    $('#sellDigitsInput').on('input', function () {
        this.value = this.value.replace(/\D/g, '');
        updateSellPreview();
    });

    $('#sellRegionSelect').on('change', updateSellPreview);

    $('#sellPlateForm').on('submit', function (e) {
        e.preventDefault();
        const form = this;

        if (!form.checkValidity()) {
            e.stopPropagation();
            $(form).addClass('was-validated');
            showToast('Iltimos, harf, raqam va barcha maydonlarni to‘g‘ri to‘ldiring!', 'warning');
            return;
        }

        const regionName = $('#sellRegionSelect').val();
        const regionCode = $('#sellRegionSelect').find(':selected').data('code') || '01';
        const firstLetter = $('#sellFirstLetterInput').val().trim().toUpperCase();
        const digits = $('#sellDigitsInput').val().trim();
        const lastLetters = $('#sellLastLettersInput').val().trim().toUpperCase();

        const plateNumber = `${regionCode} ${firstLetter} ${digits} ${lastLetters}`;
        const sellerName = $('#sellSellerInput').val().trim();
        const phoneVal = $('#sellPhoneInput').val().trim();
        const priceVal = Number($('#sellPriceInput').val());
        const categoryVal = $('#sellCategorySelect').val();
        const descVal = $('#sellDescInput').val().trim();

        const newPlate = {
            id: Date.now(),
            number: plateNumber,
            price: priceVal,
            seller: sellerName,
            phone: phoneVal,
            region: regionName,
            category: categoryVal,
            description: descVal
        };

        platesData.unshift(newPlate);
        savePlatesToStorage();

        refreshRegionCounts();
        resetAllFilters();

        form.reset();
        $(form).removeClass('was-validated');
        updateSellPreview();

        showToast(`"${newPlate.number}" shaxsiy raqami auksion ro‘yxatiga muvaffaqiyatli qo‘shildi!`, 'success');
        document.getElementById('marketplace').scrollIntoView({ behavior: 'smooth' });
    });


    initRegionsUI();
    refreshRegionCounts();
    renderPlates();
    renderCart();

    setTimeout(() => {
        $('#pageLoader').addClass('hidden');
    }, 450);
});