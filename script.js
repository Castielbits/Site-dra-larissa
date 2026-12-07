// Script para o Menu Hambúrguer
const menuIcon = document.querySelector('.mobile-menu-icon');
const headerContent = document.querySelector('.header-content');

menuIcon.addEventListener('click', () => {
    headerContent.classList.toggle('active');
});

// --- Animação de Scroll (Reveal) ---
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.1 // Dispara quando 10% do elemento estiver visível
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            // observer.unobserve(entry.target); // Descomente se quiser que anime apenas uma vez
        }
    });
}, observerOptions);

// Seleciona elementos para animar
const elementsToReveal = document.querySelectorAll('section, .service-card, .attendance-card, .faq-item, .review-card, .hero-text-content, .hero-img-box');
elementsToReveal.forEach(el => {
    el.classList.add('reveal-element');
    observer.observe(el);
});

// --- Menu Ativo ao Rolar ---
const sections = document.querySelectorAll('section');
const navLi = document.querySelectorAll('nav ul li a');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        // Ajuste de offset para considerar o header fixo/altura
        if (window.scrollY >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLi.forEach(a => {
        a.classList.remove('active');
        if (current && a.getAttribute('href').includes(current)) {
            a.classList.add('active');
        }
    });
});
