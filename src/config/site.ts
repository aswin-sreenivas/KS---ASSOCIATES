/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 * K S Associates – Centralized Deployment, Staging & Form Configuration
 */

export const OFFICIAL_SITE_ORIGIN = 'https://ksassociatesengineeringconstructionsurvey.com';

/**
 * Toggle to `false` once ready for public Google / Bing indexing.
 * While `true`, every prerendered page outputs `noindex, nofollow` and `robots.txt` disallows all crawlers.
 */
export const IS_STAGING = false;

/**
 * Replace `YOUR_FORM_ID` with your live Formspree form ID (e.g. https://formspree.io/f/abcdwxyz).
 */
export const FORM_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID';

/**
 * Google Sheets integration via deployed Google Apps Script Web App URL.
 * Set VITE_GOOGLE_SHEETS_WEBHOOK_URL in environment variables or paste the `/exec` URL below.
 */
const ENV_GOOGLE_SHEETS_URL =
  typeof import.meta !== 'undefined' && import.meta.env?.VITE_GOOGLE_SHEETS_WEBHOOK_URL
    ? String(import.meta.env.VITE_GOOGLE_SHEETS_WEBHOOK_URL).trim()
    : '';

export const GOOGLE_SHEETS_WEBHOOK_URL =
  ENV_GOOGLE_SHEETS_URL ||
  'https://script.google.com/macros/s/AKfycbyzmkHCekD-FaanTVFA_LtkoygRE_r_J-l8iQ4EgtU6BGKsmlSojTNd6YmvGCpjo6TW/exec';

export function isValidGoogleSheetsWebhook(url: string): boolean {
  const trimmed = url.trim();
  return (
    trimmed.startsWith('https://script.google.com/') &&
    !trimmed.includes('YOUR_SCRIPT_ID')
  );
}
