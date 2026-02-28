// Navbar Scroll Effect
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Reveal on Scroll Animations
const revealElements = document.querySelectorAll('.hero h1, .hero p, .hero-btns, .stat-card, .about-text h2, .about-text p, .course-card');

const revealOnScroll = () => {
    const triggerBottom = window.innerHeight * 0.85;

    revealElements.forEach(el => {
        const elTop = el.getBoundingClientRect().top;

        if (elTop < triggerBottom) {
            el.classList.add('visible');
        } else {
            // el.classList.remove('visible'); // Uncomment for repeating animations
        }
    });
};

window.addEventListener('scroll', revealOnScroll);
window.addEventListener('load', revealOnScroll);

// Active Link Highlighting
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-links li a');

window.addEventListener('scroll', () => {
    let current = '';

    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop - 150) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

// Smooth Counter for Stats
const stats = document.querySelectorAll('.stat-card h3');
const speed = 200;

stats.forEach(stat => {
    const updateCount = () => {
        const target = +stat.innerText.replace('+', '').replace('%', '');
        const count = +stat.dataset.count || 0;
        const increment = target / speed;

        if (count < target) {
            stat.dataset.count = count + increment;
            stat.innerText = Math.ceil(count + increment) + (stat.innerText.includes('%') ? '%' : '+');
            setTimeout(updateCount, 10);
        } else {
            stat.innerText = target + (stat.innerText.includes('%') ? '%' : '+');
        }
    };

    // Trigger only when visible
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            updateCount();
            observer.unobserve(stat);
        }
    });
    observer.observe(stat);
});

// Mobile Menu Toggle (Simplified)
const menuBtn = document.getElementById('mobile-menu-btn');
const navLinksList = document.querySelector('.nav-links');

if (menuBtn) {
    menuBtn.addEventListener('click', () => {
        navLinksList.classList.toggle('mobile-visible');
        menuBtn.classList.toggle('active');
    });
}
