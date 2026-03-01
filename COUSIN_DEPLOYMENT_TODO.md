# 🚀 AsiaByLocals Next.js Deployment TODO

**For:** Your cousin
**Goal:** Deploy the Next.js migration to production
**GitHub Repo:** https://github.com/mohdbilal2000/asiabylocals-next

---

## ✅ Deployment Checklist

### STEP 1: Create Vercel Project (5 min)
- [ ] Go to https://vercel.com/dashboard
- [ ] Click "Add New" → "Project"
- [ ] Click "Import Git Repository"
- [ ] Select `mohdbilal2000/asiabylocals-next`
- [ ] Click "Import"
- [ ] Framework: Next.js (auto-detected)
- [ ] Root Directory: `./` (default)
- [ ] Click "Deploy"

### STEP 2: Set Environment Variables (2 min)
**In Vercel → Project Settings → Environment Variables**

Add these for **Production, Preview, AND Development**:

```
NEXT_PUBLIC_API_URL=https://asiabylocals-backend.onrender.com
API_URL=https://asiabylocals-backend.onrender.com
NEXT_PUBLIC_SITE_URL=https://www.asiabylocals.com
```

Then click "Deploy" again (or redeploy)

### STEP 3: Wait for Build (3-5 min)
- [ ] Watch the build progress on Vercel dashboard
- [ ] Look for ✅ "Deployment Successful"
- [ ] Note the Vercel preview URL (e.g., `asiabylocals-next-xyz.vercel.app`)

### STEP 4: Test Vercel Preview (5 min)
**Open the preview URL and test:**
- [ ] Homepage loads (http://preview-url/)
- [ ] City page loads (http://preview-url/india/agra)
- [ ] Authority page loads (http://preview-url/india/agra/taj-mahal)
- [ ] Can open tourist login modal
- [ ] Can click wishlist icon
- [ ] No console errors (F12 → Console tab)

### STEP 5: Configure Custom Domain (10 min)
**In Vercel → Project → Settings → Domains**

- [ ] Click "Add Domain"
- [ ] Enter: `asiabylocals.com`
- [ ] Click "Add"
- [ ] Follow DNS instructions (Vercel will show them)
- [ ] Update DNS at your domain registrar:
  ```
  asiabylocals.com    CNAME → cname.vercel.com
  www.asiabylocals.com CNAME → cname.vercel.com
  ```
- [ ] Wait for green checkmark (5-30 minutes)

### STEP 6: Verify Live Deployment (5 min)
- [ ] Open https://www.asiabylocals.com in browser
- [ ] Homepage loads
- [ ] City page works: https://www.asiabylocals.com/india/agra
- [ ] Authority page works: https://www.asiabylocals.com/india/agra/taj-mahal
- [ ] Check SSL certificate (🔒 in address bar)

### STEP 7: Test Core Functionality (10 min)
- [ ] Try searching/filtering tours on city page
- [ ] Click "Add to Wishlist" (opens login modal)
- [ ] Try tourist login/signup flow
- [ ] Check that tours load from backend API
  - If 0 tours: Backend may not have data or API may be down
  - Contact backend team to verify API is running

### STEP 8: Submit Sitemap to Google (5 min)
- [ ] Go to https://search.google.com/search-console
- [ ] Add property: https://www.asiabylocals.com
- [ ] Go to Sitemaps section
- [ ] Submit: https://www.asiabylocals.com/sitemap.xml
- [ ] Check indexing status (may take 24-48 hours)

### STEP 9: Monitor First 24 Hours (Ongoing)
- [ ] Check Vercel dashboard for errors
- [ ] Monitor Google Search Console for crawl errors
- [ ] Check Core Web Vitals
- [ ] Test on mobile: https://www.asiabylocals.com

### STEP 10: Final Sign-Off
- [ ] ✅ Production deployment complete
- [ ] ✅ Domain configured
- [ ] ✅ SSL working
- [ ] ✅ Sitemap submitted
- [ ] ✅ No critical errors

---

## 📞 Troubleshooting

### If DNS doesn't work after 30 min:
- Flush DNS cache on your machine
- Try from different network/VPN
- Contact Vercel support (support.vercel.com)

### If tours show "0 tours available":
- Backend API might be down or sleeping (Render free tier)
- Ask backend team to wake up the service
- Verify API endpoint: https://asiabylocals-backend.onrender.com/api/public/tours

### If you see "Module not found" errors:
- Go to Vercel → Deployments
- Redeploy the previous successful build
- Contact development team

### If domain DNS fails:
- Verify DNS records at domain registrar
- Wait 24-48 hours for DNS propagation
- Use https://dnschecker.org to verify

---

## 📊 Success Indicators

✅ When deployment is complete, you should see:
- Green checkmark on Vercel deployment
- HTTPS working (🔒 lock icon)
- Homepage loads in < 2 seconds
- City pages show tours (when backend is running)
- Google Search Console shows sitemap is indexed

---

## 🔗 Important Links

- **GitHub Repo:** https://github.com/mohdbilal2000/asiabylocals-next
- **Vercel Dashboard:** https://vercel.com/dashboard
- **Google Search Console:** https://search.google.com/search-console
- **Backend API:** https://asiabylocals-backend.onrender.com
- **Live Site:** https://www.asiabylocals.com

---

## ⏱️ Total Time: ~30-45 minutes

(Plus 24-48 hours for DNS propagation and Google indexing)

---

**Questions?** Check `DEPLOYMENT_CHECKLIST.md` or `MIGRATION_SUMMARY.md` in the GitHub repo for more details.

**Good luck! 🚀**
