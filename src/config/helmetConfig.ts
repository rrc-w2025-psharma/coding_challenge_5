import helmet from "helmet";

/**
 * Helmet setup for basic API security.
 *
 * Helmet adds important security headers to responses.
 * Since this is a JSON API (not serving HTML pages),
 * some browser-specific protections are adjusted or disabled.
 */
export const helmetConfig = helmet({
    // Disable CSP since we are not serving HTML content
    contentSecurityPolicy: false,

    // Enable HSTS only in production (forces HTTPS)
    hsts: process.env.NODE_ENV === "production"
        ? {
              maxAge: 31536000,        // 1 year
              includeSubDomains: true, // Apply to subdomains
              preload: true,           // Allow browser preload
          }
        : false,

    // Block the app from being loaded inside iframes (prevents clickjacking)
    frameguard: { action: "deny" },

    // Hide Express info from response headers
    hidePoweredBy: true,

    // Prevent browsers from guessing response types
    noSniff: true,
});