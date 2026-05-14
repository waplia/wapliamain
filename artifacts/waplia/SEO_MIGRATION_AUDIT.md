# Waplia SEO Migration Audit

> **Generated:** `node scripts/generate-seo-audit.mjs` from
> `src/data/canonical.ts`, `src/data/blogIndex.ts` and
> `src/data/redirects.ts`. Re-run after any taxonomy change.

This document maps **every** public URL of the new Replit Waplia build
to its counterpart on the live `waplia.com` site so we can replace the
production website without losing organic traffic.

**Total inventoried URLs:** 336
(10 static + 5 legal + 77 services + 16 industries + 94 trending + 16 hire + 13 portfolio + 105 blog)

## Status legend

- **same** — slug is identical to live waplia.com; no redirect needed.
- **301** — slug differs from live; an entry exists in
  `src/data/redirects.ts` and the deployment layer (Cloudflare /
  Netlify / Nginx) MUST issue a 301 from the legacy URL to the new one.
- **platform 301** — same content, but the new build standardises the
  URL prefix differently to the live site. Should be enforced as a
  catch-all rule in the platform redirect config rather than per-URL.
- **new** — page does not exist on live waplia.com. Pure new canonical.
- **discontinued** — page exists on live waplia.com but is intentionally
  not carried forward (none currently — every taxonomy slug from the
  legacy import is preserved).

## How redirects are managed

The single source of truth for non-trivial redirects is
`src/data/redirects.ts`. When deploying, the redirect map should be
exported into the deployment platform's redirect rules
(Cloudflare Pages `_redirects`, Netlify `netlify.toml`,
Nginx `rewrite`, etc.). The wildcard rules at the bottom of this
document handle the remaining cases (trailing slash, www, https, blog
URL prefix).

## URL inventory

### Static / marketing pages

| New build URL | Live waplia.com URL | Status | Recommended canonical | Notes |
| --- | --- | --- | --- | --- |
| `/` | `/` | same | `https://waplia.com/` |  |
| `/about` | `/about` | same | `https://waplia.com/about` |  |
| `/services` | `/services` | same | `https://waplia.com/services` |  |
| `/industries` | `/industries` | same | `https://waplia.com/industries` |  |
| `/trending-solutions` | `/trending-solutions` | same | `https://waplia.com/trending-solutions` |  |
| `/hire-developers` | `/hire-developers` | same | `https://waplia.com/hire-developers` |  |
| `/portfolio` | `/portfolio` | same | `https://waplia.com/portfolio` |  |
| `/blog` | `/blog` | same | `https://waplia.com/blog` |  |
| `/contact` | `/contact` | same | `https://waplia.com/contact` |  |
| `/career` | `/careers` | **301** | `https://waplia.com/career` | Legacy `/careers` -> `/career` (see redirects.ts) |

### Legal pages

| New build URL | Live waplia.com URL | Status | Recommended canonical | Notes |
| --- | --- | --- | --- | --- |
| `/privacy-policy` | `/privacy-policy` | same | `https://waplia.com/privacy-policy` |  |
| `/terms-and-conditions` | `/terms-and-conditions` | same | `https://waplia.com/terms-and-conditions` |  |
| `/refund-policy` | `/refund-policy` | same | `https://waplia.com/refund-policy` |  |
| `/disclaimer` | `/disclaimer` | same | `https://waplia.com/disclaimer` |  |
| `/cookie-policy` | `/cookie-policy` | same | `https://waplia.com/cookie-policy` |  |

### Services (77 URLs)

All slugs in `SERVICE_GROUPS` (see `src/data/canonical.ts`) are 1:1 with `https://waplia.com/services/<slug>`. The Notes column is the parent service group used in the navbar mega menu.

| New build URL | Live waplia.com URL | Status | Recommended canonical | Notes |
| --- | --- | --- | --- | --- |
| `/services/mobile-application-development` | `/services/mobile-application-development` | same | `https://waplia.com/services/mobile-application-development` | Mobile App Development |
| `/services/iphone-app-development` | `/services/iphone-app-development` | same | `https://waplia.com/services/iphone-app-development` | Mobile App Development |
| `/services/android-app-development` | `/services/android-app-development` | same | `https://waplia.com/services/android-app-development` | Mobile App Development |
| `/services/hybrid-app-development` | `/services/hybrid-app-development` | same | `https://waplia.com/services/hybrid-app-development` | Mobile App Development |
| `/services/native-mobile-app-development` | `/services/native-mobile-app-development` | same | `https://waplia.com/services/native-mobile-app-development` | Mobile App Development |
| `/services/react-native-development` | `/services/react-native-development` | same | `https://waplia.com/services/react-native-development` | Mobile App Development |
| `/services/ipad-app-development` | `/services/ipad-app-development` | same | `https://waplia.com/services/ipad-app-development` | Mobile App Development |
| `/services/mobile-app-design-services` | `/services/mobile-app-design-services` | same | `https://waplia.com/services/mobile-app-design-services` | Mobile App Development |
| `/services/wearable-app-development` | `/services/wearable-app-development` | same | `https://waplia.com/services/wearable-app-development` | Mobile App Development |
| `/services/progressive-web-apps-development` | `/services/progressive-web-apps-development` | same | `https://waplia.com/services/progressive-web-apps-development` | Mobile App Development |
| `/services/custom-software-development` | `/services/custom-software-development` | same | `https://waplia.com/services/custom-software-development` | Software Development |
| `/services/software-product-development` | `/services/software-product-development` | same | `https://waplia.com/services/software-product-development` | Software Development |
| `/services/enterprise-product-development-solution` | `/services/enterprise-product-development-solution` | same | `https://waplia.com/services/enterprise-product-development-solution` | Software Development |
| `/services/saas-application-development` | `/services/saas-application-development` | same | `https://waplia.com/services/saas-application-development` | Software Development |
| `/services/application-maintenance-and-support` | `/services/application-maintenance-and-support` | same | `https://waplia.com/services/application-maintenance-and-support` | Software Development |
| `/services/software-testing-services` | `/services/software-testing-services` | same | `https://waplia.com/services/software-testing-services` | Software Development |
| `/services/low-code-development` | `/services/low-code-development` | same | `https://waplia.com/services/low-code-development` | Software Development |
| `/services/medical-device-software-development` | `/services/medical-device-software-development` | same | `https://waplia.com/services/medical-device-software-development` | Software Development |
| `/services/web-development-services` | `/services/web-development-services` | same | `https://waplia.com/services/web-development-services` | Web Development |
| `/services/web-development-consulting-services` | `/services/web-development-consulting-services` | same | `https://waplia.com/services/web-development-consulting-services` | Web Development |
| `/services/custom-web-development` | `/services/custom-web-development` | same | `https://waplia.com/services/custom-web-development` | Web Development |
| `/services/web-design-company` | `/services/web-design-company` | same | `https://waplia.com/services/web-design-company` | Web Development |
| `/services/web-portal-development` | `/services/web-portal-development` | same | `https://waplia.com/services/web-portal-development` | Web Development |
| `/services/business-website-development` | `/services/business-website-development` | same | `https://waplia.com/services/business-website-development` | Web Development |
| `/services/ecommerce-development-services` | `/services/ecommerce-development-services` | same | `https://waplia.com/services/ecommerce-development-services` | Web Development |
| `/services/wordpress-development-company` | `/services/wordpress-development-company` | same | `https://waplia.com/services/wordpress-development-company` | Web Development |
| `/services/magento-development` | `/services/magento-development` | same | `https://waplia.com/services/magento-development` | Web Development |
| `/services/shopify-app-development-services` | `/services/shopify-app-development-services` | same | `https://waplia.com/services/shopify-app-development-services` | Web Development |
| `/services/full-stack-development` | `/services/full-stack-development` | same | `https://waplia.com/services/full-stack-development` | Full Stack Development |
| `/services/php-development` | `/services/php-development` | same | `https://waplia.com/services/php-development` | Full Stack Development |
| `/services/laravel-development` | `/services/laravel-development` | same | `https://waplia.com/services/laravel-development` | Full Stack Development |
| `/services/codeigniter-development` | `/services/codeigniter-development` | same | `https://waplia.com/services/codeigniter-development` | Full Stack Development |
| `/services/cakephp-development` | `/services/cakephp-development` | same | `https://waplia.com/services/cakephp-development` | Full Stack Development |
| `/services/django-development` | `/services/django-development` | same | `https://waplia.com/services/django-development` | Full Stack Development |
| `/services/python-development` | `/services/python-development` | same | `https://waplia.com/services/python-development` | Full Stack Development |
| `/services/nodejs-development` | `/services/nodejs-development` | same | `https://waplia.com/services/nodejs-development` | Full Stack Development |
| `/services/angularjs-development` | `/services/angularjs-development` | same | `https://waplia.com/services/angularjs-development` | Full Stack Development |
| `/services/vuejs-development` | `/services/vuejs-development` | same | `https://waplia.com/services/vuejs-development` | Full Stack Development |
| `/services/meanstack-development` | `/services/meanstack-development` | same | `https://waplia.com/services/meanstack-development` | Full Stack Development |
| `/services/golang-development` | `/services/golang-development` | same | `https://waplia.com/services/golang-development` | Full Stack Development |
| `/services/ai-development` | `/services/ai-development` | same | `https://waplia.com/services/ai-development` | AI & Machine Learning |
| `/services/ai-consulting-services` | `/services/ai-consulting-services` | same | `https://waplia.com/services/ai-consulting-services` | AI & Machine Learning |
| `/services/generative-ai-development-services` | `/services/generative-ai-development-services` | same | `https://waplia.com/services/generative-ai-development-services` | AI & Machine Learning |
| `/services/machine-learning-development` | `/services/machine-learning-development` | same | `https://waplia.com/services/machine-learning-development` | AI & Machine Learning |
| `/services/deep-learning-development-company` | `/services/deep-learning-development-company` | same | `https://waplia.com/services/deep-learning-development-company` | AI & Machine Learning |
| `/services/neural-network-development` | `/services/neural-network-development` | same | `https://waplia.com/services/neural-network-development` | AI & Machine Learning |
| `/services/natural-language-processing-services` | `/services/natural-language-processing-services` | same | `https://waplia.com/services/natural-language-processing-services` | AI & Machine Learning |
| `/services/predictive-analytics-services` | `/services/predictive-analytics-services` | same | `https://waplia.com/services/predictive-analytics-services` | AI & Machine Learning |
| `/services/chatgpt-integration-services` | `/services/chatgpt-integration-services` | same | `https://waplia.com/services/chatgpt-integration-services` | AI & Machine Learning |
| `/services/web3-development` | `/services/web3-development` | same | `https://waplia.com/services/web3-development` | Blockchain & Web3 |
| `/services/smart-contract-development` | `/services/smart-contract-development` | same | `https://waplia.com/services/smart-contract-development` | Blockchain & Web3 |
| `/services/nft-marketplace-development` | `/services/nft-marketplace-development` | same | `https://waplia.com/services/nft-marketplace-development` | Blockchain & Web3 |
| `/services/metaverse-development` | `/services/metaverse-development` | same | `https://waplia.com/services/metaverse-development` | Blockchain & Web3 |
| `/services/cryptocurrency-development` | `/services/cryptocurrency-development` | same | `https://waplia.com/services/cryptocurrency-development` | Blockchain & Web3 |
| `/services/crypto-exchange-development` | `/services/crypto-exchange-development` | same | `https://waplia.com/services/crypto-exchange-development` | Blockchain & Web3 |
| `/services/ethereum-development` | `/services/ethereum-development` | same | `https://waplia.com/services/ethereum-development` | Blockchain & Web3 |
| `/services/binance-smart-chain-development` | `/services/binance-smart-chain-development` | same | `https://waplia.com/services/binance-smart-chain-development` | Blockchain & Web3 |
| `/services/polygon-blockchain-development` | `/services/polygon-blockchain-development` | same | `https://waplia.com/services/polygon-blockchain-development` | Blockchain & Web3 |
| `/services/cardano-blockchain-development` | `/services/cardano-blockchain-development` | same | `https://waplia.com/services/cardano-blockchain-development` | Blockchain & Web3 |
| `/services/solana-blockchain-development` | `/services/solana-blockchain-development` | same | `https://waplia.com/services/solana-blockchain-development` | Blockchain & Web3 |
| `/services/hyperledger-blockchain-development` | `/services/hyperledger-blockchain-development` | same | `https://waplia.com/services/hyperledger-blockchain-development` | Blockchain & Web3 |
| `/services/ico-development` | `/services/ico-development` | same | `https://waplia.com/services/ico-development` | Blockchain & Web3 |
| `/services/digital-marketing-services` | `/services/digital-marketing-services` | same | `https://waplia.com/services/digital-marketing-services` | Marketing, Cloud & Enterprise |
| `/services/seo-services` | `/services/seo-services` | same | `https://waplia.com/services/seo-services` | Marketing, Cloud & Enterprise |
| `/services/web-hosting-services` | `/services/web-hosting-services` | same | `https://waplia.com/services/web-hosting-services` | Marketing, Cloud & Enterprise |
| `/services/iot-application-development-services` | `/services/iot-application-development-services` | same | `https://waplia.com/services/iot-application-development-services` | Marketing, Cloud & Enterprise |
| `/services/fintech-software-development` | `/services/fintech-software-development` | same | `https://waplia.com/services/fintech-software-development` | Marketing, Cloud & Enterprise |
| `/services/banking-software-development` | `/services/banking-software-development` | same | `https://waplia.com/services/banking-software-development` | Marketing, Cloud & Enterprise |
| `/services/payment-software-solutions` | `/services/payment-software-solutions` | same | `https://waplia.com/services/payment-software-solutions` | Marketing, Cloud & Enterprise |
| `/services/financial-fraud-detection-software-development` | `/services/financial-fraud-detection-software-development` | same | `https://waplia.com/services/financial-fraud-detection-software-development` | Marketing, Cloud & Enterprise |
| `/services/pos-development-solution` | `/services/pos-development-solution` | same | `https://waplia.com/services/pos-development-solution` | Marketing, Cloud & Enterprise |
| `/services/crm-development-solution` | `/services/crm-development-solution` | same | `https://waplia.com/services/crm-development-solution` | Marketing, Cloud & Enterprise |
| `/services/business-intelligence-development` | `/services/business-intelligence-development` | same | `https://waplia.com/services/business-intelligence-development` | Marketing, Cloud & Enterprise |
| `/services/hr-management-software-development` | `/services/hr-management-software-development` | same | `https://waplia.com/services/hr-management-software-development` | Marketing, Cloud & Enterprise |
| `/services/supply-chain-management-software-development` | `/services/supply-chain-management-software-development` | same | `https://waplia.com/services/supply-chain-management-software-development` | Marketing, Cloud & Enterprise |
| `/services/asset-tracking-software-development` | `/services/asset-tracking-software-development` | same | `https://waplia.com/services/asset-tracking-software-development` | Marketing, Cloud & Enterprise |
| `/services/agtech-solution-development` | `/services/agtech-solution-development` | same | `https://waplia.com/services/agtech-solution-development` | Marketing, Cloud & Enterprise |

### Industries (16 URLs)

All slugs in `INDUSTRIES` are 1:1 with `https://waplia.com/industries/<slug>`.

| New build URL | Live waplia.com URL | Status | Recommended canonical | Notes |
| --- | --- | --- | --- | --- |
| `/industries/education` | `/industries/education` | same | `https://waplia.com/industries/education` | Education |
| `/industries/education-app-development` | `/industries/education-app-development` | same | `https://waplia.com/industries/education-app-development` | Education App Development |
| `/industries/education-it-solutions` | `/industries/education-it-solutions` | same | `https://waplia.com/industries/education-it-solutions` | Education IT Solutions |
| `/industries/government-it-solutions` | `/industries/government-it-solutions` | same | `https://waplia.com/industries/government-it-solutions` | Government IT Solutions |
| `/industries/automotive-app-development` | `/industries/automotive-app-development` | same | `https://waplia.com/industries/automotive-app-development` | Automotive App Development |
| `/industries/banking-finance-insurance-app-development` | `/industries/banking-finance-insurance-app-development` | same | `https://waplia.com/industries/banking-finance-insurance-app-development` | Banking, Finance & Insurance |
| `/industries/construction-software-development` | `/industries/construction-software-development` | same | `https://waplia.com/industries/construction-software-development` | Construction Software |
| `/industries/energy-management-software-development` | `/industries/energy-management-software-development` | same | `https://waplia.com/industries/energy-management-software-development` | Energy Management Software |
| `/industries/entertainment-app-development` | `/industries/entertainment-app-development` | same | `https://waplia.com/industries/entertainment-app-development` | Entertainment Apps |
| `/industries/event-ticketing-app-development` | `/industries/event-ticketing-app-development` | same | `https://waplia.com/industries/event-ticketing-app-development` | Event Ticketing Apps |
| `/industries/food-restaurant-app-development` | `/industries/food-restaurant-app-development` | same | `https://waplia.com/industries/food-restaurant-app-development` | Food & Restaurant Apps |
| `/industries/gaming-leisure` | `/industries/gaming-leisure` | same | `https://waplia.com/industries/gaming-leisure` | Gaming & Leisure |
| `/industries/travel-tours-app-development` | `/industries/travel-tours-app-development` | same | `https://waplia.com/industries/travel-tours-app-development` | Travel & Tours Apps |
| `/industries/cloud-computing-solutions` | `/industries/cloud-computing-solutions` | same | `https://waplia.com/industries/cloud-computing-solutions` | Cloud Computing Solutions |
| `/industries/cloud-web-security` | `/industries/cloud-web-security` | same | `https://waplia.com/industries/cloud-web-security` | Cloud & Web Security |
| `/industries/developing-asset-tracking-software` | `/industries/developing-asset-tracking-software` | same | `https://waplia.com/industries/developing-asset-tracking-software` | Asset Tracking Software |

### Trending Solutions (94 URLs)

All slugs in `TRENDING_SOLUTIONS` are 1:1 with `https://waplia.com/trending-solutions/<slug>`. Every slug listed here is also reachable from the navbar mega menu (grouped buckets + an automatic "More solutions" overflow column ensures none are dropped).

| New build URL | Live waplia.com URL | Status | Recommended canonical | Notes |
| --- | --- | --- | --- | --- |
| `/trending-solutions/astrology-app-development-company` | `/trending-solutions/astrology-app-development-company` | same | `https://waplia.com/trending-solutions/astrology-app-development-company` | Astrology App |
| `/trending-solutions/auction-app-development` | `/trending-solutions/auction-app-development` | same | `https://waplia.com/trending-solutions/auction-app-development` | Auction App |
| `/trending-solutions/baby-tracking-app-development` | `/trending-solutions/baby-tracking-app-development` | same | `https://waplia.com/trending-solutions/baby-tracking-app-development` | Baby Tracking App |
| `/trending-solutions/business-app-development-company` | `/trending-solutions/business-app-development-company` | same | `https://waplia.com/trending-solutions/business-app-development-company` | Business App |
| `/trending-solutions/business-service-marketplace` | `/trending-solutions/business-service-marketplace` | same | `https://waplia.com/trending-solutions/business-service-marketplace` | Business Service Marketplace |
| `/trending-solutions/call-recording-app-development-company` | `/trending-solutions/call-recording-app-development-company` | same | `https://waplia.com/trending-solutions/call-recording-app-development-company` | Call Recording App |
| `/trending-solutions/car-rental-software-development` | `/trending-solutions/car-rental-software-development` | same | `https://waplia.com/trending-solutions/car-rental-software-development` | Car Rental Software |
| `/trending-solutions/car-service-app-development-company` | `/trending-solutions/car-service-app-development-company` | same | `https://waplia.com/trending-solutions/car-service-app-development-company` | Car Service App |
| `/trending-solutions/car-wash-app-development` | `/trending-solutions/car-wash-app-development` | same | `https://waplia.com/trending-solutions/car-wash-app-development` | Car Wash App |
| `/trending-solutions/childcare-management-software-development` | `/trending-solutions/childcare-management-software-development` | same | `https://waplia.com/trending-solutions/childcare-management-software-development` | Childcare Management |
| `/trending-solutions/classified-app-development` | `/trending-solutions/classified-app-development` | same | `https://waplia.com/trending-solutions/classified-app-development` | Classified App |
| `/trending-solutions/clothing-design-software-development` | `/trending-solutions/clothing-design-software-development` | same | `https://waplia.com/trending-solutions/clothing-design-software-development` | Clothing Design Software |
| `/trending-solutions/cloud-kitchen-management-software-development` | `/trending-solutions/cloud-kitchen-management-software-development` | same | `https://waplia.com/trending-solutions/cloud-kitchen-management-software-development` | Cloud Kitchen Management |
| `/trending-solutions/courier-delivery-app-development-company` | `/trending-solutions/courier-delivery-app-development-company` | same | `https://waplia.com/trending-solutions/courier-delivery-app-development-company` | Courier Delivery App |
| `/trending-solutions/cti-software-development` | `/trending-solutions/cti-software-development` | same | `https://waplia.com/trending-solutions/cti-software-development` | CTI Software |
| `/trending-solutions/crowdfunding-app-development` | `/trending-solutions/crowdfunding-app-development` | same | `https://waplia.com/trending-solutions/crowdfunding-app-development` | Crowdfunding App |
| `/trending-solutions/dating-app-development` | `/trending-solutions/dating-app-development` | same | `https://waplia.com/trending-solutions/dating-app-development` | Dating App |
| `/trending-solutions/doctor-appointment-app-development` | `/trending-solutions/doctor-appointment-app-development` | same | `https://waplia.com/trending-solutions/doctor-appointment-app-development` | Doctor Appointment App |
| `/trending-solutions/dog-walking-app-development` | `/trending-solutions/dog-walking-app-development` | same | `https://waplia.com/trending-solutions/dog-walking-app-development` | Dog Walking App |
| `/trending-solutions/driver-app-development` | `/trending-solutions/driver-app-development` | same | `https://waplia.com/trending-solutions/driver-app-development` | Driver App |
| `/trending-solutions/drive-thru-restaurant-pos-system-development` | `/trending-solutions/drive-thru-restaurant-pos-system-development` | same | `https://waplia.com/trending-solutions/drive-thru-restaurant-pos-system-development` | Drive-Thru POS |
| `/trending-solutions/e-scooter-app-development` | `/trending-solutions/e-scooter-app-development` | same | `https://waplia.com/trending-solutions/e-scooter-app-development` | E-Scooter App |
| `/trending-solutions/ev-charging-station-finder-app-development` | `/trending-solutions/ev-charging-station-finder-app-development` | same | `https://waplia.com/trending-solutions/ev-charging-station-finder-app-development` | EV Charging Finder |
| `/trending-solutions/ewallet-app-development` | `/trending-solutions/ewallet-app-development` | same | `https://waplia.com/trending-solutions/ewallet-app-development` | eWallet App |
| `/trending-solutions/expense-management-app-development` | `/trending-solutions/expense-management-app-development` | same | `https://waplia.com/trending-solutions/expense-management-app-development` | Expense Management |
| `/trending-solutions/fantasy-app-development` | `/trending-solutions/fantasy-app-development` | same | `https://waplia.com/trending-solutions/fantasy-app-development` | Fantasy Sports App |
| `/trending-solutions/fantasy-basketball-app-development` | `/trending-solutions/fantasy-basketball-app-development` | same | `https://waplia.com/trending-solutions/fantasy-basketball-app-development` | Fantasy Basketball |
| `/trending-solutions/fantasy-football-app-development` | `/trending-solutions/fantasy-football-app-development` | same | `https://waplia.com/trending-solutions/fantasy-football-app-development` | Fantasy Football |
| `/trending-solutions/fantasy-golf-app-development-company` | `/trending-solutions/fantasy-golf-app-development-company` | same | `https://waplia.com/trending-solutions/fantasy-golf-app-development-company` | Fantasy Golf |
| `/trending-solutions/fantasy-hockey-app-development` | `/trending-solutions/fantasy-hockey-app-development` | same | `https://waplia.com/trending-solutions/fantasy-hockey-app-development` | Fantasy Hockey |
| `/trending-solutions/fashion-ecommerce-website-development-company` | `/trending-solutions/fashion-ecommerce-website-development-company` | same | `https://waplia.com/trending-solutions/fashion-ecommerce-website-development-company` | Fashion eCommerce |
| `/trending-solutions/fitness-app-development` | `/trending-solutions/fitness-app-development` | same | `https://waplia.com/trending-solutions/fitness-app-development` | Fitness App |
| `/trending-solutions/fleet-management-app-development` | `/trending-solutions/fleet-management-app-development` | same | `https://waplia.com/trending-solutions/fleet-management-app-development` | Fleet Management |
| `/trending-solutions/floor-design-app-development` | `/trending-solutions/floor-design-app-development` | same | `https://waplia.com/trending-solutions/floor-design-app-development` | Floor Design App |
| `/trending-solutions/flower-app-development` | `/trending-solutions/flower-app-development` | same | `https://waplia.com/trending-solutions/flower-app-development` | Flower Delivery App |
| `/trending-solutions/food-donation-app-development-company` | `/trending-solutions/food-donation-app-development-company` | same | `https://waplia.com/trending-solutions/food-donation-app-development-company` | Food Donation App |
| `/trending-solutions/food-truck-website-development` | `/trending-solutions/food-truck-website-development` | same | `https://waplia.com/trending-solutions/food-truck-website-development` | Food Truck Website |
| `/trending-solutions/franchise-management-software-development` | `/trending-solutions/franchise-management-software-development` | same | `https://waplia.com/trending-solutions/franchise-management-software-development` | Franchise Management |
| `/trending-solutions/fuel-delivery-app-development` | `/trending-solutions/fuel-delivery-app-development` | same | `https://waplia.com/trending-solutions/fuel-delivery-app-development` | Fuel Delivery App |
| `/trending-solutions/gps-tracking-solutions` | `/trending-solutions/gps-tracking-solutions` | same | `https://waplia.com/trending-solutions/gps-tracking-solutions` | GPS Tracking Solutions |
| `/trending-solutions/grocery-app-development` | `/trending-solutions/grocery-app-development` | same | `https://waplia.com/trending-solutions/grocery-app-development` | Grocery App |
| `/trending-solutions/healthcare-app-development` | `/trending-solutions/healthcare-app-development` | same | `https://waplia.com/trending-solutions/healthcare-app-development` | Healthcare App |
| `/trending-solutions/home-services-app-development` | `/trending-solutions/home-services-app-development` | same | `https://waplia.com/trending-solutions/home-services-app-development` | Home Services App |
| `/trending-solutions/hotel-booking-app-development` | `/trending-solutions/hotel-booking-app-development` | same | `https://waplia.com/trending-solutions/hotel-booking-app-development` | Hotel Booking App |
| `/trending-solutions/influencer-marketing-app-development` | `/trending-solutions/influencer-marketing-app-development` | same | `https://waplia.com/trending-solutions/influencer-marketing-app-development` | Influencer Marketing |
| `/trending-solutions/invoice-software-development` | `/trending-solutions/invoice-software-development` | same | `https://waplia.com/trending-solutions/invoice-software-development` | Invoice Software |
| `/trending-solutions/job-portal-development` | `/trending-solutions/job-portal-development` | same | `https://waplia.com/trending-solutions/job-portal-development` | Job Portal |
| `/trending-solutions/kids-learning-app-development` | `/trending-solutions/kids-learning-app-development` | same | `https://waplia.com/trending-solutions/kids-learning-app-development` | Kids Learning App |
| `/trending-solutions/laundry-app-development` | `/trending-solutions/laundry-app-development` | same | `https://waplia.com/trending-solutions/laundry-app-development` | Laundry App |
| `/trending-solutions/lawyer-app-development-solutions` | `/trending-solutions/lawyer-app-development-solutions` | same | `https://waplia.com/trending-solutions/lawyer-app-development-solutions` | Lawyer App |
| `/trending-solutions/legal-software-development-company` | `/trending-solutions/legal-software-development-company` | same | `https://waplia.com/trending-solutions/legal-software-development-company` | Legal Software |
| `/trending-solutions/lifestyle-app-development` | `/trending-solutions/lifestyle-app-development` | same | `https://waplia.com/trending-solutions/lifestyle-app-development` | Lifestyle App |
| `/trending-solutions/live-cricket-score-app-development` | `/trending-solutions/live-cricket-score-app-development` | same | `https://waplia.com/trending-solutions/live-cricket-score-app-development` | Live Cricket Score App |
| `/trending-solutions/loyalty-app-development` | `/trending-solutions/loyalty-app-development` | same | `https://waplia.com/trending-solutions/loyalty-app-development` | Loyalty App |
| `/trending-solutions/matrimonial-app-development` | `/trending-solutions/matrimonial-app-development` | same | `https://waplia.com/trending-solutions/matrimonial-app-development` | Matrimonial App |
| `/trending-solutions/massage-app-development` | `/trending-solutions/massage-app-development` | same | `https://waplia.com/trending-solutions/massage-app-development` | Massage Booking App |
| `/trending-solutions/medicine-delivery-app-development` | `/trending-solutions/medicine-delivery-app-development` | same | `https://waplia.com/trending-solutions/medicine-delivery-app-development` | Medicine Delivery |
| `/trending-solutions/messaging-application-development` | `/trending-solutions/messaging-application-development` | same | `https://waplia.com/trending-solutions/messaging-application-development` | Messaging App |
| `/trending-solutions/music-streaming-app-development` | `/trending-solutions/music-streaming-app-development` | same | `https://waplia.com/trending-solutions/music-streaming-app-development` | Music Streaming |
| `/trending-solutions/news-app-development` | `/trending-solutions/news-app-development` | same | `https://waplia.com/trending-solutions/news-app-development` | News App |
| `/trending-solutions/developing-a-news-application` | `/trending-solutions/developing-a-news-application` | same | `https://waplia.com/trending-solutions/developing-a-news-application` | News Application Guide |
| `/trending-solutions/on-demand-app-development` | `/trending-solutions/on-demand-app-development` | same | `https://waplia.com/trending-solutions/on-demand-app-development` | On-Demand App |
| `/trending-solutions/online-bookkeeping-app-development` | `/trending-solutions/online-bookkeeping-app-development` | same | `https://waplia.com/trending-solutions/online-bookkeeping-app-development` | Online Bookkeeping |
| `/trending-solutions/ott-app-development` | `/trending-solutions/ott-app-development` | same | `https://waplia.com/trending-solutions/ott-app-development` | OTT Streaming App |
| `/trending-solutions/packers-movers-app-development` | `/trending-solutions/packers-movers-app-development` | same | `https://waplia.com/trending-solutions/packers-movers-app-development` | Packers & Movers App |
| `/trending-solutions/party-planner-app-development` | `/trending-solutions/party-planner-app-development` | same | `https://waplia.com/trending-solutions/party-planner-app-development` | Party Planner App |
| `/trending-solutions/pest-control-app-development` | `/trending-solutions/pest-control-app-development` | same | `https://waplia.com/trending-solutions/pest-control-app-development` | Pest Control App |
| `/trending-solutions/photographer-booking-app-development` | `/trending-solutions/photographer-booking-app-development` | same | `https://waplia.com/trending-solutions/photographer-booking-app-development` | Photographer Booking |
| `/trending-solutions/piano-trainer-booking-app-development` | `/trending-solutions/piano-trainer-booking-app-development` | same | `https://waplia.com/trending-solutions/piano-trainer-booking-app-development` | Piano Trainer Booking |
| `/trending-solutions/podcast-app-development-company` | `/trending-solutions/podcast-app-development-company` | same | `https://waplia.com/trending-solutions/podcast-app-development-company` | Podcast App |
| `/trending-solutions/railway-tracking-app-development` | `/trending-solutions/railway-tracking-app-development` | same | `https://waplia.com/trending-solutions/railway-tracking-app-development` | Railway Tracking App |
| `/trending-solutions/real-estate-property-app-development` | `/trending-solutions/real-estate-property-app-development` | same | `https://waplia.com/trending-solutions/real-estate-property-app-development` | Real Estate App |
| `/trending-solutions/rental-website-development` | `/trending-solutions/rental-website-development` | same | `https://waplia.com/trending-solutions/rental-website-development` | Rental Website |
| `/trending-solutions/salon-app-development` | `/trending-solutions/salon-app-development` | same | `https://waplia.com/trending-solutions/salon-app-development` | Salon App |
| `/trending-solutions/school-management-software-development` | `/trending-solutions/school-management-software-development` | same | `https://waplia.com/trending-solutions/school-management-software-development` | School Management |
| `/trending-solutions/service-marketplace-app-development` | `/trending-solutions/service-marketplace-app-development` | same | `https://waplia.com/trending-solutions/service-marketplace-app-development` | Service Marketplace |
| `/trending-solutions/shopping-app-development` | `/trending-solutions/shopping-app-development` | same | `https://waplia.com/trending-solutions/shopping-app-development` | Shopping App |
| `/trending-solutions/short-video-app-development` | `/trending-solutions/short-video-app-development` | same | `https://waplia.com/trending-solutions/short-video-app-development` | Short Video App |
| `/trending-solutions/social-media-app-development` | `/trending-solutions/social-media-app-development` | same | `https://waplia.com/trending-solutions/social-media-app-development` | Social Media App |
| `/trending-solutions/sports-betting-app-development-company` | `/trending-solutions/sports-betting-app-development-company` | same | `https://waplia.com/trending-solutions/sports-betting-app-development-company` | Sports Betting App |
| `/trending-solutions/sports-event-booking-development` | `/trending-solutions/sports-event-booking-development` | same | `https://waplia.com/trending-solutions/sports-event-booking-development` | Sports Event Booking |
| `/trending-solutions/sports-software-development` | `/trending-solutions/sports-software-development` | same | `https://waplia.com/trending-solutions/sports-software-development` | Sports Software |
| `/trending-solutions/startup-app-development` | `/trending-solutions/startup-app-development` | same | `https://waplia.com/trending-solutions/startup-app-development` | Startup App |
| `/trending-solutions/supermarket-billing-software-development` | `/trending-solutions/supermarket-billing-software-development` | same | `https://waplia.com/trending-solutions/supermarket-billing-software-development` | Supermarket Billing |
| `/trending-solutions/taxi-booking-app-development` | `/trending-solutions/taxi-booking-app-development` | same | `https://waplia.com/trending-solutions/taxi-booking-app-development` | Taxi Booking App |
| `/trending-solutions/trading-software-development-company` | `/trending-solutions/trading-software-development-company` | same | `https://waplia.com/trending-solutions/trading-software-development-company` | Trading Software |
| `/trending-solutions/travel-tours-development` | `/trending-solutions/travel-tours-development` | same | `https://waplia.com/trending-solutions/travel-tours-development` | Travel & Tours Platform |
| `/trending-solutions/tutor-app-development` | `/trending-solutions/tutor-app-development` | same | `https://waplia.com/trending-solutions/tutor-app-development` | Tutor App |
| `/trending-solutions/utility-app-development` | `/trending-solutions/utility-app-development` | same | `https://waplia.com/trending-solutions/utility-app-development` | Utility App |
| `/trending-solutions/video-editing-app-development` | `/trending-solutions/video-editing-app-development` | same | `https://waplia.com/trending-solutions/video-editing-app-development` | Video Editing App |
| `/trending-solutions/video-streaming-app-development` | `/trending-solutions/video-streaming-app-development` | same | `https://waplia.com/trending-solutions/video-streaming-app-development` | Video Streaming App |
| `/trending-solutions/warehouse-management-software-development` | `/trending-solutions/warehouse-management-software-development` | same | `https://waplia.com/trending-solutions/warehouse-management-software-development` | Warehouse Management |
| `/trending-solutions/webcomic-website-development-company` | `/trending-solutions/webcomic-website-development-company` | same | `https://waplia.com/trending-solutions/webcomic-website-development-company` | Webcomic Website |
| `/trending-solutions/yoga-app-development` | `/trending-solutions/yoga-app-development` | same | `https://waplia.com/trending-solutions/yoga-app-development` | Yoga App |

### Hire Developers (16 URLs)

Every slug in `HIRE_DEVELOPERS` is reachable from the navbar Hire mega menu (grouped buckets + an automatic "Other roles" overflow column ensures none are dropped). The new build serves these under `/hire/<slug>`; the live site serves them under `/hire-developers/<slug>`. This per-URL set should be a 301 from the legacy prefix to the new prefix.

| New build URL | Live waplia.com URL | Status | Recommended canonical | Notes |
| --- | --- | --- | --- | --- |
| `/hire/hire-developers` | `/hire-developers/hire-developers` | **platform 301** | `https://waplia.com/hire/hire-developers` | Hire Developers |
| `/hire/hire-software-developer` | `/hire-developers/hire-software-developer` | **platform 301** | `https://waplia.com/hire/hire-software-developer` | Hire Software Developer |
| `/hire/hire-mobile-app-developer` | `/hire-developers/hire-mobile-app-developer` | **platform 301** | `https://waplia.com/hire/hire-mobile-app-developer` | Hire Mobile App Developer |
| `/hire/hire-app-developers` | `/hire-developers/hire-app-developers` | **platform 301** | `https://waplia.com/hire/hire-app-developers` | Hire App Developers |
| `/hire/hire-iphone-app-developer` | `/hire-developers/hire-iphone-app-developer` | **platform 301** | `https://waplia.com/hire/hire-iphone-app-developer` | Hire iPhone App Developer |
| `/hire/hire-android-app-developer` | `/hire-developers/hire-android-app-developer` | **platform 301** | `https://waplia.com/hire/hire-android-app-developer` | Hire Android App Developer |
| `/hire/hire-flutter-developer` | `/hire-developers/hire-flutter-developer` | **platform 301** | `https://waplia.com/hire/hire-flutter-developer` | Hire Flutter Developer |
| `/hire/hire-ionic-developer` | `/hire-developers/hire-ionic-developer` | **platform 301** | `https://waplia.com/hire/hire-ionic-developer` | Hire Ionic Developer |
| `/hire/hire-hybrid-app-developer` | `/hire-developers/hire-hybrid-app-developer` | **platform 301** | `https://waplia.com/hire/hire-hybrid-app-developer` | Hire Hybrid App Developer |
| `/hire/hire-xamarin-developer` | `/hire-developers/hire-xamarin-developer` | **platform 301** | `https://waplia.com/hire/hire-xamarin-developer` | Hire Xamarin Developer |
| `/hire/hire-django-developer` | `/hire-developers/hire-django-developer` | **platform 301** | `https://waplia.com/hire/hire-django-developer` | Hire Django Developer |
| `/hire/hire-cakephp-developer` | `/hire-developers/hire-cakephp-developer` | **platform 301** | `https://waplia.com/hire/hire-cakephp-developer` | Hire CakePHP Developer |
| `/hire/hire-ai-developers` | `/hire-developers/hire-ai-developers` | **platform 301** | `https://waplia.com/hire/hire-ai-developers` | Hire AI Developers |
| `/hire/hire-blockchain-developers` | `/hire-developers/hire-blockchain-developers` | **platform 301** | `https://waplia.com/hire/hire-blockchain-developers` | Hire Blockchain Developers |
| `/hire/hire-saas-developers` | `/hire-developers/hire-saas-developers` | **platform 301** | `https://waplia.com/hire/hire-saas-developers` | Hire SaaS Developers |
| `/hire/hire-offshore-developers` | `/hire-developers/hire-offshore-developers` | **platform 301** | `https://waplia.com/hire/hire-offshore-developers` | Hire Offshore Developers |

### Portfolio (13 URLs)

Most portfolio entries map 1:1. Six legacy entries used the generic `business-card-design[-N]` slug; these are renamed to readable brand names in the new build and need 301s, captured in `src/data/redirects.ts`.

| New build URL | Live waplia.com URL | Status | Recommended canonical | Notes |
| --- | --- | --- | --- | --- |
| `/portfolio/snapfitness` | `/portfolio/snapfitness` | same | `https://waplia.com/portfolio/snapfitness` | Snap Fitness |
| `/portfolio/hayu` | `/portfolio/hayu` | same | `https://waplia.com/portfolio/hayu` | Hayu |
| `/portfolio/holameds` | `/portfolio/holameds` | same | `https://waplia.com/portfolio/holameds` | HolaMeds |
| `/portfolio/nzdating` | `/portfolio/nzdating` | same | `https://waplia.com/portfolio/nzdating` | NZ Dating |
| `/portfolio/avo-tv` | `/portfolio/avo-tv` | same | `https://waplia.com/portfolio/avo-tv` | Avo TV |
| `/portfolio/touchngo-com-my` | `/portfolio/touchngo-com-my` | same | `https://waplia.com/portfolio/touchngo-com-my` | Touch'n Go |
| `/portfolio/doctor-appointment-app-development` | `/portfolio/doctor-appointment-app-development` | same | `https://waplia.com/portfolio/doctor-appointment-app-development` | Doctor Appointment App |
| `/portfolio/houzzworks` | `/portfolio/business-card-design` | **301** | `https://waplia.com/portfolio/houzzworks` | Houzzworks (renamed from generic legacy slug) |
| `/portfolio/swadhub` | `/portfolio/business-card-design-2` | **301** | `https://waplia.com/portfolio/swadhub` | Swadhub (renamed from generic legacy slug) |
| `/portfolio/rtx-computer` | `/portfolio/business-card-design-3` | **301** | `https://waplia.com/portfolio/rtx-computer` | RTX Computer (renamed from generic legacy slug) |
| `/portfolio/lovemeall` | `/portfolio/business-card-design-4` | **301** | `https://waplia.com/portfolio/lovemeall` | LoveMeAll (renamed from generic legacy slug) |
| `/portfolio/cluenex` | `/portfolio/business-card-design-5` | **301** | `https://waplia.com/portfolio/cluenex` | Cluenex (renamed from generic legacy slug) |
| `/portfolio/apitxt` | `/portfolio/business-card-design-6` | **301** | `https://waplia.com/portfolio/apitxt` | APITxT (renamed from generic legacy slug) |

### Blog (105 URLs)

Live waplia.com serves blog posts at the **site root** (`https://waplia.com/<post-slug>`); the new build serves them under `/blog/<slug>` for cleaner IA. Per the wildcard rule "Legacy blog root URLs" below, every legacy root-level URL should be 301'd to the new `/blog/...` path.

| New build URL | Live waplia.com URL | Status | Recommended canonical | Notes |
| --- | --- | --- | --- | --- |
| `/blog/complete-guide-automotive-app-development-cost-trends` | `/complete-guide-automotive-app-development-cost-trends` | **platform 301** | `https://waplia.com/blog/complete-guide-automotive-app-development-cost-trends` | A Complete Guide to Automotive Apps: Transforming Vehicles i |
| `/blog/hire-django-developers-guide` | `/hire-django-developers-guide` | **platform 301** | `https://waplia.com/blog/hire-django-developers-guide` | A Complete Guide to Hiring Django Developers: Costs, Skills  |
| `/blog/mobile-app-testing-guide` | `/mobile-app-testing-guide` | **platform 301** | `https://waplia.com/blog/mobile-app-testing-guide` | A Complete Guide to Mobile App Testing |
| `/blog/complete-guide-to-pos-development-solutions` | `/complete-guide-to-pos-development-solutions` | **platform 301** | `https://waplia.com/blog/complete-guide-to-pos-development-solutions` | A Complete Guide To POS Development Solutions for Businesses |
| `/blog/aviation-software-development-features-process-and-trends` | `/aviation-software-development-features-process-and-trends` | **platform 301** | `https://waplia.com/blog/aviation-software-development-features-process-and-trends` | Aviation Software Development: Key Features, Development Pro |
| `/blog/car-wash-app-development-features-cost-benefits-guide` | `/car-wash-app-development-features-cost-benefits-guide` | **platform 301** | `https://waplia.com/blog/car-wash-app-development-features-cost-benefits-guide` | Car Wash App Development: A Complete Guide to Features, Cost |
| `/blog/childcare-management-software-development-guide` | `/childcare-management-software-development-guide` | **platform 301** | `https://waplia.com/blog/childcare-management-software-development-guide` | Childcare Management Software Development: Features, Benefit |
| `/blog/secure-cloud-computing-services` | `/secure-cloud-computing-services` | **platform 301** | `https://waplia.com/blog/secure-cloud-computing-services` | Cloud Computing Solutions: Transforming Businesses with Scal |
| `/blog/codeigniter-development-services` | `/codeigniter-development-services` | **platform 301** | `https://waplia.com/blog/codeigniter-development-services` | CodeIgniter Development Services: Build Fast, Scalable & Sec |
| `/blog/top-angularjs-development-mistakes-to-avoid` | `/top-angularjs-development-mistakes-to-avoid` | **platform 301** | `https://waplia.com/blog/top-angularjs-development-mistakes-to-avoid` | Common Mistakes to Avoid in AngularJS Development |
| `/blog/complete-astrology-app-development-guide` | `/complete-astrology-app-development-guide` | **platform 301** | `https://waplia.com/blog/complete-astrology-app-development-guide` | Complete Astrology App Development Guide 2026: Cost, Feature |
| `/blog/business-app-development-cost-types` | `/business-app-development-cost-types` | **platform 301** | `https://waplia.com/blog/business-app-development-cost-types` | Complete Guide to Business App Development: Types, Benefits, |
| `/blog/cakephp-development-cost-features` | `/cakephp-development-cost-features` | **platform 301** | `https://waplia.com/blog/cakephp-development-cost-features` | Complete Guide to CakePHP Development: Features, Benefits &  |
| `/blog/classified-app-development-guide` | `/classified-app-development-guide` | **platform 301** | `https://waplia.com/blog/classified-app-development-guide` | Complete Guide to Classified App Development in 2026: Featur |
| `/blog/mean-stack-development-guide` | `/mean-stack-development-guide` | **platform 301** | `https://waplia.com/blog/mean-stack-development-guide` | Complete Guide to MEAN Stack Development for Scalable Web Ap |
| `/blog/python-development-benefits` | `/python-development-benefits` | **platform 301** | `https://waplia.com/blog/python-development-benefits` | Complete Guide to Python Development: Benefits, Use Cases, P |
| `/blog/software-product-development-guide` | `/software-product-development-guide` | **platform 301** | `https://waplia.com/blog/software-product-development-guide` | Complete Software Product Development Guide: Process, Cost & |
| `/blog/salon-app-development-features-cost-benefits` | `/salon-app-development-features-cost-benefits` | **platform 301** | `https://waplia.com/blog/salon-app-development-features-cost-benefits` | Comprehensive Guide to Salon App Development: Features, Cost |
| `/blog/dating-app-development-guide` | `/dating-app-development-guide` | **platform 301** | `https://waplia.com/blog/dating-app-development-guide` | Dating App Development: Complete Guide to Features, Cost, Pr |
| `/blog/doctor-appointment-app-development-guide` | `/doctor-appointment-app-development-guide` | **platform 301** | `https://waplia.com/blog/doctor-appointment-app-development-guide` | Doctor Appointment App Development: A Complete and Practical |
| `/blog/dog-walking-app-development-guide` | `/dog-walking-app-development-guide` | **platform 301** | `https://waplia.com/blog/dog-walking-app-development-guide` | Dog Walking App Development: A Complete Guide to Building a  |
| `/blog/entertainment-app-development-features-cost-process` | `/entertainment-app-development-features-cost-process` | **platform 301** | `https://waplia.com/blog/entertainment-app-development-features-cost-process` | Entertainment App Development: Complete Guide to Features, C |
| `/blog/ev-charging-station-finder-app-development-guide` | `/ev-charging-station-finder-app-development-guide` | **platform 301** | `https://waplia.com/blog/ev-charging-station-finder-app-development-guide` | EV Charging Station Finder App Development Guide: Features,  |
| `/blog/ev-charging-app-development-features-cost` | `/ev-charging-app-development-features-cost` | **platform 301** | `https://waplia.com/blog/ev-charging-app-development-features-cost` | EV Charging Station Finder App Development: Cost, Features & |
| `/blog/fitness-app-development-for-wellness-brands` | `/fitness-app-development-for-wellness-brands` | **platform 301** | `https://waplia.com/blog/fitness-app-development-for-wellness-brands` | Fitness App Development Company for Modern Health and Wellne |
| `/blog/fleet-management-app-for-logistics` | `/fleet-management-app-for-logistics` | **platform 301** | `https://waplia.com/blog/fleet-management-app-for-logistics` | Fleet Management App Development: Custom Fleet App Solutions |
| `/blog/food-delivery-app-development-cost` | `/food-delivery-app-development-cost` | **platform 301** | `https://waplia.com/blog/food-delivery-app-development-cost` | Food Delivery App Development: Cost, Features & Step-by-Step |
| `/blog/generative-ai-development-services-tools-process` | `/generative-ai-development-services-tools-process` | **platform 301** | `https://waplia.com/blog/generative-ai-development-services-tools-process` | Generative AI Development: Services, Tools & Step-by-Step Pr |
| `/blog/build-a-powerful-grocery-delivery-app` | `/build-a-powerful-grocery-delivery-app` | **platform 301** | `https://waplia.com/blog/build-a-powerful-grocery-delivery-app` | Grocery App Development Company for Scalable and Future-Read |
| `/blog/healthcare-app-development-features-build-costs` | `/healthcare-app-development-features-build-costs` | **platform 301** | `https://waplia.com/blog/healthcare-app-development-features-build-costs` | Healthcare App Development 2026: Complete Guide of Costs, Fe |
| `/blog/hire-android-app-developers-for-scalable-business-apps` | `/hire-android-app-developers-for-scalable-business-apps` | **platform 301** | `https://waplia.com/blog/hire-android-app-developers-for-scalable-business-apps` | Hire Android App Developers - Build Scalable Android Apps fo |
| `/blog/hire-app-developers-for-scalable-mobile-apps` | `/hire-app-developers-for-scalable-mobile-apps` | **platform 301** | `https://waplia.com/blog/hire-app-developers-for-scalable-mobile-apps` | Hire App Developers - A Complete Guide to Building Scalable  |
| `/blog/hire-flutter-developers-cost-benefits-process-guide` | `/hire-flutter-developers-cost-benefits-process-guide` | **platform 301** | `https://waplia.com/blog/hire-flutter-developers-cost-benefits-process-guide` | Hire Dedicated Flutter Developers: Cost, Benefits & Process  |
| `/blog/hire-mobile-app-developers-cost-process-models` | `/hire-mobile-app-developers-cost-process-models` | **platform 301** | `https://waplia.com/blog/hire-mobile-app-developers-cost-process-models` | Hire Mobile App Developers: Cost, Process & Best Hiring Mode |
| `/blog/hire-saas-developers-cost-hiring-process-guide` | `/hire-saas-developers-cost-hiring-process-guide` | **platform 301** | `https://waplia.com/blog/hire-saas-developers-cost-hiring-process-guide` | Hire SaaS Developers: Complete Guide to Finding the Right Ta |
| `/blog/hire-xamarin-app-developers-guide` | `/hire-xamarin-app-developers-guide` | **platform 301** | `https://waplia.com/blog/hire-xamarin-app-developers-guide` | Hire Xamarin Developers for Cross-Platform Apps: Cost and Be |
| `/blog/home-services-app-development-guide` | `/home-services-app-development-guide` | **platform 301** | `https://waplia.com/blog/home-services-app-development-guide` | Home Services App Development: Complete Solutions, Features  |
| `/blog/hotel-booking-app-development-guide` | `/hotel-booking-app-development-guide` | **platform 301** | `https://waplia.com/blog/hotel-booking-app-development-guide` | Hotel Booking App Development Guide - Cost, Features, Proces |
| `/blog/ai-transforms-user-matching-in-dating-apps` | `/ai-transforms-user-matching-in-dating-apps` | **platform 301** | `https://waplia.com/blog/ai-transforms-user-matching-in-dating-apps` | How AI is Transforming User Matching in Dating App Developme |
| `/blog/cost-to-develop-a-music-streaming-app` | `/cost-to-develop-a-music-streaming-app` | **platform 301** | `https://waplia.com/blog/cost-to-develop-a-music-streaming-app` | How Much Does It Cost to Develop a Music Streaming App? |
| `/blog/hire-app-developers-cost` | `/hire-app-developers-cost` | **platform 301** | `https://waplia.com/blog/hire-app-developers-cost` | How Much Does It Cost to Hire App Developers: Complete Prici |
| `/blog/courier-delivery-app-development-guide` | `/courier-delivery-app-development-guide` | **platform 301** | `https://waplia.com/blog/courier-delivery-app-development-guide` | How to Build a Courier Delivery App: Complete Guide to Cost, |
| `/blog/food-donation-app-development-features-process-cost` | `/food-donation-app-development-features-process-cost` | **platform 301** | `https://waplia.com/blog/food-donation-app-development-features-process-cost` | How to Build a Food Donation App: Features, Development Proc |
| `/blog/build-kids-learning-app-features-cost-benefits` | `/build-kids-learning-app-features-cost-benefits` | **platform 301** | `https://waplia.com/blog/build-kids-learning-app-features-cost-benefits` | How to Build a Kids Learning App: Features, Process & Benefi |
| `/blog/restaurant-app-development-guide` | `/restaurant-app-development-guide` | **platform 301** | `https://waplia.com/blog/restaurant-app-development-guide` | How to Build a Restaurant App: Features, Cost & Development  |
| `/blog/how-to-build-a-travel-app-features-cost-guide` | `/how-to-build-a-travel-app-features-cost-guide` | **platform 301** | `https://waplia.com/blog/how-to-build-a-travel-app-features-cost-guide` | How to Build a Travel & Tours App: Features, Cost & Developm |
| `/blog/build-a-tutor-app-features-process-cost-guide` | `/build-a-tutor-app-features-process-cost-guide` | **platform 301** | `https://waplia.com/blog/build-a-tutor-app-features-process-cost-guide` | How to Build a Tutor App: Features, Development Process, and |
| `/blog/build-asset-tracking-software-system-for-business` | `/build-asset-tracking-software-system-for-business` | **platform 301** | `https://waplia.com/blog/build-asset-tracking-software-system-for-business` | How to Build an Asset Tracking Software System for Your Busi |
| `/blog/build-education-app-features-cost-process` | `/build-education-app-features-cost-process` | **platform 301** | `https://waplia.com/blog/build-education-app-features-cost-process` | How to Build an Education App: Features, Cost, and Developme |
| `/blog/build-ewallet-app` | `/build-ewallet-app` | **platform 301** | `https://waplia.com/blog/build-ewallet-app` | How to Build an eWallet App: Development Process, Cost, Feat |
| `/blog/car-rental-software-development-features-cost-process` | `/car-rental-software-development-features-cost-process` | **platform 301** | `https://waplia.com/blog/car-rental-software-development-features-cost-process` | How to Build Car Rental Software: Development Process, Featu |
| `/blog/how-to-build-cloud-kitchen-management-software` | `/how-to-build-cloud-kitchen-management-software` | **platform 301** | `https://waplia.com/blog/how-to-build-cloud-kitchen-management-software` | How to Build Cloud Kitchen Management Software: Development  |
| `/blog/fintech-software-development-complete-guide` | `/fintech-software-development-complete-guide` | **platform 301** | `https://waplia.com/blog/fintech-software-development-complete-guide` | How to Build Fintech Software? |
| `/blog/party-planner-app-development-guide` | `/party-planner-app-development-guide` | **platform 301** | `https://waplia.com/blog/party-planner-app-development-guide` | How to Develop a Party Planner App: Complete Guide for Featu |
| `/blog/podcast-app-development-guide` | `/podcast-app-development-guide` | **platform 301** | `https://waplia.com/blog/podcast-app-development-guide` | How to Develop a Podcast App in 2026: Features, Tech Stack,  |
| `/blog/custom-software-development-process-cost-benefits` | `/custom-software-development-process-cost-benefits` | **platform 301** | `https://waplia.com/blog/custom-software-development-process-cost-benefits` | How to Develop Custom Software: Process, Benefits, Cost & Co |
| `/blog/how-to-hire-ai-developers-cost-skills-guide` | `/how-to-hire-ai-developers-cost-skills-guide` | **platform 301** | `https://waplia.com/blog/how-to-hire-ai-developers-cost-skills-guide` | How to Hire AI Developers in 2026: Skills, Costs, Process &  |
| `/blog/iphone-app-developer-hiring-guide` | `/iphone-app-developer-hiring-guide` | **platform 301** | `https://waplia.com/blog/iphone-app-developer-hiring-guide` | How to Hire an iPhone App Developer in 2026: Complete Guide  |
| `/blog/complete-guide-to-hiring-hybrid-app-developers` | `/complete-guide-to-hiring-hybrid-app-developers` | **platform 301** | `https://waplia.com/blog/complete-guide-to-hiring-hybrid-app-developers` | How to Hire Hybrid App Developers: Complete Guide for Busine |
| `/blog/hire-ionic-app-developers` | `/hire-ionic-app-developers` | **platform 301** | `https://waplia.com/blog/hire-ionic-app-developers` | How to Hire Ionic Developers for High-Performance Mobile App |
| `/blog/trading-software-development-for-secure-platforms` | `/trading-software-development-for-secure-platforms` | **platform 301** | `https://waplia.com/blog/trading-software-development-for-secure-platforms` | How Trading Software Development Companies Build High-Perfor |
| `/blog/influencer-marketing-app-development-guide` | `/influencer-marketing-app-development-guide` | **platform 301** | `https://waplia.com/blog/influencer-marketing-app-development-guide` | Influencer Marketing App Development Guide: Features, Cost,  |
| `/blog/laundry-app-development-for-business-growth` | `/laundry-app-development-for-business-growth` | **platform 301** | `https://waplia.com/blog/laundry-app-development-for-business-growth` | Laundry App Development That Helps Real Businesses Grow With |
| `/blog/build-live-cricket-score-app-features-cost-guide` | `/build-live-cricket-score-app-features-cost-guide` | **platform 301** | `https://waplia.com/blog/build-live-cricket-score-app-features-cost-guide` | Live Cricket Score App Development Guide: Features, Cost, Te |
| `/blog/magento-development-services` | `/magento-development-services` | **platform 301** | `https://waplia.com/blog/magento-development-services` | Magento Development Services: Custom eCommerce Solutions for |
| `/blog/matrimonial-app-development-complete-guide-to-build-app` | `/matrimonial-app-development-complete-guide-to-build-app` | **platform 301** | `https://waplia.com/blog/matrimonial-app-development-complete-guide-to-build-app` | Matrimonial App Development - Complete Guide to Build a Succ |
| `/blog/medicine-delivery-app-revolutionizing-healthcare-access` | `/medicine-delivery-app-revolutionizing-healthcare-access` | **platform 301** | `https://waplia.com/blog/medicine-delivery-app-revolutionizing-healthcare-access` | Medicine Delivery App Development: Complete Business Guide f |
| `/blog/news-app-development-guide` | `/news-app-development-guide` | **platform 301** | `https://waplia.com/blog/news-app-development-guide` | News App Development Guide 2026: How to Build a News App, Fe |
| `/blog/fast-scalable-nodejs-development-services` | `/fast-scalable-nodejs-development-services` | **platform 301** | `https://waplia.com/blog/fast-scalable-nodejs-development-services` | NodeJS Development Services for Fast, Scalable Applications |
| `/blog/on-demand-app-development` | `/on-demand-app-development` | **platform 301** | `https://waplia.com/blog/on-demand-app-development` | On-Demand App Development |
| `/blog/ott-app-development-guide` | `/ott-app-development-guide` | **platform 301** | `https://waplia.com/blog/ott-app-development-guide` | OTT App Development: A Complete, Clear, and Practical Guide  |
| `/blog/packers-and-movers-app-development-cost-features-guide` | `/packers-and-movers-app-development-cost-features-guide` | **platform 301** | `https://waplia.com/blog/packers-and-movers-app-development-cost-features-guide` | Packers and Movers App Development: Cost, Features, and Comp |
| `/blog/pest-control-app-development-cost-features-guide` | `/pest-control-app-development-cost-features-guide` | **platform 301** | `https://waplia.com/blog/pest-control-app-development-cost-features-guide` | Pest Control App Development: Features, Cost, Benefits & Com |
| `/blog/php-web-development-services` | `/php-web-development-services` | **platform 301** | `https://waplia.com/blog/php-web-development-services` | PHP Development Services for Scalable, Secure & High-Perform |
| `/blog/pos-software-development-guide-features-types-cost` | `/pos-software-development-guide-features-types-cost` | **platform 301** | `https://waplia.com/blog/pos-software-development-guide-features-types-cost` | POS Software Development Guide: Features, Types, Process & C |
| `/blog/progressive-web-app-development-guide` | `/progressive-web-app-development-guide` | **platform 301** | `https://waplia.com/blog/progressive-web-app-development-guide` | Progressive Web App Development: Complete Guide, Cost, Benef |
| `/blog/real-estate-app-development-features-trends` | `/real-estate-app-development-features-trends` | **platform 301** | `https://waplia.com/blog/real-estate-app-development-features-trends` | Real Estate Property App Development: Features, Trends, Bene |
| `/blog/role-of-custom-software-developer` | `/role-of-custom-software-developer` | **platform 301** | `https://waplia.com/blog/role-of-custom-software-developer` | Role and Responsibilities of a Custom Software Developer: A  |
| `/blog/school-management-software-development-guide` | `/school-management-software-development-guide` | **platform 301** | `https://waplia.com/blog/school-management-software-development-guide` | School Management Software Development: Features, Benefits,  |
| `/blog/marketplace-app-development-guide-for-scalable-platforms` | `/marketplace-app-development-guide-for-scalable-platforms` | **platform 301** | `https://waplia.com/blog/marketplace-app-development-guide-for-scalable-platforms` | Service Marketplace App Development: Complete Guide to Build |
| `/blog/shopping-app-development-features-cost-guide` | `/shopping-app-development-features-cost-guide` | **platform 301** | `https://waplia.com/blog/shopping-app-development-features-cost-guide` | Shopping App Development Complete Guide: Features, Cost, Tec |
| `/blog/social-media-app-development-for-startups` | `/social-media-app-development-for-startups` | **platform 301** | `https://waplia.com/blog/social-media-app-development-for-startups` | Social Media App Development Company—Complete Guide for Star |
| `/blog/startup-app-development-build-scalable-apps-for-startups` | `/startup-app-development-build-scalable-apps-for-startups` | **platform 301** | `https://waplia.com/blog/startup-app-development-build-scalable-apps-for-startups` | Startup App Development: The Complete Guide to Building Scal |
| `/blog/taxi-booking-app-development-features-cost-process` | `/taxi-booking-app-development-features-cost-process` | **platform 301** | `https://waplia.com/blog/taxi-booking-app-development-features-cost-process` | Taxi Booking App Development Guide: Features, Cost & Process |
| `/blog/complete-driver-app-development-guide` | `/complete-driver-app-development-guide` | **platform 301** | `https://waplia.com/blog/complete-driver-app-development-guide` | The Complete Guide to Driver App Development in 2026 |
| `/blog/complete-guide-to-saas-application-development` | `/complete-guide-to-saas-application-development` | **platform 301** | `https://waplia.com/blog/complete-guide-to-saas-application-development` | The Complete Guide to SaaS Application Development in 2026 |
| `/blog/supply-chain-management-software-development-guide` | `/supply-chain-management-software-development-guide` | **platform 301** | `https://waplia.com/blog/supply-chain-management-software-development-guide` | The Complete Guide to Supply Chain Management Software Devel |
| `/blog/importance-of-ai-for-business-growth` | `/importance-of-ai-for-business-growth` | **platform 301** | `https://waplia.com/blog/importance-of-ai-for-business-growth` | The Importance of Artificial Intelligence for Businesses |
| `/blog/hire-mobile-app-developers-cost-guide` | `/hire-mobile-app-developers-cost-guide` | **platform 301** | `https://waplia.com/blog/hire-mobile-app-developers-cost-guide` | The Smart Way to Hire Mobile App Developers in 2026 |
| `/blog/hire-software-developers-skills-costs-benefits` | `/hire-software-developers-skills-costs-benefits` | **platform 301** | `https://waplia.com/blog/hire-software-developers-skills-costs-benefits` | The Ultimate Guide to Hiring Software Developers: Skills, Co |
| `/blog/lawyer-app-development-features-cost-process-guide` | `/lawyer-app-development-features-cost-process-guide` | **platform 301** | `https://waplia.com/blog/lawyer-app-development-features-cost-process-guide` | The Ultimate Guide to Lawyer App Development for Modern Law  |
| `/blog/mobile-app-design-pricing-guide` | `/mobile-app-design-pricing-guide` | **platform 301** | `https://waplia.com/blog/mobile-app-design-pricing-guide` | The Ultimate Guide to Mobile App Design & Pricing in 2026 |
| `/blog/ticketing-app-development-guide` | `/ticketing-app-development-guide` | **platform 301** | `https://waplia.com/blog/ticketing-app-development-guide` | Ticketing App Development: Features, Cost & Complete Guide |
| `/blog/top-ai-trends-for-business` | `/top-ai-trends-for-business` | **platform 301** | `https://waplia.com/blog/top-ai-trends-for-business` | Top AI Development Trends in 2026: Future of Artificial Inte |
| `/blog/top-grocery-app-features` | `/top-grocery-app-features` | **platform 301** | `https://waplia.com/blog/top-grocery-app-features` | Top Features That Make Your Grocery Delivery App Stand Out |
| `/blog/utility-app-development-process-features-monetization` | `/utility-app-development-process-features-monetization` | **platform 301** | `https://waplia.com/blog/utility-app-development-process-features-monetization` | Utility App Development: Features, Cost, Process & Monetizat |
| `/blog/video-streaming-app-development-for-ott-and-live-solutions` | `/video-streaming-app-development-for-ott-and-live-solutions` | **platform 301** | `https://waplia.com/blog/video-streaming-app-development-for-ott-and-live-solutions` | Video Streaming App Development - Complete Business Guide to |
| `/blog/vuejs-development-services-guide` | `/vuejs-development-services-guide` | **platform 301** | `https://waplia.com/blog/vuejs-development-services-guide` | Vue.js Development Services: The Ultimate Guide for Business |
| `/blog/web-design-cost-complete-guide` | `/web-design-cost-complete-guide` | **platform 301** | `https://waplia.com/blog/web-design-cost-complete-guide` | Web Design Cost: Complete Pricing Guide for Custom & Respons |
| `/blog/complete-web-portal-development-guide` | `/complete-web-portal-development-guide` | **platform 301** | `https://waplia.com/blog/complete-web-portal-development-guide` | Web Portal Development: Complete Guide to Features, Benefits |
| `/blog/django-development-guide` | `/django-development-guide` | **platform 301** | `https://waplia.com/blog/django-development-guide` | What is Django development? Complete Guide: Benefits, Proces |
| `/blog/full-stack-development-guide` | `/full-stack-development-guide` | **platform 301** | `https://waplia.com/blog/full-stack-development-guide` | What is full-stack development? A Complete Business Guide to |
| `/blog/laravel-web-development-guide` | `/laravel-web-development-guide` | **platform 301** | `https://waplia.com/blog/laravel-web-development-guide` | Why Choose Laravel for Web Development? Complete Guide |
| `/blog/why-mobile-apps-drive-digital-transformation-success` | `/why-mobile-apps-drive-digital-transformation-success` | **platform 301** | `https://waplia.com/blog/why-mobile-apps-drive-digital-transformation-success` | Why Mobile Apps Are A Vital Part of A Digital Transformation |
| `/blog/android-app-development-for-startups` | `/android-app-development-for-startups` | **platform 301** | `https://waplia.com/blog/android-app-development-for-startups` | Would an Android app be a better solution for a startup? |


## Recommended platform-level wildcard redirect rules

In addition to the per-URL entries in `src/data/redirects.ts`, the
deployment platform should be configured with:

1. **Trailing slash normalisation** — strip trailing slashes (the new
   build emits non-trailing canonicals).
2. **WWW canonicalisation** — 301 `www.waplia.com` → `waplia.com`.
3. **HTTPS redirect** — 301 `http://` → `https://`.
4. **Hire URL prefix** — 301 `/hire-developers/<slug>` → `/hire/<slug>`
   for every slug in `HIRE_DEVELOPERS` (the listing page
   `/hire-developers` itself stays).
5. **Legacy blog root URLs** — 301 `/<slug>` → `/blog/<slug>` for
   every slug in `BLOG_POSTS`. This MUST be slug-scoped (not a generic
   wildcard) so it does not collide with other top-level paths.

## Sitemap & robots

- `public/sitemap.xml` — regenerated by
  `node scripts/generate-sitemap.mjs`. Re-run after any taxonomy
  change so it stays in sync with this audit.
- `public/robots.txt` — references the production sitemap at
  `https://waplia.com/sitemap.xml`.

## Structured data summary

The site emits the following JSON-LD via `src/components/SEO.tsx`:

- **Site-wide:** one `Organization` block (with all 4 office
  PostalAddresses), one `WebSite` block, and one `LocalBusiness`
  block per office. Rendered on every page.
- **Per page:** page-specific schema is appended via SEO's `jsonLd`
  prop — `Service`, `BlogPosting`, `ContactPage`, `WebPage`,
  `BreadcrumbList` and `FAQPage` where applicable.

## Open follow-ups

- When the live blog migration plan is finalised, decide whether to
  keep blog posts at `/blog/<slug>` (current default) or 301 back to
  root-level for parity with legacy SERP results.
- If additional portfolio entries are added, ensure their slugs do not
  collide with legacy generic slugs (`business-card-design-N`); extend
  `redirects.ts` accordingly.
