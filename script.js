












(function () {
    'use strict';

    const AUTH_STORAGE_KEY = 'aeronexa_logged_in';

    


    const searchDatabase = [
        
        {
            title: 'London, United Kingdom',
            category: 'Destinations',
            desc: 'Historic landmarks, Big Ben, vibrant culture, and world-class museums in Europe.',
            url: 'destinations.html#europe',
            badge: 'Europe',
            icon: '🏙️'
        },
        {
            title: 'Seychelles, Indian Ocean',
            category: 'Destinations',
            desc: 'Archipelago of 115 islands with pristine beaches, coral reefs, and luxury resorts.',
            url: 'destinations.html#africa',
            badge: 'Africa',
            icon: '🏝️'
        },
        {
            title: 'Rome, Italy',
            category: 'Destinations',
            desc: 'The Eternal City featuring the Colosseum, Roman Forum, and exquisite Italian cuisine.',
            url: 'destinations.html#europe',
            badge: 'Europe',
            icon: '🏛️'
        },
        {
            title: 'Mumbai, India',
            category: 'Destinations',
            desc: 'The city of dreams, Gateway of India, Bollywood, and energetic coastal promenades.',
            url: 'destinations.html#asia',
            badge: 'Asia',
            icon: '🕌'
        },
        {
            title: 'Dubai, United Arab Emirates',
            category: 'Destinations',
            desc: 'Ultramodern architecture, Burj Khalifa, luxury shopping, and desert safaris.',
            url: 'destinations.html#middle-east',
            badge: 'Middle East',
            icon: '🌆'
        },
        {
            title: 'Abu Dhabi, United Arab Emirates',
            category: 'Destinations',
            desc: 'Sheikh Zayed Grand Mosque, Louvre Abu Dhabi, Yas Island, and cultural grandeur.',
            url: 'destinations.html#middle-east',
            badge: 'Middle East',
            icon: '✨'
        },
        {
            title: 'Singapore',
            category: 'Destinations',
            desc: 'Futuristic Gardens by the Bay, Marina Bay Sands, Changi Jewel, and multicultural dining.',
            url: 'destinations.html#asia',
            badge: 'Asia',
            icon: '🦁'
        },
        {
            title: 'Mauritius, Indian Ocean',
            category: 'Destinations',
            desc: 'Tropical lagoons, sapphire waters, lush rainforests, and underwater waterfalls.',
            url: 'destinations.html#africa',
            badge: 'Africa',
            icon: '🌊'
        },
        {
            title: 'Paris, France',
            category: 'Destinations',
            desc: 'The City of Light, Eiffel Tower, world-class art at the Louvre, and romantic boulevards.',
            url: 'destinations.html#europe',
            badge: 'Europe',
            icon: '🗼'
        },
        {
            title: 'Tokyo, Japan',
            category: 'Destinations',
            desc: 'High-tech metropolis, historic temples, Mount Fuji views, and culinary excellence.',
            url: 'destinations.html#asia',
            badge: 'Asia',
            icon: '🗾'
        },
        {
            title: 'New York City, USA',
            category: 'Destinations',
            desc: 'Times Square, Central Park, Broadway theatres, and the iconic Manhattan skyline.',
            url: 'destinations.html#north-america',
            badge: 'North America',
            icon: '🗽'
        },
        {
            title: 'Sydney, Australia',
            category: 'Destinations',
            desc: 'Sydney Opera House, Harbour Bridge, Bondi Beach, and coastal outdoor lifestyle.',
            url: 'destinations.html#australia',
            badge: 'Australia',
            icon: '🦘'
        },
        
        {
            title: 'Air Seychelles',
            category: 'Airlines',
            desc: 'The national carrier of Seychelles offering island-hopping and international connections.',
            url: 'airlines.html',
            badge: 'Partner',
            icon: '✈️'
        },
        {
            title: 'Etihad Airways',
            category: 'Airlines',
            desc: 'Award-winning national airline of UAE known for exceptional service and luxury cabins.',
            url: 'airlines.html',
            badge: 'Partner',
            icon: '✈️'
        },
        {
            title: 'Qatar Airways',
            category: 'Airlines',
            desc: 'Skytrax Airline of the Year winner connecting passengers to over 160 destinations.',
            url: 'airlines.html',
            badge: 'Partner',
            icon: '✈️'
        },
        {
            title: 'Emirates Airline',
            category: 'Airlines',
            desc: 'Fly better with Dubai-based global airline featuring A380s, private suites, and ICE entertainment.',
            url: 'airlines.html',
            badge: 'Partner',
            icon: '✈️'
        },
        {
            title: 'Air Mauritius',
            category: 'Airlines',
            desc: 'Connecting the Indian Ocean with warm Creole hospitality and modern fleet.',
            url: 'airlines.html',
            badge: 'Partner',
            icon: '✈️'
        },
        
        {
            title: 'Economy Class',
            category: 'Classes',
            desc: 'Ergonomic seating, generous baggage allowances, standard meals, and entertainment.',
            url: 'classes.html',
            badge: 'Value',
            icon: '💺'
        },
        {
            title: 'Premium Economy',
            category: 'Classes',
            desc: 'Extra legroom, wider recliner seats, priority boarding, and upgraded gourmet meals.',
            url: 'classes.html',
            badge: 'Comfort',
            icon: '💺'
        },
        {
            title: 'Business Class',
            category: 'Classes',
            desc: 'Lie-flat beds, airport lounge access, champagne service, and fine dining at 35,000 feet.',
            url: 'classes.html',
            badge: 'Premium',
            icon: '🥂'
        },
        {
            title: 'First Class Suites',
            category: 'Classes',
            desc: 'Ultimate privacy, private suites, onboard showers, personal concierge, and caviar service.',
            url: 'classes.html',
            badge: 'Luxury',
            icon: '👑'
        },
        
        {
            title: 'Flight Booking & Search',
            category: 'Services',
            desc: 'Compare and book one-way, round-trip, or multi-city flights with flexible rates.',
            url: 'index.html#booking',
            badge: 'Core Feature',
            icon: '🎫'
        },
        {
            title: '24/7 Customer Support',
            category: 'Support',
            desc: 'Dedicated phone, email, and live support for booking changes, queries, and refunds.',
            url: 'support.html',
            badge: 'Help',
            icon: '📞'
        },
        {
            title: 'Contact Support Form',
            category: 'Support',
            desc: 'Submit inquiries, special requests, and support tickets directly to our team.',
            url: 'support.html#contact-form',
            badge: 'Help',
            icon: '✉️'
        },
        {
            title: 'About AeroNexa',
            category: 'Pages',
            desc: 'Discover our mission, global airline network, and commitment to travelers.',
            url: 'about.html',
            badge: 'Company',
            icon: '🌍'
        },
        {
            title: 'Create Account / Registration',
            category: 'Account',
            desc: 'Join AeroNexa Rewards, save traveler preferences, and access exclusive flight discounts.',
            url: 'registration.html',
            badge: 'User',
            icon: '📝'
        },
        {
            title: 'User Login',
            category: 'Account',
            desc: 'Access your existing bookings, e-tickets, loyalty miles, and travel profile.',
            url: 'login.html',
            badge: 'User',
            icon: '🔑'
        }
    ];

    


    function showToast(message, type = 'info', duration = 4000) {
        let container = document.getElementById('aeronexa-toast-container');
        if (!container) {
            container = document.createElement('div');
            container.id = 'aeronexa-toast-container';
            container.className = 'toast-container';
            document.body.appendChild(container);
        }

        const icons = {
            success: '✓',
            error: '✕',
            info: 'ℹ',
            warning: '⚠'
        };

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        toast.innerHTML = `
            <span class="toast-icon">${icons[type] || 'ℹ'}</span>
            <div class="toast-content">${message}</div>
            <button type="button" class="toast-close" aria-label="Close notification">&times;</button>
        `;

        container.appendChild(toast);

        
        requestAnimationFrame(() => {
            toast.classList.add('toast-visible');
        });

        const closeBtn = toast.querySelector('.toast-close');
        const removeToast = () => {
            toast.classList.remove('toast-visible');
            toast.classList.add('toast-hiding');
            setTimeout(() => {
                if (toast.parentElement) toast.parentElement.removeChild(toast);
            }, 300);
        };

        closeBtn.addEventListener('click', removeToast);

        if (duration > 0) {
            setTimeout(removeToast, duration);
        }
    }

    


    function initTheme() {
        const STORAGE_KEY = 'aeronexa_theme';
        const root = document.documentElement;

        
        const savedTheme = localStorage.getItem(STORAGE_KEY);
        let currentTheme = 'light';

        if (savedTheme === 'dark' || savedTheme === 'light') {
            currentTheme = savedTheme;
        } else if (window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
            currentTheme = 'dark';
        }

        applyTheme(currentTheme);

        
        if (window.matchMedia) {
            window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
                if (!localStorage.getItem(STORAGE_KEY)) {
                    applyTheme(e.matches ? 'dark' : 'light');
                }
            });
        }

        
        document.querySelectorAll('.theme-toggle').forEach(btn => {
            btn.addEventListener('click', () => {
                const now = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
                applyTheme(now);
                localStorage.setItem(STORAGE_KEY, now);
                showToast(`Switched to ${now === 'dark' ? 'Dark' : 'Light'} Mode`, 'info', 2500);
            });
        });

        function applyTheme(theme) {
            root.setAttribute('data-theme', theme);
            const isDark = theme === 'dark';

            document.querySelectorAll('.theme-toggle').forEach(btn => {
                btn.setAttribute('aria-label', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
                btn.setAttribute('title', isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode');
                const icon = btn.querySelector('.theme-icon');
                if (icon) {
                    icon.innerHTML = isDark
                        ? `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>`
                        : `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
                }
                const label = btn.querySelector('.theme-label');
                if (label) {
                    label.textContent = isDark ? 'Light Mode' : 'Dark Mode';
                }
            });
        }
    }

    


    function initNavigation() {
        const navToggle = document.querySelector('.nav-toggle');
        const navLinks = document.querySelector('.nav-links');
        const header = document.querySelector('header');

        if (!navToggle || !navLinks) return;

        
        navToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            const isOpen = navLinks.classList.contains('nav-open');
            if (isOpen) {
                closeNav();
            } else {
                openNav();
            }
        });

        function openNav() {
            navLinks.classList.add('nav-open');
            navToggle.classList.add('active');
            navToggle.setAttribute('aria-expanded', 'true');
            document.body.classList.add('nav-scroll-lock');

            
            let backdrop = document.querySelector('.nav-backdrop');
            if (!backdrop) {
                backdrop = document.createElement('div');
                backdrop.className = 'nav-backdrop';
                document.body.appendChild(backdrop);
                backdrop.addEventListener('click', closeNav);
            }
            requestAnimationFrame(() => backdrop.classList.add('active'));
        }

        function closeNav() {
            navLinks.classList.remove('nav-open');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-expanded', 'false');
            document.body.classList.remove('nav-scroll-lock');

            const backdrop = document.querySelector('.nav-backdrop');
            if (backdrop) {
                backdrop.classList.remove('active');
                setTimeout(() => {
                    if (backdrop.parentElement) backdrop.parentElement.removeChild(backdrop);
                }, 300);
            }
        }

        
        navLinks.querySelectorAll('a').forEach(link => {
            const navItem = link.closest('li');
            if (navItem) navItem.style.transition = 'transform 0.25s ease';

            const updateNavItemPosition = () => {
                if (navItem) {
                    navItem.style.transform = navItem.matches(':hover') || link.matches(':focus-visible')
                        ? 'translateY(-8px)'
                        : '';
                }
            };

            if (navItem) {
                navItem.addEventListener('mouseenter', updateNavItemPosition);
                navItem.addEventListener('mouseleave', updateNavItemPosition);
            }
            link.addEventListener('focus', updateNavItemPosition);
            link.addEventListener('blur', updateNavItemPosition);

            link.addEventListener('click', () => {
                if (window.innerWidth <= 900) {
                    closeNav();
                }
            });
        });

        
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navLinks.classList.contains('nav-open')) {
                closeNav();
            }
        });

        
        const currentPath = window.location.pathname.split('/').pop() || 'index.html';
        navLinks.querySelectorAll('a').forEach(link => {
            const href = link.getAttribute('href');
            if (href === currentPath || (currentPath === '' && href === 'index.html')) {
                link.classList.add('active-nav-link');
            }
        });
    }

    function updateAuthNavigation() {
        const navLinks = document.querySelector('.nav-links');
        if (!navLinks) return;

        const accountLink = navLinks.querySelector('.login-link');
        const registerLink = navLinks.querySelector('.register-link');
        if (!accountLink) return;

        const isLoggedIn = localStorage.getItem(AUTH_STORAGE_KEY) === 'true';
        const registerItem = registerLink ? registerLink.closest('li') : null;

        if (isLoggedIn) {
            accountLink.textContent = 'Log Out';
            accountLink.href = '#';
            accountLink.dataset.authAction = 'logout';
            accountLink.classList.remove('active-nav-link');
            if (registerItem) registerItem.hidden = true;
        } else {
            accountLink.textContent = 'Login';
            accountLink.href = 'login.html';
            delete accountLink.dataset.authAction;
            if (registerItem) registerItem.hidden = false;

            const currentPath = window.location.pathname.split('/').pop() || 'index.html';
            if (currentPath === 'login.html') accountLink.classList.add('active-nav-link');
        }
    }

    function initAuthNavigation() {
        const navLinks = document.querySelector('.nav-links');
        if (!navLinks) return;

        navLinks.addEventListener('click', (event) => {
            const logoutLink = event.target.closest('a[data-auth-action="logout"]');
            if (!logoutLink) return;

            event.preventDefault();
            localStorage.removeItem(AUTH_STORAGE_KEY);
            updateAuthNavigation();
            showToast('You have been logged out.', 'info');
        });

        updateAuthNavigation();
    }

    


    function initSlider() {
        const slider = document.querySelector('.aeronexa-slider');
        if (!slider) return;

        const slides = slider.querySelectorAll('.slide');
        const prevBtn = slider.querySelector('.slider-prev');
        const nextBtn = slider.querySelector('.slider-next');
        const dotsContainer = slider.querySelector('.slider-dots');
        let currentSlide = 0;
        let slideInterval = null;
        const totalSlides = slides.length;

        if (totalSlides === 0) return;

        
        if (dotsContainer) {
            dotsContainer.innerHTML = '';
            slides.forEach((_, idx) => {
                const dot = document.createElement('button');
                dot.type = 'button';
                dot.className = `slider-dot ${idx === 0 ? 'active' : ''}`;
                dot.setAttribute('aria-label', `Go to slide ${idx + 1}`);
                dot.addEventListener('click', () => goToSlide(idx));
                dotsContainer.appendChild(dot);
            });
        }

        function updateSlideUI() {
            slides.forEach((slide, index) => {
                slide.classList.toggle('active', index === currentSlide);
            });
            if (dotsContainer) {
                const dots = dotsContainer.querySelectorAll('.slider-dot');
                dots.forEach((dot, index) => {
                    dot.classList.toggle('active', index === currentSlide);
                });
            }
        }

        function goToSlide(index) {
            currentSlide = (index + totalSlides) % totalSlides;
            updateSlideUI();
            resetTimer();
        }

        function nextSlide() {
            goToSlide(currentSlide + 1);
        }

        function prevSlide() {
            goToSlide(currentSlide - 1);
        }

        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);

        function startTimer() {
            stopTimer();
            slideInterval = setInterval(nextSlide, 5000);
        }

        function stopTimer() {
            if (slideInterval) {
                clearInterval(slideInterval);
                slideInterval = null;
            }
        }

        function resetTimer() {
            startTimer();
        }

        slider.addEventListener('mouseenter', stopTimer);
        slider.addEventListener('mouseleave', startTimer);
        slider.addEventListener('focusin', stopTimer);
        slider.addEventListener('focusout', startTimer);

        
        let startX = 0;
        let endX = 0;
        slider.addEventListener('touchstart', e => {
            startX = e.changedTouches[0].screenX;
        }, { passive: true });
        slider.addEventListener('touchend', e => {
            endX = e.changedTouches[0].screenX;
            if (startX - endX > 45) {
                nextSlide();
            } else if (endX - startX > 45) {
                prevSlide();
            }
        }, { passive: true });

        startTimer();
    }

    function initGalleryCarousel() {
        const carousel = document.querySelector('.gallery-carousel');
        if (!carousel) return;

        const grid = carousel.querySelector('.gallery-grid');
        const prevBtn = carousel.querySelector('.gallery-prev');
        const nextBtn = carousel.querySelector('.gallery-next');
        if (!grid || !prevBtn || !nextBtn) return;

        function scrollGallery(direction) {
            const firstItem = grid.querySelector('.gallery-item');
            const gap = parseFloat(getComputedStyle(grid).gap) || 20;
            const distance = firstItem ? firstItem.getBoundingClientRect().width + gap : grid.clientWidth;
            grid.scrollBy({ left: distance * direction, behavior: 'smooth' });
        }

        prevBtn.addEventListener('click', () => scrollGallery(-1));
        nextBtn.addEventListener('click', () => scrollGallery(1));
    }

    function initGalleryLightbox() {
        
        let lightbox = document.getElementById('aeronexa-lightbox');
        if (!lightbox) {
            lightbox = document.createElement('div');
            lightbox.id = 'aeronexa-lightbox';
            lightbox.className = 'lightbox-modal';
            lightbox.setAttribute('role', 'dialog');
            lightbox.setAttribute('aria-modal', 'true');
            lightbox.innerHTML = `
                <div class="lightbox-overlay"></div>
                <div class="lightbox-container">
                    <button type="button" class="lightbox-close" aria-label="Close preview">&times;</button>
                    <div class="lightbox-content">
                        <img class="lightbox-image" src="" alt="Enlarged view">
                        <div class="lightbox-meta">
                            <div class="lightbox-title-wrap">
                                <h3 class="lightbox-title"></h3>
                                <p class="lightbox-desc"></p>
                            </div>
                            <span class="lightbox-counter"></span>
                        </div>
                    </div>
                    <button type="button" class="lightbox-nav lightbox-prev" aria-label="Previous image">&#10094;</button>
                    <button type="button" class="lightbox-nav lightbox-next" aria-label="Next image">&#10095;</button>
                </div>
            `;
            document.body.appendChild(lightbox);
        }

        const overlay = lightbox.querySelector('.lightbox-overlay');
        const closeBtn = lightbox.querySelector('.lightbox-close');
        const imgElement = lightbox.querySelector('.lightbox-image');
        const titleElement = lightbox.querySelector('.lightbox-title');
        const descElement = lightbox.querySelector('.lightbox-desc');
        const counterElement = lightbox.querySelector('.lightbox-counter');
        const prevBtn = lightbox.querySelector('.lightbox-prev');
        const nextBtn = lightbox.querySelector('.lightbox-next');

        let galleryItems = [];
        let currentIndex = 0;

        function collectGalleryItems() {
            
            const elements = document.querySelectorAll('[data-gallery-src], .gallery-previewable, .destination-card img, .gallery-item img');
            galleryItems = [];

            elements.forEach((el) => {
                const isImg = el.tagName.toLowerCase() === 'img';
                const src = el.getAttribute('data-gallery-src') || (isImg ? el.src : '');
                if (!src) return;

                
                let title = el.getAttribute('data-title') || el.getAttribute('alt') || '';
                let desc = el.getAttribute('data-desc') || '';

                if (!title) {
                    const parentCard = el.closest('.destination-card, .gallery-item, .airline-card');
                    if (parentCard) {
                        const h3 = parentCard.querySelector('h2, h3, h4');
                        if (h3) title = h3.textContent.trim();
                        const p = parentCard.querySelector('p');
                        if (p) desc = p.textContent.trim();
                    }
                }

                const itemIndex = galleryItems.length;
                galleryItems.push({ src, title, desc, element: el });

                
                el.style.cursor = 'zoom-in';
                el.setAttribute('tabindex', '0');
                el.setAttribute('role', 'button');
                el.setAttribute('aria-label', `View ${title || 'image'} in larger size`);

                
                el.onclick = (e) => {
                    
                    e.preventDefault();
                    e.stopPropagation();
                    openLightbox(itemIndex);
                };

                
                el.onkeydown = (e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        openLightbox(itemIndex);
                    }
                };
            });
        }

        function openLightbox(index) {
            if (!galleryItems.length || index < 0 || index >= galleryItems.length) return;
            currentIndex = index;
            renderLightboxItem();
            lightbox.classList.add('lightbox-open');
            document.body.classList.add('lightbox-scroll-lock');
            closeBtn.focus();
        }

        function closeLightbox() {
            lightbox.classList.remove('lightbox-open');
            document.body.classList.remove('lightbox-scroll-lock');
            if (galleryItems[currentIndex] && galleryItems[currentIndex].element) {
                galleryItems[currentIndex].element.focus();
            }
        }

        function renderLightboxItem() {
            const item = galleryItems[currentIndex];
            if (!item) return;

            imgElement.src = item.src;
            imgElement.alt = item.title || 'Enlarged Image Preview';
            titleElement.textContent = item.title || 'Gallery Preview';
            descElement.textContent = item.desc || '';
            counterElement.textContent = `${currentIndex + 1} of ${galleryItems.length}`;

            
            const hasMultiple = galleryItems.length > 1;
            prevBtn.style.display = hasMultiple ? 'flex' : 'none';
            nextBtn.style.display = hasMultiple ? 'flex' : 'none';
        }

        function showNext() {
            if (!galleryItems.length) return;
            currentIndex = (currentIndex + 1) % galleryItems.length;
            renderLightboxItem();
        }

        function showPrev() {
            if (!galleryItems.length) return;
            currentIndex = (currentIndex - 1 + galleryItems.length) % galleryItems.length;
            renderLightboxItem();
        }

        
        closeBtn.addEventListener('click', closeLightbox);
        overlay.addEventListener('click', closeLightbox);
        nextBtn.addEventListener('click', showNext);
        prevBtn.addEventListener('click', showPrev);

        document.addEventListener('keydown', (e) => {
            if (!lightbox.classList.contains('lightbox-open')) return;
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') showNext();
            if (e.key === 'ArrowLeft') showPrev();
        });

        collectGalleryItems();
    }

    


    function initSearch() {
        
        let searchModal = document.getElementById('aeronexa-search-modal');
        if (!searchModal) {
            searchModal = document.createElement('div');
            searchModal.id = 'aeronexa-search-modal';
            searchModal.className = 'search-modal';
            searchModal.setAttribute('role', 'dialog');
            searchModal.setAttribute('aria-modal', 'true');
            searchModal.innerHTML = `
                <div class="search-backdrop"></div>
                <div class="search-dialog">
                    <div class="search-header">
                        <div class="search-input-wrap">
                            <span class="search-input-icon">
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>
                            </span>
                            <input type="text" id="aeronexa-search-input" class="search-input" placeholder="Search destinations, airlines, travel classes, support..." autocomplete="off">
                            <button type="button" class="search-clear-btn" aria-label="Clear search">&times;</button>
                        </div>
                        <button type="button" class="search-close-btn" aria-label="Close search">ESC</button>
                    </div>

                    <div class="search-filter-tabs">
                        <button type="button" class="search-tab active" data-category="all">All Results</button>
                        <button type="button" class="search-tab" data-category="Destinations">Destinations</button>
                        <button type="button" class="search-tab" data-category="Airlines">Airlines</button>
                        <button type="button" class="search-tab" data-category="Classes">Classes</button>
                        <button type="button" class="search-tab" data-category="Support">Support & Help</button>
                    </div>

                    <div class="search-results-container">
                        <div class="search-results-list" id="search-results-list"></div>
                    </div>

                    <div class="search-footer">
                        <span>Use <kbd>↑</kbd> <kbd>↓</kbd> to navigate</span>
                        <span><kbd>Enter</kbd> to select</span>
                        <span><kbd>ESC</kbd> to dismiss</span>
                    </div>
                </div>
            `;
            document.body.appendChild(searchModal);
        }

        const backdrop = searchModal.querySelector('.search-backdrop');
        const closeBtn = searchModal.querySelector('.search-close-btn');
        const clearBtn = searchModal.querySelector('.search-clear-btn');
        const input = searchModal.querySelector('#aeronexa-search-input');
        const resultsList = searchModal.querySelector('#search-results-list');
        const tabs = searchModal.querySelectorAll('.search-tab');

        let activeCategory = 'all';
        let highlightedIndex = -1;
        let currentFilteredResults = [];

        
        document.querySelectorAll('.search-trigger, .header-search-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();
                openSearch();
            });
        });

        
        document.addEventListener('keydown', (e) => {
            const isInput = ['INPUT', 'TEXTAREA', 'SELECT'].includes(document.activeElement.tagName);
            if ((e.ctrlKey || e.metaKey) && (e.key === 'k' || e.key === 'K')) {
                e.preventDefault();
                openSearch();
            } else if (e.key === '/' && !isInput && !searchModal.classList.contains('search-open')) {
                e.preventDefault();
                openSearch();
            } else if (e.key === 'Escape' && searchModal.classList.contains('search-open')) {
                closeSearch();
            }
        });

        function openSearch(initialQuery = '') {
            searchModal.classList.add('search-open');
            document.body.classList.add('search-scroll-lock');
            input.value = initialQuery || '';
            clearBtn.style.visibility = input.value.trim().length > 0 ? 'visible' : 'hidden';
            highlightedIndex = -1;
            renderResults();
            setTimeout(() => {
                input.focus();
                if (initialQuery) input.select();
            }, 80);
        }

        function closeSearch() {
            searchModal.classList.remove('search-open');
            document.body.classList.remove('search-scroll-lock');
        }

        
        window.openAeroNexaSearch = openSearch;
        window.closeAeroNexaSearch = closeSearch;

        backdrop.addEventListener('click', closeSearch);
        closeBtn.addEventListener('click', closeSearch);

        clearBtn.addEventListener('click', () => {
            input.value = '';
            clearBtn.style.visibility = 'hidden';
            input.focus();
            renderResults();
        });

        
        tabs.forEach(tab => {
            tab.addEventListener('click', () => {
                tabs.forEach(t => t.classList.remove('active'));
                tab.classList.add('active');
                activeCategory = tab.getAttribute('data-category');
                highlightedIndex = -1;
                renderResults();
            });
        });

        
        input.addEventListener('input', () => {
            clearBtn.style.visibility = input.value.trim().length > 0 ? 'visible' : 'hidden';
            highlightedIndex = -1;
            renderResults();
        });

        
        input.addEventListener('keydown', (e) => {
            const items = resultsList.querySelectorAll('.search-item');
            if (e.key === 'ArrowDown') {
                e.preventDefault();
                if (items.length > 0) {
                    highlightedIndex = (highlightedIndex + 1) % items.length;
                    updateItemHighlight(items);
                }
            } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                if (items.length > 0) {
                    highlightedIndex = (highlightedIndex - 1 + items.length) % items.length;
                    updateItemHighlight(items);
                }
            } else if (e.key === 'Enter') {
                e.preventDefault();
                if (highlightedIndex >= 0 && items[highlightedIndex]) {
                    items[highlightedIndex].click();
                } else if (items.length > 0) {
                    items[0].click();
                }
            }
        });

        function updateItemHighlight(items) {
            items.forEach((item, idx) => {
                const isActive = idx === highlightedIndex;
                item.classList.toggle('highlighted', isActive);
                if (isActive) {
                    item.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
                }
            });
        }

        function highlightMatch(text, query) {
            if (!query) return text;
            const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi');
            return text.replace(regex, '<mark>$1</mark>');
        }

        function renderResults() {
            const query = input.value.trim().toLowerCase();

            currentFilteredResults = searchDatabase.filter(item => {
                
                if (activeCategory !== 'all') {
                    if (activeCategory === 'Support' && !['Support', 'Help'].includes(item.category)) {
                        return false;
                    } else if (activeCategory !== 'Support' && item.category !== activeCategory) {
                        return false;
                    }
                }

                
                if (!query) return true;

                const textToSearch = `${item.title} ${item.desc} ${item.category} ${item.badge || ''}`.toLowerCase();
                return textToSearch.includes(query);
            });

            if (currentFilteredResults.length === 0) {
                resultsList.innerHTML = `
                    <div class="search-empty">
                        <div class="empty-icon">🔍</div>
                        <h4>No matching results found</h4>
                        <p>We couldn't find anything matching "<strong>${escapeHtml(query)}</strong>". Try searching for "London", "Business Class", "Emirates", or "Support".</p>
                    </div>
                `;
                return;
            }

            let html = '';
            currentFilteredResults.forEach((item, index) => {
                html += `
                    <a href="${item.url}" class="search-item ${index === highlightedIndex ? 'highlighted' : ''}" data-index="${index}">
                        <div class="search-item-icon">${item.icon || '✈️'}</div>
                        <div class="search-item-info">
                            <div class="search-item-title-row">
                                <span class="search-item-title">${highlightMatch(item.title, query)}</span>
                                <span class="search-item-badge">${item.badge || item.category}</span>
                            </div>
                            <p class="search-item-desc">${highlightMatch(item.desc, query)}</p>
                        </div>
                        <span class="search-item-arrow">&rarr;</span>
                    </a>
                `;
            });

            resultsList.innerHTML = html;

            
            resultsList.querySelectorAll('.search-item').forEach(el => {
                el.addEventListener('click', () => {
                    closeSearch();
                });
            });
        }

        function escapeHtml(string) {
            return String(string)
                .replace(/&/g, '&amp;')
                .replace(/</g, '&lt;')
                .replace(/>/g, '&gt;')
                .replace(/"/g, '&quot;');
        }
    }

    
    function initFormValidations() {
        initRegistrationValidation();
        initLoginValidation();
        initContactValidation();
        initBookingValidation();
    }

    function getFieldErrorElement(input) {
        let errorEl = input.parentNode.querySelector('.form-error-msg');
        if (!errorEl) {
            errorEl = document.createElement('div');
            errorEl.className = 'form-error-msg';
            errorEl.setAttribute('role', 'alert');
            input.parentNode.appendChild(errorEl);
        }
        return errorEl;
    }

    function setFieldState(input, isValid, message = '') {
        const errorEl = getFieldErrorElement(input);
        if (isValid) {
            input.classList.remove('is-invalid');
            input.classList.add('is-valid');
            errorEl.textContent = '';
            errorEl.classList.remove('show');
            input.removeAttribute('aria-invalid');
        } else {
            input.classList.remove('is-valid');
            input.classList.add('is-invalid');
            errorEl.textContent = message;
            errorEl.classList.add('show');
            input.setAttribute('aria-invalid', 'true');
        }
    }

    function clearFieldState(input) {
        input.classList.remove('is-valid', 'is-invalid');
        const errorEl = input.parentNode.querySelector('.form-error-msg');
        if (errorEl) {
            errorEl.textContent = '';
            errorEl.classList.remove('show');
        }
        input.removeAttribute('aria-invalid');
    }

    const EMAIL_REGEX = /^(?=.{1,254}$)(?=.{1,64}@)[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;
    const MOBILE_REGEX = /^[+]?[(]?[0-9]{1,4}[)]?[-\s./0-9]{8,15}$/;

    function checkPasswordComplexity(password) {
        return {
            hasMinLength: password.length >= 8,
            hasUppercase: /[A-Z]/.test(password),
            hasLowercase: /[a-z]/.test(password),
            hasNumber: /[0-9]/.test(password),
            hasSpecial: /[^A-Za-z0-9]/.test(password)
        };
    }

    
    function initRegistrationValidation() {
        const form = document.querySelector('#registration-form, form[action*="registration"]');
        if (!form && !window.location.pathname.includes('registration')) return;

        const targetForm = form || document.querySelector('.login-box form');
        if (!targetForm) return;

        targetForm.setAttribute('novalidate', 'true');

        const nameInput = targetForm.querySelector('input[name="fullname"], input[type="text"]');
        const emailInput = targetForm.querySelector('input[name="email"], input[type="email"]');
        const phoneInput = targetForm.querySelector('input[name="phone"], input[type="tel"]');
        const passInput = targetForm.querySelector('input[name="password"], #reg-password, input[type="password"]');
        const passInputs = targetForm.querySelectorAll('input[type="password"]');
        const confirmPassInput = passInputs.length > 1 ? passInputs[1] : targetForm.querySelector('input[name="confirm_password"], #reg-confirm-password');

        let strengthContainer = targetForm.querySelector('.password-strength-container');
        if (!strengthContainer && passInput) {
            strengthContainer = document.createElement('div');
            strengthContainer.className = 'password-strength-container';
            strengthContainer.innerHTML = `
                <div class="strength-meter-bar"><div class="strength-fill"></div></div>
                <div class="strength-label">Password strength: <span>Too weak</span></div>
                <ul class="password-requirements">
                    <li data-rule="len"><span>✕</span> At least 8 characters</li>
                    <li data-rule="case"><span>✕</span> Uppercase & lowercase letters</li>
                    <li data-rule="num"><span>✕</span> At least 1 number</li>
                    <li data-rule="sym"><span>✕</span> At least 1 special character (@$!%*?&)</li>
                </ul>
            `;
            passInput.parentNode.insertBefore(strengthContainer, passInput.nextSibling);
        }

        if (nameInput) {
            nameInput.addEventListener('input', () => validateName(nameInput));
            nameInput.addEventListener('blur', () => validateName(nameInput));
        }

        if (emailInput) {
            emailInput.addEventListener('input', () => validateEmail(emailInput));
            emailInput.addEventListener('blur', () => validateEmail(emailInput));
        }

        if (phoneInput) {
            phoneInput.addEventListener('input', () => validateMobile(phoneInput));
            phoneInput.addEventListener('blur', () => validateMobile(phoneInput));
        }

        if (passInput) {
            passInput.addEventListener('input', () => {
                validatePassword(passInput);
                if (confirmPassInput && confirmPassInput.value) {
                    validateConfirmPassword(passInput, confirmPassInput);
                }
            });
            passInput.addEventListener('blur', () => validatePassword(passInput));
        }

        if (confirmPassInput) {
            confirmPassInput.addEventListener('input', () => validateConfirmPassword(passInput, confirmPassInput));
            confirmPassInput.addEventListener('blur', () => validateConfirmPassword(passInput, confirmPassInput));
        }

        function validateName(input) {
            const val = input.value.trim();
            if (!val) {
                setFieldState(input, false, 'Please enter your full name.');
                return false;
            }
            if (val.length < 3) {
                setFieldState(input, false, 'Full name must be at least 3 characters.');
                return false;
            }
            if (!/^[a-zA-Z\s.'-]+$/.test(val)) {
                setFieldState(input, false, 'Full name should only contain letters and spaces.');
                return false;
            }
            setFieldState(input, true);
            return true;
        }

        function validateEmail(input) {
            const val = input.value.trim();
            if (!val) {
                setFieldState(input, false, 'Email address is required.');
                return false;
            }
            if (!EMAIL_REGEX.test(val)) {
                setFieldState(input, false, 'Please enter a valid email address (e.g., name@example.com).');
                return false;
            }
            setFieldState(input, true);
            return true;
        }

        function validateMobile(input) {
            const val = input.value.trim();
            if (!val) {
                setFieldState(input, false, 'Mobile number is required for booking alerts.');
                return false;
            }
            const digitsOnly = val.replace(/\D/g, '');
            if (digitsOnly.length < 9 || digitsOnly.length > 15 || !MOBILE_REGEX.test(val)) {
                setFieldState(input, false, 'Please enter a valid mobile number (10 to 15 digits).');
                return false;
            }
            setFieldState(input, true);
            return true;
        }

        function validatePassword(input) {
            const val = input.value;
            const rules = checkPasswordComplexity(val);

            if (strengthContainer) {
                const lenLi = strengthContainer.querySelector('[data-rule="len"]');
                const caseLi = strengthContainer.querySelector('[data-rule="case"]');
                const numLi = strengthContainer.querySelector('[data-rule="num"]');
                const symLi = strengthContainer.querySelector('[data-rule="sym"]');
                const fill = strengthContainer.querySelector('.strength-fill');
                const label = strengthContainer.querySelector('.strength-label span');

                const updateRule = (el, valid) => {
                    if (!el) return;
                    el.classList.toggle('rule-passed', valid);
                    el.querySelector('span').textContent = valid ? '✓' : '✕';
                };

                updateRule(lenLi, rules.hasMinLength);
                updateRule(caseLi, rules.hasUppercase && rules.hasLowercase);
                updateRule(numLi, rules.hasNumber);
                updateRule(symLi, rules.hasSpecial);

                let score = 0;
                if (rules.hasMinLength) score++;
                if (rules.hasUppercase && rules.hasLowercase) score++;
                if (rules.hasNumber) score++;
                if (rules.hasSpecial) score++;

                const meterClasses = ['score-0', 'score-1', 'score-2', 'score-3', 'score-4'];
                fill.className = `strength-fill ${meterClasses[score]}`;
                const textLabels = ['Too weak', 'Weak', 'Fair', 'Good', 'Strong'];
                label.textContent = textLabels[score];
            }

            if (!val) {
                setFieldState(input, false, 'Password is required.');
                return false;
            }
            if (!rules.hasMinLength) {
                setFieldState(input, false, 'Password must be at least 8 characters long.');
                return false;
            }
            if (!(rules.hasUppercase && rules.hasLowercase)) {
                setFieldState(input, false, 'Password must include both uppercase and lowercase letters.');
                return false;
            }
            if (!rules.hasNumber) {
                setFieldState(input, false, 'Password must contain at least one number.');
                return false;
            }
            if (!rules.hasSpecial) {
                setFieldState(input, false, 'Password must include at least one special character (@$!%*?&).');
                return false;
            }

            setFieldState(input, true);
            return true;
        }

        function validateConfirmPassword(passInp, confirmInp) {
            const passVal = passInp ? passInp.value : '';
            const confirmVal = confirmInp.value;

            if (!confirmVal) {
                setFieldState(confirmInp, false, 'Please confirm your password.');
                return false;
            }
            if (confirmVal !== passVal) {
                setFieldState(confirmInp, false, 'Passwords do not match. Please re-enter.');
                return false;
            }
            setFieldState(confirmInp, true);
            return true;
        }

        targetForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const isNameValid = nameInput ? validateName(nameInput) : true;
            const isEmailValid = emailInput ? validateEmail(emailInput) : true;
            const isMobileValid = phoneInput ? validateMobile(phoneInput) : true;
            const isPassValid = passInput ? validatePassword(passInput) : true;
            const isConfirmValid = confirmPassInput ? validateConfirmPassword(passInput, confirmPassInput) : true;

            const termsBox = targetForm.querySelector('input[type="checkbox"][name="terms"]');
            let isTermsValid = true;
            if (termsBox && !termsBox.checked) {
                isTermsValid = false;
                showToast('Please agree to the Terms & Conditions to register.', 'warning');
            }

            if (isNameValid && isEmailValid && isMobileValid && isPassValid && isConfirmValid && isTermsValid) {
                const btn = targetForm.querySelector('button[type="submit"]');
                const origText = btn ? btn.textContent : 'Register';
                if (btn) {
                    btn.disabled = true;
                    btn.innerHTML = '<span class="btn-spinner"></span> Creating Account...';
                }

                setTimeout(() => {
                    showToast('🎉 Account created successfully! Welcome to AeroNexa.', 'success', 5000);
                    targetForm.reset();
                    [nameInput, emailInput, phoneInput, passInput, confirmPassInput].forEach(inp => {
                        if (inp) clearFieldState(inp);
                    });
                    if (strengthContainer) {
                        strengthContainer.querySelectorAll('li').forEach(li => {
                            li.classList.remove('rule-passed');
                            li.querySelector('span').textContent = '✕';
                        });
                        strengthContainer.querySelector('.strength-fill').className = 'strength-fill score-0';
                        strengthContainer.querySelector('.strength-label span').textContent = 'Too weak';
                    }
                    if (btn) {
                        btn.disabled = false;
                        btn.textContent = origText;
                    }
                }, 1200);
            } else {
                showToast('Please correct the highlighted errors before submitting.', 'error');
                const firstInvalid = targetForm.querySelector('.is-invalid');
                if (firstInvalid) firstInvalid.focus();
            }
        });
    }

    
    function initLoginValidation() {
        const form = document.querySelector('#login-form, form[action*="login"]');
        if (!form && !window.location.pathname.includes('login')) return;

        const targetForm = form || document.querySelector('.login-box form');
        if (!targetForm) return;

        targetForm.setAttribute('novalidate', 'true');

        const emailInput = targetForm.querySelector('input[type="email"]');
        const passInput = targetForm.querySelector('input[type="password"]');

        if (emailInput) {
            emailInput.addEventListener('input', () => validateLoginEmail(emailInput));
            emailInput.addEventListener('blur', () => validateLoginEmail(emailInput));
        }

        if (passInput) {
            passInput.addEventListener('input', () => validateLoginPassword(passInput));
            passInput.addEventListener('blur', () => validateLoginPassword(passInput));
        }

        function validateLoginEmail(input) {
            const val = input.value.trim();
            if (!val) {
                setFieldState(input, false, 'Please enter your email address.');
                return false;
            }
            if (!EMAIL_REGEX.test(val)) {
                setFieldState(input, false, 'Please enter a valid email format.');
                return false;
            }
            setFieldState(input, true);
            return true;
        }

        function validateLoginPassword(input) {
            const val = input.value;
            if (!val) {
                setFieldState(input, false, 'Please enter your password.');
                return false;
            }
            if (val.length < 6) {
                setFieldState(input, false, 'Password must be at least 6 characters.');
                return false;
            }
            setFieldState(input, true);
            return true;
        }

        targetForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const isEmailValid = emailInput ? validateLoginEmail(emailInput) : true;
            const isPassValid = passInput ? validateLoginPassword(passInput) : true;

            if (isEmailValid && isPassValid) {
                const btn = targetForm.querySelector('button[type="submit"]');
                const origText = btn ? btn.textContent : 'Login';
                if (btn) {
                    btn.disabled = true;
                    btn.innerHTML = '<span class="btn-spinner"></span> Authenticating...';
                }

                setTimeout(() => {
                    localStorage.setItem(AUTH_STORAGE_KEY, 'true');
                    updateAuthNavigation();
                    showToast('👋 Welcome back! Login successful.', 'success', 4000);
                    targetForm.reset();
                    if (emailInput) clearFieldState(emailInput);
                    if (passInput) clearFieldState(passInput);
                    if (btn) {
                        btn.disabled = false;
                        btn.textContent = origText;
                    }
                }, 1200);
            } else {
                showToast('Please enter your valid credentials.', 'error');
                const firstInvalid = targetForm.querySelector('.is-invalid');
                if (firstInvalid) firstInvalid.focus();
            }
        });
    }

    
    function initContactValidation() {
        const contactForm = document.querySelector('#contact-form, form[action*="contact"]');
        if (!contactForm) return;

        contactForm.setAttribute('novalidate', 'true');

        const nameInput = contactForm.querySelector('input[name="fullname"], #contact-name');
        const emailInput = contactForm.querySelector('input[name="email"], #contact-email');
        const phoneInput = contactForm.querySelector('input[name="phone"], #contact-phone');
        const subjectInput = contactForm.querySelector('select[name="subject"], input[name="subject"], #contact-subject');
        const messageInput = contactForm.querySelector('textarea[name="message"], #contact-message');
        const charCountEl = contactForm.querySelector('.message-char-count');

        if (nameInput) {
            nameInput.addEventListener('input', () => validateContactName(nameInput));
            nameInput.addEventListener('blur', () => validateContactName(nameInput));
        }

        if (emailInput) {
            emailInput.addEventListener('input', () => validateContactEmail(emailInput));
            emailInput.addEventListener('blur', () => validateContactEmail(emailInput));
        }

        if (phoneInput) {
            phoneInput.addEventListener('input', () => validateContactPhone(phoneInput));
            phoneInput.addEventListener('blur', () => validateContactPhone(phoneInput));
        }

        if (subjectInput) {
            subjectInput.addEventListener('change', () => validateContactSubject(subjectInput));
        }

        if (messageInput) {
            messageInput.addEventListener('input', () => {
                validateContactMessage(messageInput);
                if (charCountEl) {
                    const len = messageInput.value.length;
                    charCountEl.textContent = `${len}/500`;
                }
            });
            messageInput.addEventListener('blur', () => validateContactMessage(messageInput));
        }

        function validateContactName(input) {
            const val = input.value.trim();
            if (!val) {
                setFieldState(input, false, 'Please enter your name.');
                return false;
            }
            if (val.length < 2) {
                setFieldState(input, false, 'Name must be at least 2 characters.');
                return false;
            }
            setFieldState(input, true);
            return true;
        }

        function validateContactEmail(input) {
            const val = input.value.trim();
            if (!val) {
                setFieldState(input, false, 'Email is required so we can reply to you.');
                return false;
            }
            if (!EMAIL_REGEX.test(val)) {
                setFieldState(input, false, 'Please provide a valid email format.');
                return false;
            }
            setFieldState(input, true);
            return true;
        }

        function validateContactPhone(input) {
            const val = input.value.trim();
            if (!val) {
                setFieldState(input, false, 'Please provide a contact phone number.');
                return false;
            }
            const digits = val.replace(/\D/g, '');
            if (digits.length < 9 || digits.length > 15 || !MOBILE_REGEX.test(val)) {
                setFieldState(input, false, 'Please enter a valid mobile number (10 to 15 digits).');
                return false;
            }
            setFieldState(input, true);
            return true;
        }

        function validateContactSubject(input) {
            const val = input.value.trim();
            if (!val || val === 'default') {
                setFieldState(input, false, 'Please select or enter an inquiry topic.');
                return false;
            }
            setFieldState(input, true);
            return true;
        }

        function validateContactMessage(input) {
            const val = input.value.trim();
            if (!val) {
                setFieldState(input, false, 'Please describe your request or question.');
                return false;
            }
            if (val.length < 15) {
                setFieldState(input, false, 'Message should be at least 15 characters to explain your query.');
                return false;
            }
            setFieldState(input, true);
            return true;
        }

        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const isNameValid = nameInput ? validateContactName(nameInput) : true;
            const isEmailValid = emailInput ? validateContactEmail(emailInput) : true;
            const isPhoneValid = phoneInput ? validateContactPhone(phoneInput) : true;
            const isSubjectValid = subjectInput ? validateContactSubject(subjectInput) : true;
            const isMsgValid = messageInput ? validateContactMessage(messageInput) : true;

            if (isNameValid && isEmailValid && isPhoneValid && isSubjectValid && isMsgValid) {
                const btn = contactForm.querySelector('button[type="submit"]');
                const origText = btn ? btn.textContent : 'Send Message';
                if (btn) {
                    btn.disabled = true;
                    btn.innerHTML = '<span class="btn-spinner"></span> Sending...';
                }

                setTimeout(() => {
                    showToast('📬 Message received! Our support specialists will respond within 4 business hours.', 'success', 5000);
                    contactForm.reset();
                    [nameInput, emailInput, phoneInput, subjectInput, messageInput].forEach(inp => {
                        if (inp) clearFieldState(inp);
                    });
                    if (charCountEl) charCountEl.textContent = '0/500';
                    if (btn) {
                        btn.disabled = false;
                        btn.textContent = origText;
                    }
                }, 1200);
            } else {
                showToast('Please fill out all required fields properly.', 'error');
                const firstInvalid = contactForm.querySelector('.is-invalid');
                if (firstInvalid) firstInvalid.focus();
            }
        });
    }

    
    function initBookingValidation() {
        const bookingSection = document.querySelector('.booking form');
        if (!bookingSection) return;

        bookingSection.setAttribute('novalidate', 'true');

        const fromInput = bookingSection.querySelector('input[placeholder*="Departure"]');
        const toInput = bookingSection.querySelector('input[placeholder*="Arrival"]');
        const dateInputs = bookingSection.querySelectorAll('input[type="date"]');
        const departDateInput = dateInputs.length > 0 ? dateInputs[0] : null;
        const returnDateInput = dateInputs.length > 1 ? dateInputs[1] : null;
        const tripTypeRadios = bookingSection.querySelectorAll('input[type="radio"][name="trip"]');

        const todayStr = new Date().toISOString().split('T')[0];
        if (departDateInput) {
            departDateInput.min = todayStr;
            departDateInput.addEventListener('change', () => {
                if (returnDateInput) {
                    returnDateInput.min = departDateInput.value || todayStr;
                    if (returnDateInput.value && returnDateInput.value < departDateInput.value) {
                        returnDateInput.value = departDateInput.value;
                    }
                }
            });
        }

        if (returnDateInput) {
            returnDateInput.min = todayStr;
        }

        tripTypeRadios.forEach(radio => {
            radio.addEventListener('change', () => {
                const label = radio.closest('label');
                const text = label ? label.textContent.trim().toLowerCase() : '';
                if (returnDateInput) {
                    const isOneWay = text.includes('one way');
                    returnDateInput.disabled = isOneWay;
                    returnDateInput.style.opacity = isOneWay ? '0.5' : '1';
                    if (isOneWay) {
                        clearFieldState(returnDateInput);
                    }
                }
            });
        });

        bookingSection.addEventListener('submit', (e) => {
            e.preventDefault();

            let isValid = true;

            if (fromInput) {
                if (!fromInput.value.trim()) {
                    setFieldState(fromInput, false, 'Please specify your departure city.');
                    isValid = false;
                } else {
                    setFieldState(fromInput, true);
                }
            }

            if (toInput) {
                if (!toInput.value.trim()) {
                    setFieldState(toInput, false, 'Please specify your arrival destination.');
                    isValid = false;
                } else if (fromInput && fromInput.value.trim().toLowerCase() === toInput.value.trim().toLowerCase()) {
                    setFieldState(toInput, false, 'Departure and arrival cities cannot be the same.');
                    isValid = false;
                } else {
                    setFieldState(toInput, true);
                }
            }

            if (departDateInput) {
                if (!departDateInput.value) {
                    setFieldState(departDateInput, false, 'Please select a departure date.');
                    isValid = false;
                } else if (departDateInput.value < todayStr) {
                    setFieldState(departDateInput, false, 'Departure date cannot be in the past.');
                    isValid = false;
                } else {
                    setFieldState(departDateInput, true);
                }
            }

            if (returnDateInput && !returnDateInput.disabled) {
                if (!returnDateInput.value) {
                    setFieldState(returnDateInput, false, 'Please select a return date.');
                    isValid = false;
                } else if (departDateInput && departDateInput.value && returnDateInput.value < departDateInput.value) {
                    setFieldState(returnDateInput, false, 'Return date must be on or after departure date.');
                    isValid = false;
                } else {
                    setFieldState(returnDateInput, true);
                }
            }

            if (isValid) {
                const btn = bookingSection.querySelector('button[type="submit"]');
                const origText = btn ? btn.textContent : 'Search Flights';
                if (btn) {
                    btn.disabled = true;
                    btn.innerHTML = '<span class="btn-spinner"></span> Finding Best Fares...';
                }

                setTimeout(() => {
                    const fromCity = fromInput ? fromInput.value : 'Origin';
                    const toCity = toInput ? toInput.value : 'Destination';
                    const priceAmountEl = document.getElementById('dynamic-flight-price');
                    const currentFare = priceAmountEl ? parseInt(priceAmountEl.textContent) : 65;
                    showFlightResultsModal(fromCity, toCity, currentFare);
                    if (btn) {
                        btn.disabled = false;
                        btn.textContent = origText;
                    }
                }, 1000);
            } else {
                showToast('Please complete the required flight search fields.', 'warning');
            }
        });
    }

    
    function calculateFlightFare(travelClass, tripType, passengers) {

        const baseFare = 65;

        let classMultiplier = 1.0;
        if (travelClass === 'Premium Economy') classMultiplier = 1.4;
        else if (travelClass === 'Business') classMultiplier = 2.0;
        else if (travelClass === 'First Class') classMultiplier = 2.8;

        let tripMultiplier = 1.0;
        if (tripType === 'roundtrip') tripMultiplier = 1.8;
        else if (tripType === 'multicity') tripMultiplier = 2.2;

        let count = parseInt(passengers) || 1;
        if (passengers === '5+') count = 5;

        const totalFare = Math.round(baseFare * classMultiplier * tripMultiplier * count);
        const pricePerPerson = Math.round(baseFare * classMultiplier * tripMultiplier);

        return {
            baseFare: baseFare,
            totalFare: totalFare,
            pricePerPerson: pricePerPerson
        };
    }

    function initPricingCalculator() {
        const classSelect = document.getElementById('book-class');
        const passengerSelect = document.getElementById('book-passengers');
        const priceAmountEl = document.getElementById('dynamic-flight-price');
        const priceClassLabel = document.getElementById('price-class-label');
        const pricePassLabel = document.getElementById('price-passengers-label');
        const priceTripLabel = document.getElementById('price-trip-label');
        const tripRadios = document.querySelectorAll('input[type="radio"][name="trip"]');

        if (!priceAmountEl) return;

        function updatePrice() {
            const travelClass = classSelect ? classSelect.value : 'Economy';
            const passengers = passengerSelect ? passengerSelect.value : '1';
            let tripType = 'oneway';
            tripRadios.forEach(r => {
                if (r.checked) tripType = r.value;
            });

            const pricing = calculateFlightFare(travelClass, tripType, passengers);

            priceAmountEl.textContent = pricing.totalFare;
            if (priceClassLabel) priceClassLabel.textContent = travelClass;
            if (pricePassLabel) {
                const count = parseInt(passengers) || 1;
                pricePassLabel.textContent = count === 1 ? '1 Passenger' : `${passengers} Passengers`;
            }
            if (priceTripLabel) {
                if (tripType === 'roundtrip') priceTripLabel.textContent = 'Round Trip';
                else if (tripType === 'multicity') priceTripLabel.textContent = 'Multi City';
                else priceTripLabel.textContent = 'One Way';
            }
        }

        if (classSelect) classSelect.addEventListener('change', updatePrice);
        if (passengerSelect) passengerSelect.addEventListener('change', updatePrice);
        tripRadios.forEach(r => r.addEventListener('change', updatePrice));

        updatePrice();
    }

    function initGlobalStatsCounter() {
        const statsSection = document.querySelector('.global-reach');
        if (!statsSection) return;

        const counters = Array.from(statsSection.querySelectorAll('[data-count-to]'));
        if (!counters.length) return;

        function setCounterToTarget(counter) {
            counter.textContent = `${counter.dataset.countTo}${counter.dataset.countSuffix || ''}`;
        }

        function animateCounter(counter) {
            const target = Number(counter.dataset.countTo);
            const suffix = counter.dataset.countSuffix || '';
            const duration = 1800;
            const startTime = performance.now();

            counter.textContent = `0${suffix}`;

            function updateCounter(currentTime) {
                const progress = Math.min((currentTime - startTime) / duration, 1);
                const easedProgress = 1 - Math.pow(1 - progress, 3);
                counter.textContent = `${Math.floor(target * easedProgress)}${suffix}`;

                if (progress < 1) {
                    requestAnimationFrame(updateCounter);
                } else {
                    setCounterToTarget(counter);
                }
            }

            requestAnimationFrame(updateCounter);
        }

        if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            counters.forEach(setCounterToTarget);
            return;
        }

        if (!('IntersectionObserver' in window)) {
            counters.forEach(animateCounter);
            return;
        }

        const observer = new IntersectionObserver((entries) => {
            if (entries.some(entry => entry.isIntersecting)) {
                observer.disconnect();
                counters.forEach(animateCounter);
            }
        }, { threshold: 0.2 });

        observer.observe(statsSection);
    }

    function showFlightResultsModal(from, to, currentFare) {
        let modal = document.getElementById('flight-results-modal');
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'flight-results-modal';
            modal.className = 'lightbox-modal';
            modal.innerHTML = `
                <div class="lightbox-overlay"></div>
                <div class="lightbox-container" style="max-width: 650px; background: var(--bg-card); padding: 30px; border-radius: 14px; color: var(--text-primary); text-align: left;">
                    <button type="button" class="lightbox-close" style="top: 15px; right: 15px;" aria-label="Close">&times;</button>
                    <div style="display:flex; align-items:center; gap:12px; margin-bottom:20px; border-bottom: 1px solid var(--border-color); padding-bottom: 15px;">
                        <span style="font-size:32px;">✈️</span>
                        <div>
                            <h3 style="font-size:22px; color:var(--text-primary); margin:0;" class="flight-modal-title">Available Flights</h3>
                            <p style="margin:4px 0 0; color:var(--text-secondary); font-size:14px;" class="flight-modal-sub"></p>
                        </div>
                    </div>
                    <div class="flight-modal-cards" style="display:flex; flex-direction:column; gap:14px;"></div>
                    <div style="margin-top:20px; text-align:right;">
                        <button type="button" class="main-button flight-modal-done" style="padding:10px 24px; font-size:14px;">Back to Search</button>
                    </div>
                </div>
            `;
            document.body.appendChild(modal);

            modal.querySelector('.lightbox-overlay').addEventListener('click', () => modal.classList.remove('lightbox-open'));
            modal.querySelector('.lightbox-close').addEventListener('click', () => modal.classList.remove('lightbox-open'));
            modal.querySelector('.flight-modal-done').addEventListener('click', () => modal.classList.remove('lightbox-open'));
        }

        const titleSub = modal.querySelector('.flight-modal-sub');
        titleSub.textContent = `Showing 3 best flight options from ${from} to ${to}`;

        const base = currentFare || 65;
        const airline1Price = base;
        const airline2Price = base + 14;
        const airline3Price = base + 22;

        const cardsContainer = modal.querySelector('.flight-modal-cards');
        cardsContainer.innerHTML = `
            <div style="background:var(--bg-primary); border:1px solid var(--border-color); padding:16px; border-radius:10px; display:flex; justify-content:space-between; align-items:center;">
                <div>
                    <strong style="color:var(--primary); font-size:16px;">Air Seychelles • HM 049</strong>
                    <div style="color:var(--text-secondary); font-size:13px; margin-top:4px;">08:30 AM &rarr; 02:45 PM (Direct • 6h 15m) • Economy Saver</div>
                </div>
                <div style="text-align:right;">
                    <div style="font-size:22px; font-weight:800; color:var(--text-primary);">$${airline1Price}</div>
                    <button type="button" style="background:#29a9e8; color:white; border:none; padding:6px 14px; border-radius:6px; cursor:pointer; font-size:13px; margin-top:4px;" onclick="alert('Booking confirmed for HM 049 at $${airline1Price}! Ticket sent to your email.');">Select</button>
                </div>
            </div>
            <div style="background:var(--bg-primary); border:1px solid var(--border-color); padding:16px; border-radius:10px; display:flex; justify-content:space-between; align-items:center;">
                <div>
                    <strong style="color:var(--primary); font-size:16px;">Emirates • EK 706</strong>
                    <div style="color:var(--text-secondary); font-size:13px; margin-top:4px;">11:15 AM &rarr; 06:10 PM (1 Stop • 6h 55m) • Special Deal</div>
                </div>
                <div style="text-align:right;">
                    <div style="font-size:22px; font-weight:800; color:var(--text-primary);">$${airline2Price}</div>
                    <button type="button" style="background:#29a9e8; color:white; border:none; padding:6px 14px; border-radius:6px; cursor:pointer; font-size:13px; margin-top:4px;" onclick="alert('Booking confirmed for EK 706 at $${airline2Price}! Ticket sent to your email.');">Select</button>
                </div>
            </div>
            <div style="background:var(--bg-primary); border:1px solid var(--border-color); padding:16px; border-radius:10px; display:flex; justify-content:space-between; align-items:center;">
                <div>
                    <strong style="color:var(--primary); font-size:16px;">Qatar Airways • QR 678</strong>
                    <div style="color:var(--text-secondary); font-size:13px; margin-top:4px;">06:00 PM &rarr; 01:20 AM (Direct • 7h 20m) • Partner Promo</div>
                </div>
                <div style="text-align:right;">
                    <div style="font-size:22px; font-weight:800; color:var(--text-primary);">$${airline3Price}</div>
                    <button type="button" style="background:#29a9e8; color:white; border:none; padding:6px 14px; border-radius:6px; cursor:pointer; font-size:13px; margin-top:4px;" onclick="alert('Booking confirmed for QR 678 at $${airline3Price}! Ticket sent to your email.');">Select</button>
                </div>
            </div>
        `;

        modal.classList.add('lightbox-open');
    }

    function initPasswordToggles() {
        document.querySelectorAll('.password-toggle-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const input = btn.parentNode.querySelector('input');
                if (!input) return;
                const isPass = input.type === 'password';
                input.type = isPass ? 'text' : 'password';
                btn.setAttribute('aria-label', isPass ? 'Hide password' : 'Show password');
                btn.innerHTML = isPass
                    ? `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line></svg>`
                    : `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle></svg>`;
            });
        });
    }

    function initSectionSearch() {
        document.querySelectorAll('[data-section-search]').forEach(form => {
            const section = form.closest('section');
            const input = form.querySelector('input[type="search"]');
            const status = form.querySelector('.section-search-status');
            const items = section ? Array.from(section.querySelectorAll('[data-search-item]')) : [];
            const showMoreButton = section ? section.querySelector('[data-section-show-more]') : null;
            const resultLabel = form.dataset.resultLabel || 'results';

            if (!section || !input || !status || items.length === 0) return;

            const initialVisibleCount = showMoreButton
                ? Number(showMoreButton.dataset.initialCount) || 8
                : items.length;
            const itemLabel = showMoreButton ? showMoreButton.dataset.itemLabel || 'items' : 'items';
            let showAll = false;

            const filterItems = () => {
                const query = input.value.trim().toLowerCase();
                let visibleCount = 0;
                let matchCount = 0;

                items.forEach((item, index) => {
                    const searchableText = [
                        item.textContent,
                        ...Array.from(item.querySelectorAll('img')).flatMap(image => [
                            image.alt,
                            image.dataset.title,
                            image.dataset.desc
                        ])
                    ].join(' ').toLowerCase();
                    const isMatch = !query || searchableText.includes(query);
                    const shouldShow = isMatch && (query.length > 0 || showAll || index < initialVisibleCount);
                    item.hidden = !shouldShow;
                    if (isMatch) matchCount += 1;
                    if (shouldShow) visibleCount += 1;
                });

                if (showMoreButton) {
                    const remainingCount = Math.max(0, items.length - initialVisibleCount);
                    showMoreButton.hidden = query.length > 0 || remainingCount === 0;
                    showMoreButton.textContent = showAll
                        ? `Show fewer ${itemLabel}`
                        : `Show ${remainingCount} more ${itemLabel}`;
                    showMoreButton.setAttribute('aria-expanded', String(showAll && query.length === 0));
                }

                status.textContent = query
                    ? (matchCount ? `Showing ${visibleCount} of ${items.length} results` : 'No matching results in this section.')
                    : `Showing ${visibleCount} of ${items.length} ${resultLabel}`;
            };

            form.addEventListener('submit', event => {
                event.preventDefault();
                filterItems();
            });
            input.addEventListener('input', filterItems);
            if (showMoreButton) {
                showMoreButton.addEventListener('click', () => {
                    showAll = !showAll;
                    filterItems();
                });
            }
            filterItems();
        });
    }

    
    function initAll() {
        initTheme();
        initAuthNavigation();
        initNavigation();
        initSlider();
        initGalleryCarousel();
        initGalleryLightbox();
        initSectionSearch();
        initFormValidations();
        initPasswordToggles();
        initPricingCalculator();
        initGlobalStatsCounter();
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAll);
    } else {

        initAll();
    }

})();
