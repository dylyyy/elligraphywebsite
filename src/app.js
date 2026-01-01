/**
 * ELLIGRAPHY - SPA Main Application Controller
 * Manages routing, component orchestration, and event delegation
 */

import { Router } from './router.js';
import { Navbar } from './components/navbar.js';
import { Footer } from './components/footer.js';
import { Home } from './components/home.js';
import { Services } from './components/services.js';
import { Gallery } from './components/gallery.js';
import { About } from './components/about.js';
import { Contact } from './components/contact.js';
import { OrderSection } from './components/order-section.js';

// ============================================
// ROUTE DEFINITIONS
// ============================================
const routes = {
    '/': Home,
    '/services': Services,
    '/gallery': Gallery,
    '/about': About,
    '/contact': Contact
};

// ============================================
// APP SHELL STRUCTURE
// ============================================
const appContainer = document.getElementById('app');

/**
 * Render the app shell (navbar, main view, footer)
 * The router will update the main#view content on navigation
 */
function renderShell() {
    appContainer.innerHTML = `
        <div id="nav"></div>
        <main id="view" role="main"></main>
        <div id="footer"></div>
    `;
    
    // Render static components
    document.getElementById('nav').innerHTML = Navbar();
    document.getElementById('footer').innerHTML = Footer();
    
    // Initialize navbar after render
    initNavbar();
}

/**
 * Initialize navbar interactions (mobile menu toggle, smooth scroll)
 */
function initNavbar() {
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    if (!menuToggle) return;
    
    // Mobile menu toggle
    menuToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        animateHamburger(menuToggle, navMenu.classList.contains('active'));
    });
    
    // Close menu on link click and navigate
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            const href = link.getAttribute('href');
            navMenu.classList.remove('active');
            animateHamburger(menuToggle, false);
            
            // Let router handle navigation (hash change)
            // Smooth scroll will be handled by router
        });
    });
    
    // Navbar scroll effect
    let lastScrollTop = 0;
    const navbar = document.querySelector('.navbar');
    
    const scrollHandler = () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 10) {
            navbar.style.boxShadow = '0 4px 12px rgba(0, 0, 0, 0.12)';
        } else {
            navbar.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
        }
        
        lastScrollTop = scrollTop;
    };
    
    window.addEventListener('scroll', scrollHandler);
}

/**
 * Animate hamburger menu icon
 */
function animateHamburger(menuToggle, isActive) {
    const spans = menuToggle.querySelectorAll('span');
    
    if (isActive) {
        spans[0].style.transform = 'rotate(45deg) translate(8px, 8px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(7px, -7px)';
    } else {
        spans[0].style.transform = '';
        spans[1].style.opacity = '1';
        spans[2].style.transform = '';
    }
}

/**
 * Initialize app on DOM ready
 */
async function mount() {
    renderShell();
    
    // Create and start router
    const router = new Router(routes, '/');
    router.start('/');
    
    console.log('%cElligraphy SPA Loaded', 'color: #d4af37; font-size: 16px; font-weight: bold;');
    console.log('Modern modular architecture with client-side routing.');
}

// Start the app
mount();
