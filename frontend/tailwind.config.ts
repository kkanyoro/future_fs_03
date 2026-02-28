import type { Config } from "tailwindcss";

const config: Config = {
    content: [
        "./pages/**/*.{js,ts,jsx,tsx,mdx}",
        "./components/**/*.{js,ts,jsx,tsx,mdx}",
        "./app/**/*.{js,ts,jsx,tsx,mdx}",
    ],
    theme: {
        extend: {
            keyframes: {
                shimmer: {
                    '100%': { transform: 'translateX(100%)' },
                }
            },
            colors: {
                edge: {
                    primary: "#F58220",   // Sporty Orange from your logo
                    secondary: "#006837", // Forest Green from your logo
                    accent: "#FF6B6B",    // Neon Pulse for sales/alerts
                    base: "#F9F7F2",      // Soft Bone background
                    charcoal: "#2D2D2D",  // High-readability text
                },
            },
            fontFamily: {
                heading: ["var(--font-montserrat)", "sans-serif"],
                body: ["var(--font-geist-sans)", "sans-serif"],
            },
            borderRadius: {
                'edge': '0.5rem', // Consistent medium-rounded corners
            },
        },
    },
    plugins: [],
};
export default config;