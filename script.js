/**
 * LEGACY SCRIPT - ARCHIVED
 * 
 * This file contains the original script.js code from the static website.
 * It has been refactored into a modern SPA structure.
 * 
 * NEW STRUCTURE:
 * - src/app.js          → Main app initialization
 * - src/router.js       → Client-side routing and page lifecycle
 * - src/components/     → Modular page components
 * 
 * Features that were in this file are now in:
 * - Mobile menu toggle: src/app.js → initNavbar()
 * - Smooth scrolling: src/router.js → onHashChange()
 * - Form handling: src/router.js → initContactForm()
 * - Gallery lightbox: src/router.js → initGalleryLightbox()
 * - Animations: src/router.js → initScrollAnimations()
 * - Active nav link: Can be added back if needed
 * 
 * For more information, see: MIGRATION_GUIDE.md
 */

// ===== ORIGINAL CODE BELOW (ARCHIVED) =====

/* ============================================
   ELLIGRAPHY - JAVASCRIPT FUNCTIONALITY
   Smooth scrolling, navigation, form handling
   ============================================ */

// NOTE: This code is no longer used in the SPA version.
// Keeping for reference during migration period.

/*
// ============================================
// DOM Elements
// ============================================
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navLinks = document.querySelectorAll('.nav-link');
const contactForm = document.getElementById('contactForm');

// ============================================
// MOBILE MENU TOGGLE
// ============================================
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger menu
    const spans = menuToggle.querySelectorAll('span');
    spans[0].style.transform = navMenu.classList.contains('active') 
        ? 'rotate(45deg) translate(8px, 8px)' 
        : '';
    spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navMenu.classList.contains('active') 
        ? 'rotate(-45deg) translate(7px, -7px)' 
        : '';
});

// ============================================
// SMOOTH SCROLLING
// ============================================
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        // Check if link is internal anchor
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                // Close mobile menu
                navMenu.classList.remove('active');
                resetHamburgerMenu();
                
                // Smooth scroll to target
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

function resetHamburgerMenu() {
    const spans = menuToggle.querySelectorAll('span');
    spans.forEach(span => {
        span.style.transform = '';
        span.style.opacity = '1';
    });
}

// ... rest of original code
*/

console.log('%cMigrated to SPA Architecture', 'color: #d4af37; font-size: 14px; font-weight: bold;');
console.log('See src/app.js and src/router.js for the new implementation.');
console.log('See MIGRATION_GUIDE.md for details.');


// ============================================
// MOBILE MENU TOGGLE
// ============================================
/**
 * Toggle mobile menu visibility
 * Adds/removes 'active' class from nav menu
 */
menuToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    
    // Animate hamburger menu
    const spans = menuToggle.querySelectorAll('span');
    spans[0].style.transform = navMenu.classList.contains('active') 
        ? 'rotate(45deg) translate(8px, 8px)' 
        : '';
    spans[1].style.opacity = navMenu.classList.contains('active') ? '0' : '1';
    spans[2].style.transform = navMenu.classList.contains('active') 
        ? 'rotate(-45deg) translate(7px, -7px)' 
        : '';
});

// ============================================
// SMOOTH SCROLLING
// ============================================
/**
 * Smooth scroll to section and close mobile menu
 */
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        const href = link.getAttribute('href');
        
        // Check if link is internal anchor
        if (href.startsWith('#')) {
            e.preventDefault();
            const target = document.querySelector(href);
            
            if (target) {
                // Close mobile menu
                navMenu.classList.remove('active');
                resetHamburgerMenu();
                
                // Smooth scroll to target
                const headerOffset = 80;
                const elementPosition = target.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        }
    });
});

/**
 * Reset hamburger menu animation
 */
function resetHamburgerMenu() {
    const spans = menuToggle.querySelectorAll('span');
    spans.forEach(span => {
        span.style.transform = '';
        span.style.opacity = '1';
    });
}

// ============================================
// FORM HANDLING
// ============================================
/**
 * Handle contact form submission
 */
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = new FormData(contactForm);
    const name = formData.get('name');
    const email = formData.get('email');
    const subject = formData.get('subject');
    const message = formData.get('message');
    
    // Validate form fields
    if (!name || !email || !subject || !message) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    // Validate email format
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address', 'error');
        return;
    }
    
    // Simulate form submission
    const submitButton = contactForm.querySelector('button[type="submit"]');
    const originalText = submitButton.textContent;
    submitButton.textContent = 'Sending...';
    submitButton.disabled = true;
    
    // Simulate API call (in production, send to backend)
    setTimeout(() => {
        showNotification('Thank you! We\'ll get back to you soon.', 'success');
        contactForm.reset();
        submitButton.textContent = originalText;
        submitButton.disabled = false;
    }, 1500);
});

// ============================================
// UTILITY FUNCTIONS
// ============================================

/**
 * Validate email format using regex
 * @param {string} email - Email address to validate
 * @returns {boolean} - True if valid email format
 */
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

/**
 * Show notification message to user
 * @param {string} message - Notification message
 * @param {string} type - Notification type ('success', 'error', 'info')
 */
function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    // Add styles inline
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        padding: 16px 24px;
        background-color: ${type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3'};
        color: white;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        animation: slideInUp 0.3s ease-out;
        font-weight: 500;
    `;
    
    document.body.appendChild(notification);
    
    // Remove notification after 4 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutDown 0.3s ease-out';
        setTimeout(() => notification.remove(), 300);
    }, 4000);
}

// ============================================
// ANIMATIONS
// ============================================

// Add keyframe animations to head
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInUp {
        from {
            transform: translateY(100%);
            opacity: 0;
        }
        to {
            transform: translateY(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutDown {
        from {
            transform: translateY(0);
            opacity: 1;
        }
        to {
            transform: translateY(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// ============================================
// INTERSECTION OBSERVER FOR ANIMATIONS
// ============================================

/**
 * Animate elements on scroll using Intersection Observer
 */
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'fadeInUp 0.6s ease-out forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe gallery items and service cards
document.querySelectorAll('.gallery-item, .service-card, .order-card').forEach(element => {
    element.style.opacity = '0';
    observer.observe(element);
});

// Add fade-in animation
const fadeInAnimation = document.createElement('style');
fadeInAnimation.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(fadeInAnimation);

// ============================================
// NAVBAR SCROLL EFFECT
// ============================================

/**
 * Add shadow to navbar on scroll
 */
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > 10) {
        navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.12)';
    } else {
        navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
    }
    
    lastScrollTop = scrollTop;
});

// ============================================
// GALLERY LIGHTBOX (PLACEHOLDER)
// ============================================

/**
 * Simple gallery image click handler
 * Can be enhanced with a full lightbox library later
 */
document.querySelectorAll('.gallery-image').forEach(image => {
    image.style.cursor = 'pointer';
    
    image.addEventListener('click', () => {
        // Create simple modal
        const modal = document.createElement('div');
        modal.className = 'lightbox-modal';
        modal.style.cssText = `
            position: fixed;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-color: rgba(0, 0, 0, 0.9);
            z-index: 9999;
            display: flex;
            align-items: center;
            justify-content: center;
            animation: fadeIn 0.3s ease-out;
        `;
        
        const imgWrapper = document.createElement('div');
        imgWrapper.style.cssText = `
            position: relative;
            width: 90%;
            max-width: 800px;
        `;
        
        const largeImg = document.createElement('img');
        largeImg.src = image.src;
        largeImg.style.cssText = `
            width: 100%;
            height: auto;
            border-radius: 8px;
        `;
        
        const closeBtn = document.createElement('button');
        closeBtn.textContent = '✕';
        closeBtn.style.cssText = `
            position: absolute;
            top: -40px;
            right: 0;
            background: none;
            border: none;
            color: white;
            font-size: 32px;
            cursor: pointer;
            padding: 0;
            width: 40px;
            height: 40px;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: transform 0.3s ease;
        `;
        
        closeBtn.addEventListener('mouseover', () => {
            closeBtn.style.transform = 'scale(1.2)';
        });
        
        closeBtn.addEventListener('mouseout', () => {
            closeBtn.style.transform = 'scale(1)';
        });
        
        imgWrapper.appendChild(closeBtn);
        imgWrapper.appendChild(largeImg);
        modal.appendChild(imgWrapper);
        document.body.appendChild(modal);
        
        // Close modal
        const closeModal = () => {
            modal.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => modal.remove(), 300);
        };
        
        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        // Close on Escape key
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    });
});

// Add fade in/out animations for lightbox
const lightboxAnimation = document.createElement('style');
lightboxAnimation.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
        }
        to {
            opacity: 1;
        }
    }
    
    @keyframes fadeOut {
        from {
            opacity: 1;
        }
        to {
            opacity: 0;
        }
    }
`;
document.head.appendChild(lightboxAnimation);

// ============================================
// ACTIVE NAV LINK INDICATOR
// ============================================

/**
 * Update active nav link based on scroll position
 */
window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section, header');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').slice(1) === current) {
            link.classList.add('active');
        }
    });
});

// ============================================
// LAZY LOADING IMAGES
// ============================================

/**
 * Lazy load images using Intersection Observer
 */
if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                
                // If data-src exists, use it (for lazy loading)
                if (img.dataset.src) {
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                }
                
                img.classList.add('loaded');
                imageObserver.unobserve(img);
            }
        });
    });
    
    document.querySelectorAll('img').forEach(img => {
        imageObserver.observe(img);
    });
}

// ============================================
// INITIALIZATION LOG
// ============================================

console.log('%cElligraphy Website Loaded', 'color: #d4af37; font-size: 16px; font-weight: bold;');
console.log('Mobile menu, smooth scrolling, and form handling initialized.');
