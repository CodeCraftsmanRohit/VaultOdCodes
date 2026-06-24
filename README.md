# Editkaro.in Portfolio Website

A modern, interactive portfolio webpage showcasing the work of Editkaro.in - a professional video editing and social media marketing agency.

## 🎯 Features

- **Responsive Design**: Fully optimized for mobile, tablet, and desktop viewing
- **Interactive Filtering**: Filter portfolio items by category (Short-form, Long-form, Gaming, Football, eCommerce, Documentary, Color Grading, Anime, Ads)
- **Video Lightbox**: Click on any portfolio item to view videos in a modal
- **Smooth Animations**: Modern CSS animations and transitions
- **Mobile Navigation**: Hamburger menu for mobile devices
- **Hero Section**: Eye-catching landing section with call-to-action
- **About Section**: Company information with statistics
- **Contact Section**: Multiple contact options (Email, WhatsApp, Instagram)

## 📁 Project Structure

```
editkaro-portfolio/
│
├── index.html          # Main HTML file
├── style.css           # Styling and animations
├── script.js           # Interactive functionality
└── README.md           # Project documentation
```

## 🎨 Categories Included

1. Short-form Videos
2. Long-form Videos
3. Gaming Videos
4. Football Edits
5. eCommerce Ads
6. Documentary Style
7. Color Grading
8. Anime Videos
9. Ads

## 🚀 Deployment Options

### Option 1: GitHub Pages (Recommended)

1. Create a new repository on GitHub
2. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/yourusername/editkaro-portfolio.git
   git push -u origin main
   ```
3. Go to repository Settings → Pages
4. Select "main" branch as source
5. Your site will be live at: `https://yourusername.github.io/editkaro-portfolio`

### Option 2: Netlify

1. Create account at [Netlify](https://netlify.com)
2. Drag and drop the project folder
3. Your site will be live instantly with a custom URL

### Option 3: Vercel

1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts
4. Your site will be deployed automatically

### Option 4: Simple HTTP Server (Local Testing)

```bash
# Using Python 3
python -m http.server 8000

# Using Node.js
npx http-server

# Using PHP
php -S localhost:8000
```

Then open: `http://localhost:8000`

## 💡 Customization Tips

### Adding Real Videos

Replace the sample video URLs in `script.js`:

```javascript
const videoUrls = [
    'https://www.youtube.com/embed/YOUR_VIDEO_ID',
    // Add more video IDs
];
```

### Changing Colors

Modify CSS variables in `style.css`:

```css
:root {
    --primary-color: #ff6b6b;
    --secondary-color: #4ecdc4;
    --dark-bg: #1a1a2e;
    --light-bg: #16213e;
}
```

### Adding More Portfolio Items

Copy a portfolio item block in `index.html` and modify:

```html
<div class="portfolio-item" data-category="your-category">
    <div class="portfolio-card">
        <!-- Card content -->
    </div>
</div>
```

## 🛠️ Technologies Used

- HTML5
- CSS3 (Flexbox, Grid, Animations)
- Vanilla JavaScript
- Font Awesome Icons
- Unsplash Images (placeholder images)

## 📱 Browser Compatibility

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🎥 Demo Video Reference

Check out this example: [Portfolio Design Reference](https://www.youtube.com/watch?v=5O0YDHiosD0)

## 📧 Contact

For customizations or inquiries about Editkaro.in services:
- Email: contact@editkaro.in
- WhatsApp: +1234567890
- Instagram: @editkaro.in

## 📝 License

This project is created as part of VaultofCodes mini project assignment.

---

**Created with ❤️ for Editkaro.in**
