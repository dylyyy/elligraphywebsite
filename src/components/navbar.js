/**
 * NAVBAR COMPONENT
 * Static header with navigation links and mobile menu toggle
 */

export function Navbar() {
    return `
        <nav class="navbar" id="navbar">
            <div class="nav-container">
                <!-- Left Navigation Links -->
                <ul class="nav-menu nav-left" id="navMenu">
                    <li class="nav-item">
                        <a href="#/services" class="nav-link">Services</a>
                    </li>
                    <li class="nav-item">
                        <a href="#/gallery" class="nav-link">Gallery</a>
                    </li>
                    <li class="nav-item">
                        <a href="#/about" class="nav-link">About</a>
                    </li>
                    <li class="nav-item">
                        <a href="#/contact" class="nav-link">Contact</a>
                    </li>
                </ul>
                
                <!-- Centered Logo -->
                <div class="nav-logo">
                    <a href="#/">
                        <span class="logo-text">elligraphy</span>
                    </a>
                </div>
                
                <!-- Right Button -->
                <div class="nav-right">
                    <div class="menu-toggle" id="menuToggle">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                    <a href="#/order" class="nav-cta">Order Now</a>
                </div>
            </div>
        </nav>
    `;
}

export function setupNavbarScroll() {
    const navbar = document.getElementById('navbar');
    let lastScrollTop = 0;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > lastScrollTop && scrollTop > 100) {
            // Scrolling DOWN
            navbar.style.transform = 'translateY(-100%)';
        } else {
            // Scrolling UP
            navbar.style.transform = 'translateY(0)';
        }
        
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
    });
}
