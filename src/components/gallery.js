/**
 * GALLERY PAGE COMPONENT
 * Full gallery view with all work samples
 */

export async function Gallery() {
    return `
        <!-- Gallery Section -->
        <section class="gallery-page">
            <div class="container">
                <div class="section-header">
                    <h1 class="section-title">Our Gallery</h1>
                    <p class="section-subtitle">Explore our collection of custom creations</p>
                </div>

                <!-- Gallery Grid -->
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

                <!-- CTA Section -->
                <div class="gallery-cta">
                    <h2>Love What You See?</h2>
                    <p>Start your own custom project today with our team of expert craftspeople.</p>
                    <a href="#/contact" class="btn btn-primary">Order Your Piece</a>
                </div>
            </div>
        </section>
    `;
}
