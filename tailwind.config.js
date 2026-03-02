/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                background: '#020617', // slate-950
                card: '#0f172a', // slate-900
                accent: {
                    primary: '#3b82f6', // blue-500
                    secondary: '#8b5cf6', // violet-500
                },
            },
            boxShadow: {
                'glow': '0 0 15px -3px rgba(59, 130, 246, 0.2)',
            }
        },
    },
    plugins: [],
}
