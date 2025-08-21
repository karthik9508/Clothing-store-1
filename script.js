// WhatsApp Configuration
const WHATSAPP_NUMBER = '+15551234567'; // Replace with actual WhatsApp business number
const BUSINESS_NAME = 'StyleHub';

// Smooth scrolling for navigation links
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        const headerHeight = document.querySelector('.header').offsetHeight;
        const elementPosition = element.offsetTop - headerHeight;
        
        window.scrollTo({
            top: elementPosition,
            behavior: 'smooth'
        });
    }
}

// WhatsApp Integration Functions
// WhatsApp functionality now handled directly by anchor tag in HTML

// Quick order function for products
function quickOrder(productName) {
    const message = `Hi ${BUSINESS_NAME}! I'm interested in ordering the "${productName}". Can you provide more details about pricing, sizes, and availability?`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
    trackWhatsAppClick('product_order', productName);
}

// Contact form submission via WhatsApp
function handleContactForm(event) {
    event.preventDefault();
    
    const form = event.target;
    const formData = new FormData(form);
    const name = formData.get('name') || form.querySelector('input[type="text"]').value;
    const email = formData.get('email') || form.querySelector('input[type="email"]').value;
    const messageText = formData.get('message') || form.querySelector('textarea').value;
    
    if (!name || !email || !messageText) {
        alert('Please fill in all fields before sending.');
        return;
    }
    
    const whatsappMessage = `Hi ${BUSINESS_NAME}!\n\nName: ${name}\nEmail: ${email}\n\nMessage: ${messageText}\n\nPlease get back to me. Thank you!`;
    
    const encodedMessage = encodeURIComponent(whatsappMessage);
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER.replace(/[^0-9]/g, '')}?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
    
    // Reset form
    form.reset();
    
    // Show success message
    showNotification('Message sent via WhatsApp! We\'ll get back to you soon.', 'success');
    
    trackWhatsAppClick('contact_form');
}

// Mobile navigation toggle
function toggleMobileNav() {
    const mobileMenu = document.getElementById('mobile-menu');
    const hamburger = document.getElementById('mobile-menu-btn');
    
    mobileMenu.classList.toggle('hidden');
    
    // Toggle hamburger icon
    const icon = hamburger.querySelector('i');
    if (mobileMenu.classList.contains('hidden')) {
        icon.className = 'fas fa-bars text-xl';
    } else {
        icon.className = 'fas fa-times text-xl';
    }
}

// Notification system
function showNotification(message, type = 'info') {
    // Remove existing notifications
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">&times;</button>
        </div>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 100px;
        right: 20px;
        background: ${type === 'success' ? '#25d366' : type === 'error' ? '#e74c3c' : '#3498db'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 4px 20px rgba(0,0,0,0.2);
        z-index: 10000;
        animation: slideInRight 0.3s ease;
        max-width: 300px;
        font-family: 'Poppins', sans-serif;
    `;
    
    notification.querySelector('.notification-content').style.cssText = `
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1rem;
    `;
    
    notification.querySelector('.notification-close').style.cssText = `
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
    `;
    
    document.body.appendChild(notification);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.style.animation = 'slideOutRight 0.3s ease';
            setTimeout(() => notification.remove(), 300);
        }
    }, 5000);
}

// Analytics tracking (placeholder - integrate with your analytics service)
function trackWhatsAppClick(action, productName = null) {
    // Google Analytics example (uncomment and configure if using GA)
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', 'whatsapp_click', {
    //         'event_category': 'engagement',
    //         'event_label': action,
    //         'custom_parameter_1': productName
    //     });
    // }
    
    // Console log for development
    console.log('WhatsApp Click Tracked:', { action, productName, timestamp: new Date().toISOString() });
}

// Scroll animations
function handleScrollAnimations() {
    const elements = document.querySelectorAll('.product-card, .feature, .contact-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.animation = 'fadeInUp 0.6s ease forwards';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });
    
    elements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(30px)';
        observer.observe(element);
    });
}

// Header scroll effect
function handleHeaderScroll() {
    const nav = document.querySelector('nav');
    let lastScrollTop = 0;
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            nav.style.background = 'rgba(0, 0, 0, 0.9)';
            nav.style.backdropFilter = 'blur(20px)';
        } else {
            nav.style.background = 'rgba(0, 0, 0, 0.2)';
            nav.style.backdropFilter = 'blur(16px)';
        }
        
        // Hide/show header on scroll
        if (scrollTop > lastScrollTop && scrollTop > 200) {
            nav.style.transform = 'translateY(-100%)';
        } else {
            nav.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop;
    });
}

// WhatsApp floating button animation
function animateWhatsAppButton() {
    const whatsappBtn = document.getElementById('whatsapp-btn');
    if (!whatsappBtn) return; // Exit if container not found
    
    const button = whatsappBtn.querySelector('a');
    if (!button) return; // Exit if button not found
    
    // Add click ripple effect
    button.addEventListener('click', function(e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();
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
            animation: ripple 0.6s linear;
            pointer-events: none;
        `;
        
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
}

// Product card hover effects
function enhanceProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Lazy loading for images (if you add real images later)
function setupLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.classList.remove('lazy');
                imageObserver.unobserve(img);
            }
        });
    });
    
    images.forEach(img => imageObserver.observe(img));
}

// Initialize everything when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Set up navigation
    const navLinks = document.querySelectorAll('nav a[href^="#"]');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href').substring(1);
            scrollToSection(targetId);
            
            // Close mobile menu if open
            const mobileMenu = document.getElementById('mobile-menu');
            const hamburger = document.getElementById('mobile-menu-btn');
            if (!mobileMenu.classList.contains('hidden')) {
                mobileMenu.classList.add('hidden');
                hamburger.querySelector('i').className = 'fas fa-bars text-xl';
            }
        });
    });
    
    // Set up hamburger menu
    const hamburger = document.getElementById('mobile-menu-btn');
    if (hamburger) {
        hamburger.addEventListener('click', toggleMobileNav);
    }
    
    // Set up contact form
    const contactForm = document.querySelector('#contact form');
    if (contactForm) {
        contactForm.addEventListener('submit', handleContactForm);
    }
    
    // Set up product buttons
    const addToCartButtons = document.querySelectorAll('#products button');
    addToCartButtons.forEach(button => {
        if (button.textContent.includes('Add to Cart')) {
            button.addEventListener('click', function() {
                const productCard = this.closest('.group');
                const productName = productCard.querySelector('h3').textContent;
                quickOrder(productName);
            });
        }
    });
    
    // Set up hero buttons
    const heroButtons = document.querySelectorAll('#home button');
    heroButtons.forEach(button => {
        if (button.textContent.includes('Shop Now') || button.textContent.includes('View Collection')) {
            button.addEventListener('click', () => scrollToSection('products'));
        }
    });
    
    // Add smooth scroll behavior to all anchor links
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
    
    // Initialize animations and effects
    handleScrollAnimations();
    handleHeaderScroll();
    animateWhatsAppButton();
    enhanceProductCards();
    setupLazyLoading();
    
    // Add CSS animations
    const style = document.createElement('style');
    style.textContent = `
        @keyframes slideInRight {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }
        
        @keyframes slideOutRight {
            from { transform: translateX(0); opacity: 1; }
            to { transform: translateX(100%); opacity: 0; }
        }
        
        @keyframes ripple {
            to { transform: scale(4); opacity: 0; }
        }
        
        nav {
            transition: transform 0.3s ease, background 0.3s ease, backdrop-filter 0.3s ease;
        }
        
        .group:hover {
            transform: scale(1.05);
        }
        
        /* Smooth scroll behavior */
        html {
            scroll-behavior: smooth;
        }
        
        /* Custom scrollbar */
        ::-webkit-scrollbar {
            width: 8px;
        }
        
        ::-webkit-scrollbar-track {
            background: #1f2937;
        }
        
        ::-webkit-scrollbar-thumb {
            background: linear-gradient(45deg, #2d5016, #4caf50);
            border-radius: 4px;
        }
        
        ::-webkit-scrollbar-thumb:hover {
            background: linear-gradient(45deg, #4caf50, #2d5016);
        }
    `;
    document.head.appendChild(style);
    
    // Show welcome message
    setTimeout(() => {
        showNotification('Welcome to StyleHub! Click the WhatsApp button for instant support.', 'info');
    }, 2000);
    
    console.log('StyleHub website initialized successfully!');
});

// Utility functions
function formatPhoneNumber(phone) {
    return phone.replace(/[^0-9]/g, '');
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Export functions for global access
window.StyleHub = {
    quickOrder,
    scrollToSection,
    showNotification,
    trackWhatsAppClick
};

// Service Worker registration (for PWA capabilities - optional)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(registration => {
                console.log('SW registered: ', registration);
            })
            .catch(registrationError => {
                console.log('SW registration failed: ', registrationError);
            });
    });
}