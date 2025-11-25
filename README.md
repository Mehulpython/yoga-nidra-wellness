# Yoga Nidra Wellness Platform

A beautiful, modern website for Yoga Nidra teaching and Ayurvedic wellness consulting. This platform combines visual storytelling, video content, membership management, luxury retreat bookings, and Ayurvedic treatment offerings—all designed with a premium aesthetic inspired by contemporary wellness brands.

## 🎯 Overview

This is a comprehensive wellness platform featuring:
- **Yoga Nidra** - Guided sleep and meditation practices
- **Ayurvedic Consultations** - Personalized wellness assessments
- **Luxury Retreats** - Transformative retreat experiences
- **Membership Plans** - Subscription-based access to content
- **Video Library** - Netflix-style vlog grid with categorized content
- **Treatment Menu** - Curated Ayurvedic therapies and wellness services

## ✨ Key Features

### 1. **Hero Section with Om Symbol**
- Stunning parallax background imagery
- Large animated Om symbol (18rem on desktop, scales responsively)
- Floating animation with golden glow effect
- Compelling headline: "Yoga Nidra - Visual Journey of Transformation"

### 2. **Yoga Nidra Vlog Section**
- **Netflix-style grid layout** with featured video and regular cards
- 9+ video library with YouTube integration (working video links)
- **Category filtering** system:
  - All Videos
  - Morning Sessions
  - Meditation
  - Pilates
  - Wellness
- Featured video with detailed description and CTAs
- Play icon overlays with hover animations
- Responsive grid that adapts to screen size

### 3. **Gallery Section**
- **Masonry layout** with mixed-size image cards
- Beautiful yoga and nature photography from Unsplash
- Hover effects revealing titles with gradient overlays
- Touch-optimized for mobile devices
- Parallax-inspired background interactions

### 4. **Journey Section**
- Left-aligned narrative content
- Three highlighted story elements with icons:
  - 🎬 Visual Storytelling
  - 🧘 Expert Guidance
  - 🌍 Global Community
- Right-aligned featured image with professional photography

### 5. **Image Gallery with Masonry Layout**
- Mixed-size grid items (small, medium, large)
- 6 high-quality yoga and wellness images
- Hover animations with scale and shadow effects
- "Yoga Through the Lens" storytelling section

### 6. **Featured Sessions**
- 3 signature retreat packages with background images:
  - 7-Day Yoga Retreat
  - Weekend Wellness Escape
  - Advanced Yoga Immersion
- Duration and level information
- Description and benefits
- Direct booking buttons

### 7. **Transformation Stories (Testimonials)**
- **Full-height testimonial cards** with background images
- 3 compelling transformation stories:
  - Sarah's Journey
  - James' Experience
  - Emma's Transformation
- Text overlay with gradient effect
- Video icon and inspiring quotes

### 8. **Luxury Retreats Section (Elena Brower Inspired)**
- **3 premium retreat packages**:
  - **Himalayan Yoga Nidra Retreat** - $1,899 (March 15-22)
  - **Coastal Wellness Escape** - $1,599 (April 5-12)
  - **Mountain Meditation Intensive** - $2,299 (May 10-17)
- Detailed retreat information:
  - Location and dates
  - Participant limits
  - Comprehensive descriptions
  - What's included notes
  - Early bird discounts (10%)
- Large retreat card images with hover lift effects
- "Apply Now" buttons for each retreat

### 9. **Membership & Classes Section (Melissa Wood Health Inspired)**
- **3 membership tiers**:
  - **Monthly** - $19/month (unlimited on-demand)
  - **Annual** - $179/year (best value, 25% savings)
  - **Premium** - $49/month (exclusive access)
- Featured tier highlighting with accent color
- Detailed feature lists for each tier
- **Live Classes Schedule**:
  - 6 weekly live group sessions
  - Time, level, and instructor information
  - "Join Live" buttons
  - Schedule cards with color-coded timing
- **On-Demand Library**:
  - 6 practice categories
  - 1,000+ total classes
  - Interactive category browse
- **Why Choose Us** section with 4 key benefits

### 10. **Booking Form & Contact Section**
- Modern contact section with gradient background
- Booking form fields:
  - Name and email
  - Session dropdown selector
  - Date picker
  - Message textarea
- Contact information box with:
  - Email address
  - Physical location
  - Social media links
- Form validation and submission handling via JavaScript

### 11. **Ayurveda Treatment Menu** (`ayurveda-treatments.html`)
- **10 luxurious Ayurvedic treatments**:
  - Signature Abhyanga Massage
  - Deep Tissue Vishesh
  - Elevated Vitality Nasya
  - Radiant Energy Udvartana
  - Nourish & Restore (Abhyanga + Shirodhara)
  - Revitalize & Release (Vishesh + Shirodhara)
  - Radiant Transcendence (Udvartana + Shirodhara)
  - Love Therapy (Lakshmi & Roses)
  - The Gentle Unwind (Kosha Yojana)
  - Mother Baby Prenatal
- Each treatment includes:
  - Lush description (Surya Spa-style language)
  - Beautiful background imagery
  - Key benefits highlighted
  - Multiple duration and pricing options
  - Direct booking buttons
- Alternating layout (desktop) for visual interest
- Royal Ayurveda aesthetic

### 12. **Ayurveda Consultations** (`ayurveda-consultations.html`)
- **5 consultation program types**:
  - Comprehensive Ayurvedic Assessment ($375 | 60 min)
  - Wellness Follow-Up Sessions ($175 | 30 min)
  - Dosha Yoga Program (custom pricing)
  - Panchakarma Planning ($450 | 90 min)
  - Fasting Culture Biomarker Consultation ($225 | 30 min)
- Each consultation card features:
  - Purpose and benefits
  - Highlight list of key offerings
  - Duration, format, and pricing
  - Booking buttons
- "Your Consultation Journey" 5-step process visualization
- Beautiful consultation-focused imagery

## 🎨 Design & Aesthetics

### Color Palette
- **Primary**: #2c2c2c (Deep charcoal)
- **Accent**: #d4a574 (Golden/beige - Mycelium inspired)
- **Light Background**: #f5f1ed (Warm cream)
- **Neutral**: #f9f6f3 (Soft beige)
- **Text**: #333, #555, #666 (Varying depths)

### Design Patterns
- **Parallax scrolling** on hero and featured sections
- **Hover animations** with lift, scale, and shadow effects
- **Gradient overlays** on images for text legibility
- **CSS Grid layouts** for responsive design
- **Smooth transitions** (0.3s cubic-bezier)
- **Box shadows** for depth and elevation
- **Typography**: Clean, modern sans-serif (Segoe UI, Tahoma, Geneva)

### Responsive Breakpoints
- **Desktop**: Full layouts (1024px+)
- **Tablet**: 768px-1024px (adjusted grids)
- **Mobile**: Below 768px (single column layouts)
- **Small Mobile**: 480px and below (compact spacing)

## 📱 Technical Features

### Frontend Architecture
- **HTML5** semantic markup
- **CSS3** with:
  - CSS Grid and Flexbox layouts
  - Media queries for responsive design
  - CSS animations and transitions
  - CSS variables for consistent styling
- **Vanilla JavaScript** (no frameworks):
  - Smooth scroll navigation
  - Form handling and validation
  - Event listeners for interactivity
  - Vlog category filtering
  - YouTube embed integration

### Performance Optimizations
- Unsplash image URLs (high-quality, fast CDN)
- Optimized image sizing with query parameters
- Smooth scroll behavior for better UX
- Lazy-loaded images where applicable
- Minimal JavaScript for fast execution

### Files Structure
```
/
├── index.html                    # Main home page
├── ayurveda-treatments.html      # Treatment menu page
├── ayurveda-consultations.html   # Consultations page
├── style.css                     # Main stylesheet (1450+ lines)
├── ayurveda.css                  # Ayurveda pages styling
├── script.js                     # JavaScript functionality
└── README.md                     # This file
```

## 🔗 Navigation

### Main Menu Links
1. **Gallery** - Visual storytelling section
2. **Journey** - Transformation narrative
3. **Retreats** - Luxury retreat packages
4. **Ayurveda** - Treatment menu & consultations
5. **Membership** - Subscription plans
6. **Book** - Contact and booking form

### Page-Specific Navigation
- Ayurveda pages include breadcrumb navigation
- Links between treatment menu and consultation pages
- Back links to main website

## 📝 How to Customize

### Update Content
1. **Edit `index.html`** to change:
   - Main heading and tagline
   - Hero description
   - Vlog titles and YouTube video IDs
   - Retreat details and pricing
   - Membership features
   - Consultation offerings
   - Contact information

2. **Edit Ayurveda Pages**:
   - Update treatment names and descriptions in `ayurveda-treatments.html`
   - Update consultation types in `ayurveda-consultations.html`
   - Modify pricing and durations as needed

3. **Update Images**:
   - Replace Unsplash URLs with your own image URLs
   - Update image paths in all HTML files
   - Maintain aspect ratios for best results

4. **Update Styles**:
   - Edit `style.css` for main site styling
   - Edit `ayurveda.css` for Ayurveda page styling
   - Use CSS variables for easy color/font changes

### Add New Content
- Add new vlog cards by copying existing structure
- Add new retreat packages following the card pattern
- Add new membership tiers in the tiers section
- Create new consultation types using the existing card layout

### Deployment

#### Local Development
```bash
python -m http.server 8000 --directory .
# Access at http://localhost:8000
```

#### AWS S3 Deployment
1. Upload all files to S3 bucket
2. Enable static website hosting
3. Set bucket policy for public read access
4. Configure CloudFront for HTTPS (optional)
5. Point custom domain to S3 endpoint or CloudFront

#### Alternative Hosting
- **Netlify** (automatic deployments from Git)
- **Vercel** (optimized static hosting)
- **GitHub Pages** (free hosting with Git integration)
- Traditional web hosting (cPanel, etc.)

### 🐙 GitHub Pages Deployment (Complete Guide)

GitHub Pages is a **free** service that lets you host your website directly from a GitHub repository. Perfect for static websites like yours!

#### Prerequisites
- GitHub account (free at https://github.com)
- Git installed on your computer
- Your website files ready

#### Step 1: Create a GitHub Account
1. Go to https://github.com/signup
2. Enter your email, create a password
3. Choose username (this will be part of your URL)
4. Complete verification
5. Choose free plan

#### Step 2: Create a New Repository
1. Log in to GitHub
2. Click the **"+"** icon (top right) → **New Repository**
3. **Repository name**: 
   - For personal site: `yourusername.github.io`
   - For project site: `yoga-nidra-wellness`
4. **Description**: "Yoga Nidra & Ayurveda Wellness Platform"
5. Select **Public** (required for free hosting)
6. ✓ Check "Initialize with README" (optional)
7. Click **Create Repository**

#### Step 3: Install Git (if not already installed)

**Windows**:
1. Download from https://git-scm.com/download/win
2. Run installer, accept defaults
3. Open PowerShell and verify:
   ```bash
   git --version
   ```

**Mac**:
```bash
brew install git
```

**Linux**:
```bash
sudo apt-get install git
```

#### Step 4: Configure Git
Open PowerShell and run:
```bash
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"
```

#### Verify Your Git Configuration

After setting up Git, you can confirm your configuration is correct:

**Check individual settings**:
```bash
# View your configured name
git config --global user.name

# View your configured email
git config --global user.email

# View your Git version
git --version
```

**View all global configuration**:
```bash
git config --global --list
```

**Expected Output**:
```
user.name=Your Name
user.email=your.email@example.com
core.editor=notepad
```

**Confirm Git is working properly**:
```bash
git config --global --get user.name
git config --global --get user.email
```

If both return your information, you're properly configured! ✓

**Troubleshooting Configuration Issues**:

| Issue | Solution |
|-------|----------|
| No output when checking config | Run setup again with `git config --global user.name "Your Name"` |
| Wrong name/email | Reconfigure with correct details |
| Can't find git command | Reinstall Git, ensure it's in PATH |
| Permission denied errors | Use Administrator PowerShell |

#### Step 5: Upload Your Website to GitHub

**Option A: Using Git Commands (Recommended)**

1. **Create a folder for your project** (if not already in one):
   ```bash
   mkdir yoga-nidra-website
   cd yoga-nidra-website
   ```

2. **Copy all your website files** into this folder:
   - index.html
   - ayurveda-treatments.html
   - ayurveda-consultations.html
   - style.css
   - ayurveda.css
   - script.js
   - README.md

3. **Initialize git repository**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Yoga Nidra website"
   ```

4. **Add your GitHub repository as remote**:
   ```bash
   git remote add origin https://github.com/yourusername/yoga-nidra-wellness.git
   git branch -M main
   ```

5. **Push to GitHub**:
   ```bash
   git push -u origin main
   ```
   (You'll be prompted for GitHub credentials)

**Option B: Using GitHub Desktop (Graphical)**

1. Download from https://desktop.github.com
2. Install and log in with GitHub account
3. Click "File" → "Add local repository"
4. Select your website folder
5. Click "Publish repository"
6. Name it `yoga-nidra-wellness`
7. Make it public
8. Click "Publish Repository"

#### Step 6: Enable GitHub Pages

1. Go to your repository on GitHub
2. Click **Settings** (top right)
3. Scroll left sidebar to find **Pages**
4. Under "Source", select **Deploy from a branch**
5. Under "Branch", select:
   - Branch: `main`
   - Folder: `/ (root)`
6. Click **Save**

#### Step 7: Wait for Deployment

1. GitHub will automatically deploy your site (takes 1-2 minutes)
2. You'll see a blue checkmark ✓ when it's done
3. Your site will be live at:
   ```
   https://yourusername.github.io/yoga-nidra-wellness
   ```
   OR (if using personal repo name):
   ```
   https://yourusername.github.io
   ```

#### Step 8: Test Your Website

1. Click the link provided in the Pages section
2. Test all pages:
   - Main page (index.html)
   - Ayurveda Treatments
   - Ayurveda Consultations
3. Check all links and buttons work
4. Test on mobile device

#### Step 9: Connect Custom Domain (Optional)

If you have your own domain (e.g., `yoganidra.com`):

1. Buy domain from registrar (GoDaddy, Namecheap, Google Domains, etc.)
2. Go to GitHub Pages settings
3. Under "Custom domain", enter your domain
4. Click **Save**
5. Follow registrar's instructions to point domain to GitHub Pages:
   - Update DNS records to:
     ```
     A records: 185.199.108.153
               185.199.109.153
               185.199.110.153
               185.199.111.153
     ```
   - OR create CNAME record pointing to `yourusername.github.io`

6. GitHub will automatically provision HTTPS certificate (takes 5-10 minutes)

#### Making Updates to Your Website

**After Initial Setup:**

1. **Make changes locally**:
   - Edit HTML/CSS files
   - Test in browser (python -m http.server 8000)

2. **Commit and push changes**:
   ```bash
   git add .
   git commit -m "Update treatment descriptions"
   git push
   ```

3. **GitHub automatically redeploys** (takes 1-2 minutes)

#### Useful Git Commands

```bash
# Check status
git status

# View commit history
git log

# Undo last commit
git reset --soft HEAD~1

# Force push (careful!)
git push --force

# Pull latest changes (if editing on GitHub)
git pull
```

#### GitHub Pages Benefits

✅ **Free forever** - No cost hosting  
✅ **Fast & reliable** - Served from GitHub's CDN  
✅ **HTTPS by default** - Secure connection  
✅ **Custom domain** - Use your own domain name  
✅ **Version control** - Track all changes  
✅ **Easy updates** - Just push to update  
✅ **No server maintenance** - GitHub handles it  
✅ **Perfect for static sites** - Ideal for your website  

#### Troubleshooting

| Problem | Solution |
|---------|----------|
| Site not showing up | Wait 2-3 minutes, clear browser cache |
| 404 errors on subpages | Ensure all file paths are correct in HTML |
| HTTPS not working | Wait 10 minutes, ensure domain is configured correctly |
| Changes not appearing | Do `git push` and hard refresh browser (Ctrl+Shift+R) |
| Can't push to GitHub | Check git credentials, ensure remote is set correctly |

#### Example: Complete Deployment Workflow

```bash
# 1. Navigate to your project
cd c:\Users\mehul\Website

# 2. Initialize git (first time only)
git init
git add .
git commit -m "Initial commit"

# 3. Add GitHub repository
git remote add origin https://github.com/yourusername/yoga-nidra-wellness.git
git branch -M main

# 4. Push to GitHub
git push -u origin main

# 5. Later, after making changes...
git add .
git commit -m "Update membership pricing"
git push

# Your site is now live and will auto-update!
```

---

## 🚀 Getting Started

1. **Local Preview**:
   ```bash
   cd c:\Users\mehul\Website
   python -m http.server 8000 --directory .
   ```
   Then visit `http://localhost:8000`

2. **Customize Your Content**:
   - Edit HTML files to update text/images
   - Modify CSS files for styling changes
   - Update video IDs for your YouTube content

3. **Test Responsiveness**:
   - Open browser DevTools (F12)
   - Test on desktop, tablet, and mobile views
   - Check all links and forms work correctly

4. **Deploy to Production**:
   - Choose your hosting platform
   - Upload files following platform instructions
   - Set up custom domain (if applicable)

## 📊 Page Sections Overview

| Section | Purpose | Key Features |
|---------|---------|--------------|
| Hero | Introduction | Om symbol, parallax, main CTA |
| Vlog | Content library | Video grid, filtering, YouTube |
| Gallery | Visual storytelling | Masonry layout, hover effects |
| Journey | Brand narrative | Story highlights, imagery |
| Image Grid | Photo showcase | Mixed sizes, responsive |
| Sessions | Retreat highlights | 3 featured packages |
| Testimonials | Social proof | 3 transformation stories |
| Retreats | Luxury packages | 3 retreat cards, details |
| Membership | Subscriptions | 3 tiers, live classes, library |
| Consultations | Booking flow | Contact form, info boxes |
| Ayurveda Pages | Treatments/Consultations | Luxury descriptions, pricing |

## 🎓 Learning Resources

- **CSS Grid**: [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Grid_Layout)
- **Flexbox**: [CSS-Tricks](https://css-tricks.com/snippets/css/a-guide-to-flexbox/)
- **Responsive Design**: [Google Developers](https://developers.google.com/web/fundamentals/design-and-ux/responsive)
- **JavaScript DOM**: [MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model)

## 📄 License

This website template is open for personal and commercial use. Modify as needed for your wellness practice.

## ✉️ Support

For questions or modifications:
1. Review the HTML structure
2. Check CSS styling in style.css and ayurveda.css
3. Verify JavaScript functionality in script.js
4. Test on multiple devices and browsers

---

**Version**: 2.0 (Yoga Nidra + Ayurveda Edition)  
**Last Updated**: November 2025  
**Status**: Production Ready
