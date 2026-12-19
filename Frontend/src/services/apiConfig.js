// All frontend API requests go to the local Django development server.
// export const API_BASE_URL = "http://127.0.0.1:8000";


// Use the Vercel environment variable in production,
// or the local Django server during development.
export const API_BASE_URL =
    import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000";