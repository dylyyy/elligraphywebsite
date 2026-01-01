<!-- ELLIGRAPHY QUICK START GUIDE -->

# Quick Start Guide - elligraphy Website

Get your elligraphy website up and running in minutes!

## Prerequisites

- A code editor (VS Code, Sublime Text, etc.)
- A modern web browser
- Basic familiarity with HTML/CSS/JavaScript

## File Structure

```
elligraphy/
├── index.html              ← Main home page (START HERE)
├── styles.css             ← All styling
├── script.js              ← JavaScript functionality
├── README.md              ← Full documentation
├── IMAGE_SETUP.md         ← Image setup instructions
├── QUICK_START.md         ← This file
└── assets/
    ├── images/            ← Place your gallery images here
    └── fonts/             ← Optional custom fonts
```

## Step 1: Open the Website Locally

### Option A: Using Python (Recommended)

```bash
# Navigate to the elligraphy folder
cd "path/to/elligraphy"

# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000

# Then open browser to: http://localhost:8000
```

### Option B: Using Node.js
```bash
# Install http-server globally (one-time)
npm install -g http-server

# Run server
http-server

# Open browser to: http://localhost:8080
```

### Option C: Using PHP
```bash
php -S localhost:8000

# Open browser to: http://localhost:8000
```

### Option D: Direct File Opening
Simply double-click `index.html` to open in your browser
(Note: Some features may not work without a server)

## Step 2: Add Your Images

1. Create folder: `assets/images/`
2. Add 9 square images: `work-1.jpg` through `work-9.jpg`
3. Or use the placeholder image links from IMAGE_SETUP.md
4. Refresh your browser to see changes

## Step 3: Customize Text

### Update Navigation Brand
In `index.html` (line ~25):
```html
<span class="logo-text">elligraphy</span>
```

### Update Contact Information
Find and replace:
- Email: `hello@elligraphy.com`
- Phone: `(123) 456-7890`
- Hours: Monday - Friday: 10am - 6pm

### Update Service Descriptions
Find service cards around line 250 and update:
- Service titles
- Descriptions
- Pricing

### Update Footer
Scroll to footer section and update:
- Company description
- Social media links
- Contact details

## Step 4: Customize Colors (Optional)

In `styles.css`, update the CSS variables (top of file):

```css
:root {
    --color-primary: #1a1a1a;      /* Main dark color */
    --color-accent: #d4af37;        /* Gold accent */
    --color-accent-rose: #c6a4a4;   /* Rose gold alternative */
}
```

Popular color options:
- **Gold:** `#d4af37` or `#ffd700`
- **Rose Gold:** `#c6a4a4` or `#b76e79`
- **Silver:** `#c0c0c0` or `#e8e8e8`
- **Copper:** `#b87333` or `#d19b3d`

## Step 5: Test on Mobile

### Using Chrome DevTools:
1. Open `index.html` in Chrome
2. Press F12 to open DevTools
3. Click device icon (mobile view)
4. Select different devices to test

### Using Phone Browser:
1. Start local server (Step 1)
2. Find your computer's IP address
3. On phone, go to: `http://YOUR_IP:8000`
4. Test responsiveness and touch interactions

## Step 6: Set Up Forms (Advanced)

Currently forms show demo notifications. For production:

### Using Formspree (No Backend Needed):
```html
<!-- In index.html, update contact form action: -->
<form action="https://formspree.io/f/YOUR_FORM_ID" method="POST">
    <!-- form fields -->
</form>
```

1. Visit https://formspree.io
2. Create new form for your domain
3. Get your form ID
4. Update form action with your ID

### Using Netlify Forms:
```html
<form name="contact" method="POST" netlify>
    <!-- form fields -->
</form>
```

Deploy on Netlify and forms will work automatically!

## Step 7: Deploy to Web

### Option A: Netlify (Easiest)
1. Install Netlify CLI: `npm install -g netlify-cli`
2. Run: `netlify deploy`
3. Follow prompts
4. Your site is live!

### Option B: GitHub Pages
1. Create GitHub repository
2. Push files to `main` branch
3. Go to Settings → Pages
4. Select branch and save
5. Site lives at: `https://username.github.io/repo`

### Option C: Traditional Hosting
1. Purchase domain and hosting
2. Upload files via FTP
3. Update domain settings
4. Done!

### Option D: AWS S3 + CloudFront
1. Create S3 bucket
2. Upload files
3. Enable static website hosting
4. Set up CloudFront for CDN
5. Configure domain

## Common Customizations

### Change Hero Text
In `index.html` around line 85:
```html
<h1 class="hero-title">Your Custom Headline</h1>
<p class="hero-subtitle">Your Subtitle Here</p>
<p class="hero-description">Your description here</p>
```

### Add/Remove Service Cards
Duplicate or remove this block:
```html
<div class="service-card">
    <div class="service-icon">✦</div>
    <h3 class="service-title">Service Name</h3>
    <p class="service-description">Description</p>
    <p class="service-price">Price</p>
</div>
```

### Change Gallery Grid Size
In `styles.css`, modify:
```css
.gallery-grid {
    grid-template-columns: repeat(3, 1fr);  /* Change 3 to 2 or 4 */
    gap: var(--spacing-lg);
}
```

### Update Navigation Links
In `index.html`, modify nav items around line 35:
```html
<li class="nav-item">
    <a href="#section-id" class="nav-link">Link Text</a>
</li>
```

## Troubleshooting

### Images Not Showing
- Check file paths are correct
- Ensure images are in `assets/images/` folder
- Verify image filenames match HTML src attributes
- Check browser console for 404 errors (F12)

### Styling Not Applied
- Clear browser cache (Ctrl+Shift+Delete)
- Hard refresh page (Ctrl+F5)
- Check CSS file is linked in HTML head
- Verify CSS file path is correct

### Mobile Menu Not Working
- Check script.js is linked at bottom of HTML
- Verify JavaScript console for errors (F12)
- Test in different browser

### Form Not Submitting
- Check email format is valid
- Verify all fields are filled
- Check browser console for errors
- Implement backend for real submissions

### Smooth Scrolling Not Working
- Check HTML uses anchor links (#section-id)
- Verify JavaScript is enabled
- Test in different browser

## Browser Compatibility

Tested and working in:
- ✓ Chrome 90+
- ✓ Firefox 88+
- ✓ Safari 14+
- ✓ Edge 90+
- ✓ Mobile Safari (iOS 12+)
- ✓ Chrome Mobile (Android 8+)

## Performance Tips

1. **Optimize Images:**
   - Use 600x600px for gallery
   - Compress to <500KB each
   - Consider WebP format

2. **Enable Caching:**
   - Set cache headers on server
   - Browser caches CSS/JS files

3. **Minimize Resources:**
   - No external frameworks needed
   - All CSS and JS included
   - Lightweight and fast

4. **Use CDN (Optional):**
   - Serves images from nearest location
   - Faster global load times

## SEO Optimization

Add meta tags to `index.html` head:
```html
<meta name="description" content="Professional calligraphy and engraving services">
<meta name="keywords" content="calligraphy, engraving, custom gifts">
<meta property="og:title" content="elligraphy - Custom Calligraphy & Engraving">
<meta property="og:description" content="Professional custom engraving services">
<meta property="og:image" content="https://yoursite.com/path/to/image.jpg">
```

Update Open Graph tags with your actual content and URL.

## Next Steps

1. **Add More Pages:**
   - Create `pages/gallery.html` for full gallery
   - Create `pages/about.html` for full about page
   - Create `pages/contact.html` for contact form

2. **Add E-commerce:**
   - Integrate Shopify
   - Add payment processing
   - Implement shopping cart

3. **Analytics:**
   - Add Google Analytics
   - Track user behavior
   - Monitor performance

4. **Content:**
   - Add blog section
   - Share portfolio pieces
   - Build SEO

## Help & Resources

- **Full Documentation:** See README.md
- **Image Setup:** See IMAGE_SETUP.md
- **Contact Support:** hello@elligraphy.com
- **Code Questions:** Check script.js comments

## Version History

- **v1.0.0** (Jan 2026) - Initial release
  - Home page complete
  - Responsive design
  - JavaScript interactivity
  - Mobile menu
  - Contact form
  - Gallery grid

---

**Happy building! 🎨**

For detailed documentation, see README.md
