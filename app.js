// Portfolio JavaScript for Mohammed Mehraj Ahmed
class Portfolio {
    constructor() {
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.initCustomCursor();
        this.initParticleBackground();
        this.initTypewriter();
        this.initRotatingText();
        this.initScrollAnimations();
        this.initNavigation();
        this.initContactForm();
        this.animateSkillBars();
        this.initCertificationsCarousel();
    }

    setupEventListeners() {
        window.addEventListener('load', () => {
            this.animateSkillBars();
        });
        
        window.addEventListener('scroll', () => {
            this.handleNavbarScroll();
            this.handleScrollAnimations();
        });

        window.addEventListener('resize', () => {
            this.handleResize();
        });
    }

    // Custom Cursor
    initCustomCursor() {
        const cursor = document.createElement('div');
        cursor.className = 'cursor';
        document.body.appendChild(cursor);

        let mouseX = 0;
        let mouseY = 0;
        let cursorX = 0;
        let cursorY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        });

        const animateCursor = () => {
            const speed = 0.1;
            cursorX += (mouseX - cursorX) * speed;
            cursorY += (mouseY - cursorY) * speed;
            
            cursor.style.left = `${cursorX - 10}px`;
            cursor.style.top = `${cursorY - 10}px`;
            
            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        // Hover effects
        const hoverElements = document.querySelectorAll('a, button, .btn, .project-card, .certification-item');
        hoverElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
        });
    }

    // Particle Background
    initParticleBackground() {
        const particlesContainer = document.getElementById('particles-bg');
        const particleCount = 50;

        for (let i = 0; i < particleCount; i++) {
            this.createParticle(particlesContainer);
        }
    }

    createParticle(container) {
        const particle = document.createElement('div');
        particle.style.position = 'absolute';
        particle.style.width = Math.random() * 4 + 1 + 'px';
        particle.style.height = particle.style.width;
        particle.style.background = Math.random() > 0.5 ? '#00d4ff' : '#6366f1';
        particle.style.borderRadius = '50%';
        particle.style.opacity = Math.random() * 0.5 + 0.2;
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.pointerEvents = 'none';
        particle.style.boxShadow = `0 0 10px ${particle.style.background}`;

        const duration = Math.random() * 20 + 10;
        const delay = Math.random() * 5;

        particle.style.animation = `float ${duration}s ${delay}s infinite ease-in-out`;

        container.appendChild(particle);

        // Add float animation keyframes if not exists
        if (!document.getElementById('float-animation')) {
            const style = document.createElement('style');
            style.id = 'float-animation';
            style.textContent = `
                @keyframes float {
                    0%, 100% { 
                        transform: translateY(0px) translateX(0px) rotate(0deg);
                        opacity: 0.2;
                    }
                    25% {
                        transform: translateY(-20px) translateX(10px) rotate(90deg);
                        opacity: 0.8;
                    }
                    50% { 
                        transform: translateY(-10px) translateX(-10px) rotate(180deg);
                        opacity: 0.5;
                    }
                    75% {
                        transform: translateY(-30px) translateX(5px) rotate(270deg);
                        opacity: 0.9;
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Typewriter Effect
    initTypewriter() {
        const typewriterElement = document.getElementById('typewriter');
        if (!typewriterElement) return;

        const text = "Hello! I'm Mohammed Mehraj Ahmed";
        let index = 0;

        const typeWriter = () => {
            if (index < text.length) {
                typewriterElement.textContent = text.slice(0, index + 1);
                index++;
                setTimeout(typeWriter, 100);
            }
        };

        // Start typewriter after a small delay
        setTimeout(typeWriter, 500);
    }

    // Rotating Text
    initRotatingText() {
        const rotatingTextElement = document.getElementById('rotating-text');
        if (!rotatingTextElement) return;

        const texts = [
            'Cybersecurity Enthusiast',
            'Penetration Tester',
            'ADAS Developer',
            'Bug Bounty Hunter',
            'Ethical Hacker',
            'Security Analyst'
        ];

        let currentIndex = 0;

        const rotateText = () => {
            rotatingTextElement.style.opacity = '0';
            rotatingTextElement.style.transform = 'translateY(20px)';

            setTimeout(() => {
                currentIndex = (currentIndex + 1) % texts.length;
                rotatingTextElement.textContent = texts[currentIndex];
                rotatingTextElement.style.opacity = '1';
                rotatingTextElement.style.transform = 'translateY(0)';
            }, 300);
        };

        // Start rotation
        setInterval(rotateText, 3000);
    }

    // Scroll Animations (AOS-like functionality)
    initScrollAnimations() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('aos-animate');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        const animatedElements = document.querySelectorAll('[data-aos]');
        animatedElements.forEach(el => {
            this.observer.observe(el);
        });
    }

    handleScrollAnimations() {
        // Additional scroll-based animations can be added here
        this.animateSkillBarsOnScroll();
    }

    // Navigation - Fixed to properly handle navigation
    initNavigation() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.getElementById('nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');

        // Mobile hamburger menu
        hamburger?.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu?.classList.toggle('active');
        });

        // Navigation link handlers
        navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                
                // Close mobile menu
                hamburger?.classList.remove('active');
                navMenu?.classList.remove('active');
                
                // Get target section
                const targetId = link.getAttribute('href');
                if (targetId && targetId.startsWith('#')) {
                    this.scrollToSection(targetId);
                }
            });
        });

        // Hero button handlers
        const viewProjectsBtn = document.querySelector('a[href="#projects"]');
        const contactMeBtn = document.querySelector('a[href="#contact"]');
        
        if (viewProjectsBtn) {
            viewProjectsBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.scrollToSection('#projects');
            });
        }
        
        if (contactMeBtn) {
            contactMeBtn.addEventListener('click', (e) => {
                e.preventDefault();
                this.scrollToSection('#contact');
            });
        }

        // Social media links - fix to work properly
        const socialLinks = document.querySelectorAll('.social-links a, .footer-social a');
        socialLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const href = link.getAttribute('href');
                if (href && href.startsWith('http')) {
                    // External link - let it work normally
                    return true;
                } else if (href && href.startsWith('mailto:')) {
                    // Email link - let it work normally
                    return true;
                } else {
                    // Prevent default behavior for any other links
                    e.preventDefault();
                }
            });
        });

        // Update active navigation link based on scroll position
        this.updateActiveNavLink();
    }

    scrollToSection(targetId) {
        const targetSection = document.querySelector(targetId);
        if (targetSection) {
            const offsetTop = targetSection.offsetTop - 70; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    }

    updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');

        const updateActiveLink = () => {
            const scrollPosition = window.scrollY + 100;

            sections.forEach(section => {
                const sectionTop = section.offsetTop;
                const sectionHeight = section.offsetHeight;
                const sectionId = section.getAttribute('id');

                if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                    navLinks.forEach(link => {
                        link.classList.remove('active');
                        if (link.getAttribute('href') === `#${sectionId}`) {
                            link.classList.add('active');
                        }
                    });
                }
            });
        };

        window.addEventListener('scroll', this.throttle(updateActiveLink, 100));
    }

    handleNavbarScroll() {
        const navbar = document.getElementById('navbar');
        if (window.scrollY > 100) {
            navbar?.classList.add('scrolled');
        } else {
            navbar?.classList.remove('scrolled');
        }
    }

    // Skill Bars Animation
    animateSkillBars() {
        const skillBars = document.querySelectorAll('.skill-progress');
        
        skillBars.forEach(bar => {
            const width = bar.getAttribute('data-width');
            if (width) {
                // Delay the animation slightly for better effect
                setTimeout(() => {
                    bar.style.width = width;
                }, 200);
            }
        });
    }

    animateSkillBarsOnScroll() {
        const skillsSection = document.getElementById('skills');
        if (!skillsSection) return;

        const skillsSectionTop = skillsSection.offsetTop;
        const skillsSectionHeight = skillsSection.offsetHeight;
        const scrollPosition = window.scrollY + window.innerHeight;

        if (scrollPosition > skillsSectionTop && scrollPosition < skillsSectionTop + skillsSectionHeight + 200) {
            const skillBars = document.querySelectorAll('.skill-progress');
            skillBars.forEach(bar => {
                const width = bar.getAttribute('data-width');
                if (width && bar.style.width !== width) {
                    bar.style.width = width;
                }
            });
        }
    }

    // Contact Form - Fixed implementation
    initContactForm() {
        const contactForm = document.getElementById('contact-form');
        
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => {
                e.preventDefault();
                this.handleContactSubmit(e);
            });

            // Add floating labels effect
            const formInputs = contactForm.querySelectorAll('input, textarea');
            formInputs.forEach(input => {
                input.addEventListener('focus', () => {
                    input.parentElement?.classList.add('focused');
                });

                input.addEventListener('blur', () => {
                    if (input.value === '') {
                        input.parentElement?.classList.remove('focused');
                    }
                });

                // Check if input has value on load
                if (input.value !== '') {
                    input.parentElement?.classList.add('focused');
                }
            });
        }
    }

    handleContactSubmit(e) {
        const formData = new FormData(e.target);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');

        // Basic validation
        if (!name || !email || !subject || !message) {
            this.showMessage('Please fill in all fields.', 'error');
            return;
        }

        if (!this.isValidEmail(email)) {
            this.showMessage('Please enter a valid email address.', 'error');
            return;
        }

        // Simulate form submission
        const submitButton = e.target.querySelector('button[type="submit"]');
        const originalText = submitButton.textContent;
        
        submitButton.textContent = 'Sending...';
        submitButton.disabled = true;

        // Simulate API call delay
        setTimeout(() => {
            this.showMessage('Thank you for your message! I\'ll get back to you soon.', 'success');
            e.target.reset();
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 2000);
    }

    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    showMessage(message, type) {
        // Remove existing message
        const existingMessage = document.querySelector('.form-message');
        if (existingMessage) {
            existingMessage.remove();
        }

        // Create new message
        const messageDiv = document.createElement('div');
        messageDiv.className = `form-message ${type}`;
        messageDiv.textContent = message;
        
        // Add styles
        messageDiv.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background: ${type === 'success' ? 'var(--cyber-primary)' : '#ff4444'};
            color: white;
            padding: 1rem 2rem;
            border-radius: 8px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            z-index: 10000;
            animation: messageSlideIn 0.3s ease;
            max-width: 90vw;
            text-align: center;
            font-weight: 500;
        `;

        document.body.appendChild(messageDiv);

        // Remove message after 5 seconds
        setTimeout(() => {
            if (messageDiv.parentNode) {
                messageDiv.style.animation = 'messageSlideOut 0.3s ease';
                setTimeout(() => messageDiv.remove(), 300);
            }
        }, 5000);

        // Add keyframes if not exists
        if (!document.getElementById('message-animations')) {
            const style = document.createElement('style');
            style.id = 'message-animations';
            style.textContent = `
                @keyframes messageSlideIn {
                    from { 
                        opacity: 0; 
                        transform: translate(-50%, -60%) scale(0.8); 
                    }
                    to { 
                        opacity: 1; 
                        transform: translate(-50%, -50%) scale(1); 
                    }
                }
                @keyframes messageSlideOut {
                    from { 
                        opacity: 1; 
                        transform: translate(-50%, -50%) scale(1); 
                    }
                    to { 
                        opacity: 0; 
                        transform: translate(-50%, -40%) scale(0.8); 
                    }
                }
            `;
            document.head.appendChild(style);
        }
    }

    // Certifications Carousel
    initCertificationsCarousel() {
        const carousel = document.querySelector('.certifications-carousel');
        if (!carousel) return;

        let isScrolling = false;
        let scrollSpeed = 1;
        let scrollDirection = 1;

        const autoScroll = () => {
            if (!isScrolling) {
                carousel.scrollLeft += scrollSpeed * scrollDirection;

                // Change direction when reaching the end
                if (carousel.scrollLeft >= carousel.scrollWidth - carousel.clientWidth - 10) {
                    scrollDirection = -1;
                } else if (carousel.scrollLeft <= 10) {
                    scrollDirection = 1;
                }
            }

            requestAnimationFrame(autoScroll);
        };

        // Start auto scroll after page load
        setTimeout(() => autoScroll(), 3000);

        // Pause auto scroll on hover
        carousel.addEventListener('mouseenter', () => {
            isScrolling = true;
        });

        carousel.addEventListener('mouseleave', () => {
            isScrolling = false;
        });

        // Enable mouse wheel scrolling
        carousel.addEventListener('wheel', (e) => {
            e.preventDefault();
            carousel.scrollLeft += e.deltaY;
        });
    }

    // Handle window resize
    handleResize() {
        // Recalculate positions or reinitialize components if needed
        if (window.innerWidth <= 768) {
            this.initMobileOptimizations();
        }
    }

    initMobileOptimizations() {
        // Add any mobile-specific optimizations
        const particleCount = document.querySelectorAll('#particles-bg > div').length;
        if (particleCount > 20) {
            // Reduce particles on mobile for better performance
            const particles = document.querySelectorAll('#particles-bg > div');
            for (let i = 20; i < particles.length; i++) {
                particles[i].remove();
            }
        }
    }

    // Utility methods
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }

    debounce(func, wait, immediate) {
        let timeout;
        return function() {
            const context = this;
            const args = arguments;
            const later = function() {
                timeout = null;
                if (!immediate) func.apply(context, args);
            };
            const callNow = immediate && !timeout;
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
            if (callNow) func.apply(context, args);
        };
    }
}

// Additional Interactive Effects
class InteractiveEffects {
    constructor() {
        this.initProjectCardEffects();
        this.initParallaxEffects();
        this.initGlowEffects();
    }

    initProjectCardEffects() {
        const projectCards = document.querySelectorAll('.project-card');
        
        projectCards.forEach(card => {
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = e.clientX - rect.left;
                const y = e.clientY - rect.top;
                
                const centerX = rect.width / 2;
                const centerY = rect.height / 2;
                
                const rotateX = (y - centerY) / 20;
                const rotateY = (centerX - x) / 20;
                
                card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)';
            });
        });
    }

    initParallaxEffects() {
        const parallaxElements = document.querySelectorAll('.hero-image, .profile-container');
        
        const handleParallax = this.throttle(() => {
            const scrolled = window.pageYOffset;
            const parallax = scrolled * 0.3;
            
            parallaxElements.forEach(element => {
                element.style.transform = `translate3d(0, ${parallax}px, 0)`;
            });
        }, 16);

        window.addEventListener('scroll', handleParallax);
    }

    initGlowEffects() {
        // Add dynamic glow effects to various elements
        const glowElements = document.querySelectorAll('.btn--primary, .social-links a, .profile-glow');
        
        glowElements.forEach(element => {
            element.addEventListener('mouseenter', () => {
                element.style.filter = 'brightness(1.2) contrast(1.1)';
            });
            
            element.addEventListener('mouseleave', () => {
                element.style.filter = 'brightness(1) contrast(1)';
            });
        });
    }

    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    }
}

// Performance Optimization
class PerformanceOptimizer {
    constructor() {
        this.initLazyLoading();
        this.initPerformanceMonitoring();
    }

    initLazyLoading() {
        // Lazy load images and heavy content
        const lazyElements = document.querySelectorAll('[data-lazy]');
        
        if ('IntersectionObserver' in window) {
            const lazyImageObserver = new IntersectionObserver((entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const lazyElement = entry.target;
                        if (lazyElement.dataset.lazy) {
                            lazyElement.src = lazyElement.dataset.lazy;
                            lazyElement.classList.remove('lazy');
                            lazyImageObserver.unobserve(lazyElement);
                        }
                    }
                });
            });

            lazyElements.forEach(lazyElement => {
                lazyImageObserver.observe(lazyElement);
            });
        }
    }

    initPerformanceMonitoring() {
        // Basic performance monitoring
        window.addEventListener('load', () => {
            if ('performance' in window) {
                const perfData = performance.getEntriesByType('navigation')[0];
                if (perfData) {
                    const loadTime = perfData.loadEventEnd - perfData.loadEventStart;
                    
                    if (loadTime > 3000) {
                        console.warn('Page load time is slower than expected:', loadTime + 'ms');
                    }
                }
            }
        });
    }
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize main portfolio functionality
    new Portfolio();
    new InteractiveEffects();
    new PerformanceOptimizer();
    
    // Add loading screen
    const loadingScreen = document.createElement('div');
    loadingScreen.className = 'loading-screen';
    loadingScreen.innerHTML = `
        <div class="loading-content">
            <div class="loading-logo">
                <div class="loading-spinner"></div>
                <h2>Mohammed Mehraj Ahmed</h2>
                <p>Loading Portfolio...</p>
            </div>
        </div>
    `;
    
    loadingScreen.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: linear-gradient(135deg, #050814 0%, #0a0e27 100%);
        z-index: 10001;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        transition: opacity 0.5s ease;
    `;
    
    document.body.appendChild(loadingScreen);
    
    // Add loading styles
    if (!document.getElementById('loading-styles')) {
        const style = document.createElement('style');
        style.id = 'loading-styles';
        style.textContent = `
            .loading-content {
                text-align: center;
                animation: fadeInUp 1s ease;
            }
            
            .loading-spinner {
                width: 50px;
                height: 50px;
                border: 3px solid rgba(0, 212, 255, 0.3);
                border-top: 3px solid #00d4ff;
                border-radius: 50%;
                margin: 0 auto 20px;
                animation: spin 1s linear infinite;
            }
            
            @keyframes spin {
                0% { transform: rotate(0deg); }
                100% { transform: rotate(360deg); }
            }
            
            .loading-content h2 {
                color: #00d4ff;
                margin-bottom: 10px;
                font-size: 1.5rem;
            }
            
            .loading-content p {
                color: #22d3ee;
                opacity: 0.8;
            }
        `;
        document.head.appendChild(style);
    }
    
    // Remove loading screen after content is loaded
    window.addEventListener('load', () => {
        setTimeout(() => {
            loadingScreen.style.opacity = '0';
            setTimeout(() => {
                if (loadingScreen.parentNode) {
                    loadingScreen.remove();
                }
            }, 500);
        }, 1500);
    });
});

// Export for potential external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { Portfolio, InteractiveEffects, PerformanceOptimizer };
}