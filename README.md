# Kira Music Website

A responsive static landing page for Kira Music, built with HTML, CSS and vanilla JavaScript. No build step or paid hosting is required.

## Run locally

Open `index.html` in a browser.

## Configure official links

Edit `site-config.js` and add the real Kira Music Discord invite and support server URLs:

```js
window.KIRA_SITE_CONFIG = {
  inviteUrl: "YOUR_OFFICIAL_INVITE_URL",
  supportUrl: "YOUR_OFFICIAL_SUPPORT_URL"
};
```

The invite and support buttons stay inactive until real links are configured.

## Deploy with Netlify

1. Import this GitHub repository in Netlify.
2. Select the `main` branch.
3. Leave the build command empty.
4. Set the publish directory to `.`.
5. Deploy.

This is a static site and does not require a Node.js server.
