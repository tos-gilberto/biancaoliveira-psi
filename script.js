// =========================================
// BIANCA OLIVEIRA – PSICÓLOGA
// script.js — Animações de scroll
// =========================================

(function () {
    'use strict';

    // --- Injetar CSS das animações ---
    const style = document.createElement('style');
    style.textContent = `
        /* Estados iniciais */
        .anim-fade-up    { opacity: 0; transform: translateY(40px);      transition: opacity 0.7s ease, transform 0.7s ease; }
        .anim-fade-left  { opacity: 0; transform: translateX(-40px);     transition: opacity 0.7s ease, transform 0.7s ease; }
        .anim-fade-right { opacity: 0; transform: translateX(40px);      transition: opacity 0.7s ease, transform 0.7s ease; }
        .anim-scale      { opacity: 0; transform: scale(0.88);           transition: opacity 0.65s ease, transform 0.65s cubic-bezier(0.34,1.56,0.64,1); }
        .anim-pop        { opacity: 0; transform: scale(0.75) translateY(20px); transition: opacity 0.6s ease, transform 0.6s cubic-bezier(0.34,1.56,0.64,1); }

        /* Estado visível */
        .anim-in { opacity: 1 !important; transform: none !important; }
    `;
    document.head.appendChild(style);

    // --- Aplicar classes de animação aos elementos ---
    function prepareAnimations() {
        // Títulos e tags de seção — sobem
        document.querySelectorAll('.section-tag, .section-title, .approach-header, .specialties-header, .contact-header, .online-content h2, .online-content > p, .cta-inner')
            .forEach(function (el) { el.classList.add('anim-fade-up'); });

        // Coluna esquerda do hero/sobre/online — entra pela esquerda
        document.querySelectorAll('.hero-content, .about-content, .online-content')
            .forEach(function (el) { el.classList.add('anim-fade-left'); });

        // Coluna de imagens — entra pela direita
        document.querySelectorAll('.hero-image-wrap, .about-img-col, .online-visual')
            .forEach(function (el) { el.classList.add('anim-fade-right'); });

        // Cards da abordagem — escala com bounce
        document.querySelectorAll('.approach-card')
            .forEach(function (el, i) {
                el.classList.add('anim-scale');
                el.style.transitionDelay = (i * 0.1) + 's';
            });

        // Cards de especialidades — sobem com atraso escalonado
        document.querySelectorAll('.specialty-card')
            .forEach(function (el, i) {
                el.classList.add('anim-fade-up');
                el.style.transitionDelay = (i * 0.15) + 's';
            });

        // Itens da lista online — sobem com atraso
        document.querySelectorAll('.online-list li')
            .forEach(function (el, i) {
                el.classList.add('anim-fade-up');
                el.style.transitionDelay = (i * 0.1) + 's';
            });

        // Credentials — pop com bounce
        document.querySelectorAll('.credential')
            .forEach(function (el, i) {
                el.classList.add('anim-pop');
                el.style.transitionDelay = (i * 0.12) + 's';
            });

        // Cards de contato — escala
        document.querySelectorAll('.contact-card')
            .forEach(function (el, i) {
                el.classList.add('anim-scale');
                el.style.transitionDelay = (i * 0.15) + 's';
            });

        // Pills flutuantes e badge do hero — pop
        document.querySelectorAll('.hero-pill, .about-tag-float')
            .forEach(function (el) { el.classList.add('anim-pop'); el.style.transitionDelay = '0.4s'; });
    }

    // --- IntersectionObserver ---
    const observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (entry.isIntersecting) {
                entry.target.classList.add('anim-in');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

    function observeAll() {
        document.querySelectorAll('.anim-fade-up, .anim-fade-left, .anim-fade-right, .anim-scale, .anim-pop')
            .forEach(function (el) { observer.observe(el); });
    }

    // --- Navbar scroll ---
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', function () {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    }, { passive: true });

    // --- Menu mobile ---
    const navToggle = document.getElementById('navToggle');
    const navMenu   = document.getElementById('navMenu');

    navToggle.addEventListener('click', function () {
        const isOpen = navMenu.classList.toggle('open');
        navToggle.classList.toggle('active', isOpen);
        navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('.nav-link').forEach(function (link) {
        link.addEventListener('click', function () {
            navMenu.classList.remove('open');
            navToggle.classList.remove('active');
        });
    });

    document.addEventListener('click', function (e) {
        if (!navbar.contains(e.target)) {
            navMenu.classList.remove('open');
            navToggle.classList.remove('active');
        }
    });

    // --- Link ativo no scroll ---
    const sections = document.querySelectorAll('section[id]');
    const navLinks  = document.querySelectorAll('.nav-link:not(.nav-cta)');

    window.addEventListener('scroll', function () {
        const scrollY = window.scrollY + 100;
        sections.forEach(function (section) {
            const id = section.getAttribute('id');
            if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
                navLinks.forEach(function (link) {
                    link.classList.toggle('active', link.getAttribute('href') === '#' + id);
                });
            }
        });
    }, { passive: true });

    // --- Inicializar após DOM pronto ---
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }

    function init() {
        prepareAnimations();
        observeAll();

        // Hero entra imediatamente (já está visível sem scroll)
        requestAnimationFrame(function () {
            document.querySelectorAll('.hero-content, .hero-image-wrap')
                .forEach(function (el) {
                    setTimeout(function () { el.classList.add('anim-in'); }, el.classList.contains('anim-fade-right') ? 200 : 0);
                });
        });
    }

})();
