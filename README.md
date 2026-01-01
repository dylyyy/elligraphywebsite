# elligraphy - Custom Calligraphy & Engraving Website

Professional e-commerce website for custom calligraphy and engraving services.

## Project Overview

**Brand:** elligraphy  
**Website:** elligraphy.com  
**Description:** Custom calligraphy and engraving services for personalized gifts and special occasions

## Design Philosophy

- **Clean & Minimalist:** Inspired by Rhode Skin and TJ Calligraphy
- **Premium Aesthetic:** Elegant typography and refined design patterns
- **Mobile-First:** Fully responsive design optimized for all devices
- **Professional:** Production-ready code with proper documentation

## Color Scheme

- **Primary Dark:** #1a1a1a (Deep black)
- **Secondary Light:** #f5f5f5 (Off-white)
- **Gold Accent:** #d4af37 (Premium gold)
- **Rose Gold:** #c6a4a4 (Alternative accent)
- **Text:** #333333 (Dark gray)

## Project Structure

```
elligraphy/
├── index.html              # Home page with complete layout
├── styles.css             # Responsive CSS styling
├── script.js              # JavaScript functionality
├── assets/
│   ├── images/            # Gallery images (placeholder paths)
│   └── fonts/             # Custom fonts (optional)
└── pages/                 # Additional pages (future)
    ├── custom-order.html
    ├── quick-order.html
    └── bulk-inquiry.html
```

## Features Implemented

### Navigation
- Fixed responsive navigation bar with logo
- Mobile hamburger menu with smooth toggle
- Smooth scroll to sections with offset calculation
- Active link indicator

### Hero Section
- Large, impactful headline
- Tagline and description
- Call-to-action button
- Decorative background gradients

### Featured Gallery
- 3x3 responsive grid
- Hover effects with image scaling
- Overlay text on hover
- Lightbox modal for image viewing
- Scroll animation for elements

### Services Section
- 6 service cards with descriptions
- Pricing information
- Hover lift effect
- Icon styling

### About Section
- Brand story and mission
- Feature list with animations
- Professional layout

### Contact Section
- Contact information cards
- Contact form with validation
- Email and phone links
- Business hours

### Order Section
- Three order options
- Call-to-action cards
- Direct links to order pages

### Footer
- Multi-column layout
- Social media links
- Contact information
- Copyright notice

## Key JavaScript Features

### Mobile Menu
- Toggle functionality with hamburger animation
- Closes automatically on link click
- Smooth transitions

### Form Handling
- Email validation
- Required field checking
- Success/error notifications
- Form reset after submission

### Smooth Scrolling
- Anchors to section IDs
- Header offset accounting
- Mobile menu auto-close on navigation

### Animations
- Scroll-triggered fade-in animations
- Hover effects on cards and images
- Lightbox modal with fade transitions
- Notification popups

### Intersection Observer
- Lazy animate elements on scroll
- Gallery items, service cards, and order cards
- Performance optimized

## Responsive Breakpoints

- **Desktop:** 1200px+ (full features)
- **Tablet:** 640px - 768px (adjusted layouts)
- **Mobile:** Below 640px (optimized for small screens)

### Mobile Optimizations
- Touch-friendly hamburger menu
- Full-width buttons
- Single-column layouts
- Optimized typography sizes
- Reduced animations for prefers-reduced-motion

## CSS Features

- **CSS Variables:** Easy color and spacing customization
- **Flexbox & Grid:** Modern layout techniques
- **Transitions:** Smooth hover and interaction effects
- **Backdrop Filter:** Frosted glass navbar effect
- **Gradient Backgrounds:** Professional decorative elements
- **Box Shadows:** Depth and elevation
- **Border Radius:** Rounded corners for modern feel

## JavaScript Utilities

### Validation
- Email format validation using regex
- Required field checking

### Notifications
- Toast-style notifications
- Multiple types (success, error, info)
- Auto-dismiss after 4 seconds

### DOM Manipulation
- Dynamic class toggling
- Style injection
- Animation triggers
- Event listener management

## Performance Considerations

- Lightweight vanilla JavaScript (no frameworks)
- CSS animations for better performance
- Intersection Observer for efficient scroll monitoring
- Lazy loading image support
- Minimal external dependencies

## Customization Guide

### Colors
Update CSS variables in `styles.css`:
```css
:root {
    --color-primary: #1a1a1a;
    --color-accent: #d4af37;
    --color-accent-rose: #c6a4a4;
}
```

### Fonts
Update font family variables:
```css
--font-family-primary: 'Your Font', sans-serif;
--font-family-heading: 'Your Heading Font', serif;
```

### Spacing & Sizes
Adjust spacing variables for consistent layouts:
```css
--spacing-md: 1.5rem;
--spacing-lg: 2rem;
```

## Gallery Setup

Replace placeholder image paths in `index.html`:
```html
<img src="assets/images/work-1.jpg" alt="Description">
```

Place actual images in the `assets/images/` folder following the naming convention: `work-1.jpg`, `work-2.jpg`, etc.

## Form Handling

Currently, form submission shows a placeholder notification. For production:

1. **Backend Integration:** Connect to a backend service (Node.js, Flask, etc.)
2. **Email Service:** Use SendGrid, Mailgun, or similar
3. **Form Validation:** Add server-side validation
4. **CSRF Protection:** Implement CSRF tokens

Example backend endpoint:
```javascript
const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name, email, subject, message })
});
```

## Browser Support

- Chrome/Edge: Latest 2 versions
- Firefox: Latest 2 versions
- Safari: Latest 2 versions
- Mobile browsers: Latest versions

## Accessibility

- Semantic HTML structure
- ARIA labels and roles
- Focus-visible states for keyboard navigation
- Color contrast compliance
- Reduced motion support
- Keyboard navigation support

## Future Enhancements

- [ ] E-commerce functionality (shopping cart)
- [ ] Image gallery lightbox library (Lightbox2 or similar)
- [ ] Backend form submission
- [ ] Blog section
- [ ] Customer testimonials
- [ ] Service booking system
- [ ] Instagram feed integration
- [ ] Multi-language support
- [ ] Dark mode toggle
- [ ] Analytics integration

## Deployment

### Local Testing
```bash
# Using Python
python -m http.server 8000

# Using Node.js http-server
npx http-server

# Using PHP
php -S localhost:8000
```

### Production Deployment
1. Optimize images
2. Minify CSS and JavaScript
3. Enable GZIP compression
4. Set up HTTPS/SSL
5. Configure CDN for assets
6. Implement caching headers
7. Set up monitoring and analytics

## License

© 2026 elligraphy. All rights reserved.

## Support

For questions or issues, contact: hello@elligraphy.com

---

**Last Updated:** January 2026  
**Version:** 1.0.0
