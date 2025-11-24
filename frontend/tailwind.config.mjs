/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        background: '#f8faf8',
        foreground: '#2d3a2e',
        card: '#ffffff',
        'card-foreground': '#2d3a2e',
        primary: '#5a8f5f',
        'primary-foreground': '#ffffff',
        secondary: '#e8f3ea',
        'secondary-foreground': '#2d3a2e',
        muted: '#e8f3ea',
        'muted-foreground': '#6b7c6d',
        accent: '#d4e7d6',
        'accent-foreground': '#2d3a2e',
        border: 'rgba(90, 143, 95, 0.15)',
        input: 'transparent',
        'input-background': '#ffffff',
        ring: '#5a8f5f',
      },
      borderRadius: {
        lg: '1rem',
        md: 'calc(1rem - 2px)',
        sm: 'calc(1rem - 4px)',
        xl: '0.75rem',
        '2xl': '1rem',
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'sans-serif'],
      },
    },
  },
  plugins: [],
}
