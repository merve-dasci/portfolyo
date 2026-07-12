/**
 * Merve's Portfolio Javascript Logic
 * - Mobile Navigation Menu Toggle
 * - Sticky Header scroll states
 * - Skills Progress Animation on Scroll (Intersection Observer)
 * - Navigation links active state update on scroll
 * - Contact Form validation & simulated submission
 */

document.addEventListener('DOMContentLoaded', () => {

    // ==========================================
    // 1. Mobile Menu Toggle
    // ==========================================
    const menuToggle = document.getElementById('menu-toggle');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    if (menuToggle && navMenu) {
        menuToggle.addEventListener('click', () => {
            const isActive = navMenu.classList.toggle('active');
            menuToggle.classList.toggle('active');
            menuToggle.setAttribute('aria-expanded', isActive);
            
            // Toggle body scrolling when menu is active
            document.body.style.overflow = isActive ? 'hidden' : '';
        });

        // Close mobile menu when nav link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            });
        });

        // Close mobile menu when clicking outside of the menu
        document.addEventListener('click', (event) => {
            const isMenuOpen = navMenu.classList.contains('active');
            const clickedInsideMenu = navMenu.contains(event.target);
            const clickedToggleButton = menuToggle.contains(event.target);

            if (isMenuOpen && !clickedInsideMenu && !clickedToggleButton) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
            }
        });

        // Close mobile menu on Escape key press
        document.addEventListener('keydown', (event) => {
            const isMenuOpen = navMenu.classList.contains('active');
            
            if (event.key === 'Escape' && isMenuOpen) {
                navMenu.classList.remove('active');
                menuToggle.classList.remove('active');
                menuToggle.setAttribute('aria-expanded', 'false');
                document.body.style.overflow = '';
                menuToggle.focus(); // Return focus to the trigger button for accessibility
            }
        });
    }

    // ==========================================
    // 2. Sticky Header / Scroll State
    // ==========================================
    const siteHeader = document.getElementById('site-header');
    
    const handleHeaderScroll = () => {
        if (window.scrollY > 50) {
            siteHeader.classList.add('scrolled');
        } else {
            siteHeader.classList.remove('scrolled');
        }
    };

    window.addEventListener('scroll', handleHeaderScroll);
    handleHeaderScroll(); // Run once at load

    // ==========================================
    // 3. Skills Badges Staggered Animation on Scroll
    // ==========================================
    const skillBadges = document.querySelectorAll('.skill-badge');
    
    // Set up initial invisible states for badges
    skillBadges.forEach(badge => {
        badge.style.opacity = '0';
        badge.style.transform = 'translateY(10px)';
        badge.style.transition = 'opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1), transform 0.6s cubic-bezier(0.16, 1, 0.3, 1)';
    });

    const animateSkills = (entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const badges = entry.target.querySelectorAll('.skill-badge');
                badges.forEach((badge, index) => {
                    // Stagger animation timing
                    setTimeout(() => {
                        badge.style.opacity = '1';
                        badge.style.transform = 'translateY(0)';
                    }, index * 30);
                });
                // Unobserve once animation is triggered
                observer.unobserve(entry.target);
            }
        });
    };

    const skillsSection = document.getElementById('skills');
    if (skillsSection) {
        const skillsObserver = new IntersectionObserver(animateSkills, {
            threshold: 0.1
        });
        skillsObserver.observe(skillsSection);
    }

    // ==========================================
    // 4. Scroll Active Navigation Link Indicator
    // ==========================================
    const sections = document.querySelectorAll('section[id]');
    
    const updateActiveNavLink = () => {
        const scrollPosition = window.scrollY + 120; // Offset for fixed navbar

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            const correspondingNavLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (correspondingNavLink) {
                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    correspondingNavLink.classList.add('active');
                } else {
                    correspondingNavLink.classList.remove('active');
                }
            }
        });
    };

    window.addEventListener('scroll', updateActiveNavLink);
    updateActiveNavLink(); // Run once at load

    // ==========================================
    // 5. Contact Form Handler & Validation
    // ==========================================
    const contactForm = document.getElementById('contact-form');
    const formFeedback = document.getElementById('form-feedback');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Clear previous feedback and invalid states
            formFeedback.textContent = '';
            formFeedback.className = 'form-feedback';
            
            const fields = ['name', 'email', 'subject', 'message'];
            let isValid = true;

            fields.forEach(fieldId => {
                const input = document.getElementById(fieldId);
                const errorSpan = document.getElementById(`${fieldId}-error`);
                
                if (input && errorSpan) {
                    input.classList.remove('invalid');
                    errorSpan.textContent = '';

                    if (!input.value.trim()) {
                        input.classList.add('invalid');
                        errorSpan.textContent = 'Lütfen bu alanı doldurun.';
                        isValid = false;
                    } else if (fieldId === 'email') {
                        // Email validation regex
                        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                        if (!emailPattern.test(input.value.trim())) {
                            input.classList.add('invalid');
                            errorSpan.textContent = 'Geçerli bir e-posta adresi girin.';
                            isValid = false;
                        }
                    }
                }
            });

            if (!isValid) {
                formFeedback.textContent = 'Lütfen formdaki hataları düzeltin.';
                formFeedback.className = 'form-feedback error';
                return;
            }

            // Simulate form submission
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            submitBtn.disabled = true;
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Gönderiliyor...';

            setTimeout(() => {
                submitBtn.disabled = false;
                submitBtn.textContent = originalText;

                formFeedback.textContent = 'Mesajınız başarıyla alındı. Teşekkür ederim.';
                formFeedback.className = 'form-feedback success';

                // Clear input fields
                contactForm.reset();

                // Clear success message after 5 seconds
                setTimeout(() => {
                    formFeedback.textContent = '';
                    formFeedback.className = 'form-feedback';
                }, 5000);

            }, 1200);
        });
    }

    // ==========================================
    // 6. Scroll Progress Bar
    // ==========================================
    const progressBar = document.getElementById('scroll-progress-bar');
    
    const updateProgressBar = () => {
        if (!progressBar) return;
        const totalHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        if (totalHeight > 0) {
            const progress = (window.scrollY / totalHeight) * 100;
            progressBar.style.width = `${progress}%`;
        } else {
            progressBar.style.width = '0%';
        }
    };

    window.addEventListener('scroll', updateProgressBar);
    updateProgressBar();

    // ==========================================
    // 7. Scroll To Top Button
    // ==========================================
    const scrollTopBtn = document.getElementById('scroll-top-btn');

    const handleScrollTopVisibility = () => {
        if (!scrollTopBtn) return;
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    };

    window.addEventListener('scroll', handleScrollTopVisibility);
    handleScrollTopVisibility();

    if (scrollTopBtn) {
        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    // ==========================================
    // 8. Scroll Reveal Animations (Intersection Observer)
    // ==========================================
    // Add reveal-item classes dynamically to clean HTML markup
    const elementsToReveal = document.querySelectorAll(
        '.about-info, .about-highlights, .skills-category, .project-card, .approach-card, .contact-info, .contact-form-wrapper, .footer-thanks'
    );

    elementsToReveal.forEach(el => {
        el.classList.add('reveal-item');
    });

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('revealed');
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -40px 0px'
    });

    const items = document.querySelectorAll('.reveal-item');
    items.forEach(item => {
        revealObserver.observe(item);
    });

    // ==========================================
    // 9. Initialize Lucide Icons
    // ==========================================
    if (typeof lucide !== 'undefined') {
        lucide.createIcons();
    }
});
