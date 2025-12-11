/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // Background
        background: '#faf9f6', // Warm light beige/cream
        'background-secondary': '#f5f4f1',
        
        // Text
        foreground: '#1a1a1a', // Dark gray for headings
        'foreground-secondary': '#6b7280', // Medium gray
        'foreground-tertiary': '#9ca3af', // Light gray
        
        // Primary (Dark Green from screenshots)
        primary: '#2d3a2e',
        'primary-light': '#5a8f5f',
        'primary-muted': '#6B906B', // Muted green for welcome screen
        'primary-hover': '#1f2a20',
        'primary-foreground': '#ffffff',
        
        // Feature buttons
        'feature-button-bg': '#F8F7F2', // Very light beige
        
        // Cards
        card: '#ffffff',
        'card-foreground': '#1a1a1a',
        'card-border': 'rgba(0, 0, 0, 0.08)',
        
        // Status
        success: '#10b981',
        warning: '#f59e0b',
        error: '#ef4444',
        
        // Plant Tags (from Live View)
        'tag-mint': '#d1fae5',
        'tag-rosemary': '#e9d5ff',
        'tag-vine': '#fef3c7',
        
        // Interactive
        border: 'rgba(0, 0, 0, 0.1)',
        'border-light': 'rgba(0, 0, 0, 0.05)',
        muted: '#f5f4f1',
        'muted-foreground': '#6b7280',
        accent: '#e8f3ea',
        'accent-foreground': '#2d3a2e',
        
        // Legacy compatibility (can be removed later)
        secondary: '#e8f3ea',
        'secondary-foreground': '#2d3a2e',
        input: 'transparent',
        'input-background': '#ffffff',
        ring: '#2d3a2e',
      },
      borderRadius: {
        sm: '0.375rem',   // 6px
        md: '0.5rem',     // 8px
        lg: '0.75rem',    // 12px
        xl: '1rem',       // 16px
        '2xl': '1.25rem', // 20px
        '3xl': '1.5rem',  // 24px
        full: '9999px',   // Pill
      },
      fontFamily: {
        sans: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'sans-serif'],
      },
      boxShadow: {
        sm: '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        md: '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
        lg: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
        xl: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
      },
    },
  },
  plugins: [],
}
