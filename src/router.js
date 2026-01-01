/**
 * CLIENT-SIDE ROUTER
 * Handles hash-based routing and page transitions
 * Uses history API for clean URLs
 */

export class Router {
    constructor(routes, base = '/') {
        this.routes = routes;
        this.base = base;
        this.view = document.getElementById('view');
        this.onHashChange = this.onHashChange.bind(this);
    }

    /**
     * Start the router and listen for hash changes
     */
    start(defaultRoute = '/') {
        window.addEventListener('hashchange', this.onHashChange);
        
        // Set initial route if no hash
        if (!location.hash) {
            location.hash = '#' + defaultRoute;
        } else {
            // Trigger initial route on load
            this.onHashChange();
        }
    }

    /**
     * Handle hash change and render the appropriate component
     */
    async onHashChange() {
        // Extract path from hash
        const path = location.hash.replace(/^#/, '').replace(/\/$/, '') || '/';
        
        // Get component for route
        const PageComponent = this.routes[path] || this.routes['/'];
        
        // Render component
        const content = await PageComponent();
        this.view.innerHTML = content;
        
        // Scroll to top with smooth behavior
        window.scrollTo({ top: 0, behavior: 'smooth' });
        
        // Post-render initialization (attach event listeners, etc.)
        this.initPageScripts();
    }

    /**
     * Initialize page-specific scripts after render
     */
    initPageScripts() {
        // Contact form handling
        const contactForm = document.getElementById('contactForm');
        if (contactForm) {
            this.initContactForm(contactForm);
        }
        
        // Gallery lightbox
        const galleryImages = document.querySelectorAll('.gallery-image');
        if (galleryImages.length > 0) {
            this.initGalleryLightbox(galleryImages);
        }
        
        // Order section button handling
        const orderLinks = document.querySelectorAll('.order-link');
        if (orderLinks.length > 0) {
            orderLinks.forEach(link => {
                link.addEventListener('click', (e) => {
                    e.preventDefault();
                    this.showOrderModal(link.dataset.type);
                });
            });
        }
        
        // Intersection observer for animations
        this.initScrollAnimations();
    }

    /**
     * Handle contact form submission
     */
    initContactForm(form) {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const formData = new FormData(form);
            const name = formData.get('name');
            const email = formData.get('email');
            const subject = formData.get('subject');
            const message = formData.get('message');
            
            // Validate
            if (!name || !email || !subject || !message) {
                this.showNotification('Please fill in all fields', 'error');
                return;
            }
            
            if (!this.isValidEmail(email)) {
                this.showNotification('Please enter a valid email address', 'error');
                return;
            }
            
            // Simulate submission
            const submitBtn = form.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            setTimeout(() => {
                this.showNotification('Thank you! We\'ll get back to you soon.', 'success');
                form.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1500);
        });
    }

    /**
     * Initialize gallery lightbox
     */
    initGalleryLightbox(images) {
        images.forEach(image => {
            image.style.cursor = 'pointer';
            
            image.addEventListener('click', () => {
                this.showLightbox(image.src, image.alt);
            });
        });
    }

    /**
     * Show lightbox modal
     */
    showLightbox(imageSrc, altText) {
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
        largeImg.src = imageSrc;
        largeImg.alt = altText;
        largeImg.style.cssText = `
            width: 100%;
            height: auto;
            border-radius: 8px;
        `;
        
        const closeBtn = document.createElement('button');
        closeBtn.textContent = '✕';
        closeBtn.setAttribute('aria-label', 'Close image');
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
        
        const closeModal = () => {
            modal.style.animation = 'fadeOut 0.3s ease-out';
            setTimeout(() => modal.remove(), 300);
        };
        
        closeBtn.addEventListener('click', closeModal);
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeModal();
        });
        
        // Escape key to close
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                closeModal();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    }

    /**
     * Show order type modal
     */
    showOrderModal(orderType) {
        const typeMap = {
            'quick': 'Quick Order',
            'custom': 'Custom Design',
            'bulk': 'Bulk Orders'
        };
        
        const typeText = typeMap[orderType] || 'Order';
        const message = `${typeText} functionality coming soon! Please contact us via the contact form.`;
        this.showNotification(message, 'info');
    }

    /**
     * Initialize scroll animations using Intersection Observer
     */
    initScrollAnimations() {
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
        
        // Observe elements that should animate
        document.querySelectorAll('.gallery-item, .service-card, .order-card, .about-content').forEach(el => {
            el.style.opacity = '0';
            observer.observe(el);
        });
        
        // Ensure animations are defined
        this.injectAnimationStyles();
    }

    /**
     * Inject required animation styles if not present
     */
    injectAnimationStyles() {
        if (document.getElementById('router-animations')) return;
        
        const style = document.createElement('style');
        style.id = 'router-animations';
        style.textContent = `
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
        document.head.appendChild(style);
    }

    /**
     * Validate email format
     */
    isValidEmail(email) {
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return emailRegex.test(email);
    }

    /**
     * Show notification toast
     */
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        const bgColor = type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3';
        notification.style.cssText = `
            position: fixed;
            bottom: 30px;
            right: 30px;
            padding: 16px 24px;
            background-color: ${bgColor};
            color: white;
            border-radius: 4px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
            z-index: 10000;
            animation: slideInUp 0.3s ease-out;
            font-weight: 500;
        `;
        
        document.body.appendChild(notification);
        
        // Remove after 4 seconds
        setTimeout(() => {
            notification.style.animation = 'slideOutDown 0.3s ease-out';
            setTimeout(() => notification.remove(), 300);
        }, 4000);
    }
}
