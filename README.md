# Price Hide Chrome Extension

An elegant, modular, and performance-oriented Google Chrome extension to hide prices on retail platforms, specifically supporting **Amazon.com**, **Amazon.in**, and **Myntra.com**. 

The extension is designed to run instantly at page load (`document_start`) to prevent price flicker, providing a clean and bias-free shopping/browsing experience.

---

## 🚀 Features

- **No Price Flicker**: Injects custom stylesheet overrides immediately at `document_start` before the body renders, preventing prices from flashing on screen.
- **Support for Multiple Platforms**: Pre-configured with selector patterns for:
  - Amazon US (`amazon.com`)
  - Amazon India (`amazon.in`)
  - Myntra (`myntra.com`)
- **Modern Popup UI**: Beautifully highlights when a supported retail site is active, and provides toggles for each site individually.
- **Modular and Extensible**: Add new sites or update selectors easily in a centralized configuration.

---

## 📁 Repository Structure

```
price-hide/
├── manifest.json      # Chrome extension manifest (v3)
├── config.js          # Shared site configuration & CSS selectors
├── content.js         # Content script executing on matched pages
├── popup.html         # HTML layout for the toolbar popup
├── popup.css          # Premium, modern CSS styling for the popup
├── popup.js           # Interactive script driving the popup UI
└── icons/
    └── icon.svg       # Extension vector icon
```

---

## 🛠️ Installation

To install and test this extension locally in your Chrome browser:

1. **Clone or download** this repository.
2. Open Google Chrome and navigate to `chrome://extensions/`.
3. Enable **Developer mode** using the toggle switch in the top-right corner.
4. Click the **Load unpacked** button in the top-left.
5. Select the `price-hide` directory containing `manifest.json`.

---

## 🧩 Configuration & Customization

The extension is designed with modularity in mind. Adding support for new websites is straightforward.

### Adding a New Site

1. **Update selectors in `config.js`**: Add a new configuration block to the `SITES_CONFIG` array containing the CSS selectors for the prices:
   ```javascript
   {
     id: "new_site",
     name: "New Site Name",
     domainPattern: "newsite.com",
     selectors: [
       ".price-class-name",
       "#price-id"
     ]
   }
   ```
2. **Add match pattern to `manifest.json`**: Register the site under `content_scripts[0].matches` so the content script is allowed to run on it:
   ```json
   "matches": [
     "*://*.amazon.com/*",
     "*://*.amazon.in/*",
     "*://*.myntra.com/*",
     "*://*.newsite.com/*"
   ]
   ```

---

## 🎨 Tech Stack & Architecture

- **Manifest V3**: Using modern extension standards.
- **Vanilla JS**: Lightweight, highly performant scripts without external dependencies.
- **CSS Style Injections**: Applies custom elements to the page DOM dynamically on load and listens to real-time configuration changes via `chrome.storage.onChanged`.
