# Strawberry 🍓 Website

A responsive static landing page for Strawberry 🍓, built with HTML, CSS and vanilla JavaScript. No build step or paid hosting is required.

## Run locally

Open `index.html` in a browser.

## Configure official links

Edit `site-config.js` and add the official Strawberry Discord bot invite URL. The support server is already configured.

```js
window.STRAWBERRY_SITE_CONFIG = {
  inviteUrl: "YOUR_OFFICIAL_INVITE_URL",
  supportUrl: "https://discord.gg/aEdBBJcaFv"
};
```

The invite button stays inactive until the real bot invite URL is configured.

## Deploy with Netlify

1. Import this GitHub repository in Netlify.
2. Select the `main` branch.
3. Leave the build command empty.
4. Set the publish directory to `.`.
5. Deploy.

This is a static site and does not require a Node.js server.
