// ==========================================
// Syria Events - JavaScript
// ==========================================

// --- Translation Manager ---
class TranslationManager {
    constructor() {
        this.currentLang = localStorage.getItem('language') || 'ar';
        this.translations = {};
    }

    async loadTranslations(lang) {
        try {
            const response = await fetch(`translations/${lang}.json`);
            if (!response.ok) {
                throw new Error(`Failed to load translation file: ${response.statusText}`);
            }
            this.translations = await response.json();
            this.currentLang = lang;
            localStorage.setItem('language', lang);
            this.applyTranslations();
        } catch (error) {
            console.error('Error loading translations:', error);
        }
    }

    applyTranslations() {
        document.querySelectorAll('[data-i18n]').forEach(element => {
            const key = element.getAttribute('data-i18n');
            const translation = this.getNestedTranslation(key);
            if (translation) {
                if (element.placeholder !== undefined) {
                    element.placeholder = translation;
                } else {
                    element.textContent = translation;
                }
            }
        });

        document.querySelectorAll('[data-i18n-aria-label]').forEach(element => {
            const key = element.getAttribute('data-i18n-aria-label');
            const translation = this.getNestedTranslation(key);
            if (translation) {
                element.setAttribute('aria-label', translation);
            }
        });

        // Update static elements that don't use data-i18n keys
        this.updateStaticElements();
    }

    getNestedTranslation(key) {
        return key.split('.').reduce((obj, k) => obj?.[k], this.translations);
    }

    updateStaticElements() {
        document.documentElement.lang = this.currentLang;
        document.documentElement.dir = this.currentLang === 'ar' ? 'rtl' : 'ltr';
        const langBtnText = document.getElementById('langBtnText');
        if (langBtnText) {
            langBtnText.textContent = this.currentLang === 'ar' ? 'EN' : 'AR';
        }
        updateDarkModeButtonText(); // Update dark mode button text on language change
    }
}

const i18n = new TranslationManager();

// --- Dark Mode ---
function toggleDarkMode() {
    const currentTheme = document.documentElement.getAttribute('data-bs-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-bs-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateDarkModeButtonText();
}

function updateDarkModeButtonText() {
    const darkModeBtn = document.getElementById('darkModeBtn');
    if (darkModeBtn) {
        const isDark = document.documentElement.getAttribute('data-bs-theme') === 'dark';
        const key = isDark ? 'buttons.lightMode' : 'buttons.darkMode';
        const text = i18n.getNestedTranslation(key) || (isDark ? 'Light Mode' : 'Dark Mode');
        const icon = isDark ? '☀️' : '🌙';
        darkModeBtn.innerHTML = `${icon} <span data-i18n="${key}">${text}</span>`;
    }
}

// --- Language Toggle ---
async function toggleLanguage() {
    const newLang = i18n.currentLang === 'ar' ? 'en' : 'ar';
    await i18n.loadTranslations(newLang);
}

// --- Event Data ---
const eventsData = {
    1: {
        title_ar: 'حفل موسيقي في قلعة دمشق',
        title_en: 'Music Concert at Damascus Citadel',
        description_ar: 'أمسية طربية مميزة تحييها فرقة "أصالة" للموسيقى العربية في أجواء تاريخية ساحرة. يتضمن الحفل مجموعة من أجمل الألحان الكلاسيكية والحديثة، مع عروض موسيقية حية من أفضل العازفين السوريين. ستكون الأمسية فرصة رائعة للاستمتاع بالموسيقى العربية الأصيلة في واحد من أعرق المواقع الأثرية في دمشق.',
        description_en: 'A special musical evening performed by the "Asala" Arabic Music Ensemble in a charming historical atmosphere. The concert includes a collection of the most beautiful classical and modern melodies, with live musical performances by the best Syrian musicians. The evening will be a wonderful opportunity to enjoy authentic Arabic music in one of the most ancient archaeological sites in Damascus.',
        category_ar: 'موسيقى',
        category_en: 'Music',
        location_ar: 'قلعة دمشق، دمشق القديمة',
        location_en: 'Damascus Citadel, Old Damascus',
        date: '15/11/2025',
        image: 'uploads/1.jpg'
    },
    2: {
        title_ar: 'معرض الفن التشكيلي المعاصر',
        title_en: 'Contemporary Fine Art Exhibition',
        description_ar: 'عرض أعمال لفنانين سوريين صاعدين ومخضرمين في صالة الشعب للفنون الجميلة. يضم المعرض أكثر من 80 لوحة ومنحوتة تعكس التنوع والثراء في المشهد الفني السوري المعاصر. سيتاح للزوار فرصة التفاعل مع الفنانين ومعرفة المزيد عن أعمالهم وإلهاماتهم.',
        description_en: 'An exhibition of works by emerging and established Syrian artists at Al-Shaab Hall for Fine Arts. The exhibition features more than 80 paintings and sculptures reflecting the diversity and richness of the contemporary Syrian art scene. Visitors will have the opportunity to interact with the artists and learn more about their works and inspirations.',
        category_ar: 'فنون',
        category_en: 'Arts',
        location_ar: 'صالة الشعب للفنون الجميلة، دمشق',
        location_en: 'Al-Shaab Hall for Fine Arts, Damascus',
        date: '20/11/2025',
        image: 'uploads/2.jpg'
    },
    3: {
        title_ar: 'مهرجان زهرة الياسمين',
        title_en: 'Jasmine Flower Festival',
        description_ar: 'احتفالية سنوية بعطر دمشق، تتضمن فعاليات ثقافية وأسواق شعبية وعروضاً موسيقية. يحتفل المهرجان بالتراث الدمشقي العريق ويقدم تجربة فريدة تجمع بين الأصالة والحداثة. سيتمكن الزوار من تذوق أشهى المأكولات الدمشقية التقليدية والاستمتاع بالحرف اليدوية والفنون الشعبية.',
        description_en: 'An annual celebration of the scent of Damascus, including cultural events, popular markets, and musical performances. The festival celebrates the ancient Damascene heritage and offers a unique experience that combines authenticity and modernity. Visitors will be able to taste delicious traditional Damascene cuisine and enjoy handicrafts and folk arts.',
        category_ar: 'مهرجان',
        category_en: 'Festival',
        location_ar: 'حديقة تشرين، دمشق',
        location_en: 'Tishreen Park, Damascus',
        date: '05/12/2025',
        image: 'uploads/3.jpg'
    },
    4: {
        title_ar: 'عرض مسرحي: "البيت القديم"',
        title_en: 'Theater Play: "The Old House"',
        description_ar: 'مسرحية اجتماعية تناقش التغيرات في المجتمع السوري من خلال قصة عائلة دمشقية. العمل يجمع بين الدراما العميقة واللمسات الكوميدية، ويستعرض تطور العلاقات الأسرية والاجتماعية عبر الأجيال. إخراج متميز وأداء تمثيلي رائع من نخبة الممثلين السوريين.',
        description_en: 'A social play discussing changes in Syrian society through the story of a Damascene family. The work combines deep drama with comedic touches, reviewing the evolution of family and social relationships across generations. Outstanding direction and brilliant acting performance by elite Syrian actors.',
        category_ar: 'مسرح',
        category_en: 'Theater',
        location_ar: 'دار الأوبرا السورية، ساحة الأمويين',
        location_en: 'Syrian Opera House, Umayyad Square',
        date: '12/12/2025',
        image: 'uploads/4.jpg'
    },
    5: {
        title_ar: 'بازار خان أسعد باشا',
        title_en: 'Khan As\'ad Pasha Bazaar',
        description_ar: 'سوق للحرف اليدوية والمنتجات التقليدية السورية في قلب دمشق القديمة. يقدم البازار مجموعة واسعة من المنتجات الحرفية الأصيلة، من المنسوجات والمجوهرات إلى الفخار والزجاج المعشق. فرصة رائعة لاقتناء الهدايا التذكارية والتعرف على الحرف التقليدية السورية.',
        description_en: 'A market for Syrian handicrafts and traditional products in the heart of Old Damascus. The bazaar offers a wide range of authentic handcrafted products, from textiles and jewelry to pottery and stained glass. A great opportunity to acquire souvenirs and learn about traditional Syrian crafts.',
        category_ar: 'تسوق',
        category_en: 'Shopping',
        location_ar: 'خان أسعد باشا، سوق البزورية',
        location_en: 'Khan As\'ad Pasha, Al-Buzuriyah Souq',
        date: '30/11/2025',
        image: 'uploads/5.jpg'
    }
};

// --- Event Filtering and Rendering (for events.html) ---
function renderEvents(filteredEvents = Object.values(eventsData)) {
    const eventsGrid = document.getElementById('eventsGrid');
    const noResults = document.getElementById('noResults');
    if (!eventsGrid || !noResults) return;

    eventsGrid.innerHTML = '';
    if (filteredEvents.length === 0) {
        noResults.classList.remove('d-none');
        return;
    }
    noResults.classList.add('d-none');

    filteredEvents.forEach(event => {
        const eventCard = `
            <div class="col-lg-4 col-md-6">
                <div class="card h-100 border-0 shadow-sm hover-lift">
                    <img src="${event.image}" class="card-img-top" alt="${event[`title_${i18n.currentLang}`]}">
                    <span class="badge bg-warning text-dark position-absolute m-3">${event[`category_${i18n.currentLang}`]}</span>
                    <div class="card-body">
                        <h5 class="card-title">${event[`title_${i18n.currentLang}`]}</h5>
                        <p class="card-text text-muted">
                            <i class="fas fa-calendar me-2"></i>${event.date}
                            <br>
                            <i class="fas fa-map-marker-alt me-2"></i>${event[`location_${i18n.currentLang}`]}
                        </p>
                        <p class="card-text">${event[`description_${i18n.currentLang}`].substring(0, 100)}...</p>
                        <a href="event.html?id=${Object.keys(eventsData).find(key => eventsData[key] === event)}" class="btn btn-primary w-100">
                            <span data-i18n="buttons.viewDetails">View Details</span>
                            <i class="fas fa-arrow-left ms-2"></i>
                        </a>
                    </div>
                </div>
            </div>
        `;
        eventsGrid.innerHTML += eventCard;
    });
    i18n.applyTranslations(); // Apply translations to newly rendered elements
}

function filterEvents() {
    const searchValue = document.getElementById('searchInput')?.value.toLowerCase() || '';
    const categoryValue = document.getElementById('categoryFilter')?.value || '';
    const dateValue = document.getElementById('dateFilter')?.value || '';

    const filtered = Object.values(eventsData).filter(event => {
        const title = event[`title_${i18n.currentLang}`].toLowerCase();
        const category = event[`category_${i18n.currentLang}`];
        const eventDate = event.date; // Format: DD/MM/YYYY

        let showCard = true;

        if (searchValue && !title.includes(searchValue)) {
            showCard = false;
        }

        if (categoryValue && event.category_en !== categoryValue) {
            showCard = false;
        }

        if (dateValue) {
            const [day, month, year] = eventDate.split('/');
            const formattedEventDate = `${year}-${month}-${day}`; // YYYY-MM-DD for comparison
            if (formattedEventDate !== dateValue) {
                showCard = false;
            }
        }
        return showCard;
    });
    renderEvents(filtered);
}

function clearFilters() {
    const searchInput = document.getElementById('searchInput');
    const categoryFilter = document.getElementById('categoryFilter');
    const dateFilter = document.getElementById('dateFilter');

    if (searchInput) searchInput.value = '';
    if (categoryFilter) categoryFilter.value = '';
    if (dateFilter) dateFilter.value = '';

    filterEvents();
}

// --- Single Event Page Logic (for event.html) ---
function renderSingleEvent() {
    const urlParams = new URLSearchParams(window.location.search);
    const eventId = urlParams.get('id');
    const event = eventsData[eventId];

    if (!event) {
        window.location.href = 'events.html'; // Redirect if event not found
        return;
    }

    // Update page title and breadcrumb
    document.title = `${event[`title_${i18n.currentLang}`]} - ${i18n.getNestedTranslation('nav.brand')}`;
    document.getElementById('breadcrumbEventTitle').textContent = event[`title_${i18n.currentLang}`];

    // Populate header
    document.getElementById('eventTitleHeader').textContent = event[`title_${i18n.currentLang}`];
    document.getElementById('eventCategoryHeader').textContent = event[`category_${i18n.currentLang}`];

    // Populate event details
    document.getElementById('eventImage').src = event.image;
    document.getElementById('eventImage').alt = event[`title_${i18n.currentLang}`];
    document.getElementById('eventDetailTitle').textContent = event[`title_${i18n.currentLang}`];
    document.getElementById('eventDate').textContent = event.date;
    document.getElementById('eventLocation').textContent = event[`location_${i18n.currentLang}`];
    document.getElementById('eventCategory').textContent = event[`category_${i18n.currentLang}`];
    document.getElementById('eventDescription').textContent = event[`description_${i18n.currentLang}`];

    // Update modal title
    document.getElementById('modalEventTitle').textContent = event[`title_${i18n.currentLang}`];

    // Populate related events
    const relatedEventsContainer = document.getElementById('relatedEvents');
    if (relatedEventsContainer) {
        let relatedHTML = '';
        let relatedCount = 0;
        for (const id in eventsData) {
            if (id !== eventId && eventsData[id][`category_${i18n.currentLang}`] === event[`category_${i18n.currentLang}`] && relatedCount < 3) {
                relatedHTML += `
                    <a href="event.html?id=${id}" class="list-group-item list-group-item-action d-flex align-items-center">
                        <img src="${eventsData[id].image}" alt="${eventsData[id][`title_${i18n.currentLang}`]}" class="rounded-circle me-3" width="50" height="50" style="object-fit: cover;">
                        <div>
                            <h6 class="mb-0">${eventsData[id][`title_${i18n.currentLang}`]}</h6>
                            <small class="text-muted"><i class="fas fa-calendar me-1"></i>${eventsData[id].date}</small>
                        </div>
                    </a>
                `;
                relatedCount++;
            }
        }
        if (relatedHTML === '') {
            relatedHTML = `<p class="text-muted p-3" data-i18n="eventPage.noRelated">No related events found</p>`;
        }
        relatedEventsContainer.innerHTML = relatedHTML;
    }

    // Attach event listeners for share buttons
    document.getElementById('addToCalendarBtn')?.addEventListener('click', () => {
        alert(`✅ Added "${event[`title_${i18n.currentLang}`]}" to your calendar!\nDate: ${event.date}`);
    });

    document.getElementById('shareFacebook')?.addEventListener('click', (e) => {
        e.preventDefault();
        shareOn('facebook', event[`title_${i18n.currentLang}`]);
    });
    document.getElementById('shareTwitter')?.addEventListener('click', (e) => {
        e.preventDefault();
        shareOn('twitter', event[`title_${i18n.currentLang}`]);
    });
    document.getElementById('shareWhatsapp')?.addEventListener('click', (e) => {
        e.preventDefault();
        shareOn('whatsapp', event[`title_${i18n.currentLang}`]);
    });
    document.getElementById('copyLinkBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        copyLink();
    });

    // Booking form submission
    document.getElementById('bookingForm')?.addEventListener('submit', function (e) {
        e.preventDefault();
        const name = document.getElementById('bookingName').value.trim();
        const email = document.getElementById('bookingEmail').value.trim();
        const tickets = document.getElementById('bookingTickets').value;

        if (name.length < 3) {
            alert('Full Name must be at least 3 characters.');
            return;
        }
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            alert('Please enter a valid email address.');
            return;
        }
        if (tickets < 1) {
            alert('Number of tickets must be at least 1.');
            return;
        }

        alert(`✅ Booking confirmed for "${event[`title_${i18n.currentLang}`]}"!\nName: ${name}\nEmail: ${email}\nTickets: ${tickets}`);
        const bookingModal = bootstrap.Modal.getInstance(document.getElementById('bookingModal'));
        bookingModal.hide();
        this.reset();
    });
}

function shareOn(platform, title) {
    const url = encodeURIComponent(window.location.href);
    const encodedTitle = encodeURIComponent(title);
    let shareUrl = '';

    switch (platform) {
        case 'facebook':
            shareUrl = `https://www.facebook.com/sharer/sharer.php?u=${url}`;
            break;
        case 'twitter':
            shareUrl = `https://twitter.com/intent/tweet?url=${url}&text=${encodedTitle}`;
            break;
        case 'whatsapp':
            shareUrl = `https://wa.me/?text=${encodedTitle}%20${url}`;
            break;
    }
    window.open(shareUrl, '_blank', 'width=600,height=400');
}

function copyLink() {
    navigator.clipboard.writeText(window.location.href).then(() => {
        alert('✅ Link copied successfully!');
    }).catch(err => {
        console.error('Failed to copy link: ', err);
    });
}

// --- Contact Form Logic (for contact.html) ---
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();
        const privacy = document.getElementById('privacy').checked;

        const successAlert = document.getElementById('successAlert');
        const errorAlert = document.getElementById('errorAlert');
        const errorMessage = document.getElementById('errorMessage');

        // Hide alerts
        successAlert.classList.add('d-none');
        errorAlert.classList.add('d-none');

        // Validate name (minimum 3 characters)
        if (name.length < 3) {
            errorMessage.textContent = i18n.getNestedTranslation('contactPage.errorNameLength') || 'Name must be at least 3 characters!';
            errorAlert.classList.remove('d-none');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return false;
        }

        // Validate email format
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            errorMessage.textContent = i18n.getNestedTranslation('contactPage.errorEmailInvalid') || 'Invalid email address! Please enter a valid email.';
            errorAlert.classList.remove('d-none');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return false;
        }

        // Validate message (minimum 10 characters)
        if (message.length < 10) {
            errorMessage.textContent = i18n.getNestedTranslation('contactPage.errorMessageLength') || 'Message must be at least 10 characters!';
            errorAlert.classList.remove('d-none');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return false;
        }

        // Check privacy checkbox
        if (!privacy) {
            errorMessage.textContent = i18n.getNestedTranslation('contactPage.errorPrivacy') || 'You must agree to the Privacy Policy!';
            errorAlert.classList.remove('d-none');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            return false;
        }

        // All validation passed - show success
        successAlert.classList.remove('d-none');
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Reset form
        contactForm.reset();

        return false;
    });
}


// --- Event Listeners & Initialization ---
document.addEventListener('DOMContentLoaded', async () => {
    // Set initial theme
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-bs-theme', savedTheme);

    // Initialize translations
    await i18n.loadTranslations(i18n.currentLang);

    // Attach event listeners for global elements
    const darkModeBtn = document.getElementById('darkModeBtn');
    if (darkModeBtn) {
        darkModeBtn.addEventListener('click', toggleDarkMode);
    }

    const langBtn = document.getElementById('langBtn');
    if (langBtn) {
        langBtn.addEventListener('click', toggleLanguage);
    }

    const scrollTopBtn = document.getElementById('scrollTopBtn');
    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
        window.addEventListener('scroll', () => {
            scrollTopBtn.style.display = window.scrollY > 300 ? 'block' : 'none';
        });
    }

    // Auto-start carousel (only on index.html)
    const carousel = document.getElementById('featuredCarousel');
    if (carousel) {
        new bootstrap.Carousel(carousel, {
            interval: 4000,
            ride: 'carousel'
        });
    }

    // Page-specific logic
    if (document.body.classList.contains('events-page')) {
        renderEvents();
        document.getElementById('searchInput')?.addEventListener('keyup', filterEvents);
        document.getElementById('categoryFilter')?.addEventListener('change', filterEvents);
        document.getElementById('dateFilter')?.addEventListener('change', filterEvents);
        document.getElementById('clearFiltersBtn')?.addEventListener('click', clearFilters);

        // Check URL params on load
        const urlParams = new URLSearchParams(window.location.search);
        const category = urlParams.get('category');
        if (category) {
            const categoryFilter = document.getElementById('categoryFilter');
            if (categoryFilter) {
                categoryFilter.value = category;
                filterEvents();
            }
        }
    } else if (document.body.classList.contains('event-detail-page')) {
        renderSingleEvent();
    } else if (document.body.classList.contains('contact-page')) {
        setupContactForm();
    }

    // Console Welcome
    console.log('%c🎉 Welcome to the Syria Events!', 'color: #0d6efd; font-size: 20px; font-weight: bold;');
});
