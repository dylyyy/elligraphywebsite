# Elligraphy SPA Refactoring - Migration Guide

## Overview

The elligraphy website has been refactored from a traditional multi-page static HTML structure into a modern Single-Page Application (SPA) using **Vanilla JavaScript** with client-side routing.

### Key Benefits

✅ **No Code Duplication** - Navigation and footer render once  
✅ **Faster Navigation** - Pages load instantly without full page reloads  
✅ **Better Maintainability** - Components are modular and self-contained  
✅ **Scalable Architecture** - Easy to add new pages and features  
✅ **Same User Experience** - All existing features preserved (mobile menu, forms, lightbox, animations)  

---

## New Project Structure

```
elligraphy/
├── index.html                    # Single entry point (minimal HTML)
├── styles.css                    # All styling (existing + SPA enhancements)
├── src/
│   ├── app.js                   # Main application controller
│   ├── router.js                # Hash-based router with page lifecycle
│   └── components/
│       ├── navbar.js            # Navigation header
│       ├── footer.js            # Footer component
│       ├── home.js              # Home page (hero + gallery + services)
│       ├── services.js          # Services details page
│       ├── gallery.js           # Full gallery view
│       ├── about.js             # About page with process steps
│       ├── contact.js           # Contact form page
│       └── order-section.js     # Order selection component
├── assets/                       # Images and fonts (unchanged)
└── config.json                   # Configuration (unchanged)
```

---

## How It Works

### 1. **Single Entry Point**
All content is served from `index.html` which contains:
- Minimal HTML with just `<div id="app"></div>`
- Single module import: `<script type="module" src="src/app.js"></script>`

### 2. **App Initialization (app.js)**
On page load:
1. Renders the app "shell" (navbar, main view area, footer)
2. Initializes the Router
3. Sets up event listeners for mobile menu, scroll effects
4. Listens for hash changes to update page content

### 3. **Routing (router.js)**
Uses **hash-based routing** (e.g., `#/services`, `#/gallery`):
- Hash changes are detected automatically
- Route is mapped to a component function
- Component renders into `<main id="view"></main>`
- Page scrolls to top smoothly
- Post-render scripts initialize (forms, lightbox, animations)

### 4. **Components**
Each page is a component that exports an `async function`:

```javascript
export async function Home() {
    return `<section>...</section>`;
}
```

Components return HTML strings that the router inserts into the DOM.

### 5. **Navigation Flow**
```
Click navbar link (#/services)
    ↓
hashchange event fires
    ↓
Router.onHashChange() executes
    ↓
Component function renders HTML
    ↓
Insert into main#view
    ↓
Initialize page-specific scripts
    ↓
Smooth scroll to top
```

---

## Route Map

| URL | Component | Purpose |
|-----|-----------|---------|
| `#/` | Home | Hero, featured gallery, services overview, about, contact, order sections |
| `#/services` | Services | Detailed service offerings |
| `#/gallery` | Gallery | Full gallery with lightbox |
| `#/about` | About | Company story and process |
| `#/contact` | Contact | Contact form and business info |

---

## Key Features Preserved

### Mobile Menu
- Toggle via hamburger icon
- Hamburger animation on click
- Auto-closes when link is clicked
- **Location**: Initialized in `app.js` → `initNavbar()`

### Form Handling
- Contact form validation
- Email validation with regex
- Submit animation and success notification
- **Location**: `router.js` → `Router.initContactForm()`

### Gallery Lightbox
- Click image to open modal
- Close via button or Escape key
- Click outside to close
- **Location**: `router.js` → `Router.initGalleryLightbox()`

### Animations
- Fade-in-up on scroll (Intersection Observer)
- Navbar shadow on scroll
- Button hover effects
- **Location**: Styles + `router.js` → `Router.initScrollAnimations()`

### Smooth Scrolling
- Smooth scroll on hash navigation
- Smooth scroll on anchor clicks
- **Location**: `router.js` → `onHashChange()`

---

## Converting Remaining Pages

If you need to add more pages (e.g., blog, testimonials), follow this pattern:

### Step 1: Create Component File
**File**: `src/components/blog.js`
```javascript
export async function Blog() {
    return `
        <section class="blog-page">
            <div class="container">
                <h1>Blog Title</h1>
                <!-- Your content here -->
            </div>
        </section>
    `;
}
```

### Step 2: Add Route
**File**: `src/app.js`
```javascript
import { Blog } from './components/blog.js';

const routes = {
    '/': Home,
    '/services': Services,
    '/blog': Blog,  // Add this line
    // ...other routes
};
```

### Step 3: Add Navigation Link
**File**: `src/components/navbar.js`
```html
<li class="nav-item">
    <a href="#/blog" class="nav-link">Blog</a>
</li>
```

That's it! The router automatically handles the rest.

---

## Development Tips

### Debugging
Open browser console to see:
- Router events
- Navigation logs
- Form validation messages

### Testing Routes
Manually test by typing in URL bar:
- `http://localhost:5500/#/`
- `http://localhost:5500/#/services`
- `http://localhost:5500/#/gallery`

### Adding Event Listeners
Always attach event listeners **after** component renders. Use `router.initPageScripts()` as reference:

```javascript
// In router.js → initPageScripts()
const myElement = document.getElementById('myElement');
if (myElement) {
    myElement.addEventListener('click', () => {
        // Your code
    });
}
```

### Styling New Components
Use existing CSS variables in `styles.css`:
```css
/* Color palette */
color: var(--color-primary);        /* Deep black */
background: var(--color-secondary); /* Off-white */
accent: var(--color-accent);        /* Gold */

/* Typography */
font-family: var(--font-family-primary);   /* Sans-serif */
font-family: var(--font-family-heading);   /* Serif */

/* Spacing */
padding: var(--spacing-lg);
margin: var(--spacing-xl);

/* Animations */
transition: var(--transition-normal);
```

---

## Performance Considerations

### Bundle Size
- No external dependencies → tiny footprint
- All files are loaded once and cached
- Component strings are lightweight

### Optimization Tips
1. **Lazy load images** - Already implemented in `router.js`
2. **Minimize re-renders** - Components only render on route change
3. **Cache static assets** - Let browser cache navbar/footer HTML
4. **Optimize images** - Keep `assets/images/` files small

---

## Common Issues & Solutions

### Issue: Form submit button not working
**Solution**: Check that form has `id="contactForm"` in component
```html
<form class="contact-form" id="contactForm">
    <!-- Fields -->
</form>
```

### Issue: Navigation links not working
**Solution**: Ensure links use hash format:
```html
<!-- Correct -->
<a href="#/services">Services</a>

<!-- Incorrect -->
<a href="/services">Services</a>
```

### Issue: Lightbox not appearing
**Solution**: Check that images have class `gallery-image`
```html
<img src="..." alt="..." class="gallery-image">
```

### Issue: Mobile menu not toggling
**Solution**: Check that hamburger has `id="menuToggle"` and nav has `id="navMenu"`
```html
<div class="menu-toggle" id="menuToggle">...</div>
<ul class="nav-menu" id="navMenu">...</ul>
```

---

## File Preservation

The following files remain **unchanged** from the original:
- `styles.css` (enhanced with SPA-specific styles)
- `assets/` folder (all images and fonts)
- `config.json`
- `README.md`
- All documentation files

The following files are **replaced**:
- `index.html` (now minimal entry point)
- `script.js` (functionality moved to `src/app.js` and `src/router.js`)

---

## Next Steps

1. **Test all navigation** - Click through all routes
2. **Test mobile menu** - Verify hamburger works on mobile
3. **Test forms** - Submit contact form and verify success message
4. **Test gallery** - Click images to open lightbox
5. **Test animations** - Scroll and verify fade-in effects
6. **Deploy** - Upload to your server
   - Ensure `.htaccess` or server handles hash routing
   - All routes should serve `index.html`

---

## Server Configuration

### Apache (.htaccess)
If you use Apache, add this to `.htaccess`:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ index.html [QSA,L]
</IfModule>
```

### Nginx
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

### Local Development
Use a simple server like:
```bash
# Python 3
python -m http.server 5500

# Node.js
npx http-server

# VS Code Live Server extension
```

---

## Support & Questions

For issues with:
- **Routing**: Check `router.js` hash change handling
- **Components**: Review component function structure
- **Styling**: Reference CSS variables in `styles.css`
- **Mobile menu**: Check `app.js` → `initNavbar()`
- **Forms**: Check `router.js` → `initContactForm()`

---

## Summary

Your elligraphy website is now a modern SPA with:
- ✅ Single index.html entry point
- ✅ Modular component architecture
- ✅ Client-side routing with hash navigation
- ✅ No external dependencies
- ✅ All existing features preserved
- ✅ Improved performance and maintainability
- ✅ Easy to extend with new pages

**Happy coding! 🎉**
