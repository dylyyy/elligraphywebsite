/**
 * HOME PAGE COMPONENT
 * Hero section, featured gallery, services overview, about, contact, and order sections
 */

export async function Home() {
    return `
        <!-- Hero Section -->
        <header class="hero" id="home">
            <div class="hero-content">
                <h1 class="hero-title">Custom Calligraphy & Engraving</h1>
                <p class="hero-subtitle">Handcrafted elegance for your most precious moments</p>
                <p class="hero-description">Transform your ideas into personalized masterpieces with our expert engraving and calligraphy services</p>
                <a href="#/order" class="btn btn-primary">Start Your Project</a>
            </div>
        </header>

        <!-- Featured Work Gallery Section -->
        <section class="featured-gallery" id="gallery">
            <div class="container">
                <div class="section-header">
                    <h2 class="section-title">Featured Work</h2>
                    <p class="section-subtitle">Explore our latest custom creations</p>
                </div>

                <!-- 3x3 Gallery Grid -->
                <div class="gallery-grid">
                    <!-- Gallery Item 1 -->
                    <div class="gallery-item">
                        <div class="gallery-image-wrapper">
                            <img src="assets/images/work-1.jpg" alt="Custom engraved wine glass" class="gallery-image">
                            <div class="gallery-overlay">
                                <p class="overlay-text">Engraved Wine Glass</p>
                            </div>
                        </div>
                    </div>

                    <!-- Gallery Item 2 -->
                    <div class="gallery-item">
                        <div class="gallery-image-wrapper">
                            <img src="assets/images/work-2.jpg" alt="Personalized jewelry box" class="gallery-image">
                            <div class="gallery-overlay">
                                <p class="overlay-text">Jewelry Box Engraving</p>
                            </div>
                        </div>
                    </div>

                    <!-- Gallery Item 3 -->
                    <div class="gallery-item">
                        <div class="gallery-image-wrapper">
                            <img src="assets/images/work-3.jpg" alt="Custom calligraphy invitation" class="gallery-image">
                            <div class="gallery-overlay">
                                <p class="overlay-text">Wedding Invitations</p>
                            </div>
                        </div>
                    </div>

                    <!-- Gallery Item 4 -->
                    <div class="gallery-item">
                        <div class="gallery-image-wrapper">
                            <img src="assets/images/work-4.jpg" alt="Engraved pen set" class="gallery-image">
                            <div class="gallery-overlay">
                                <p class="overlay-text">Personalized Pen Sets</p>
                            </div>
                        </div>
                    </div>

                    <!-- Gallery Item 5 -->
                    <div class="gallery-item">
                        <div class="gallery-image-wrapper">
                            <img src="assets/images/work-5.jpg" alt="Custom mirror engraving" class="gallery-image">
                            <div class="gallery-overlay">
                                <p class="overlay-text">Mirror Engraving</p>
                            </div>
                        </div>
                    </div>

                    <!-- Gallery Item 6 -->
                    <div class="gallery-item">
                        <div class="gallery-image-wrapper">
                            <img src="assets/images/work-6.jpg" alt="Monogrammed leather wallet" class="gallery-image">
                            <div class="gallery-overlay">
                                <p class="overlay-text">Leather Monogramming</p>
                            </div>
                        </div>
                    </div>

                    <!-- Gallery Item 7 -->
                    <div class="gallery-item">
                        <div class="gallery-image-wrapper">
                            <img src="assets/images/work-7.jpg" alt="Engraved keychain" class="gallery-image">
                            <div class="gallery-overlay">
                                <p class="overlay-text">Personalized Keychains</p>
                            </div>
                        </div>
                    </div>

                    <!-- Gallery Item 8 -->
                    <div class="gallery-item">
                        <div class="gallery-image-wrapper">
                            <img src="assets/images/work-8.jpg" alt="Custom photo frame" class="gallery-image">
                            <div class="gallery-overlay">
                                <p class="overlay-text">Photo Frame Engraving</p>
                            </div>
                        </div>
                    </div>

                    <!-- Gallery Item 9 -->
                    <div class="gallery-item">
                        <div class="gallery-image-wrapper">
                            <img src="assets/images/work-9.jpg" alt="Engraved watch box" class="gallery-image">
                            <div class="gallery-overlay">
                                <p class="overlay-text">Watch Box Engraving</p>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="gallery-cta">
                    <a href="#/gallery" class="btn btn-secondary">View Full Gallery</a>
                </div>
            </div>
        </section>

        <!-- Services Overview Section -->
        <section class="services" id="services">
            <div class="container">
                <div class="section-header">
                    <h2 class="section-title">Our Services</h2>
                    <p class="section-subtitle">Professional engraving and calligraphy solutions</p>
                </div>

                <div class="services-grid">
                    <!-- Service Card 1 -->
                    <div class="service-card">
                        <div class="service-icon">✦</div>
                        <h3 class="service-title">Custom Engraving</h3>
                        <p class="service-description">Precision engraving on glass, wood, leather, and metal using state-of-the-art drill equipment</p>
                        <p class="service-price">From $25</p>
                    </div>

                    <!-- Service Card 2 -->
                    <div class="service-card">
                        <div class="service-icon">✦</div>
                        <h3 class="service-title">Calligraphy Art</h3>
                        <p class="service-description">Handwritten calligraphy for invitations, certificates, and custom artwork</p>
                        <p class="service-price">From $50</p>
                    </div>

                    <!-- Service Card 3 -->
                    <div class="service-card">
                        <div class="service-icon">✦</div>
                        <h3 class="service-title">Monogramming</h3>
                        <p class="service-description">Elegant monograms for personalized gifts and special items</p>
                        <p class="service-price">From $35</p>
                    </div>

                    <!-- Service Card 4 -->
                    <div class="service-card">
                        <div class="service-icon">✦</div>
                        <h3 class="service-title">Bulk Orders</h3>
                        <p class="service-description">Corporate gifts and event engraving with special bulk pricing</p>
                        <p class="service-price">Custom Quote</p>
                    </div>

                    <!-- Service Card 5 -->
                    <div class="service-card">
                        <div class="service-icon">✦</div>
                        <h3 class="service-title">Design Consultation</h3>
                        <p class="service-description">Professional guidance on fonts, layouts, and design for your perfect piece</p>
                        <p class="service-price">Free</p>
                    </div>

                    <!-- Service Card 6 -->
                    <div class="service-card">
                        <div class="service-icon">✦</div>
                        <h3 class="service-title">Rush Service</h3>
                        <p class="service-description">Fast-track your order with our expedited processing options</p>
                        <p class="service-price">+50%</p>
                    </div>
                </div>
            </div>
        </section>

        <!-- About Section -->
        <section class="about" id="about">
            <div class="container">
                <div class="about-content">
                    <div class="about-text">
                        <h2 class="section-title">About elligraphy</h2>
                        <p class="about-paragraph">
                            Founded with a passion for precision and artistry, elligraphy specializes in creating personalized masterpieces that celebrate life's most important moments. Each piece is meticulously crafted using professional-grade engraving equipment and refined techniques.
                        </p>
                        <p class="about-paragraph">
                            We believe that personalization adds soul to objects. Whether it's a wedding invitation, a corporate gift, or a cherished keepsake, our team brings your vision to life with elegance and expertise.
                        </p>
                        <ul class="about-features">
                            <li>✓ Professional-grade equipment</li>
                            <li>✓ Attention to detail</li>
                            <li>✓ Fast turnaround times</li>
                            <li>✓ Competitive pricing</li>
                            <li>✓ Personalized service</li>
                        </ul>
                    </div>
                </div>
            </div>
        </section>

        <!-- Contact Section -->
        <section class="contact" id="contact">
            <div class="container">
                <div class="section-header">
                    <h2 class="section-title">Get In Touch</h2>
                    <p class="section-subtitle">Have questions? We'd love to hear from you</p>
                </div>

                <div class="contact-content">
                    <div class="contact-info">
                        <div class="contact-item">
                            <h4>Email</h4>
                            <a href="mailto:hello@elligraphy.com">hello@elligraphy.com</a>
                        </div>
                        <div class="contact-item">
                            <h4>Phone</h4>
                            <a href="tel:+1234567890">(123) 456-7890</a>
                        </div>
                        <div class="contact-item">
                            <h4>Studio Hours</h4>
                            <p>Monday - Friday: 10am - 6pm</p>
                            <p>Saturday: 12pm - 5pm</p>
                            <p>Sunday: Closed</p>
                        </div>
                    </div>

                    <form class="contact-form" id="contactForm">
                        <div class="form-group">
                            <label for="name">Full Name</label>
                            <input type="text" id="name" name="name" required>
                        </div>
                        <div class="form-group">
                            <label for="email">Email Address</label>
                            <input type="email" id="email" name="email" required>
                        </div>
                        <div class="form-group">
                            <label for="subject">Subject</label>
                            <input type="text" id="subject" name="subject" required>
                        </div>
                        <div class="form-group">
                            <label for="message">Message</label>
                            <textarea id="message" name="message" rows="6" required></textarea>
                        </div>
                        <button type="submit" class="btn btn-primary">Send Message</button>
                    </form>
                </div>
            </div>
        </section>

        <!-- Order Section -->
        <section class="order-section" id="order">
            <div class="container">
                <div class="section-header">
                    <h2 class="section-title">Ready to Order?</h2>
                    <p class="section-subtitle">Start your custom project today</p>
                </div>

                <div class="order-cards">
                    <div class="order-card">
                        <h3>Quick Order</h3>
                        <p>Simple, pre-designed engraving</p>
                        <button class="btn btn-outline order-link" data-type="quick">Browse Templates</button>
                    </div>
                    <div class="order-card">
                        <h3>Custom Design</h3>
                        <p>Full design consultation included</p>
                        <button class="btn btn-outline order-link" data-type="custom">Start Custom Order</button>
                    </div>
                    <div class="order-card">
                        <h3>Bulk Orders</h3>
                        <p>Corporate and event pricing</p>
                        <button class="btn btn-outline order-link" data-type="bulk">Bulk Inquiry</button>
                    </div>
                </div>
            </div>
        </section>
    `;
}
