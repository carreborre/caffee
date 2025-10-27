// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');
    
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            hamburger.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }
    
    // Close mobile menu when clicking a link
    const navItems = document.querySelectorAll('.nav-links a');
    navItems.forEach(item => {
        item.addEventListener('click', function() {
            if (hamburger && hamburger.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });
    
    // Menu tabs functionality (legacy markup safety)
    const menuTabs = document.querySelectorAll('.menu-tab, .tab-btn');
    const menuCategories = document.querySelectorAll('.menu-category');
    
    if (menuTabs.length > 0 && menuCategories.length > 0) {
        // Default active category is the one with class 'active'
        menuCategories.forEach((cat) => {
            cat.style.display = cat.classList.contains('active') ? 'block' : 'none';
        });
        
        // Add click event to tabs
        menuTabs.forEach((tab) => {
            tab.addEventListener('click', function() {
                // Remove active class from all tabs
                menuTabs.forEach(t => t.classList.remove('active'));
                
                // Add active class to clicked tab
                this.classList.add('active');
                
                // Determine category from data attribute
                const category = this.getAttribute('data-category');
                
                // Hide all categories
                menuCategories.forEach(categoryEl => {
                    categoryEl.style.display = 'none';
                    categoryEl.classList.remove('active');
                });
                
                // Show the corresponding category
                const target = document.getElementById(category);
                if (target) {
                    target.style.display = 'block';
                    target.classList.add('active');
                }
            });
        });
    }
    
    // Contact form submission (only intercept when no action attribute is set)
    const contactForm = document.getElementById('contactForm');
    if (contactForm && !contactForm.getAttribute('action')) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(contactForm);
            const formValues = {};
            formData.forEach((value, key) => { formValues[key] = value; });
            
            const successMessage = document.createElement('div');
            successMessage.className = 'success-message';
            successMessage.innerHTML = `
                <div class="success-card">
                    <button id="closeSuccess">×</button>
                    <h3>تم إرسال الرسالة!</h3>
                    <p>شكرًا لتواصلك معنا، ${formValues.name}. سنعود إليك قريبًا!</p>
                </div>
            `;
            document.body.appendChild(successMessage);
            
            const style = document.createElement('style');
            style.textContent = `
                .success-message { position: fixed; top: 0; left: 0; width: 100%; height: 100%; background-color: rgba(0, 0, 0, 0.7); display: flex; justify-content: center; align-items: center; z-index: 1000; }
                .success-content { background-color: white; padding: 2rem; border-radius: 10px; text-align: center; max-width: 400px; }
                .success-content i { font-size: 3rem; color: #4CAF50; margin-bottom: 1rem; }
                #closeSuccess { background-color: var(--accent-color); color: white; border: none; padding: 0.5rem 1rem; margin-top: 1rem; cursor: pointer; border-radius: 30px; }
            `;
            document.head.appendChild(style);
            
            document.getElementById('closeSuccess').addEventListener('click', function() {
                successMessage.remove();
                contactForm.reset();
            });
        });
    }
    
    // QR code access banner
    function checkQRCodeAccess() {
        const urlParams = new URLSearchParams(window.location.search);
        const qrParam = urlParams.get('qr');
        if (qrParam) {
            const welcomeMessage = document.createElement('div');
            welcomeMessage.className = 'qr-welcome';
            welcomeMessage.innerHTML = `
                <div class="welcome-card">
                    <button id="closeWelcome">×</button>
                    <h3>مرحبًا بك في كاريبوري!</h3>
                    <p>لقد وصلت إلى قائمتنا عبر رمز QR. نتمنى لك تجربة ممتعة!</p>
                </div>
            `;
            document.body.prepend(welcomeMessage);
            const style = document.createElement('style');
            style.textContent = `
                .qr-welcome { background-color: var(--primary-color); color: white; padding: 1rem; text-align: center; position: relative; z-index: 999; }
                #closeWelcome { background-color: white; color: var(--primary-color); border: none; padding: 0.5rem 1rem; margin-top: 0.5rem; cursor: pointer; border-radius: 30px; }
            `;
            document.head.appendChild(style);
            document.getElementById('closeWelcome').addEventListener('click', function() { welcomeMessage.remove(); });
        }
    }
    checkQRCodeAccess();

    // --- Simple i18n engine ---
    const translations = {
        ar: {
            'brand.name': 'كاريبوري',
            'nav.home': 'الرئيسية',
            'nav.menu': 'القائمة',
            'nav.hours': 'ساعات العمل',
            'nav.contact': 'اتصل بنا',

            'index.hero_title': 'اختبر قهوة فاخرة',
            'index.hero_subtitle': 'قهوة حرفية، مخبوزات طازجة، وأجواء دافئة',
            'index.hero_cta': 'استكشف قائمتنا',

            'index.welcome_title': 'مرحبًا بكم في كاريبوري',
            'index.welcome_p1': 'في كاريبوري نمزج أجود حبوب القهوة مع طرق تحضير حرفية وأطباق شهية لنمنحكم تجربة دافئة للجميع.',
            'index.welcome_p2': 'سواء كنت تبحث عن إسبريسو صباحي، أو تستمتع بكرواسون ساخن، أو ترغب في وجبة مشبعة، فأنت في المكان المناسب.',
            'index.welcome_cta': 'تصفح القائمة',

            'featured.title': 'الأطباق المميزة',
            'featured.badge.popular': 'الأكثر طلبًا',
            'featured.badge.chefs': 'اختيار الشيف',
            'featured.badge.new': 'جديد',
            'featured.espresso.name': 'إسبريسو',
            'featured.espresso.desc': 'جرعة مركزة من القهوة بطبقة كريما رائعة.',
            'featured.espresso.price': '200 دج',
            'featured.avocado.name': 'توست الأفوكادو',
            'featured.avocado.desc': 'أفوكادو مهروس طازج على خبز الساوردو مع طماطم كرزية وخضرة دقيقة.',
            'featured.avocado.price': '700 دج',
            'featured.cheesecake.name': 'تشيز كيك',
            'featured.cheesecake.desc': 'تشيز كيك نيويوركي كريمي مع صلصة التوت.',
            'featured.cheesecake.price': '900 دج',

            'footer.brand': 'كاريبوري',
            'footer.tagline': 'نقدّم قهوة فاخرة وأطعمة شهية في أجواء دافئة منذ 2010.',
            'footer.hours_title': 'ساعات العمل',
            'footer.hours_week': 'الإثنين - الجمعة: 07:00 صباحًا - 08:00 مساءً',
            'footer.hours_sat': 'السبت: 08:00 صباحًا - 09:00 مساءً',
            'footer.hours_sun': 'الأحد: 08:00 صباحًا - 06:00 مساءً',
            'footer.contact_title': 'تواصل معنا',
            'footer.address': 'بني مسوس، الجزائر العاصمة، الجزائر',
            'footer.phone': '+213 541 23 45 67',
            'footer.email': 'Carreborre@gmail.com',

            'menu.header.title': 'قائمتنا',
            'menu.header.subtitle': 'اكتشف عروضنا الشهية',
            'menu.tabs.hot': 'قهوة ساخنة',
            'menu.tabs.cold': 'قهوة باردة',
            'menu.tabs.desserts': 'حلويات',
            'menu.tabs.meals': 'وجبات ساخنة',
            'menu.badge.popular': 'الأكثر طلبًا',
            'menu.badge.refreshing': 'منعش',
            'menu.badge.signature': 'مميزة',
            'menu.badge.premium': 'فاخر',
            'menu.badge.best': 'الأكثر مبيعًا',
            'menu.badge.chefs': 'اختيار الشيف',

            'menu.hot.title': 'قهوة ساخنة',
            'menu.hot.espresso.name': 'إسبريسو',
            'menu.hot.espresso.desc': 'جرعة مركزة من القهوة بطبقة كريما غنية.',
            'menu.hot.espresso.price': '200 دج',
            'menu.hot.cappuccino.name': 'كابوتشينو',
            'menu.hot.cappuccino.desc': 'إسبريسو مع حليب مبخر ورغوة ناعمة بتوازن مثالي.',
            'menu.hot.cappuccino.price': '350 دج',
            'menu.hot.latte.name': 'لاتيه',
            'menu.hot.latte.desc': 'إسبريسو ناعم مع حليب مبخر وطبقة رغوة خفيفة.',
            'menu.hot.latte.price': '350 دج',
            'menu.hot.americano.name': 'أمريكانو',
            'menu.hot.americano.desc': 'إسبريسو مخفف بماء ساخن لنكهة سلسة وغنية.',
            'menu.hot.americano.price': '250 دج',

            'menu.cold.title': 'قهوة باردة',
            'menu.cold.iced.name': 'قهوة مثلجة',
            'menu.cold.iced.desc': 'قهوة مبردة مع مكعبات الثلج لتجربة منعشة.',
            'menu.cold.iced.price': '300 دج',
            'menu.cold.brew.name': 'كولد برو',
            'menu.cold.brew.desc': 'منقوع ببطء لمدة 12 ساعة بطعم ناعم وحموضة أقل.',
            'menu.cold.brew.price': '350 دج',
            'menu.cold.frappuccino.name': 'فرابوتشينو',
            'menu.cold.frappuccino.desc': 'مشروب قهوة مخلوط مع الثلج والحليب بنكهات متنوعة ومزيّن بكريمة.',
            'menu.cold.frappuccino.price': '450 دج',
            'menu.cold.affogato.name': 'أفوجاتو',
            'menu.cold.affogato.desc': 'إسبريسو يُسكب فوق آيس كريم الفانيليا لمذاق رائع.',
            'menu.cold.affogato.price': '500 دج',

            'menu.desserts.title': 'حلويات',
            'menu.desserts.croissant.name': 'كرواسون',
            'menu.desserts.croissant.desc': 'معجنات زبدية مقرمشة.',
            'menu.desserts.croissant.price': '250 دج',
            'menu.desserts.muffin.name': 'مافن الشوكولاتة',
            'menu.desserts.muffin.desc': 'مافن شوكولاتة غني مع قطع شوكولاتة.',
            'menu.desserts.muffin.price': '300 دج',
            'menu.desserts.cheesecake.name': 'تشيز كيك',
            'menu.desserts.cheesecake.desc': 'تشيز كيك نيويوركي كريمي مع صلصة التوت.',
            'menu.desserts.cheesecake.price': '900 دج',
            'menu.desserts.tiramisu.name': 'تيراميسو',
            'menu.desserts.tiramisu.desc': 'تحلية إيطالية بنكهة القهوة مع ماسكاربوني كريمي.',
            'menu.desserts.tiramisu.price': '700 دج',

            'menu.meals.title': 'وجبات ساخنة',
            'menu.meals.avocado.name': 'توست الأفوكادو',
            'menu.meals.avocado.desc': 'أفوكادو مهروس طازج على خبز الساوردو مع طماطم كرزية وخضرة دقيقة.',
            'menu.meals.avocado.price': '700 دج',
            'menu.meals.breakfast.name': 'ساندويتش الفطور',
            'menu.meals.breakfast.desc': 'بيض بلدي وجبن شيدر وبيكون على خبز بريوش محمّص.',
            'menu.meals.breakfast.price': '600 دج',
            'menu.meals.quinoa.name': 'وعاء الكينوا',
            'menu.meals.quinoa.desc': 'كينوا غني بالبروتين مع خضار مشوية وأفوكادو وصلصة طحينية.',
            'menu.meals.quinoa.price': '800 دج',
            'menu.meals.panini.name': 'بانيني الدجاج',
            'menu.meals.panini.desc': 'دجاج مشوي مع بيستو وموزاريلا على خبز تشاباتا.',
            'menu.meals.panini.price': '850 دج',
        },
        fr: {
            'brand.name': 'carreborre',
            'nav.home': 'Accueil',
            'nav.menu': 'Menu',
            'nav.hours': 'Horaires',
            'nav.contact': 'Contact',

            'index.hero_title': 'Découvrez un café d’exception',
            'index.hero_subtitle': 'Café artisanal, viennoiseries fraîches et ambiance chaleureuse',
            'index.hero_cta': 'Voir le menu',

            'index.welcome_title': 'Bienvenue à Coffee Haven',
            'index.welcome_p1': 'Nous associons des grains sélectionnés, une méthode artisanale et de bons plats pour une expérience chaleureuse.',
            'index.welcome_p2': 'Que ce soit pour un espresso du matin, un croissant chaud ou un bon repas, vous êtes au bon endroit.',
            'index.welcome_cta': 'Parcourir le menu',

            'featured.title': 'Sélections du Chef',
            'featured.badge.popular': 'Populaire',
            'featured.badge.chefs': 'Choix du Chef',
            'featured.badge.new': 'Nouveau',
            'featured.espresso.name': 'Espresso',
            'featured.espresso.desc': 'Un shot intense avec une belle crema.',
            'featured.espresso.price': '200 DA',
            'featured.avocado.name': 'Toast à l’avocat',
            'featured.avocado.desc': 'Avocat écrasé sur pain au levain, tomates cerises et micro-pousses.',
            'featured.avocado.price': '700 DA',
            'featured.cheesecake.name': 'Cheesecake',
            'featured.cheesecake.desc': 'Cheesecake new-yorkais crémeux, coulis de fruits rouges.',
            'featured.cheesecake.price': '900 DA',

            'footer.brand': 'Carreborre',
            'footer.tagline': 'Café de qualité et plats savoureux dans une ambiance conviviale depuis 2010.',
            'footer.hours_title': 'Horaires',
            'footer.hours_week': 'Lundi - Vendredi : 07:00 - 20:00',
            'footer.hours_sat': 'Samedi : 08:00 - 21:00',
            'footer.hours_sun': 'Dimanche : 08:00 - 18:00',
            'footer.contact_title': 'Nous contacter',
            'footer.address': 'Béni Messous, Alger, Algérie',
            'footer.phone': '+213 541 23 45 67',
            'footer.email': 'Carreborre@gmail.com',
            'footer.copy': '© 2025 Carreborre. Tous droits réservés.',

            'menu.header.title': 'Notre Menu',
            'menu.header.subtitle': 'Découvrez nos délicieuses offres',
            'menu.tabs.hot': 'Café chaud',
            'menu.tabs.cold': 'Café froid',
            'menu.tabs.desserts': 'Desserts',
            'menu.tabs.meals': 'Plats chauds',
            'menu.badge.popular': 'Populaire',
            'menu.badge.refreshing': 'Rafraîchissant',
            'menu.badge.signature': 'Signature',
            'menu.badge.premium': 'Premium',
            'menu.badge.best': 'Meilleure vente',
            'menu.badge.chefs': 'Choix du Chef',

            'menu.hot.title': 'Café chaud',
            'menu.hot.espresso.name': 'Espresso',
            'menu.hot.espresso.desc': 'Un shot concentré avec une crema riche.',
            'menu.hot.espresso.price': '200 DA',
            'menu.hot.cappuccino.name': 'Cappuccino',
            'menu.hot.cappuccino.desc': 'Espresso, lait chaud et mousse pour un bel équilibre.',
            'menu.hot.cappuccino.price': '350 DA',
            'menu.hot.latte.name': 'Latte',
            'menu.hot.latte.desc': 'Espresso doux avec lait chaud et fine mousse.',
            'menu.hot.latte.price': '350 DA',
            'menu.hot.americano.name': 'Americano',
            'menu.hot.americano.desc': 'Espresso allongé à l’eau chaude pour une saveur douce et riche.',
            'menu.hot.americano.price': '250 DA',

            'menu.cold.title': 'Café froid',
            'menu.cold.iced.name': 'Café glacé',
            'menu.cold.iced.desc': 'Café rafraîchi avec des glaçons pour les jours chauds.',
            'menu.cold.iced.price': '300 DA',
            'menu.cold.brew.name': 'Cold Brew',
            'menu.cold.brew.desc': 'Infusé lentement pendant 12h, goût doux et moins acide.',
            'menu.cold.brew.price': '350 DA',
            'menu.cold.frappuccino.name': 'Frappuccino',
            'menu.cold.frappuccino.desc': 'Boisson frappée au café, glace et lait, garnie de crème fouettée.',
            'menu.cold.frappuccino.price': '450 DA',
            'menu.cold.affogato.name': 'Affogato',
            'menu.cold.affogato.desc': 'Espresso versé sur une glace vanille, un délice.',
            'menu.cold.affogato.price': '500 DA',

            'menu.desserts.title': 'Desserts',
            'menu.desserts.croissant.name': 'Croissant',
            'menu.desserts.croissant.desc': 'Viennoiserie beurrée et feuilletée.',
            'menu.desserts.croissant.price': '250 DA',
            'menu.desserts.muffin.name': 'Muffin au chocolat',
            'menu.desserts.muffin.desc': 'Muffin chocolat riche avec pépites.',
            'menu.desserts.muffin.price': '300 DA',
            'menu.desserts.cheesecake.name': 'Cheesecake',
            'menu.desserts.cheesecake.desc': 'Cheesecake new-yorkais crémeux, coulis fruits rouges.',
            'menu.desserts.cheesecake.price': '900 DA',
            'menu.desserts.tiramisu.name': 'Tiramisu',
            'menu.desserts.tiramisu.desc': 'Dessert italien au café, mascarpone onctueux.',
            'menu.desserts.tiramisu.price': '700 DA',

            'menu.meals.title': 'Plats chauds',
            'menu.meals.avocado.name': "Toast à l'avocat",
            'menu.meals.avocado.desc': 'Avocat écrasé sur pain au levain, tomates cerises et micro-pousses.',
            'menu.meals.avocado.price': '700 DA',
            'menu.meals.breakfast.name': 'Sandwich petit déjeuner',
            'menu.meals.breakfast.desc': 'Oeuf fermier, cheddar et bacon sur brioche grillée.',
            'menu.meals.breakfast.price': '600 DA',
            'menu.meals.quinoa.name': 'Bol de quinoa',
            'menu.meals.quinoa.desc': 'Quinoa protéiné, légumes rôtis, avocat et sauce tahini.',
            'menu.meals.quinoa.price': '800 DA',
            'menu.meals.panini.name': 'Panini au poulet',
            'menu.meals.panini.desc': 'Poulet grillé, pesto et mozzarella sur ciabatta.',
            'menu.meals.panini.price': '850 DA',
        }
    };

    function applyTranslations(lang) {
        const elements = document.querySelectorAll('[data-i18n]');
        elements.forEach(el => {
            const key = el.getAttribute('data-i18n');
            const value = translations[lang] && translations[lang][key];
            if (value) {
                // Preserve icons inside elements like footer address/phone/email
                if (el.querySelector('i')) {
                    const icon = el.querySelector('i');
                    el.innerHTML = '';
                    el.appendChild(icon);
                    el.appendChild(document.createTextNode(' ' + value));
                } else {
                    el.textContent = value;
                }
            }
        });
        // Set direction and language
        document.documentElement.lang = lang;
        document.documentElement.dir = (lang === 'ar') ? 'rtl' : 'ltr';
    }

    // Language switcher and toggle
    const btnAr = document.getElementById('lang-ar');
    const btnFr = document.getElementById('lang-fr');
    const langToggle = document.getElementById('lang-toggle');

    if (btnAr) btnAr.addEventListener('click', () => applyTranslations('ar'));
    if (btnFr) btnFr.addEventListener('click', () => applyTranslations('fr'));
    if (langToggle) {
        langToggle.addEventListener('click', () => {
            const currentLang = document.documentElement.lang || 'ar';
            const nextLang = currentLang === 'ar' ? 'fr' : 'ar';
            applyTranslations(nextLang);
        });
    }

    // Default to Arabic on load as requested
    applyTranslations('ar');

    // Register service worker
    if ('serviceWorker' in navigator) {
        window.addEventListener('load', () => {
            // Use relative path so it works under GitHub Pages subpaths
            navigator.serviceWorker.register('./sw.js').catch(console.error);
        });
    }
});

const tabButtons = document.querySelectorAll('.menu-tab, .tab-btn');
const categories = document.querySelectorAll('.menu-category');

tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-category');
        const targetCategory = document.getElementById(target);

        // Remove active from all buttons
        tabButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Hide all categories
        categories.forEach(cat => cat.style.display = 'none');

        // Show target category
        if (targetCategory) {
            targetCategory.style.display = 'block';
            try {
                targetCategory.scrollIntoView({ behavior: 'smooth', block: 'start' });
            } catch (e) {}
        }
    });
});
