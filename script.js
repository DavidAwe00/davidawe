// ===== LOADING SCREEN =====
window.addEventListener('load', () => {
    const loadingScreen = document.getElementById('loadingScreen');
    setTimeout(() => {
        loadingScreen.classList.add('hidden');
        document.querySelectorAll('.stat-item').forEach((el, i) => {
            el.style.animationDelay = `${i * 0.15}s`;
        });
    }, 800);
});

// ===== SCROLL PROGRESS BAR =====
const scrollProgress = document.getElementById('scrollProgress');
const scrollTopCircle = document.querySelector('.scroll-top-circle');

function updateScrollProgress() {
    const scrollTop = window.pageYOffset;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = (scrollTop / docHeight) * 100;
    
    if (scrollProgress) {
        scrollProgress.style.width = progress + '%';
    }
    
    // Update scroll-to-top circle progress
    if (scrollTopCircle) {
        const circumference = 2 * Math.PI * 45; // r=45
        const offset = circumference - (progress / 100) * circumference;
        scrollTopCircle.style.strokeDashoffset = offset;
    }
}

window.addEventListener('scroll', updateScrollProgress);

// ===== CUSTOM CURSOR =====
const cursorDot = document.getElementById('cursorDot');
const cursorOutline = document.getElementById('cursorOutline');
let cursorX = 0, cursorY = 0;
let outlineX = 0, outlineY = 0;

if (cursorDot && cursorOutline && window.innerWidth > 768) {
    document.addEventListener('mousemove', (e) => {
        cursorX = e.clientX;
        cursorY = e.clientY;
        cursorDot.style.left = cursorX + 'px';
        cursorDot.style.top = cursorY + 'px';
    });

    // Smooth follow for outline
    function animateCursor() {
        outlineX += (cursorX - outlineX) * 0.15;
        outlineY += (cursorY - outlineY) * 0.15;
        cursorOutline.style.left = outlineX + 'px';
        cursorOutline.style.top = outlineY + 'px';
        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect on interactive elements
    const hoverTargets = document.querySelectorAll('a, button, .tilt-card, .btn, .social-link, .certification-card');
    hoverTargets.forEach(el => {
        el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
        el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
    });
}

// ===== TYPEWRITER EFFECT =====
const typewriterElement = document.getElementById('typewriter');
const typewriterTexts = [
    'Cloud Infrastructure',
    'Secure Systems',
    'AI-Powered Solutions',
    'Terraform Modules',
    'DevOps Pipelines',
    'Scalable Architecture'
];

let textIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 80;

function typeWriter() {
    const currentText = typewriterTexts[textIndex];
    
    if (isDeleting) {
        typewriterElement.textContent = currentText.substring(0, charIndex - 1);
        charIndex--;
        typeSpeed = 40;
    } else {
        typewriterElement.textContent = currentText.substring(0, charIndex + 1);
        charIndex++;
        typeSpeed = 80;
    }

    if (!isDeleting && charIndex === currentText.length) {
        typeSpeed = 2000; // Pause at end
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        textIndex = (textIndex + 1) % typewriterTexts.length;
        typeSpeed = 400; // Pause before next word
    }

    setTimeout(typeWriter, typeSpeed);
}

if (typewriterElement) {
    setTimeout(typeWriter, 1500);
}

// ===== DARK MODE TOGGLE =====
const themeToggle = document.getElementById('themeToggle');
const html = document.documentElement;

const currentTheme = localStorage.getItem('theme') || 'light';
html.setAttribute('data-theme', currentTheme);
updateThemeIcon(currentTheme);

const themeOverlay = document.getElementById('themeOverlay');

themeToggle.addEventListener('click', (e) => {
    const current = html.getAttribute('data-theme');
    const newTheme = current === 'dark' ? 'light' : 'dark';
    
    // Get button position for circular reveal origin
    if (themeOverlay) {
        const rect = themeToggle.getBoundingClientRect();
        const x = rect.left + rect.width / 2;
        const y = rect.top + rect.height / 2;
        
        themeOverlay.style.left = x + 'px';
        themeOverlay.style.top = y + 'px';
        themeOverlay.style.background = newTheme === 'dark' ? '#0a0a1a' : '#ffffff';
        themeOverlay.style.width = '100px';
        themeOverlay.style.height = '100px';
        themeOverlay.style.marginLeft = '-50px';
        themeOverlay.style.marginTop = '-50px';
        
        themeOverlay.classList.remove('active');
        void themeOverlay.offsetWidth; // Force reflow
        themeOverlay.classList.add('active');
        
        setTimeout(() => themeOverlay.classList.remove('active'), 800);
    }
    
    html.setAttribute('data-theme', newTheme);
    localStorage.setItem('theme', newTheme);
    updateThemeIcon(newTheme);
});

function updateThemeIcon(theme) {
    const icon = themeToggle.querySelector('i');
    if (theme === 'dark') {
        icon.classList.remove('fa-moon');
        icon.classList.add('fa-sun');
    } else {
        icon.classList.remove('fa-sun');
        icon.classList.add('fa-moon');
    }
}

// ===== MOBILE MENU =====
const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
const navLinks = document.querySelector('.nav-links');

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');
    });
}

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
    });
});

// ===== NAVBAR SCROLL EFFECT =====
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    if (currentScroll > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
    
    lastScroll = currentScroll;
});

// ===== SMOOTH SCROLL =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({ top: offsetTop, behavior: 'smooth' });
        }
    });
});

// ===== ACTIVE NAV LINK =====
const sections = document.querySelectorAll('.section');
const navLinksArray = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 100) {
            current = section.getAttribute('id');
        }
    });
    navLinksArray.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// ===== SCROLL TO TOP =====
const scrollToTopBtn = document.getElementById('scrollToTop');

window.addEventListener('scroll', () => {
    if (window.pageYOffset > 500) {
        scrollToTopBtn.classList.add('visible');
    } else {
        scrollToTopBtn.classList.remove('visible');
    }
});

scrollToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ===== SCROLL REVEAL ANIMATIONS =====
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            // Add staggered delay based on position
            const siblings = Array.from(entry.target.parentElement.children);
            const itemIndex = siblings.indexOf(entry.target);
            entry.target.style.transitionDelay = `${itemIndex * 0.1}s`;
            entry.target.classList.add('revealed');
            revealObserver.unobserve(entry.target);
        }
    });
}, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
});

// Apply reveal animation to elements
document.querySelectorAll('.education-card, .experience-item, .skills-category, .certification-card, .highlight-item, .about-content, .contact-card, .stat-item, .project-card').forEach(el => {
    el.classList.add('reveal-element');
    revealObserver.observe(el);
});

// CSS for reveal animations (injected dynamically)
const revealStyles = document.createElement('style');
revealStyles.textContent = `
    .reveal-element {
        opacity: 0;
        transform: translateY(40px);
        transition: opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1), transform 0.7s cubic-bezier(0.4, 0, 0.2, 1);
    }
    .reveal-element.revealed {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(revealStyles);

// ===== STATS COUNTER ANIMATION =====
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const statItems = entry.target.querySelectorAll('.stat-item');
            statItems.forEach((item, i) => {
                const target = parseInt(item.getAttribute('data-count'));
                const numberElement = item.querySelector('.stat-number');
                setTimeout(() => {
                    animateCounter(numberElement, 0, target, 1500);
                }, i * 200);
            });
            statsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    statsObserver.observe(statsSection);
}

function animateCounter(element, start, end, duration) {
    const startTime = performance.now();
    
    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        
        // Easing function (ease-out cubic)
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(start + (end - start) * eased);
        
        element.textContent = current + '+';
        
        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }
    
    requestAnimationFrame(update);
}

// ===== SKILL BARS ANIMATION =====
const skillsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const bars = entry.target.querySelectorAll('.skill-bar-fill');
            bars.forEach((bar, i) => {
                const width = bar.getAttribute('data-width');
                setTimeout(() => {
                    bar.style.width = width + '%';
                }, i * 150);
            });
            skillsObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

document.querySelectorAll('.skills-category').forEach(cat => {
    skillsObserver.observe(cat);
});

// ===== 3D TILT EFFECT =====
const tiltCards = document.querySelectorAll('.tilt-card');

tiltCards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 768) return; // Disable on mobile
        
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        
        const rotateX = ((y - centerY) / centerY) * -5;
        const rotateY = ((x - centerX) / centerX) * 5;
        
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`;
    });

    card.addEventListener('mouseleave', () => {
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) scale3d(1, 1, 1)';
        card.style.transition = 'transform 0.5s ease';
    });

    card.addEventListener('mouseenter', () => {
        card.style.transition = 'transform 0.1s ease';
    });
});

// ===== MAGNETIC BUTTON EFFECT =====
document.querySelectorAll('.magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
        if (window.innerWidth <= 768) return;
        
        const rect = btn.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        
        btn.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });

    btn.addEventListener('mouseleave', () => {
        btn.style.transform = 'translate(0, 0)';
        btn.style.transition = 'transform 0.3s ease';
    });

    btn.addEventListener('mouseenter', () => {
        btn.style.transition = 'transform 0.1s ease';
    });
});

// ===== RIPPLE EFFECT ON BUTTONS =====
document.querySelectorAll('.btn, .social-link, .theme-toggle').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const ripple = document.createElement('span');
        const size = Math.max(rect.width, rect.height);
        const x = e.clientX - rect.left - size / 2;
        const y = e.clientY - rect.top - size / 2;
        
        ripple.style.cssText = `
            position: absolute;
            width: ${size}px;
            height: ${size}px;
            left: ${x}px;
            top: ${y}px;
            background: rgba(255, 255, 255, 0.3);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s ease-out;
            pointer-events: none;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Inject ripple animation
const rippleStyle = document.createElement('style');
rippleStyle.textContent = `
    @keyframes ripple {
        to { transform: scale(4); opacity: 0; }
    }
`;
document.head.appendChild(rippleStyle);

// ===== PARALLAX ON HERO SHAPES =====
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, i) => {
        const speed = 0.1 + (i * 0.05);
        shape.style.transform = `translateY(${scrolled * speed}px)`;
    });
});

// ===== CERTIFICATION IMAGE HANDLING =====
document.querySelectorAll('.cert-image').forEach(img => {
    const container = img.closest('.cert-image-container');
    
    if (!img.src || img.src.includes('placeholder') || img.src.endsWith('/')) {
        container?.classList.add('no-image');
    }
    
    img.addEventListener('load', function() {
        container?.classList.remove('no-image');
    });
    
    img.addEventListener('error', function() {
        container?.classList.add('no-image');
        this.style.display = 'none';
    });
    
    if (img.complete && img.naturalHeight !== 0) {
        container?.classList.remove('no-image');
    }
});

// ===== NAVBAR ACTIVE STATE HIGHLIGHT =====
const navLinksList = document.querySelectorAll('.nav-links a');
navLinksList.forEach(link => {
    link.addEventListener('mouseenter', function() {
        this.style.transition = 'all 0.3s cubic-bezier(0.68, -0.55, 0.265, 1.55)';
    });
});

// ===== SMOOTH NUMBER COUNTING FOR FOOTER YEAR =====
const yearSpan = document.querySelector('.footer-bottom p');
if (yearSpan) {
    yearSpan.innerHTML = yearSpan.innerHTML.replace('2025', new Date().getFullYear());
}

// ===== TEXT SPLIT REVEAL ON SECTION TITLES =====
const splitTitles = document.querySelectorAll('.section-title .gradient-text');

const titleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const el = entry.target;
            const text = el.textContent;
            el.innerHTML = '';
            
            text.split('').forEach((char, i) => {
                const span = document.createElement('span');
                span.textContent = char === ' ' ? '\u00A0' : char;
                span.style.cssText = `
                    display: inline-block;
                    opacity: 0;
                    transform: translateY(20px) rotateX(-90deg);
                    animation: letterReveal 0.5s cubic-bezier(0.4, 0, 0.2, 1) forwards;
                    animation-delay: ${i * 0.03}s;
                `;
                // Preserve gradient on each span
                span.style.background = 'var(--gradient-text)';
                span.style.webkitBackgroundClip = 'text';
                span.style.webkitTextFillColor = 'transparent';
                span.style.backgroundClip = 'text';
                span.style.backgroundSize = '200% auto';
                el.appendChild(span);
            });
            
            titleObserver.unobserve(el);
        }
    });
}, { threshold: 0.5 });

splitTitles.forEach(title => titleObserver.observe(title));

// Inject letter reveal animation
const letterRevealStyle = document.createElement('style');
letterRevealStyle.textContent = `
    @keyframes letterReveal {
        from { opacity: 0; transform: translateY(20px) rotateX(-90deg); }
        to { opacity: 1; transform: translateY(0) rotateX(0); }
    }
`;
document.head.appendChild(letterRevealStyle);

// ===== SECTION SUBTITLE FADE-IN =====
const subtitles = document.querySelectorAll('.section-subtitle');
const subtitleObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
            subtitleObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.5 });

subtitles.forEach(sub => {
    sub.style.opacity = '0';
    sub.style.transform = 'translateY(15px)';
    sub.style.transition = 'opacity 0.8s ease 0.3s, transform 0.8s ease 0.3s';
    subtitleObserver.observe(sub);
});

// ===== SMOOTH SECTION ENTRANCE WITH COUNTER =====
// Project cards get a special stagger animation 
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach((card, i) => {
    card.style.transitionDelay = `${i * 0.15}s`;
});
