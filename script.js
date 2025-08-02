// Get DOM elements
const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navOverlay = document.getElementById('navOverlay');
const navbar = document.querySelector('.navbar');

// Mobile Navigation Toggle
function toggleMobileNav() {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
    navOverlay.classList.toggle('active');
    // Prevent body scroll when mobile nav is open
    if (navMenu.classList.contains('active')) {
        document.body.style.overflow = 'hidden';
    } else {
        document.body.style.overflow = 'auto';
    }
}

// Close mobile menu and restore body scroll
function closeMobileNav() {
    hamburger.classList.remove('active');
    navMenu.classList.remove('active');
    navOverlay.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Event listeners for navigation toggle and overlay
hamburger.addEventListener('click', toggleMobileNav);
navOverlay.addEventListener('click', closeMobileNav);

// Close menu when a nav link is selected
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', closeMobileNav);
});

// Desktop/Tablet: Sticky nav scroll effect
window.addEventListener('scroll', () => {
    if (window.innerWidth > 768) {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
});

// Smooth scrolling with proper navbar offset
document.querySelectorAll('.nav-link[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const navbarHeight = navbar.offsetHeight;
            let offsetTop;
            if (window.innerWidth <= 768) {
                offsetTop = targetSection.offsetTop - navbarHeight - 10;
            } else {
                offsetTop = targetSection.offsetTop - navbarHeight - 20;
            }
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// Update nav-link highlight based on scroll
function updateActiveNavLink() {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-link');
    const navbarHeight = navbar.offsetHeight;
    let currentSection = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop - navbarHeight - 100;
        const sectionHeight = section.clientHeight;
        if (
            window.pageYOffset >= sectionTop &&
            window.pageYOffset < sectionTop + sectionHeight
        ) {
            currentSection = section.getAttribute('id');
        }
    });
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

// Throttled scroll for nav highlight
let ticking = false;
function onScroll() {
    if (!ticking) {
        requestAnimationFrame(() => {
            updateActiveNavLink();
            ticking = false;
        });
        ticking = true;
    }
}
window.addEventListener('scroll', onScroll);

// Responsive navbar adjustment on resize
window.addEventListener('resize', () => {
    if (window.innerWidth > 768) {
        closeMobileNav();
        navbar.style.position = 'sticky';
        document.querySelector('main').style.marginTop = '0';
    } else {
        navbar.style.position = 'fixed';
        document.querySelector('main').style.marginTop = '70px';
    }
});

// Set navbar style on load
function setInitialNavbarStyle() {
    if (window.innerWidth <= 768) {
        navbar.style.position = 'fixed';
        document.querySelector('main').style.marginTop = '70px';
    } else {
        navbar.style.position = 'sticky';
        document.querySelector('main').style.marginTop = '0';
    }
}

// Fade-in animations with Intersection Observer
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.addEventListener('DOMContentLoaded', () => {
    setInitialNavbarStyle();
    updateActiveNavLink();
    // Setup fade-in on key sections
    const animatedElements = document.querySelectorAll(
        '.experience-item, .project-card, .skill-category, .achievement-item'
    );
    animatedElements.forEach((el, index) => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        observer.observe(el);
    });
});

// Keyboard accessibility (ESC to close mobile nav)
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && navMenu.classList.contains('active')) {
        closeMobileNav();
    }
});

// Hamburger is accessible by Enter or Space key
hamburger.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleMobileNav();
    }
});

// Prevent scroll restoration on page refresh
if ('scrollRestoration' in history) {
    history.scrollRestoration = 'manual';
}
