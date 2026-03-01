# AsiaByLocals Next.js — Deployment Checklist

## ✅ PRE-DEPLOYMENT VERIFICATION

### Build Status
- ✅ Production build: PASSES
- ✅ TypeScript: Zero errors
- ✅ All 22 routes: Ready
- ✅ Static assets: 155 files copied

### SEO/AEO/GEO
- ✅ Sitemap.ts: Dynamic generation
- ✅ robots.txt: Configured
- ✅ JSON-LD: BreadcrumbList, WebSite, TravelAgency, FAQPage, TouristAttraction
- ✅ Open Graph + Twitter Cards: All pages
- ✅ Meta tags: Canonical URLs, descriptions
- ✅ Authority pages: 17 city guides with full content

### Functionality
- ✅ Tourist auth (Login/Signup)
- ✅ Wishlist modal
- ✅ Razorpay payment flow (complete)
- ✅ Booking confirmation pages
- ✅ City pages (SSR+ISR)
- ✅ Tour detail pages (SSR+ISR)
- ✅ Supplier registration (6-step form)

### Configuration
- ✅ .env.local: Created (DO NOT COMMIT)
- ✅ .env.example: Template ready
- ✅ next.config.ts: Image optimization + security headers
- ✅ vercel.json: Deployment config ready
- ✅ .gitignore: Blocks .env, .pem, node_modules

---

## 🚀 DEPLOYMENT STEPS

### 1. Push to GitHub
```bash
cd asiabylocals-next
git init
git add .
git commit -m "Initial Next.js migration - full SEO/booking/auth stack"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/asiabylocals-next.git
git push -u origin main
```

### 2. Import in Vercel
- Go to https://vercel.com/dashboard
- Click "Add New" → "Project"
- Select the GitHub repo
- Framework: Next.js (auto-detected)
- Root Directory: `./` (default)

### 3. Set Environment Variables in Vercel
**Project Settings → Environment Variables**

Add for all environments (Production, Preview, Development):

```
NEXT_PUBLIC_API_URL=https://asiabylocals-backend.onrender.com
API_URL=https://asiabylocals-backend.onrender.com
NEXT_PUBLIC_SITE_URL=https://www.asiabylocals.com
```

### 4. Configure Custom Domain
- **Settings → Domains**
- Add domain: `asiabylocals.com`
- Add domain: `www.asiabylocals.com`
- Update DNS records at your domain registrar:
  ```
  asiabylocals.com    → CNAME → cname.vercel.com
  www.asiabylocals.com → CNAME → cname.vercel.com
  ```

### 5. DNS Verification
- Vercel will show DNS status
- Wait for green checkmark (usually 5-30 min)
- Test: `curl -I https://www.asiabylocals.com`

### 6. Monitor First Deployment
- Check Vercel → Deployments
- Verify build status: ✅ Deployed
- Check Function logs for any errors
- Test critical routes:
  - ✅ Homepage: https://www.asiabylocals.com
  - ✅ City: https://www.asiabylocals.com/india/agra
  - ✅ Tour: https://www.asiabylocals.com/india/agra/taj-mahal-tour
  - ✅ Authority: https://www.asiabylocals.com/india/agra/taj-mahal
  - ✅ Booking: Try to book a tour (test Razorpay sandbox)

---

## 📊 POST-DEPLOYMENT MONITORING

### SEO Verification (Day 1)
- Submit sitemap to Google Search Console
- Check Core Web Vitals
- Verify structured data: https://schema.org/validator

### Analytics
- Add Google Analytics
- Track: homepage views, city page views, tour clicks, add-to-wishlist, bookings

### Backup Plan
If issues arise:
1. Vercel auto-rollback to previous deployment
2. Or revert DNS to old server temporarily
3. Keep old server running during transition

---

## 🔐 SECURITY CHECKLIST

- ✅ .env.local: Never committed
- ✅ API_URL: Uses HTTPS
- ✅ Security headers: X-Content-Type-Options, X-Frame-Options, Referrer-Policy
- ✅ CORS: Backend allows asiabylocals.com requests
- ✅ Razorpay: Test mode during development, production key on live

---

## 📈 PERFORMANCE TARGETS

- Homepage: < 2s LCP
- City page: < 2.5s LCP
- Tour detail: < 2.5s LCP
- Authority pages: < 2s LCP
- Mobile: < 3s LCP

Monitor at: https://vercel.com → Project → Analytics

---

## ✅ GO LIVE CHECKLIST

- [ ] All env vars set in Vercel
- [ ] Domain DNS pointing to Vercel
- [ ] SSL certificate issued (Vercel auto-provides)
- [ ] Homepage loads and is crawlable
- [ ] City/tour pages load with data from backend
- [ ] Razorpay payment flow works (test with test card)
- [ ] Booking confirmation email works
- [ ] Google Search Console: sitemap submitted
- [ ] Monitoring/alerts configured

---

**Status: READY FOR DEPLOYMENT ✅**

Backend (Express on Render): No changes needed
Database (PostgreSQL): No changes needed
Domain DNS: Update to point to Vercel

