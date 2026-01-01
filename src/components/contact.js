/**
 * CONTACT PAGE COMPONENT
 * Contact form and business information
 */

export async function Contact() {
    return `
        <!-- Contact Section -->
        <section class="contact-page">
            <div class="container">
                <div class="section-header">
                    <h1 class="section-title">Get In Touch</h1>
                    <p class="section-subtitle">Have questions? We'd love to hear from you</p>
                </div>

                <div class="contact-content">
                    <div class="contact-info">
                        <div class="contact-item">
                            <h4>Email</h4>
                            <a href="mailto:hello@elligraphy.com">hello@elligraphy.com</a>
                            <p>We typically respond within 24 hours</p>
                        </div>
                        <div class="contact-item">
                            <h4>Phone</h4>
                            <a href="tel:+1234567890">8751 7285</a>
                            <p>Monday - Friday, 10am - 6pm</p>
                        </div>
                        <div class="contact-item">
                            <h4>Studio Hours</h4>
                            <p>Monday - Friday: 10am - 6pm</p>
                            <p>Saturday: 12pm - 5pm</p>
                            <p>Sunday: Closed</p>
                        </div>
                        <div class="contact-item">
                            <h4>Follow Us</h4>
                            <div class="social-links">
                                <a href="https://www.instagram.com/r8.nic/" target="_blank" rel="noopener noreferrer">Instagram</a>
                                <a href="https://pinterest.com" target="_blank" rel="noopener noreferrer">Pinterest</a>
                                <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">Facebook</a>
                            </div>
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
    `;
}
