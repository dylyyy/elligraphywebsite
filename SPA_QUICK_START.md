# Elligraphy SPA - Quick Reference Guide

## 🎯 What Changed?

Your website has been refactored from a **traditional multi-page site** to a **Single-Page Application (SPA)**.

### Before
```
index.html (large, with all content)
pages/about.html
pages/services.html
pages/gallery.html
pages/contact.html
script.js (large, 450+ lines)
```

### After
```
index.html (minimal, just the entry point)
src/
  ├── app.js (main app, 70 lines)
  ├── router.js (page routing, 300 lines)
  └── components/
      ├── navbar.js
      ├── footer.js
      ├── home.js
      ├── services.js
      ├── gallery.js
      ├── about.js
      ├── contact.js
      └── order-section.js
```

---

## 🚀 How to Use

### Testing Locally
1. Open terminal in your project folder
2. Run a local server:
   ```bash
   python -m http.server 8000
   # or
   npx http-server
   ```
3. Visit: `http://localhost:8000`

### Navigation
Click any link in the navbar or use these URLs:
- `http://localhost:8000/#/` - Home
- `http://localhost:8000/#/services` - Services
- `http://localhost:8000/#/gallery` - Gallery
- `http://localhost:8000/#/about` - About
- `http://localhost:8000/#/contact` - Contact

---

## 📁 File Structure Explained

| File | Purpose |
|------|---------|
| `index.html` | Single entry point with minimal HTML |
| `src/app.js` | Initializes the SPA and navbar |
| `src/router.js` | Handles page routing and lifecycle |
| `src/components/*.js` | Individual page components |
| `styles.css` | All styling (existing + SPA enhancements) |
| `assets/` | Images and fonts (unchanged) |
| `MIGRATION_GUIDE.md` | Detailed refactoring documentation |

---

## ⚡ Key Features

✅ **No Page Reloads** - Navigation is instant  
✅ **Modular Code** - Easy to maintain and update  
✅ **Same Design** - All CSS and styling preserved  
✅ **All Features Work** - Mobile menu, forms, gallery, animations all intact  
✅ **No Dependencies** - Pure vanilla JavaScript  

---

## 🔧 Common Tasks

### Add a New Page
1. Create `src/components/newpage.js`:
```javascript
export async function NewPage() {
    return `<section class="newpage">...</section>`;
}
```

2. Import in `src/app.js`:
```javascript
import { NewPage } from './components/newpage.js';
```

3. Add to routes:
```javascript
const routes = {
    '/': Home,
    '/newpage': NewPage,
    // ... other routes
};
```

4. Add navbar link in `src/components/navbar.js`:
```html
<li class="nav-item">
    <a href="#/newpage" class="nav-link">New Page</a>
</li>
```

### Modify Navigation
Edit `src/components/navbar.js` - the navigation HTML

### Modify Footer
Edit `src/components/footer.js` - the footer HTML

### Update Styling
Edit `styles.css` - all CSS is here (no changes to structure needed)

### Fix a Bug
Check the console for errors:
1. Open DevTools (F12)
2. Check Console tab
3. Look for error messages

---

## 📱 Mobile Menu

The hamburger menu works the same as before:
1. Click the ☰ button on mobile
2. Menu slides out
3. Click a link to close it
4. Works at 768px and below (responsive)

---

## 📝 Forms

### Contact Form
- Validates all fields are filled
- Validates email format
- Shows success message on submit
- No backend integration (placeholder)

To add backend integration, edit `router.js` → `initContactForm()`:
```javascript
// Change this:
setTimeout(() => {
    this.showNotification('Thank you!...', 'success');
}, 1500);

// To this:
fetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify({ name, email, subject, message })
}).then(res => res.json())
  .then(data => this.showNotification('Thank you!', 'success'));
```

---

## 🖼️ Gallery

Click any image to open lightbox. Close by:
- Clicking the X button
- Clicking outside the image
- Pressing Escape key

To add more gallery items, edit `src/components/home.js` or `src/components/gallery.js`:
```html
<div class="gallery-item">
    <div class="gallery-image-wrapper">
        <img src="assets/images/work-10.jpg" alt="Description" class="gallery-image">
        <div class="gallery-overlay">
            <p class="overlay-text">Title</p>
        </div>
    </div>
</div>
```

---

## 🎨 Animations

Animations work automatically:
- Fade-in on scroll (Intersection Observer)
- Page transitions (CSS)
- Hover effects (CSS)

All controlled by CSS in `styles.css` - no code changes needed.

---

## 🔍 Debugging

### Check Router Status
Open browser console and run:
```javascript
console.log(location.hash);  // Current route
```

### Check Component Rendering
In DevTools:
1. Right-click → Inspect
2. Find `<main id="view">` element
3. Should contain the current page's HTML

### Check for Errors
Open DevTools (F12) → Console tab
- Red errors = something broke
- Yellow warnings = deprecations (safe to ignore)

---

## 🌐 Deployment

### Update .htaccess (Apache)
Add to root `.htaccess`:
```apache
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteCond %{REQUEST_FILENAME} !-f
  RewriteCond %{REQUEST_FILENAME} !-d
  RewriteRule ^ index.html [QSA,L]
</IfModule>
```

### Update Nginx config
```nginx
location / {
    try_files $uri $uri/ /index.html;
}
```

### Upload Files
1. Upload all files to your server
2. Ensure the server config is set up (above)
3. Visit your site - all routes should work!

---

## ❓ Troubleshooting

| Problem | Solution |
|---------|----------|
| Links don't work | Check URL format: `#/pagename` |
| Form won't submit | Check console for errors, verify form `id="contactForm"` |
| Images don't appear | Check `assets/images/` folder exists |
| Mobile menu broken | Check window < 768px, verify hamburger exists |
| Page looks broken | Clear browser cache (Ctrl+Shift+Delete) |

---

## 📚 Learn More

- See `MIGRATION_GUIDE.md` for detailed documentation
- Check `src/router.js` for how routing works
- Review component files to understand structure
- Inspect `styles.css` for all styling

---

## 🎉 You're All Set!

Your website is now a modern, fast SPA. All features work the same, but the code is cleaner and more maintainable.

**Questions?** Check the files or MIGRATION_GUIDE.md for answers!
