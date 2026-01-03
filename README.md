# Harsh Prajapati - Portfolio Website

A modern, animated portfolio website built with Next.js, React, and Tailwind CSS.

## 🚀 Features

- **Modern UI/UX**: Clean, minimal design with smooth animations
- **Dark/Light Mode**: Toggle between themes with persistent preference
- **Fully Responsive**: Optimized for all devices and screen sizes
- **Performance Optimized**: Fast load times and smooth interactions
- **SEO Friendly**: Proper meta tags and semantic HTML
- **Smooth Animations**: Framer Motion powered animations
- **Interactive Sections**: Hero, About, Skills, Experience, Projects, Education, Contact

## 🛠️ Tech Stack

- **Framework**: Next.js 15
- **UI Library**: React 18
- **Styling**: Tailwind CSS + Custom CSS
- **Animations**: Framer Motion
- **Icons**: React Icons

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/HarshPrajapati564/Harsh-Portfolio
cd harsh-prajapati-portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
├── app/
│   ├── layout.js          # Root layout with theme provider
│   └── page.js            # Main page component
├── components/
│   ├── Navbar.js          # Navigation bar
│   ├── Hero.js            # Hero section
│   ├── About.js           # About section
│   ├── Skills.js          # Skills section
│   ├── Experience.js      # Work experience
│   ├── Projects.js        # Projects showcase
│   ├── Education.js       # Education & certifications
│   ├── Contact.js         # Contact form
│   └── Footer.js          # Footer
├── context/
│   └── ThemeContext.js    # Dark/light theme context
├── styles/
│   └── globals.css        # Global styles and animations
└── public/                # Static assets
```

## 🗺️ Roadmap

### ✅ Phase 0: Completed (Current State)
- [x] Basic portfolio structure with all core sections
- [x] Dark/Light theme toggle with persistent preference
- [x] Responsive design for all screen sizes
- [x] Smooth animations using Framer Motion
- [x] Navigation bar with smooth scrolling
- [x] Hero section with animated introduction
- [x] About section
- [x] Skills showcase
- [x] Experience timeline
- [x] Projects gallery
- [x] Education & certifications
- [x] Contact form
- [x] Footer component

### 🚧 Phase 1: Short-term Improvements (In Progress)
- [ ] **Contact Form Functionality**
  - [ ] Integrate form submission backend (EmailJS, Formspree, or custom API)
  - [ ] Add form validation and error handling
  - [ ] Implement success/error notifications
  - [ ] Add reCAPTCHA for spam protection

- [ ] **Performance Optimization**
  - [ ] Image optimization with Next.js Image component
  - [ ] Lazy loading for components
  - [ ] Code splitting optimization
  - [ ] Add loading states and skeletons

- [ ] **SEO Enhancements**
  - [ ] Add proper meta tags and Open Graph tags
  - [ ] Implement structured data (JSON-LD)
  - [ ] Add sitemap.xml
  - [ ] Create robots.txt
  - [ ] Add canonical URLs

- [ ] **Content Management**
  - [ ] Replace placeholder images with actual project screenshots
  - [ ] Update all personal information and links
  - [ ] Add real project URLs and GitHub links
  - [ ] Complete education and experience details

### 🎯 Phase 2: Medium-term Enhancements
- [ ] **Interactive Features**
  - [ ] Add blog section with MDX support
  - [ ] Implement project filtering by category/technology
  - [ ] Add search functionality for projects
  - [ ] Create downloadable resume PDF

- [ ] **Analytics & Tracking**
  - [ ] Integrate Google Analytics or Plausible
  - [ ] Add heatmap tracking (optional)
  - [ ] Implement contact form analytics
  - [ ] Track project view counts

- [ ] **Accessibility Improvements**
  - [ ] Add ARIA labels and roles
  - [ ] Improve keyboard navigation
  - [ ] Add skip-to-content link
  - [ ] Ensure WCAG 2.1 AA compliance
  - [ ] Add focus indicators

- [ ] **Testing**
  - [ ] Write unit tests for components
  - [ ] Add integration tests
  - [ ] Implement E2E tests with Playwright/Cypress
  - [ ] Set up CI/CD pipeline

### 🚀 Phase 3: Long-term Features
- [ ] **Advanced Features**
  - [ ] Multi-language support (i18n)
  - [ ] Add testimonials/recommendations section
  - [ ] Implement dark mode variants (multiple themes)
  - [ ] Add particle effects or animated background
  - [ ] Create admin dashboard for content management

- [ ] **Backend Integration**
  - [ ] Set up database for dynamic content
  - [ ] Create API endpoints for projects/experience
  - [ ] Implement user authentication (if needed)
  - [ ] Add CMS integration (Sanity, Contentful, or Strapi)

- [ ] **Enhanced Animations**
  - [ ] Add scroll-triggered animations
  - [ ] Implement parallax effects
  - [ ] Create custom cursor effects
  - [ ] Add page transition animations

- [ ] **Social Integration**
  - [ ] Add social media feed integration
  - [ ] Implement GitHub activity widget
  - [ ] Add recent blog posts from external sources
  - [ ] Create social sharing buttons

### 🔮 Phase 4: Future Considerations
- [ ] **Progressive Web App (PWA)**
  - [ ] Add service worker
  - [ ] Implement offline support
  - [ ] Create app manifest
  - [ ] Add push notifications (optional)

- [ ] **Advanced Portfolio Features**
  - [ ] Add video portfolio section
  - [ ] Implement 3D elements with Three.js
  - [ ] Create interactive project demos
  - [ ] Add case study pages for major projects

- [ ] **Community & Engagement**
  - [ ] Add comments section (if blog is added)
  - [ ] Implement newsletter subscription
  - [ ] Create RSS feed
  - [ ] Add social proof widgets

- [ ] **DevOps & Infrastructure**
  - [ ] Set up automated deployments
  - [ ] Configure CDN for static assets
  - [ ] Implement monitoring and error tracking (Sentry)
  - [ ] Add performance monitoring

---

**Note**: This roadmap is flexible and can be adjusted based on priorities and requirements. Contributions and suggestions are welcome!

## 🎨 Customization

- Update personal information in respective component files
- Modify colors in `tailwind.config.js`
- Adjust animations in `styles/globals.css`
- Add/remove projects in `components/Projects.js`

## 📝 License

This project is open source and available under the MIT License.

## 👤 Author

**Harsh Prajapati**
- LinkedIn: https://www.linkedin.com/in/harsh-prajapati-21981723b/
- GitHub: https://github.com/HarshPrajapati564

---

Built with ❤️ using Next.js

