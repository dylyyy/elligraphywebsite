<!-- ELLIGRAPHY IMAGE SETUP GUIDE -->

# Image Placeholder Guide

This file documents how to set up images for the elligraphy website.

## Image Locations

All images should be placed in: `assets/images/`

## Required Images for Gallery

The home page features a 3x3 gallery grid. You need 9 images:

1. **work-1.jpg** - Engraved Wine Glass
2. **work-2.jpg** - Jewelry Box Engraving
3. **work-3.jpg** - Wedding Invitations
4. **work-4.jpg** - Personalized Pen Sets
5. **work-5.jpg** - Mirror Engraving
6. **work-6.jpg** - Leather Monogramming
7. **work-7.jpg** - Personalized Keychains
8. **work-8.jpg** - Photo Frame Engraving
9. **work-9.jpg** - Watch Box Engraving

## Image Specifications

- **Format:** JPG, PNG, or WebP
- **Size:** Recommend 600x600px minimum for gallery
- **Quality:** High resolution (150+ DPI for prints)
- **Aspect Ratio:** Square (1:1) for consistent gallery grid
- **File Size:** Optimize to <500KB each for web

## Placeholder Alternatives

If you don't have actual images, you can use placeholder services:

### Option 1: Lorem Picsum (Recommended)
Replace image paths with:
```html
<img src="https://picsum.photos/600/600?random=1" alt="Custom engraved wine glass">
<img src="https://picsum.photos/600/600?random=2" alt="Jewelry box engraving">
<!-- etc. -->
```

### Option 2: Placeholder.com
```html
<img src="https://via.placeholder.com/600x600?text=Work+1" alt="Custom engraved wine glass">
```

### Option 3: UI Faces for Product Images
Use free stock photo sites like:
- Unsplash: https://unsplash.com
- Pexels: https://pexels.com
- Pixabay: https://pixabay.com

Search for:
- "engraved glasses"
- "jewelry engraving"
- "calligraphy"
- "personalized gifts"

## Upload Steps

1. Create folder structure:
   ```
   elligraphy/
   └── assets/
       └── images/
           ├── work-1.jpg
           ├── work-2.jpg
           ├── ... (through work-9.jpg)
   ```

2. Place your images in `assets/images/`

3. Update image src paths in `index.html` if using different filenames

4. Test by opening `index.html` in a browser

## Image Optimization

### Using ImageOptim (Mac) or FileOptimizer (Windows):
1. Reduce file sizes without losing quality
2. Remove unnecessary metadata
3. Improves page load speed

### Using FFmpeg for batch processing:
```bash
# Resize images to 600x600
for file in *.jpg; do
  ffmpeg -i "$file" -vf scale=600:600 "assets/images/$file"
done
```

### Using ImageMagick:
```bash
mogrify -resize 600x600 -quality 85 *.jpg
```

## WebP Format (Optional but Recommended)

Convert images to WebP for better compression:

```bash
# Using cwebp tool
cwebp input.jpg -o input.webp -q 80

# Or use online converter at https://cloudconvert.com/
```

Then update HTML to support both formats:
```html
<picture>
  <source srcset="assets/images/work-1.webp" type="image/webp">
  <img src="assets/images/work-1.jpg" alt="Engraved wine glass">
</picture>
```

## Responsive Images (Advanced)

For better performance on different devices:

```html
<img 
  srcset="
    assets/images/work-1-small.jpg 400w,
    assets/images/work-1-medium.jpg 600w,
    assets/images/work-1-large.jpg 1000w
  "
  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
  src="assets/images/work-1.jpg" 
  alt="Engraved wine glass"
>
```

## Testing Images

1. **Browser DevTools:**
   - Open DevTools (F12)
   - Go to Network tab
   - Check image load times and sizes

2. **Lighthouse Audit:**
   - Run Lighthouse in Chrome DevTools
   - Check image optimization suggestions

3. **WebP Support Check:**
   - https://caniuse.com/webp
   - All modern browsers support it

## Gallery Grid Display

Current CSS creates a responsive grid:
- **Desktop (1200px+):** 3 columns
- **Tablet (768px+):** 2 columns  
- **Mobile (below 768px):** 1 column

Images maintain 1:1 aspect ratio with object-fit: cover

## Lazy Loading (Future Enhancement)

To enable lazy loading, update HTML:
```html
<img 
  loading="lazy"
  src="assets/images/work-1.jpg" 
  alt="Engraved wine glass"
>
```

Modern browsers will automatically defer offscreen images.

## Additional Images to Add Later

- **Hero Background:** Optional hero section background image
- **About Section:** Team photo or workspace image
- **Logo/Icon:** elligraphy logo for branding
- **Favicon:** Browser tab icon

## File Naming Convention

Keep files organized:
- **Gallery:** `work-1.jpg`, `work-2.jpg`, etc.
- **Team:** `team-1.jpg`, `team-2.jpg`
- **Featured:** `featured-1.jpg`, `featured-2.jpg`
- **UI:** `logo.png`, `icon-*.svg`

---

For questions about image setup, refer to the main README.md file.
