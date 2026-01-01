/**
 * FOOTER COMPONENT
 * Consistent footer across all pages
 */

export function Footer() {
    return `
        <footer class="footer">
            <div class="container">
                <div class="footer-content">
                    <div class="footer-section">
                        <h4>elligraphy</h4>
                        <p>Custom calligraphy and engraving for your most precious moments</p>
                    </div>
                    <div class="footer-section">
                        <h5>Quick Links</h5>
                        <ul>
                            <li><a href="#/">Home</a></li>
                            <li><a href="#/services">Services</a></li>
                            <li><a href="#/gallery">Gallery</a></li>
                            <li><a href="#/about">About</a></li>
                        </ul>
                    </div>
                    <div class="footer-section">
                        <h5>Connect</h5>
                        <div class="social-links">
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">Instagram</a>
                            <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer">Pinterest</a>
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
                        </div>
                    </div>
                    <div class="footer-section">
                        <h5>Contact</h5>
                        <p><a href="mailto:hello@elligraphy.com">hello@elligraphy.com</a></p>
                        <p><a href="tel:+1234567890">(123) 456-7890</a></p>
                    </div>
                </div>

                <div class="footer-bottom">
                    <p>&copy; 2026 elligraphy. All rights reserved.</p>
                </div>
            </div>
        </footer>
    `;
}
