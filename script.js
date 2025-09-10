
// Navbar scroll effect
window.addEventListener('scroll', function () {
    const navbar = document.getElementById('navbar');
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Scroll animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, observerOptions);

// Observe all fade-in elements
document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
});

// Typing animation for hero
const heroTitle = document.querySelector('.hero h1');
const originalText = heroTitle.textContent;
heroTitle.textContent = '';

let i = 0;
function typeWriter() {
    if (i < originalText.length) {
        heroTitle.textContent += originalText.charAt(i);
        i++;
        setTimeout(typeWriter, 100);
    }
}

// Start typing animation after page load
window.addEventListener('load', function () {
    setTimeout(typeWriter, 500);
});

// Project card flip effect
document.querySelectorAll('.project-card').forEach(card => {
    card.addEventListener('mouseenter', function () {
        this.style.transform = 'rotateY(5deg) translateY(-10px) scale(1.02)';
    });

    card.addEventListener('mouseleave', function () {
        this.style.transform = 'rotateY(0deg) translateY(0px) scale(1)';
    });
});

// Contact form handling
document.getElementById('contactForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const button = e.target.querySelector('button[type="submit"]');
    const originalText = button.textContent;

    button.textContent = 'Sending Signal...';
    button.disabled = true;

    // Simulate form submission
    setTimeout(() => {
        button.textContent = 'Message Sent! 🚀';
        button.style.background = 'linear-gradient(135deg, var(--neon-teal), var(--cosmic-purple))';

        setTimeout(() => {
            button.textContent = originalText;
            button.disabled = false;
            button.style.background = 'linear-gradient(135deg, var(--cosmic-purple), var(--neon-teal))';
            e.target.reset();
        }, 2000);
    }, 1500);
});

// Add some interactive particles to the hero
function createParticle() {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = '2px';
    particle.style.height = '2px';
    particle.style.background = 'var(--neon-teal)';
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';
    particle.style.opacity = '0';

    const x = Math.random() * window.innerWidth;
    const y = Math.random() * window.innerHeight;

    particle.style.left = x + 'px';
    particle.style.top = y + 'px';

    document.querySelector('.hero').appendChild(particle);

    // Animate particle
    let opacity = 0;
    let growing = true;

    const animate = () => {
        if (growing) {
            opacity += 0.02;
            if (opacity >= 1) growing = false;
        } else {
            opacity -= 0.02;
            if (opacity <= 0) {
                particle.remove();
                return;
            }
        }

        particle.style.opacity = opacity;
        requestAnimationFrame(animate);
    };

    animate();
}

// Create particles periodically
setInterval(createParticle, 2000);

// Add some cosmic sound effects (visual feedback)
document.querySelectorAll('.btn-primary, .btn-secondary').forEach(button => {
    button.addEventListener('click', function () {
        this.style.transform = 'scale(0.95)';
        setTimeout(() => {
            this.style.transform = '';
        }, 150);
    });
});

// Easter egg: Konami code
let konamiCode = [];
const konamiSequence = [38, 38, 40, 40, 37, 39, 37, 39, 66, 65]; // ↑↑↓↓←→←→BA

document.addEventListener('keydown', function (e) {
    konamiCode.push(e.keyCode);
    konamiCode.splice(-konamiSequence.length - 1, konamiCode.length - konamiSequence.length);

    if (konamiCode.join('') === konamiSequence.join('')) {
        // Easter egg activated!
        document.body.style.animation = 'rainbow 2s ease-in-out';
        setTimeout(() => {
            document.body.style.animation = '';
        }, 2000);
    }
});

// Add rainbow animation for easter egg
const style = document.createElement('style');
style.textContent = `
            @keyframes rainbow {
                0% { filter: hue-rotate(0deg); }
                100% { filter: hue-rotate(360deg); }
            }
        `;
document.head.appendChild(style);

// Mobile menu toggle (simplified)
if (window.innerWidth <= 768) {
    const navLinks = document.querySelector('.nav-links');
    navLinks.style.display = 'none';
}

// Parallax effect for floating elements
window.addEventListener('scroll', () => {
    const scrolled = window.pageYOffset;
    const parallax = document.querySelectorAll('.floating-planet');
    const speed = 0.5;

    parallax.forEach(element => {
        const yPos = -(scrolled * speed);
        element.style.transform = `translateY(${yPos}px)`;
    });
});

// Dynamic greeting based on time
const now = new Date();
const hour = now.getHours();
let greeting = '';

if (hour < 12) greeting = 'Good morning, Earthling!';
else if (hour < 18) greeting = 'Greetings, Cosmic Wanderer!';
else greeting = 'Hello, Stargazer!';

// Add greeting to console for developers who inspect
console.log(`🛸 ${greeting} Welcome to Aliens on Earth! 🌌`);
console.log('👽 Looking for easter eggs? Try the Konami code!');
