// Landing Pro - Updated JavaScript with Fixes

document.addEventListener('DOMContentLoaded', function() {
    // ===== INITIALIZE =====
    initNavigation();
    initScrollAnimations();
    initTestimonialSlider();
    initFormValidation();
    initCounterAnimations();
    initTypewriterEffect();
    initParallaxEffect();
    initMobileResizeHandler();
    initPricingCardAnimation();
    initScrollToTop();
    initImageLazyLoading();
    initRippleEffect();
    fixPricingDisplay();
    fixButtonColors();
    fixFooterLogo();
    fixHeroTitle();
    initGraphAnimations();
    
    // ===== FIX PRICING DISPLAY =====
    function fixPricingDisplay() {
        // Fix pricing display - show full amounts
        const prices = document.querySelectorAll('.price-amount');
        prices.forEach(price => {
            const currentText = price.textContent;
            // If price shows $1 or $2, replace with correct amounts
            if (currentText === '$1' || currentText === '1') {
                price.textContent = '$1,299';
            } else if (currentText === '$2' || currentText === '2') {
                price.textContent = '$2,499';
            } else if (currentText === '$599' || currentText === '599') {
                price.textContent = '$599';
            }
        });
    }
    
    // ===== FIX BUTTON COLORS =====
    function fixButtonColors() {
        // Ensure all primary buttons have correct gradient
        const primaryButtons = document.querySelectorAll('.btn-primary');
        primaryButtons.forEach(btn => {
            btn.style.background = 'linear-gradient(90deg, #4361ee, #7209b7)';
            btn.style.color = 'white';
        });
        
        // Fix outline buttons
        const outlineButtons = document.querySelectorAll('.btn-outline');
        outlineButtons.forEach(btn => {
            btn.style.borderColor = '#4361ee';
            btn.style.color = '#4361ee';
        });
    }
    
    // ===== FIX FOOTER LOGO =====
    function fixFooterLogo() {
        const footerLogo = document.querySelector('.footer-logo .logo-text');
        if (footerLogo) {
            footerLogo.style.color = 'white';
        }
        
        // Also fix the regular logo in footer
        const footerLogoText = document.querySelector('.footer .logo-text');
        if (footerLogoText) {
            footerLogoText.style.color = 'white';
        }
    }
    
    // ===== FIX HERO TITLE =====
    function fixHeroTitle() {
        const heroTitle = document.querySelector('.hero h1');
        if (heroTitle) {
            // Reset to original HTML if it was affected
            heroTitle.innerHTML = 'WELCOME TO <span class="gradient-text">LANDING PRO</span>';
        }
    }
    
    // ===== NAVIGATION =====
    function initNavigation() {
        const hamburger = document.getElementById('hamburger');
        const navMenu = document.querySelector('.nav-menu');
        const navLinks = document.querySelectorAll('.nav-link');
        const navbar = document.querySelector('.navbar');
        
        if (!hamburger || !navMenu) return;
        
        // Toggle mobile menu
        hamburger.addEventListener('click', (e) => {
            e.stopPropagation();
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        // Close menu when clicking a link
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') && 
                !navMenu.contains(e.target) && 
                !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Close menu on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
        
        // Enhanced hover effects for navbar links (desktop only)
        if (window.innerWidth > 768) {
            navLinks.forEach(link => {
                link.addEventListener('mouseenter', function() {
                    this.style.color = '#4361ee';
                    this.style.transform = 'translateY(-2px)';
                    this.style.transition = 'all 0.3s ease';
                });
                
                link.addEventListener('mouseleave', function() {
                    this.style.color = '';
                    this.style.transform = '';
                });
            });
        }
        
        // Navbar scroll effect
        let lastScroll = 0;
        const navbarHeight = navbar.offsetHeight;
        
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;
            
            if (currentScroll <= 100) {
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.padding = '1rem 0';
                navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.08)';
            } else if (currentScroll > lastScroll && currentScroll > navbarHeight) {
                // Scrolling down - hide navbar
                navbar.style.transform = 'translateY(-100%)';
            } else {
                // Scrolling up - show navbar
                navbar.style.transform = 'translateY(0)';
                navbar.style.background = 'rgba(255, 255, 255, 0.98)';
                navbar.style.backdropFilter = 'blur(10px)';
                navbar.style.padding = '0.75rem 0';
                navbar.style.boxShadow = '0 5px 20px rgba(0, 0, 0, 0.1)';
            }
            
            lastScroll = currentScroll;
        });
        
        // Smooth scrolling for anchor links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');
                if (targetId === '#' || targetId === '#!') return;
                
                e.preventDefault();
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    // Close mobile menu if open
                    hamburger.classList.remove('active');
                    navMenu.classList.remove('active');
                    document.body.style.overflow = '';
                    
                    const offset = 80;
                    const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset;
                    const offsetPosition = targetPosition - offset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            });
        });
    }
    
    // ===== SCROLL ANIMATIONS =====
    function initScrollAnimations() {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.1
        };
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    
                    // Add specific animations based on element type
                    if (entry.target.classList.contains('feature-card')) {
                        entry.target.style.animationDelay = `${entries.indexOf(entry) * 0.1}s`;
                    }
                    
                    if (entry.target.classList.contains('pricing-card')) {
                        entry.target.classList.add('scale-in', 'visible');
                    }
                    
                    // Stop observing after animation
                    observer.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        // Observe elements for animation
        const animatedElements = document.querySelectorAll(
            '.feature-card, .step, .result-card, .testimonial-card, .pricing-card, .section-header, .stat, .hero-stats .stat'
        );
        
        animatedElements.forEach(el => {
            observer.observe(el);
        });
        
        // Initialize with visible class for elements in viewport
        setTimeout(() => {
            animatedElements.forEach(el => {
                const rect = el.getBoundingClientRect();
                if (rect.top < window.innerHeight - 100) {
                    el.classList.add('visible');
                }
            });
        }, 100);
    }
    
    // ===== TESTIMONIAL SLIDER =====
    function initTestimonialSlider() {
        const testimonialCards = document.querySelectorAll('.testimonial-card');
        if (testimonialCards.length === 0) return;
        
        let currentIndex = 0;
        const autoRotateInterval = 5000; // 5 seconds
        
        function rotateTestimonials() {
            // Remove active class from all cards
            testimonialCards.forEach(card => {
                card.style.transform = 'translateX(20px)';
                card.style.opacity = '0.7';
                card.style.transition = 'transform 0.5s ease, opacity 0.5s ease';
            });
            
            // Add active class to current card
            testimonialCards[currentIndex].style.transform = 'translateX(0)';
            testimonialCards[currentIndex].style.opacity = '1';
            
            // Update index
            currentIndex = (currentIndex + 1) % testimonialCards.length;
        }
        
        // Auto-rotate testimonials on desktop only
        if (window.innerWidth > 768) {
            const sliderInterval = setInterval(rotateTestimonials, autoRotateInterval);
            
            // Pause on hover
            testimonialCards.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    clearInterval(sliderInterval);
                });
                
                card.addEventListener('mouseleave', () => {
                    setInterval(rotateTestimonials, autoRotateInterval);
                });
            });
            
            // Clean up on page hide
            document.addEventListener('visibilitychange', () => {
                if (document.hidden) {
                    clearInterval(sliderInterval);
                }
            });
        }
        
        // Initial state
        rotateTestimonials();
    }
    
    // ===== FORM VALIDATION =====
    function initFormValidation() {
        const contactForm = document.getElementById('contactForm');
        
        if (!contactForm) return;
        
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form values
            const name = this.querySelector('input[type="text"]').value.trim();
            const email = this.querySelector('input[type="email"]').value.trim();
            const company = this.querySelector('input[placeholder="Company Name"]')?.value.trim() || '';
            const goal = this.querySelector('select').value;
            
            // Validation
            if (!name || !email || !goal) {
                showNotification('Please fill in all required fields.', 'error');
                return;
            }
            
            if (!isValidEmail(email)) {
                showNotification('Please enter a valid email address.', 'error');
                return;
            }
            
            // Simulate form submission
            const submitBtn = this.querySelector('button[type="submit"]');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Sending...';
            submitBtn.disabled = true;
            
            // Simulate API call with timeout
            setTimeout(() => {
                showNotification('Thank you! Your request has been submitted. We\'ll contact you within 24 hours.', 'success');
                contactForm.reset();
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                
                // Track conversion
                trackConversion('form_submission');
            }, 1500);
        });
        
        // Email validation helper
        function isValidEmail(email) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            return emailRegex.test(email);
        }
        
        // Notification system
        function showNotification(message, type) {
            // Remove existing notifications
            document.querySelectorAll('.notification').forEach(n => n.remove());
            
            // Create notification element
            const notification = document.createElement('div');
            notification.className = `notification notification-${type}`;
            
            // Icons based on type
            const icon = type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle';
            
            notification.innerHTML = `
                <i class="fas ${icon}"></i>
                <span>${message}</span>
                <button class="notification-close">&times;</button>
            `;
            
            // Add styles
            notification.style.cssText = `
                position: fixed;
                top: 20px;
                right: 20px;
                background: ${type === 'success' ? '#4caf50' : '#f44336'};
                color: white;
                padding: 15px 20px;
                border-radius: 8px;
                display: flex;
                align-items: center;
                gap: 10px;
                box-shadow: 0 5px 15px rgba(0,0,0,0.2);
                z-index: 10000;
                animation: slideInRight 0.3s ease;
                max-width: 90%;
                width: 350px;
                box-sizing: border-box;
            `;
            
            // Add close button functionality
            const closeBtn = notification.querySelector('.notification-close');
            closeBtn.style.cssText = `
                background: none;
                border: none;
                color: white;
                font-size: 20px;
                cursor: pointer;
                margin-left: auto;
                padding: 0 0 0 10px;
            `;
            
            closeBtn.addEventListener('click', () => {
                notification.style.animation = 'slideOutRight 0.3s ease';
                setTimeout(() => notification.remove(), 300);
            });
            
            // Auto-remove after 5 seconds
            const autoRemove = setTimeout(() => {
                if (notification.parentNode) {
                    notification.style.animation = 'slideOutRight 0.3s ease';
                    setTimeout(() => notification.remove(), 300);
                }
            }, 5000);
            
            // Pause auto-remove on hover
            notification.addEventListener('mouseenter', () => clearTimeout(autoRemove));
            notification.addEventListener('mouseleave', () => {
                setTimeout(() => {
                    if (notification.parentNode) {
                        notification.style.animation = 'slideOutRight 0.3s ease';
                        setTimeout(() => notification.remove(), 300);
                    }
                }, 5000);
            });
            
            document.body.appendChild(notification);
            
            // Add CSS animations if not already present
            if (!document.querySelector('#notification-styles')) {
                const style = document.createElement('style');
                style.id = 'notification-styles';
                style.textContent = `
                    @keyframes slideInRight {
                        from { transform: translateX(100%); opacity: 0; }
                        to { transform: translateX(0); opacity: 1; }
                    }
                    @keyframes slideOutRight {
                        from { transform: translateX(0); opacity: 1; }
                        to { transform: translateX(100%); opacity: 0; }
                }
                `;
                document.head.appendChild(style);
            }
        }
    }
    
    // ===== COUNTER ANIMATIONS =====
    function initCounterAnimations() {
        const counters = document.querySelectorAll('.stat-number, .stat-value, .price-amount');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const element = entry.target;
                    const text = element.textContent;
                    
                    // Extract numbers from text
                    const numbers = text.replace(/[^0-9]/g, '');
                    if (!numbers) return;
                    
                    let target = parseInt(numbers);
                    
                    // Handle pricing amounts
                    if (element.classList.contains('price-amount')) {
                        if (element.closest('.pricing-card')?.querySelector('h3')?.textContent.includes('Professional')) {
                            target = 1299;
                        } else if (element.closest('.pricing-card')?.querySelector('h3')?.textContent.includes('Enterprise')) {
                            target = 2499;
                        } else if (element.closest('.pricing-card')?.querySelector('h3')?.textContent.includes('Essential')) {
                            target = 599;
                        }
                    }
                    
                    const isPercentage = text.includes('%');
                    const hasPlus = text.includes('+');
                    const hasMinus = text.includes('-');
                    
                    if (!isNaN(target)) {
                        animateCounter(element, target, isPercentage, hasPlus, hasMinus);
                        observer.unobserve(element);
                    }
                }
            });
        }, { threshold: 0.5 });
        
        counters.forEach(counter => observer.observe(counter));
        
        function animateCounter(element, target, isPercentage = false, hasPlus = false, hasMinus = false) {
            let current = 0;
            const duration = 2000;
            const increment = target / (duration / 16);
            
            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    current = target;
                    clearInterval(timer);
                }
                
                // Format the display value
                let displayValue;
                if (isPercentage) {
                    const value = Math.round(current);
                    displayValue = `${hasPlus ? '+' : ''}${hasMinus ? '-' : ''}${value}%`;
                } else if (element.classList.contains('price-amount')) {
                    displayValue = `$${Math.round(current).toLocaleString()}`;
                } else {
                    displayValue = Math.round(current);
                }
                
                element.textContent = displayValue;
            }, 16);
        }
    }
    
    // ===== TYPEWRITER EFFECT =====
    function initTypewriterEffect() {
        const heroTitle = document.querySelector('.hero h1');
        if (!heroTitle) return;
        
        const observer = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting) {
                const originalText = heroTitle.innerHTML;
                
                // Backup the gradient span
                const gradientSpan = heroTitle.querySelector('.gradient-text');
                const gradientText = gradientSpan ? gradientSpan.outerHTML : '';
                
                // Create plain text for typing
                const plainText = 'WELCOME TO LANDING PRO';
                
                heroTitle.innerHTML = '';
                let i = 0;
                
                function typeWriter() {
                    if (i < plainText.length) {
                        // Check for "LANDING PRO" to add gradient
                        if (plainText.substring(i, i + 12) === 'LANDING PRO') {
                            heroTitle.innerHTML = 'WELCOME TO ' + gradientText;
                            i = plainText.length; // Skip to end
                        } else {
                            heroTitle.innerHTML += plainText.charAt(i);
                            i++;
                        }
                        setTimeout(typeWriter, 50);
                    }
                }
                
                typeWriter();
                observer.unobserve(heroTitle);
            }
        }, { threshold: 0.5 });
        
        observer.observe(heroTitle);
    }
    
    // ===== PARALLAX EFFECT =====
    function initParallaxEffect() {
        if (window.innerWidth < 768) return;
        
        const shapes = document.querySelectorAll('.shape');
        if (shapes.length === 0) return;
        
        let ticking = false;
        
        window.addEventListener('scroll', () => {
            if (!ticking) {
                window.requestAnimationFrame(() => {
                    const scrolled = window.pageYOffset;
                    
                    shapes.forEach((shape, index) => {
                        const speed = 0.1 + (index * 0.05);
                        const yPos = -(scrolled * speed);
                        shape.style.transform = `translateY(${yPos}px)`;
                    });
                    
                    ticking = false;
                });
                
                ticking = true;
            }
        });
    }
    
    // ===== MOBILE RESIZE HANDLER =====
    function initMobileResizeHandler() {
        let resizeTimeout;
        
        window.addEventListener('resize', () => {
            clearTimeout(resizeTimeout);
            resizeTimeout = setTimeout(() => {
                // Re-initialize components that need to respond to resize
                if (window.innerWidth >= 768) {
                    // Close mobile menu on desktop
                    const hamburger = document.getElementById('hamburger');
                    const navMenu = document.querySelector('.nav-menu');
                    if (hamburger && navMenu) {
                        hamburger.classList.remove('active');
                        navMenu.classList.remove('active');
                        document.body.style.overflow = '';
                    }
                }
                
                // Re-initialize testimonial slider
                initTestimonialSlider();
            }, 250);
        });
    }
    
    // ===== PRICING CARD ANIMATION =====
    function initPricingCardAnimation() {
        const pricingCards = document.querySelectorAll('.pricing-card');
        
        pricingCards.forEach(card => {
            card.addEventListener('mouseenter', () => {
                if (window.innerWidth > 768) {
                    card.style.transform = 'translateY(-15px) scale(1.02)';
                    card.style.boxShadow = '0 30px 60px rgba(0, 0, 0, 0.15)';
                }
            });
            
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
                card.style.boxShadow = '';
            });
        });
    }
    
    // ===== SCROLL TO TOP =====
    function initScrollToTop() {
        const scrollToTopBtn = document.createElement('button');
        scrollToTopBtn.id = 'scrollToTop';
        scrollToTopBtn.innerHTML = '<i class="fas fa-chevron-up"></i>';
        scrollToTopBtn.setAttribute('aria-label', 'Scroll to top');
        
        // Style the button
        scrollToTopBtn.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            width: 50px;
            height: 50px;
            background: linear-gradient(90deg, #4361ee, #7209b7);
            color: white;
            border: none;
            border-radius: 50%;
            cursor: pointer;
            display: none;
            align-items: center;
            justify-content: center;
            font-size: 1.2rem;
            box-shadow: 0 5px 15px rgba(67, 97, 238, 0.3);
            z-index: 999;
            transition: all 0.3s ease;
            opacity: 0;
            transform: translateY(20px);
        `;
        
        document.body.appendChild(scrollToTopBtn);
        
        // Show/hide button on scroll
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.style.display = 'flex';
                setTimeout(() => {
                    scrollToTopBtn.style.opacity = '1';
                    scrollToTopBtn.style.transform = 'translateY(0)';
                }, 10);
            } else {
                scrollToTopBtn.style.opacity = '0';
                scrollToTopBtn.style.transform = 'translateY(20px)';
                setTimeout(() => {
                    if (window.pageYOffset <= 300) {
                        scrollToTopBtn.style.display = 'none';
                    }
                }, 300);
            }
        });
        
        // Scroll to top on click
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
        
        // Add hover effect
        scrollToTopBtn.addEventListener('mouseenter', () => {
            scrollToTopBtn.style.transform = 'translateY(-5px)';
            scrollToTopBtn.style.boxShadow = '0 8px 25px rgba(67, 97, 238, 0.4)';
        });
        
        scrollToTopBtn.addEventListener('mouseleave', () => {
            scrollToTopBtn.style.transform = 'translateY(0)';
            scrollToTopBtn.style.boxShadow = '0 5px 15px rgba(67, 97, 238, 0.3)';
        });
    }
    
    // ===== IMAGE LAZY LOADING =====
    function initImageLazyLoading() {
        if ('loading' in HTMLImageElement.prototype) {
            const images = document.querySelectorAll('img[loading="lazy"]');
            images.forEach(img => {
                img.src = img.dataset.src;
            });
        } else {
            const lazyImages = document.querySelectorAll('img[data-src]');
            
            if ('IntersectionObserver' in window) {
                const imageObserver = new IntersectionObserver((entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            const img = entry.target;
                            img.src = img.dataset.src;
                            img.classList.add('loaded');
                            imageObserver.unobserve(img);
                        }
                    });
                });
                
                lazyImages.forEach(img => imageObserver.observe(img));
            } else {
                lazyImages.forEach(img => {
                    img.src = img.dataset.src;
                });
            }
        }
    }
    
    // ===== RIPPLE EFFECT FOR BUTTONS =====
    function initRippleEffect() {
        document.querySelectorAll('.btn').forEach(button => {
            button.addEventListener('click', function(e) {
                // Remove existing ripples
                this.querySelectorAll('.ripple').forEach(r => r.remove());
                
                const ripple = document.createElement('span');
                const rect = this.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.className = 'ripple';
                ripple.style.cssText = `
                    position: absolute;
                    border-radius: 50%;
                    background: rgba(255, 255, 255, 0.7);
                    transform: scale(0);
                    animation: ripple 0.6s linear;
                    width: ${size}px;
                    height: ${size}px;
                    left: ${x}px;
                    top: ${y}px;
                    pointer-events: none;
                `;
                
                this.appendChild(ripple);
                
                // Remove ripple after animation
                setTimeout(() => {
                    if (ripple.parentNode === this) {
                        this.removeChild(ripple);
                    }
                }, 600);
            });
        });
        
        // Add ripple animation CSS
        if (!document.querySelector('#ripple-styles')) {
            const style = document.createElement('style');
            style.id = 'ripple-styles';
            style.textContent = `
                @keyframes ripple {
                    to {
                        transform: scale(4);
                        opacity: 0;
                    }
                }
                .btn {
                    position: relative;
                    overflow: hidden;
                }
            `;
            document.head.appendChild(style);
        }
    }
    
    // ===== ANALYTICS & CONVERSION TRACKING =====
    function trackConversion(eventName, data = {}) {
        const conversions = JSON.parse(localStorage.getItem('landing_pro_conversions') || '[]');
        conversions.push({
            event: eventName,
            timestamp: new Date().toISOString(),
            ...data
        });
        localStorage.setItem('landing_pro_conversions', JSON.stringify(conversions));
        
        console.log(`Conversion tracked: ${eventName}`, data);
    }
    
    // Track page view
    trackConversion('page_view', {
        page: window.location.pathname,
        referrer: document.referrer
    });
});

// ===== WINDOW LOAD ANIMATIONS =====
window.addEventListener('load', () => {
    // Add loaded class to body
    document.body.classList.add('loaded');
    
    // Remove preloader if exists
    const preloader = document.getElementById('preloader');
    if (preloader) {
        preloader.style.opacity = '0';
        setTimeout(() => {
            preloader.style.display = 'none';
        }, 500);
    }
    
    // Initialize any elements that depend on fully loaded page
    setTimeout(() => {
        // Add loaded class to images
        document.querySelectorAll('img').forEach(img => {
            if (img.complete) {
                img.classList.add('loaded');
            }
        });
        
        // Trigger initial scroll animations
        window.dispatchEvent(new Event('scroll'));
    }, 100);
});

// ===== PERFORMANCE OPTIMIZATIONS =====
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function throttle(func, limit) {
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

// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('JavaScript Error:', e.error);
});

// ===== PWA SUPPORT (OPTIONAL) =====
if ('serviceWorker' in navigator && window.location.protocol === 'https:') {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').catch(error => {
            console.log('ServiceWorker registration failed:', error);
        });
    });
}

// ===== GRAPH ANIMATIONS - FIXED VERSION =====
function initGraphAnimations() {
    const graphBars = document.querySelectorAll('.graph-bar');
    const graphContainer = document.querySelector('.conversion-graph');
    
    if (!graphBars.length || !graphContainer) return;
    
    let hasAnimated = false; // Flag to prevent re-animation
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasAnimated) {
                hasAnimated = true;
                
                // Add animation class instead of manipulating style
                graphBars.forEach((bar, index) => {
                    bar.style.animationDelay = `${index * 0.1}s`;
                    bar.classList.add('animated');
                });
                
                // Unobserve after animation
                observer.unobserve(graphContainer);
            }
        });
    }, { 
        threshold: 0.3,
        rootMargin: '50px' // Triggers animation 50px before entering viewport
    });
    
    observer.observe(graphContainer);
    
    // Check if graph is already in view on load
    const rect = graphContainer.getBoundingClientRect();
    if (rect.top < window.innerHeight && rect.bottom > 0 && !hasAnimated) {
        graphBars.forEach((bar, index) => {
            bar.style.animationDelay = `${index * 0.1}s`;
            bar.classList.add('animated');
        });
        hasAnimated = true;
    }
    
    // Simple hover tooltip without interfering with animations
    graphBars.forEach(bar => {
        let hoverTimeout;
        
        bar.addEventListener('mouseenter', function() {
            clearTimeout(hoverTimeout);
            const value = this.getAttribute('data-value');
            const index = Array.from(graphBars).indexOf(this);
            const labels = ['Conversion Rate', 'Bounce Rate', 'Revenue Growth', 'Lead Increase', 'Overall Growth'];
            
            // Remove any existing tooltip
            document.querySelectorAll('.graph-tooltip').forEach(t => t.remove());
            
            // Create new tooltip
            const tooltip = document.createElement('div');
            tooltip.className = 'graph-tooltip';
            tooltip.innerHTML = `<strong>${labels[index]}</strong><br>${value} improvement`;
            
            // Position tooltip
            const rect = this.getBoundingClientRect();
            tooltip.style.left = `${rect.left + rect.width / 2}px`;
            tooltip.style.top = `${rect.top - 70}px`;
            
            document.body.appendChild(tooltip);
        });
        
        bar.addEventListener('mouseleave', function() {
            hoverTimeout = setTimeout(() => {
                document.querySelectorAll('.graph-tooltip').forEach(t => t.remove());
            }, 100);
        });
    });
    
    // Handle window resize to reposition tooltips
    window.addEventListener('resize', () => {
        document.querySelectorAll('.graph-tooltip').forEach(t => t.remove());
    });
}
