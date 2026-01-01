/**
 * ORDER SECTION COMPONENT
 * Order type selection component
 */

export async function OrderSection() {
    return `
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
                        <p>Simple, pre-designed engraving templates to choose from</p>
                        <button class="btn btn-outline order-link" data-type="quick">Browse Templates</button>
                    </div>
                    <div class="order-card">
                        <h3>Custom Design</h3>
                        <p>Full design consultation with our expert team included</p>
                        <button class="btn btn-outline order-link" data-type="custom">Start Custom Order</button>
                    </div>
                    <div class="order-card">
                        <h3>Bulk Orders</h3>
                        <p>Corporate and event pricing with volume discounts</p>
                        <button class="btn btn-outline order-link" data-type="bulk">Bulk Inquiry</button>
                    </div>
                </div>
            </div>
        </section>
    `;
}
