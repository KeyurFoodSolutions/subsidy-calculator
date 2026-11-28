document.addEventListener('DOMContentLoaded', () => {

    // --- Language Switcher ---
    const langToggleBtn = document.getElementById('lang-toggle-btn');
    const langToggleBtnMobile = document.getElementById('lang-toggle-btn-mobile');
    
    const setLanguage = (lang) => {
        if (lang === 'gu') {
            document.body.classList.remove('lang-en');
            document.body.classList.add('lang-gu');
            localStorage.setItem('pref-lang', 'gu');
        } else {
            document.body.classList.remove('lang-gu');
            document.body.classList.add('lang-en');
            localStorage.setItem('pref-lang', 'en');
        }
    };

    // Default to English, check if pref-lang is saved
    const savedLang = localStorage.getItem('pref-lang') || 'en';
    setLanguage(savedLang);

    if (langToggleBtn) {
        langToggleBtn.addEventListener('click', () => {
            const currentLang = document.body.classList.contains('lang-gu') ? 'en' : 'gu';
            setLanguage(currentLang);
        });
    }

    if (langToggleBtnMobile) {
        langToggleBtnMobile.addEventListener('click', () => {
            const currentLang = document.body.classList.contains('lang-gu') ? 'en' : 'gu';
            setLanguage(currentLang);
        });
    }

    // --- Theme Switcher ---
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const themeToggleBtnMobile = document.getElementById('theme-toggle-btn-mobile');

    const setTheme = (theme) => {
        if (theme === 'dark') {
            document.body.classList.add('dark-theme');
            localStorage.setItem('pref-theme', 'dark');
        } else {
            document.body.classList.remove('dark-theme');
            localStorage.setItem('pref-theme', 'light');
        }
    };

    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('pref-theme') || (systemPrefersDark ? 'dark' : 'light');
    setTheme(savedTheme);

    const toggleTheme = () => {
        const currentTheme = document.body.classList.contains('dark-theme') ? 'light' : 'dark';
        setTheme(currentTheme);
    };

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', toggleTheme);
    }
    if (themeToggleBtnMobile) {
        themeToggleBtnMobile.addEventListener('click', toggleTheme);
    }

    // --- Header Scroll Effect ---
    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    });

    // --- Mobile Menu Toggle ---
    const menuToggleBtn = document.getElementById('menu-toggle-btn');
    const mobileNavPanel = document.getElementById('mobile-nav-panel');
    const mobileLinks = document.querySelectorAll('.mobile-link');

    const toggleMenu = () => {
        const isOpen = mobileNavPanel.classList.toggle('open');
        menuToggleBtn.classList.toggle('active');
        if (isOpen) {
            menuToggleBtn.children[0].style.transform = 'rotate(45deg) translate(6px, 6px)';
            menuToggleBtn.children[1].style.opacity = '0';
            menuToggleBtn.children[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
        } else {
            menuToggleBtn.children[0].style.transform = 'none';
            menuToggleBtn.children[1].style.opacity = '1';
            menuToggleBtn.children[2].style.transform = 'none';
        }
    };

    menuToggleBtn.addEventListener('click', toggleMenu);
    mobileLinks.forEach(link => link.addEventListener('click', toggleMenu));


    // --- Products Search Filter ---
    const searchInput = document.getElementById('industrySearch');
    const industryGrid = document.getElementById('industryGrid');
    const industryCards = document.querySelectorAll('.industry-card');

    if (searchInput) {
        searchInput.addEventListener('input', () => {
            const query = searchInput.value.toLowerCase().trim();
            let visibleCount = 0;

            industryCards.forEach(card => {
                const enVal = card.getAttribute('data-en') || '';
                const guVal = card.getAttribute('data-gu') || '';
                
                if (enVal.includes(query) || guVal.includes(query)) {
                    card.style.display = 'flex';
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });

            // Remove existing no-results message if any
            const existingNoResults = document.querySelector('.no-results-msg');
            if (existingNoResults) {
                existingNoResults.remove();
            }

            // Show no-results message if no industries match
            if (visibleCount === 0) {
                const msg = document.createElement('div');
                msg.className = 'no-results-msg';
                msg.innerHTML = `
                    <span class="lang-en">No matching food industries found.</span>
                    <span class="lang-gu">કોઈ મેળ ખાતા ઉદ્યોગ મળ્યા નથી.</span>
                `;
                industryGrid.appendChild(msg);
            }
        });
    }


    // --- Animated Stats Counter ---
    const stats = document.querySelectorAll('.stat-card .value, .hero-stats .stat-v');
    
    const animateCounter = (el) => {
        const targetText = el.getAttribute('data-target') || el.textContent;
        const target = parseFloat(targetText);
        const isPercent = targetText.includes('%') || el.textContent.includes('%');
        const isPlus = targetText.includes('+') || el.textContent.includes('+');
        const isCr = targetText.includes('Cr') || el.textContent.includes('Cr') || targetText.includes('L') || el.textContent.includes('L');
        
        let start = 0;
        const duration = 1200;
        const stepTime = Math.abs(Math.floor(duration / target));
        
        const timer = setInterval(() => {
            start += 1;
            if (isCr) {
                if (target === 10) {
                    el.textContent = `₹${start}L`;
                } else if (target === 33) {
                    el.textContent = `₹${(start / 10).toFixed(1)} Cr`;
                } else {
                    el.textContent = start;
                }
            } else {
                el.textContent = start + (isPercent ? '%' : '') + (isPlus ? '+' : '');
            }
            
            if (start >= target) {
                clearInterval(timer);
                if (target === 10) el.textContent = "₹10L";
                else if (target === 33) el.textContent = "₹3.3 Cr";
                else el.textContent = target + (isPercent ? '%' : '') + (isPlus ? '+' : '');
            }
        }, Math.max(stepTime, 20));
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    stats.forEach(stat => observer.observe(stat));


    // --- Scroll Fade-in Reveal Animations ---
    const revealElements = document.querySelectorAll('.section, .scheme-card, .timeline-item, .dist-chip, .industry-card, .faq, .about-card, .contact-split, .story-card');
    
    revealElements.forEach(el => {
        el.classList.add('reveal-item');
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    revealElements.forEach(el => revealObserver.observe(el));


    // --- Smooth Anchor Navigation ---
    const anchorLinks = document.querySelectorAll('a[href^="#"]');
    anchorLinks.forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') {
                window.scrollTo({
                    top: 0,
                    behavior: 'smooth'
                });
                return;
            }
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                const headerHeight = header.offsetHeight;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerHeight;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });


    // --- FAQ Accordion Interactive ---
    const faqDetails = document.querySelectorAll('#faq-accordion details');
    faqDetails.forEach(detail => {
        detail.addEventListener('toggle', () => {
            if (detail.open) {
                faqDetails.forEach(otherDetail => {
                    if (otherDetail !== detail) {
                        otherDetail.removeAttribute('open');
                    }
                });
            }
        });
    });





    // --- Form validation and WhatsApp redirection ---
    const leadForm = document.getElementById('leadForm');
    const toastMessage = document.getElementById('toast-message');
    const formErrorMsg = document.getElementById('formErrorMsg');

    const showToast = (message) => {
        toastMessage.textContent = message;
        toastMessage.classList.add('show');
        setTimeout(() => {
            toastMessage.classList.remove('show');
        }, 3000);
    };

    leadForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const nameInput = document.getElementById('txtName');
        const phoneInput = document.getElementById('txtPhone');
        const districtInput = document.getElementById('selDistrict');
        const productInput = document.getElementById('selProduct');
        const msgInput = document.getElementById('txtMessage');
        const isGuj = document.body.classList.contains('lang-gu');

        let isValid = true;

        [nameInput, phoneInput, districtInput, productInput].forEach(input => {
            input.parentElement.classList.remove('invalid');
        });
        formErrorMsg.classList.remove('show');

        if (!nameInput.value.trim()) {
            nameInput.parentElement.classList.add('invalid');
            isValid = false;
        }

        const phoneRegex = /^[6-9]\d{9}$/;
        if (!phoneRegex.test(phoneInput.value.trim())) {
            phoneInput.parentElement.classList.add('invalid');
            isValid = false;
        }

        if (!districtInput.value) {
            districtInput.parentElement.classList.add('invalid');
            isValid = false;
        }

        if (!productInput.value) {
            productInput.parentElement.classList.add('invalid');
            isValid = false;
        }

        if (!isValid) {
            formErrorMsg.classList.add('show');
            const errorToastMsg = isGuj ? "કૃપા કરીને બધી માહિતી સાચી ભરો." : "Please fill all required (*) fields correctly.";
            showToast(errorToastMsg);
            return;
        }

        const recipientNumber = "919638604860";
        const messageText = `નમસ્તે કેયુરભાઈ, હું PMFME યોજના વિશે પૂછપરછ કરવા માંગુ છું:
- પૂરું નામ: ${nameInput.value.trim()}
- મોબાઇલ નંબર: ${phoneInput.value.trim()}
- જિલ્લો: ${districtInput.value}
- પ્રોડક્ટ પ્રકાર: ${productInput.value}
- પ્રોજેક્ટ વિગત: ${msgInput.value.trim() || 'નથી'}`;

        // --- Automatically send lead data to Google Sheet ---
        // Replace the URL below with your deployed Google Apps Script Web App URL
        const GOOGLE_SHEET_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbzZDXYqecNvRfN469K21UVfvaXDvXDKSCy1SU6Dq4-Vd8A5kCB19C-OlVkN_dHxU0KP/exec";

        const leadData = {
            timestamp: new Date().toLocaleString("en-IN", { timeZone: "Asia/Kolkata" }),
            name: nameInput.value.trim(),
            phone: phoneInput.value.trim(),
            district: districtInput.value,
            product: productInput.value,
            message: msgInput.value.trim() || "N/A"
        };

        if (GOOGLE_SHEET_SCRIPT_URL && GOOGLE_SHEET_SCRIPT_URL !== "YOUR_GOOGLE_APPS_SCRIPT_URL_HERE") {
            fetch(GOOGLE_SHEET_SCRIPT_URL, {
                method: "POST",
                mode: "no-cors",
                headers: {
                    "Content-Type": "text/plain"
                },
                body: JSON.stringify(leadData)
            }).catch(err => console.error("Google Sheet submission error:", err));
        }

        const encodedMessage = encodeURIComponent(messageText);
        const whatsappUrl = `https://wa.me/${recipientNumber}?text=${encodedMessage}`;

        const successToastMsg = isGuj ? "વોટ્સએપ પર ટ્રાન્સફર થઈ રહ્યું છે..." : "Redirecting to WhatsApp...";
        showToast(successToastMsg);

        setTimeout(() => {
            window.open(whatsappUrl, '_blank');
        }, 1200);
    });

    // --- Flyer Carousel Logic ---
    const slides = document.querySelector('.carousel-slides');
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');
    const dots = document.querySelectorAll('.carousel-dot');
    let currentSlide = 0;

    if (slides && prevBtn && nextBtn) {
        const updateCarousel = (index) => {
            currentSlide = index;
            slides.style.transform = `translateX(-${index * 50}%)`;
            
            // Update dots
            dots.forEach((dot, idx) => {
                if (idx === index) {
                    dot.classList.add('active');
                    dot.style.background = 'var(--primary)';
                    dot.style.opacity = '1';
                } else {
                    dot.classList.remove('active');
                    dot.style.background = '#ccc';
                    dot.style.opacity = '0.7';
                }
            });
        };

        prevBtn.addEventListener('click', () => {
            let nextIndex = currentSlide - 1;
            if (nextIndex < 0) nextIndex = 1;
            updateCarousel(nextIndex);
        });

        nextBtn.addEventListener('click', () => {
            let nextIndex = currentSlide + 1;
            if (nextIndex > 1) nextIndex = 0;
            updateCarousel(nextIndex);
        });

        dots.forEach((dot, idx) => {
            dot.addEventListener('click', () => {
                updateCarousel(idx);
            });
        });

        // Add Lightbox Zoom modal support
        const lightboxModal = document.getElementById('lightbox-modal');
        const lightboxContent = document.getElementById('lightbox-content');
        const lightboxClose = document.getElementById('lightbox-close');
        const slideContainers = document.querySelectorAll('.carousel-slide');

        slideContainers.forEach(container => {
            container.addEventListener('click', () => {
                const img = container.querySelector('img');
                if (img) {
                    lightboxModal.style.display = 'flex';
                    setTimeout(() => {
                        lightboxModal.style.opacity = '1';
                    }, 50);
                    lightboxContent.src = img.src;
                }
            });
        });

        if (lightboxClose) {
            lightboxClose.addEventListener('click', () => {
                lightboxModal.style.opacity = '0';
                setTimeout(() => {
                    lightboxModal.style.display = 'none';
                }, 300);
            });
        }

        if (lightboxModal) {
            lightboxModal.addEventListener('click', (e) => {
                if (e.target === lightboxModal) {
                    lightboxModal.style.opacity = '0';
                    setTimeout(() => {
                        lightboxModal.style.display = 'none';
                    }, 300);
                }
            });
        }
    }
});