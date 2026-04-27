// ============================================
// NAILS ADDICT — Interactions
// ============================================

document.addEventListener('DOMContentLoaded', () => {

    // --- Loader ---
    const loader = document.getElementById('loader');
    window.addEventListener('load', () => {
        setTimeout(() => loader.classList.add('hidden'), 1400);
    });
    setTimeout(() => loader.classList.add('hidden'), 2600);

    // --- Navbar scroll state ---
    const navbar = document.getElementById('navbar');
    const onScroll = () => {
        if (window.scrollY > 40) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    // --- Mobile menu ---
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('open');
        navMenu.classList.toggle('open');
    });
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('open');
            navMenu.classList.remove('open');
        });
    });

    // --- Language toggle (default Spanish) ---
    // Snapshot original (Spanish) content on first load
    const snapshotSpanish = () => {
        document.querySelectorAll('[data-en]').forEach(el => {
            if (!el.hasAttribute('data-es')) {
                el.setAttribute('data-es', el.textContent);
            }
        });
        document.querySelectorAll('[data-en-html]').forEach(el => {
            if (!el.hasAttribute('data-es-html')) {
                el.setAttribute('data-es-html', el.innerHTML);
            }
        });
        const titleEl = document.querySelector('title');
        if (titleEl && titleEl.dataset.en && !titleEl.dataset.es) {
            titleEl.dataset.es = titleEl.textContent;
        }
        const metaDesc = document.querySelector('meta[name="description"]');
        if (metaDesc && metaDesc.dataset.en && !metaDesc.dataset.es) {
            metaDesc.dataset.es = metaDesc.getAttribute('content');
        }
    };
    snapshotSpanish();

    const applyLanguage = (lang) => {
        // Text nodes
        document.querySelectorAll('[data-en]').forEach(el => {
            if (el.tagName === 'TITLE') {
                el.textContent = lang === 'en' ? el.dataset.en : el.dataset.es;
            } else if (el.tagName === 'META') {
                el.setAttribute('content', lang === 'en' ? el.dataset.en : el.dataset.es);
            } else {
                el.textContent = lang === 'en' ? el.dataset.en : el.dataset.es;
            }
        });
        // HTML-containing nodes (e.g., titles with <em>, <br>)
        document.querySelectorAll('[data-en-html]').forEach(el => {
            el.innerHTML = lang === 'en' ? el.dataset.enHtml : el.dataset.esHtml;
        });
        // <html lang="">
        document.documentElement.lang = lang;
        // Toggle visual state
        document.querySelectorAll('.lang-opt').forEach(opt => {
            opt.classList.toggle('active', opt.dataset.lang === lang);
        });
        // Persist
        try { localStorage.setItem('nailsaddict_lang', lang); } catch (e) {}
    };

    const savedLang = (() => {
        try { return localStorage.getItem('nailsaddict_lang'); } catch (e) { return null; }
    })();
    applyLanguage(savedLang === 'en' ? 'en' : 'es');

    const langToggle = document.getElementById('langToggle');
    if (langToggle) {
        langToggle.addEventListener('click', (e) => {
            const clicked = e.target.closest('.lang-opt');
            const current = document.documentElement.lang;
            if (clicked && clicked.dataset.lang) {
                applyLanguage(clicked.dataset.lang);
            } else {
                applyLanguage(current === 'es' ? 'en' : 'es');
            }
        });
    }

    // --- Reveal on scroll ---
    const revealTargets = document.querySelectorAll(
        '.about-content, .about-image-wrapper, .service-card, .gallery-item, .ig-content, .ig-visual, .hours-content, .hours-image, .info-card, .visit-map, .section-header'
    );
    revealTargets.forEach(el => el.classList.add('reveal'));

    const io = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                io.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });

    revealTargets.forEach(el => io.observe(el));

    // --- Stagger animations ---
    document.querySelectorAll('.service-card').forEach((card, i) => {
        card.style.transitionDelay = `${i * 90}ms`;
    });
    document.querySelectorAll('.gallery-item').forEach((item, i) => {
        item.style.transitionDelay = `${i * 80}ms`;
    });
    document.querySelectorAll('.info-card').forEach((item, i) => {
        item.style.transitionDelay = `${i * 120}ms`;
    });

    // --- Smooth anchor scroll offset for fixed nav ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#' || targetId.length < 2) return;
            const target = document.querySelector(targetId);
            if (!target) return;
            e.preventDefault();
            const offset = 70;
            const top = target.getBoundingClientRect().top + window.scrollY - offset;
            window.scrollTo({ top, behavior: 'smooth' });
        });
    });

    // --- Footer year ---
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // --- Ensure video plays (iOS autoplay quirks) ---
    const video = document.querySelector('.hero-video');
    if (video) {
        const tryPlay = () => {
            const p = video.play();
            if (p !== undefined) p.catch(() => {});
        };
        tryPlay();
        document.addEventListener('touchstart', tryPlay, { once: true, passive: true });
        document.addEventListener('click', tryPlay, { once: true });
    }

    // --- Subtle parallax on hero ---
    const heroContent = document.querySelector('.hero-content');
    if (heroContent && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        window.addEventListener('scroll', () => {
            const y = window.scrollY;
            if (y < window.innerHeight) {
                heroContent.style.transform = `translateY(${y * 0.25}px)`;
                heroContent.style.opacity = Math.max(0, 1 - y / (window.innerHeight * 0.85));
            }
        }, { passive: true });
    }
});
