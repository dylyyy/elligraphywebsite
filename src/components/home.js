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

                <!-- Featured Work Image -->
                <div class="gallery-grid">
                    <div class="gallery-item">
                        <div class="gallery-image-wrapper">
                            <img src="assets/images/photo_2026-01-02_00-53-34.jpg" alt="Featured work" class="gallery-image">
                            <div class="gallery-overlay">
                                <p class="overlay-text">Custom Creation</p>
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
                        <h3 class="service-title">Personal Items</h3>
                        <p class="service-description">Precision engraving on personal items using state-of-the-art drill equipment</p>
                        <p class="service-price">From $25</p>
                    </div>

                    <!-- Service Card 2 -->
                    <div class="service-card">
                        <div class="service-icon">✦</div>
                        <h3 class="service-title">Key Chain Engraving</h3>
                        <p class="service-description">Custom engraved key chains with your name, initials, or special message</p>
                        <p class="service-price">From $15</p>
                    </div>

                    <!-- Service Card 3 -->
                    <div class="service-card">
                        <div class="service-icon">✦</div>
                        <h3 class="service-title">Perfume Bottle Engraving</h3>
                        <p class="service-description">Engrave your own perfume bottles with personalized designs (bring your own bottle)</p>
                        <p class="service-price">From $20</p>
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
                            <a href="tel:+1234567890">8751 7285</a>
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
