/**
 * SERVICES PAGE COMPONENT
 * Detailed service offerings and descriptions
 */

export async function Services() {
    return `
        <!-- Services Section -->
        <section class="services-page">
            <div class="container">
                <div class="section-header">
                    <h1 class="section-title">Our Services</h1>
                    <p class="section-subtitle">Professional engraving and calligraphy solutions for every occasion</p>
                </div>

                <div class="services-grid">
                    <!-- Service Card 1 -->
                    <div class="service-card">
                        <div class="service-icon">✦</div>
                        <h3 class="service-title">Personal Items</h3>
                        <p class="service-description">
                            Precision engraving on personal items using state-of-the-art drill equipment. 
                            Perfect for customizing your everyday belongings with elegant lettering and designs.
                        </p>
                        <ul class="service-features">
                            <li>Custom font selection</li>
                            <li>Design assistance</li>
                            <li>Fast turnaround</li>
                            <li>Professional quality</li>
                        </ul>
                        <p class="service-price">From $25</p>
                    </div>

                    <!-- Service Card 2 -->
                    <div class="service-card">
                        <div class="service-icon">✦</div>
                        <h3 class="service-title">Key Chain Engraving</h3>
                        <p class="service-description">
                            Custom engraved key chains with your name, initials, or special message. 
                            A practical and thoughtful gift for yourself or someone special.
                        </p>
                        <ul class="service-features">
                            <li>Multiple keychain styles</li>
                            <li>Custom font selection</li>
                            <li>Design assistance</li>
                            <li>Quick turnaround</li>
                        </ul>
                        <p class="service-price">From $15</p>
                    </div>

                    <!-- Service Card 3 -->
                    <div class="service-card">
                        <div class="service-icon">✦</div>
                        <h3 class="service-title">Perfume Bottle Engraving</h3>
                        <p class="service-description">
                            Engrave your own perfume bottles with personalized designs and lettering. 
                            Bring your own bottle and we'll add the perfect engraved touch.
                        </p>
                        <ul class="service-features">
                            <li>Customer-provided bottles</li>
                            <li>Custom font selection</li>
                            <li>Design assistance</li>
                            <li>Professional quality</li>
                        </ul>
                        <p class="service-price">From $20</p>
                    </div>
                </div>

                <!-- CTA Section -->
                <div class="service-cta">
                    <h2>Ready to Get Started?</h2>
                    <p>Contact us today to discuss your project and get a personalized quote.</p>
                    <a href="#/contact" class="btn btn-primary">Contact Us</a>
                </div>
            </div>
        </section>
    `;
}
