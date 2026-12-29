// Site settings that are a decision, not code.

/** Premium's price as the site shows it (owner, 2026-12-21: $4.99 on Polar and the App Store;
 *  $3.99 before). null shows "One purchase, no subscription" instead of a figure. The App Store
 *  sets the real price per country; this is the US figure. */
export const PREMIUM_PRICE: string | null = "$4.99";

/** Where the direct download's Premium is bought: the production Polar checkout, the same URL the
 *  app's Unlock button opens from 6.6.1 (LSConfiguration.checkoutURL, Release). Its receipt email
 *  carries no license key: it links to the customer portal, where the key is. The App Store version
 *  unlocks in the app. Before 6.6.1 the app
 *  checks keys only with Lemon Squeezy, so this moved off LS once most users had 6.6.1. */
export const PREMIUM_CHECKOUT_URL =
  "https://buy.polar.sh/polar_cl_xwGsQ2aQatSAeZioxNGLnt4twRJ8ZtBO5jn8V0nrmu0";
