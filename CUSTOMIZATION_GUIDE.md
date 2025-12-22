# 🎨 Portfolio Customization Guide

## Quick Reference for M. Sriharshini

### 📝 How to Update Content

#### 1. Personal Information
**File**: `src/components/Hero.jsx`
- Line 20-21: Update your name
- Line 22: Update your title/role
- Line 23-27: Update your description

#### 2. About Section
**File**: `src/components/About.jsx`
- Lines 9-29: Update your professional summary
- Line 33-51: Update stats (CGPA, internships count, etc.)

#### 3. Projects
**File**: `src/components/Projects.jsx`
- Lines 7-32: Update project details
- Add new projects by copying the object structure

#### 4. Skills
**File**: `src/components/Skills.jsx`
- Lines 7-14: Update skills by category
- Add/remove categories as needed

#### 5. Experience
**File**: `src/components/Experience.jsx`
- Lines 7-52: Update work experience and internships
- Add new experiences by copying the object structure

---

## 🎨 Customizing Visual Effects

### Change Purple Color
**File**: `src/index.css`
```css
:root {
  --primary-purple: #8B5CF6;  /* Change this */
  --secondary-purple: #A855F7; /* Change this */
}
```

### Disable Custom Cursor
**File**: `src/App.jsx`
- Comment out line: `<CustomCursor />`

### Disable Floating Shapes
**File**: `src/App.jsx`
- Comment out line: `<FloatingShapes />`

### Disable Particle Background
**File**: `src/App.jsx`
- Comment out line: `<AnimatedBackground />`

---

## 📸 Adding Images

### Profile Picture
1. Add image to: `public/images/profile.jpg`
2. Update in `src/components/Hero.jsx`:
```jsx
<img src="/images/profile.jpg" alt="Profile" />
```

### Project Screenshots
1. Add images to: `public/images/projects/`
2. Update in `src/components/Projects.jsx`:
```jsx
image: '/images/projects/project-name.jpg'
```

---

## 🚀 Deployment Commands

### Local Development
```bash
npm run dev
# Opens at: http://localhost:5173
```

### Build for Production
```bash
npm run build
# Creates 'dist' folder
```

### Deploy to Vercel (Recommended)
```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel

# Production deployment
vercel --prod
```

### Deploy to Netlify
1. Go to netlify.com
2. Drag & drop the `dist` folder
3. Done!

---

## 🔧 Common Tasks

### Add a New Section
1. Create component: `src/components/NewSection.jsx`
2. Create styles: `src/components/NewSection.css`
3. Import in `src/App.jsx`
4. Add to render: `<NewSection />`

### Change Font
**File**: `index.html`
- Update Google Fonts link
- Update CSS font-family in `src/index.css`

### Add Social Media Link
**File**: `src/components/Hero.jsx` and `src/components/Contact.jsx`
- Add new social link with icon

---

## 📱 Testing Responsiveness

### Browser DevTools
1. Press F12
2. Click device icon (Ctrl+Shift+M)
3. Test different screen sizes

### Common Breakpoints
- Mobile: 375px, 425px
- Tablet: 768px
- Desktop: 1024px, 1440px

---

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 5173
netstat -ano | findstr :5173
taskkill /PID [process_id] /F
```

### Dependencies Issue
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors
```bash
# Check for syntax errors
npm run build
# Fix reported errors
```

---

## 📚 Resources

- **React Docs**: https://react.dev
- **Vite Docs**: https://vitejs.dev
- **CSS Tricks**: https://css-tricks.com
- **MDN Web Docs**: https://developer.mozilla.org

---

## 💡 Tips

1. **Save Often**: Vite auto-reloads on save
2. **Test Mobile**: Always check mobile view
3. **Use Console**: F12 → Console for debugging
4. **Backup**: Commit to Git regularly
5. **Optimize Images**: Use compressed images for faster loading

---

**Need Help?** Contact msriharshini06@gmail.com
