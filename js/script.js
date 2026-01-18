document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Menú Hamburguesa
    const mobileBtn = document.querySelector('.mobile-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const links = document.querySelectorAll('.nav-link, .btn'); // Incluye botones del menú

    mobileBtn.addEventListener('click', () => {
        const isActive = mobileBtn.classList.contains('active');
        mobileBtn.classList.toggle('active');
        navMenu.classList.toggle('active');
        mobileBtn.setAttribute('aria-expanded', !isActive);
    });

    // Cerrar menú al navegar
    links.forEach(link => {
        link.addEventListener('click', () => {
            mobileBtn.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // 2. Navbar Dinámico (Efecto Hierro Fundido)
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.style.background = 'rgba(29, 29, 29, 0.98)'; // Más opaco al bajar
            navbar.style.boxShadow = '0 4px 15px rgba(0,0,0,0.5)';
        } else {
            navbar.style.background = 'rgba(29, 29, 29, 0.90)';
            navbar.style.boxShadow = 'none';
        }
    });

    // 3. Observer para animaciones Fade-In
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // 4. Smooth Scroll (Compatibilidad total)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.scrollY - headerOffset;

                window.scrollTo({
                    top: offsetPosition,
                    behavior: "smooth"
                });
            }
        });
    });
});