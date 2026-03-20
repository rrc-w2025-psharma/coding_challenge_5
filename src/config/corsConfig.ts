import cors from "cors";

// Get allowed origins from the environment variable.
// This lets us control access without changing code.
const allowedOrigins: string[] = process.env.ALLOWED_ORIGINS?.split(",") || [];

/**
 * CORS configuration for the API.
 *
 * This defines which frontends are allowed to send requests
 * to the server. Browsers block requests from different origins
 * by default, so we explicitly allow trusted ones here.
 */
export const corsConfig = cors({
    // Allow only the origins defined in the .env file
    origin: allowedOrigins,

    // Allowed HTTP methods for the API
    methods: ["GET", "POST", "PUT", "DELETE"],

    // Headers clients are allowed to send
    allowedHeaders: ["Content-Type", "Authorization"],

    // Cache preflight (OPTIONS) requests for 10 minutes
    maxAge: 600,
});