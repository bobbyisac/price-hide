/**
 * Shared Configuration for Price Hider Extension
 * 
 * To add a new site, append a new configuration object to the SITES_CONFIG array.
 * Remember to also add the match pattern of the new site to manifest.json content_scripts matches.
 */
const SITES_CONFIG = [
  {
    id: "amazon_us",
    name: "Amazon.com",
    domainPattern: "amazon.com",
    selectors: [
      ".a-price",
      ".a-color-price",
      ".sw-price-block",
      "#corePriceDisplay_desktop_feature_div",
      "#corePrice_feature_div",
      "#price_inside_buybox",
      ".p13n-sc-price",
      "#sc-subtotal-amount-activeCart",
      "#sc-subtotal-amount-buybox",
      ".sc-product-price",
      ".sc-price",
      ".a-size-medium.a-color-price",
      ".a-size-base.a-color-price",
      ".price-characteristic",
      ".price-mantissa",
      ".a-price-symbol"
    ]
  },
  {
    id: "amazon_in",
    name: "Amazon.in",
    domainPattern: "amazon.in",
    selectors: [
      ".a-price",
      ".a-color-price",
      ".sw-price-block",
      "#corePriceDisplay_desktop_feature_div",
      "#corePrice_feature_div",
      "#price_inside_buybox",
      ".p13n-sc-price",
      "#sc-subtotal-amount-activeCart",
      "#sc-subtotal-amount-buybox",
      ".sc-product-price",
      ".sc-price",
      ".a-size-medium.a-color-price",
      ".a-size-base.a-color-price",
      ".price-characteristic",
      ".price-mantissa",
      ".a-price-symbol"
    ]
  },
  {
    id: "myntra",
    name: "Myntra",
    domainPattern: "myntra.com",
    selectors: [
      ".product-discountedPrice",
      ".product-strike",
      ".product-price",
      ".product-discountPercentage",
      ".pdp-price",
      ".pdp-discount",
      ".pdp-mrp",
      ".pdp-selling-price",
      ".item-price",
      ".item-discount",
      ".item-price-strike",
      ".price-info-discount",
      ".price-detail-base"
    ]
  }
];
