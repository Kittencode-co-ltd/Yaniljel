/* ================================================================
   YANIL Jel — Black Rice Jelly | JavaScript
   ================================================================ */

(function () {
    'use strict';

    // ===== DOM REFERENCES =====
    const navbar = document.getElementById('navbar');
    const scrollTopBtn = document.getElementById('scrollTopBtn');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const mobileNav = document.getElementById('mobileNav');
    const mobileNavClose = document.getElementById('mobileNavClose');
    const particlesContainer = document.getElementById('heroParticles');

    // ===== NAVBAR SCROLL EFFECT =====
    let lastScrollY = 0;
    function handleNavScroll() {
        const scrollY = window.scrollY;

        // Add/remove scrolled class
        if (scrollY > 60) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Show/hide scroll-to-top button
        if (scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }

        lastScrollY = scrollY;
    }

    window.addEventListener('scroll', handleNavScroll, { passive: true });

    // Scroll to top
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // ===== MOBILE MENU =====
    function openMobileNav() {
        mobileNav.classList.add('open');
        document.body.style.overflow = 'hidden';
    }

    function closeMobileNav() {
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
    }

    mobileMenuBtn.addEventListener('click', openMobileNav);
    mobileNavClose.addEventListener('click', closeMobileNav);

    // Close on link click
    mobileNav.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', closeMobileNav);
    });

    // Close on backdrop click
    mobileNav.addEventListener('click', (e) => {
        if (e.target === mobileNav) closeMobileNav();
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileNav.classList.contains('open')) {
            closeMobileNav();
        }
    });

    // ===== SMOOTH SCROLL FOR ANCHOR LINKS =====
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            e.preventDefault();
            const target = document.querySelector(targetId);
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    // ===== SCROLL REVEAL (Intersection Observer) =====
    const revealSelectors = '.reveal, .reveal-left, .reveal-right, .reveal-stagger';
    const revealElements = document.querySelectorAll(revealSelectors);

    const revealObserver = new IntersectionObserver(
        (entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    // Optional: stop observing after reveal
                    // revealObserver.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: '0px 0px -60px 0px'
        }
    );

    revealElements.forEach(el => revealObserver.observe(el));

    // ===== HERO PARTICLES =====
    function createParticle() {
        if (!particlesContainer) return;

        const particle = document.createElement('div');
        particle.classList.add('particle');

        const size = Math.random() * 4 + 2;
        particle.style.width = size + 'px';
        particle.style.height = size + 'px';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.animationDuration = (Math.random() * 8 + 7) + 's';
        particle.style.animationDelay = (Math.random() * 3) + 's';
        particle.style.opacity = Math.random() * 0.4 + 0.15;

        particlesContainer.appendChild(particle);

        // Clean up after animation
        const cleanupTime = 18000;
        setTimeout(() => {
            if (particle.parentNode) {
                particle.parentNode.removeChild(particle);
            }
        }, cleanupTime);
    }

    // Initial batch of particles
    for (let i = 0; i < 20; i++) {
        setTimeout(createParticle, i * 150);
    }

    // Continuous particle creation
    const particleInterval = setInterval(createParticle, 500);

    // Pause particles when hero is not visible (performance)
    const heroSection = document.getElementById('hero');
    const heroObserver = new IntersectionObserver(
        ([entry]) => {
            if (entry.isIntersecting) {
                // Resume particles
            } else {
                // Could pause but keep simple
            }
        },
        { threshold: 0 }
    );

    if (heroSection) {
        heroObserver.observe(heroSection);
    }

    // ===== ACTIVE NAV LINK HIGHLIGHTING =====
    const sections = document.querySelectorAll('section[id]');
    const navLinks = document.querySelectorAll('.nav-links a:not(.nav-cta)');

    function highlightNavLink() {
        const scrollPos = window.scrollY + 150;

        sections.forEach(section => {
            const top = section.offsetTop;
            const height = section.offsetHeight;
            const id = section.getAttribute('id');

            if (scrollPos >= top && scrollPos < top + height) {
                navLinks.forEach(link => {
                    link.style.color = '';
                    if (link.getAttribute('href') === '#' + id) {
                        if (navbar.classList.contains('scrolled')) {
                            link.style.color = 'var(--purple-600)';
                        } else {
                            link.style.color = 'white';
                        }
                    }
                });
            }
        });
    }

    window.addEventListener('scroll', highlightNavLink, { passive: true });

    // ===== IMAGE LAZY LOADING ENHANCEMENT =====
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.addEventListener('load', () => {
            img.style.opacity = '1';
        });
        if (img.complete) {
            img.style.opacity = '1';
        }
    });

    // ===== INITIAL CALLS =====
    handleNavScroll();
    highlightNavLink();

})();
