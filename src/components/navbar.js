/**
 * NAVBAR COMPONENT
 * Static header with navigation links and mobile menu toggle
 */

export function Navbar() {
    return `
        <nav class="navbar">
            <div class="nav-container">
                <div class="nav-logo">
                    <a href="#/">
                        <span class="logo-text">elligraphy</span>
                    </a>
                </div>
                
                <!-- Mobile Menu Toggle -->
                <div class="menu-toggle" id="menuToggle">
                    <span></span>
                    <span></span>
                    <span></span>
                </div>
                
                <!-- Navigation Links -->
                <ul class="nav-menu" id="navMenu">
                    <li class="nav-item">
                        <a href="#/" class="nav-link">Home</a>
                    </li>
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
                    <li class="nav-item">
                        <a href="#/order" class="nav-link nav-cta">Order Now</a>
                    </li>
                </ul>
            </div>
        </nav>
    `;
}
