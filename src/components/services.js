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
                        <h3 class="service-title">Custom Engraving</h3>
                        <p class="service-description">
                            Precision engraving on glass, wood, leather, and metal using state-of-the-art drill equipment. 
                            Perfect for corporate gifts, personalized items, and special occasion pieces.
                        </p>
                        <ul class="service-features">
                            <li>Multiple material options</li>
                            <li>Custom font selection</li>
                            <li>Design assistance</li>
                            <li>Fast turnaround</li>
                        </ul>
                        <p class="service-price">From $25</p>
                    </div>

                    <!-- Service Card 2 -->
                    <div class="service-card">
                        <div class="service-icon">✦</div>
                        <h3 class="service-title">Calligraphy Art</h3>
                        <p class="service-description">
                            Handwritten calligraphy for invitations, certificates, and custom artwork. 
                            Each piece is created with meticulous attention to detail using traditional techniques.
                        </p>
                        <ul class="service-features">
                            <li>Wedding invitations</li>
                            <li>Custom certificates</li>
                            <li>Name cards</li>
                            <li>Artistic pieces</li>
                        </ul>
                        <p class="service-price">From $50</p>
                    </div>

                    <!-- Service Card 3 -->
                    <div class="service-card">
                        <div class="service-icon">✦</div>
                        <h3 class="service-title">Monogramming</h3>
                        <p class="service-description">
                            Elegant monograms for personalized gifts and special items. 
                            Add sophistication to leather goods, textiles, and decorative pieces.
                        </p>
                        <ul class="service-features">
                            <li>Leather goods</li>
                            <li>Textile monogramming</li>
                            <li>Decorative items</li>
                            <li>Custom designs</li>
                        </ul>
                        <p class="service-price">From $35</p>
                    </div>

                    <!-- Service Card 4 -->
                    <div class="service-card">
                        <div class="service-icon">✦</div>
                        <h3 class="service-title">Bulk Orders</h3>
                        <p class="service-description">
                            Corporate gifts and event engraving with special bulk pricing. 
                            Perfect for corporate events, weddings, and promotional items.
                        </p>
                        <ul class="service-features">
                            <li>Corporate gifts</li>
                            <li>Event engraving</li>
                            <li>Bulk discounts</li>
                            <li>Project management</li>
                        </ul>
                        <p class="service-price">Custom Quote</p>
                    </div>

                    <!-- Service Card 5 -->
                    <div class="service-card">
                        <div class="service-icon">✦</div>
                        <h3 class="service-title">Design Consultation</h3>
                        <p class="service-description">
                            Professional guidance on fonts, layouts, and design for your perfect piece. 
                            Work with our team to bring your vision to life.
                        </p>
                        <ul class="service-features">
                            <li>Font recommendations</li>
                            <li>Layout planning</li>
                            <li>Material advice</li>
                            <li>Expert guidance</li>
                        </ul>
                        <p class="service-price">Free</p>
                    </div>

                    <!-- Service Card 6 -->
                    <div class="service-card">
                        <div class="service-icon">✦</div>
                        <h3 class="service-title">Rush Service</h3>
                        <p class="service-description">
                            Fast-track your order with our expedited processing options. 
                            When you need it done quickly, we're here to help.
                        </p>
                        <ul class="service-features">
                            <li>Expedited processing</li>
                            <li>Priority handling</li>
                            <li>Quick turnaround</li>
                            <li>Premium service</li>
                        </ul>
                        <p class="service-price">+50%</p>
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
