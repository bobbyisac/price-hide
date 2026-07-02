/**
 * Popup Script for Price Hider Extension
 * Dynamically builds the UI based on shared config.js
 */

document.addEventListener('DOMContentLoaded', async () => {
  const sitesListContainer = document.getElementById('sites-list');
  const activeTabBanner = document.getElementById('active-tab-banner');
  const activeSiteText = document.getElementById('active-site-text');

  // Clear loading state
  sitesListContainer.innerHTML = '';

  // Get active tab domain to check if we should highlight a site row
  let activeTabHost = '';
  try {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (tab && tab.url) {
      const url = new URL(tab.url);
      activeTabHost = url.hostname;
    }
  } catch (error) {
    console.error('Failed to get active tab hostname:', error);
  }

  // Retrieve current settings from storage
  const storageKeys = SITES_CONFIG.map(site => site.id);
  chrome.storage.local.get(storageKeys, (settings) => {
    let matchedSiteId = null;

    SITES_CONFIG.forEach(site => {
      // If setting is not defined, default to false
      const isEnabled = !!settings[site.id];
      const isCurrentTabSite = activeTabHost === site.domainPattern || activeTabHost.endsWith('.' + site.domainPattern);

      if (isCurrentTabSite) {
        matchedSiteId = site.id;
      }

      // Create list item card
      const card = document.createElement('div');
      card.className = `site-row ${isCurrentTabSite ? 'highlighted' : ''}`;
      
      card.innerHTML = `
        <div class="site-info">
          <div class="site-name-container">
            <span class="site-name">${escapeHtml(site.name)}</span>
            ${isCurrentTabSite ? '<span class="site-badge">Active</span>' : ''}
          </div>
          <span class="site-domain">${escapeHtml(site.domainPattern)}</span>
        </div>
        <label class="switch">
          <input type="checkbox" id="toggle-${site.id}" ${isEnabled ? 'checked' : ''}>
          <span class="slider"></span>
        </label>
      `;

      sitesListContainer.appendChild(card);

      // Handle toggle changes
      const toggleInput = card.querySelector(`#toggle-${site.id}`);
      toggleInput.addEventListener('change', (event) => {
        const checked = event.target.checked;
        chrome.storage.local.set({ [site.id]: checked }, () => {
          if (chrome.runtime.lastError) {
            console.error(`Error saving toggle state for ${site.id}:`, chrome.runtime.lastError);
          }
        });
      });
    });

    // Update active tab banner if current tab is a supported site
    if (matchedSiteId) {
      const matchedSite = SITES_CONFIG.find(s => s.id === matchedSiteId);
      activeSiteText.textContent = `Active on ${matchedSite.name}`;
      activeTabBanner.classList.remove('hidden');
    } else {
      activeTabBanner.classList.add('hidden');
    }
  });

  /**
   * Helper to escape HTML and prevent cross-site scripting (XSS)
   * @param {string} str 
   * @returns {string}
   */
  function escapeHtml(str) {
    return str.replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
              .replace(/"/g, '&quot;')
              .replace(/'/g, '&#039;');
  }
});
