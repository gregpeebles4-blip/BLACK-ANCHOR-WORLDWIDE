# BLACK-ANCHOR-WORLDWIDE
TATOO STUDIO

## Quick Start

Local preview:
```bash
cd /workspaces/BLACK-ANCHOR-WORLDWIDE
python3 -m http.server 8000
```

Then open http://localhost:8000 in your browser.

## Free Domain & Hosting

### Option 1: GitHub Pages (Recommended)
1. Push to your GitHub repo
2. Enable GitHub Pages in repo Settings → Pages
3. Choose `main` branch as source
4. Get free domain: `yourusername.github.io/BLACK-ANCHOR-WORLDWIDE`

### Option 2: Netlify (Free Custom Domain)
1. Connect repo to Netlify
2. Deploy automatically
3. Get free subdomain: `blackanchor.netlify.app`
4. Use Freenom for free .tk domain and point to Netlify

### Option 3: Vercel (Free Custom Domain)
1. Import repo to Vercel
2. Auto-deploys on push
3. Get free subdomain: `black-anchor.vercel.app`

### Option 4: Cloudflare Pages (Free .pages domain)
1. Connect repo to Cloudflare Pages
2. Deploy with zero config
3. Get free domain: `black-anchor.pages.dev`

## PayPal Booking Setup

This static site supports PayPal checkout through a shared configuration file.

1. Create a PayPal app in the PayPal Developer dashboard.
2. Copy the client ID from your app credentials.
3. Open `/scripts/paypal-config.js` and replace `YOUR_PAYPAL_CLIENT_ID` with your PayPal client ID.
4. Optionally adjust `currency` and `amount` in the same file.

The booking pages load PayPal dynamically, so you only need to edit one file:

```js
window.paypalBookingConfig = {
  clientId: 'YOUR_PAYPAL_CLIENT_ID',
  currency: 'USDT',
  amount: '200.00',
  descriptionPrefix: 'Black Anchor appointment deposit'
};
```

Then open one of the contact pages in your browser and test the PayPal button.
