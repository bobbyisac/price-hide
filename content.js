/**
 * Content script for Price Hider extension.
 * Injected automatically on matching pages.
 * Runs at document_start to prevent price flicker.
 */

(function () {
  let styleElement = null;

  // Identify if current website matches any config
  const currentSite = SITES_CONFIG.find(site => {
    const host = window.location.hostname;
    return host === site.domainPattern || host.endsWith('.' + site.domainPattern);
  });

  if (!currentSite) return;

  // Initial check
  chrome.storage.local.get(currentSite.id, (result) => {
    // Default to false if not yet set in storage
    const isEnabled = !!result[currentSite.id];
    updatePriceVisibility(isEnabled);
  });

  // Listen for setting toggles in real-time
  chrome.storage.onChanged.addListener((changes, areaName) => {
    if (areaName === 'local' && changes[currentSite.id] !== undefined) {
      const isEnabled = !!changes[currentSite.id].newValue;
      updatePriceVisibility(isEnabled);
    }
  });

  /**
   * Inject or remove the style element containing price-hiding rules
   * @param {boolean} shouldHide 
   */
  function updatePriceVisibility(shouldHide) {
    if (shouldHide) {
      if (!styleElement) {
        styleElement = document.createElement('style');
        styleElement.id = 'price-hide-styles';
        
        // Form the CSS selector rule to hide all matching price tags
        const selectorString = currentSite.selectors.join(',\n');
        
        styleElement.textContent = `
          /* Hide the actual elements */
          ${selectorString} {
            display: none !important;
            visibility: hidden !important;
            opacity: 0 !important;
            height: 0 !important;
            width: 0 !important;
            overflow: hidden !important;
          }
        `;
        
        // Append style block to document element immediately
        // (document.head might not be loaded yet at document_start)
        (document.head || document.documentElement).appendChild(styleElement);
      }
    } else {
      if (styleElement) {
        styleElement.remove();
        styleElement = null;
      }
    }
  }
})();
